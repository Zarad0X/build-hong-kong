// Things that stand in a landmark's near exterior and are missing from its distant model, so that they vanish as the map
// draws back: two piers beside the Observation Wheel did. Both models are looked at from straight above, in cells of a metre.
// Flat paving is left out (the street layer lies under it), and so are leaves, which the distant models thin out.
export const vanishRule={cell:1,stands:1.5,patch:15,most:60};
// Square metres known and why. Nothing is added here for a new landmark.
export const vanishKnown={cfa:[420,"the district draws Statue Square from afar"],peak:[1800,"the wooded ridge waits for the terrain"]};
const thin=m=>!m||m.visible===false||m.alphaTest>0||/leaf|leaves|foliage/i.test(m.name??"");

function tops(ctx,model,box,nx,nz){
  const T=ctx.THREE,c=vanishRule.cell,high=new Float32Array(nx*nz).fill(-Infinity),v=new T.Vector3(),turn=new T.Matrix4(),at=new T.Matrix4();
  model.updateMatrixWorld(true);
  model.traverseVisible(o=>{
    const p=o.isMesh&&o.geometry?.attributes?.position;
    if(!p||[].concat(o.material).every(thin))return;
    const ix=o.geometry.index,n=ix?ix.count:p.count,w=new Float32Array(p.count*3),k=i=>(ix?ix.getX(i):i)*3;
    for(let copy=0;copy<(o.isInstancedMesh?o.count:1);copy++){
      at.copy(o.matrixWorld);if(o.isInstancedMesh){o.getMatrixAt(copy,turn);at.multiply(turn);}
      for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(at);w[i*3]=(v.x-box.min.x)/c;w[i*3+1]=v.y;w[i*3+2]=(v.z-box.min.z)/c;}
      for(let t=0;t+2<n;t+=3){
        const a=k(t),b=k(t+1),d=k(t+2),ax=w[a],az=w[a+2],bx=w[b],bz=w[b+2],dx=w[d],dz=w[d+2],turned=(bx-ax)*(dz-az)-(bz-az)*(dx-ax);
        if(Math.abs(turned)<1e-7)continue;
        const x1=Math.min(nx-1,Math.floor(Math.max(ax,bx,dx)-.5)),z1=Math.min(nz-1,Math.floor(Math.max(az,bz,dz)-.5));
        for(let z=Math.max(0,Math.ceil(Math.min(az,bz,dz)-.5));z<=z1;z++)for(let x=Math.max(0,Math.ceil(Math.min(ax,bx,dx)-.5));x<=x1;x++){
          const s=((bx-ax)*(z+.5-az)-(bz-az)*(x+.5-ax))/turned,u=((dx-bx)*(z+.5-bz)-(dz-bz)*(x+.5-bx))/turned;
          if(s<0||u<0||s+u>1)continue;
          const y=w[d+1]*s+w[a+1]*u+w[b+1]*(1-s-u),i=z*nx+x;if(y>high[i])high[i]=y;
        }
      }
    }
  });
  return high;
}

// [{area, x, z, top}], the largest first, in the metres of the model.
export function vanished(ctx,far,near){
  const T=ctx.THREE,c=vanishRule.cell,box=new T.Box3().setFromObject(near).union(new T.Box3().setFromObject(far)),nx=Math.ceil((box.max.x-box.min.x)/c)+2,nz=Math.ceil((box.max.z-box.min.z)/c)+2;
  const A=tops(ctx,far,box,nx,nz),B=tops(ctx,near,box,nx,nz),gone=i=>B[i]>vanishRule.stands&&A[i]===-Infinity,wide=new Uint8Array(nx*nz),out=[];
  // Three cells wide at least: an edge drawn a little differently is no loss.
  for(let z=1;z<nz-1;z++)for(let x=1;x<nx-1;x++){const i=z*nx+x;wide[i]=[-1,0,1].every(b=>[-1,0,1].every(a=>gone(i+b*nx+a)))?1:0;}
  for(let s=0;s<wide.length;s++){
    if(!wide[s])continue;
    let n=0,x=0,z=0,top=0;const todo=[s];wide[s]=0;
    while(todo.length){const i=todo.pop();n++;x+=i%nx;z+=Math.floor(i/nx);top=Math.max(top,B[i]);for(const j of [i-1,i+1,i-nx,i+nx])if(wide[j]){wide[j]=0;todo.push(j);}}
    if(n*c*c>=vanishRule.patch)out.push({area:Math.round(n*c*c),x:Math.round(x/n*c+box.min.x),z:Math.round(z/n*c+box.min.z),top:Math.round(top*10)/10});
  }
  return out.sort((a,b)=>b.area-a.area);
}

export function vanishProblems(id,list){
  const sum=list.reduce((t,o)=>t+o.area,0),most=vanishKnown[id]?.[0]??vanishRule.most;
  return sum<=most?[]:[`${id}: ${sum} m² that stand in the near exterior are missing from the distant model (allowed ${most}), so they vanish as the map draws back: ${list.slice(0,4).map(o=>`${o.area} m² at x ${o.x}, z ${o.z}, ${o.top} m high`).join("; ")}. Give the distant model a plain version of them.`];
}
