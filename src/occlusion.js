// Where little light reaches: under eaves and arches, in corners, behind columns, at the foot of a wall.
// The model is cut into small cells once; from each cell beside a surface, rays look for what stands within a few
// metres. The answer is kept as a 3D texture that every material of the model reads once per pixel. It follows the
// geometry by itself: nothing is painted, stored or downloaded, and it works with shadows off.
// Switched on by "occlusion": true in landmark.json. See docs/architecture.md「凹處變暗」.
window.HK_OCCLUSION=(()=>{
  "use strict";
  // Runs in a worker as well, so it uses nothing from outside. parts: [{position, index, matrices}], matrices column-major,
  // sixteen numbers a copy, already in the model's own metres.
  function bake({parts,cell=.25,most=3.6e6,reach=7}){
    const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
    const each=(part,use)=>{
      const {position:p,index:ix,matrices:M}=part,n=ix?ix.length:p.length/3,q=new Float64Array(9);
      for(let m=0;m<M.length;m+=16)for(let i=0;i<n;i+=3){
        for(let k=0;k<3;k++){const v=(ix?ix[i+k]:i+k)*3,x=p[v],y=p[v+1],z=p[v+2];
          q[k*3]=M[m]*x+M[m+4]*y+M[m+8]*z+M[m+12];q[k*3+1]=M[m+1]*x+M[m+5]*y+M[m+9]*z+M[m+13];q[k*3+2]=M[m+2]*x+M[m+6]*y+M[m+10]*z+M[m+14];}
        use(q);
      }
    };
    // The box of what stands up; streets that run far out do not widen it.
    let floor=0;
    for(const part of parts)each(part,q=>{for(let k=0;k<9;k+=3){floor=Math.min(floor,q[k+1]);if(q[k+1]>.8)for(let a=0;a<3;a++){lo[a]=Math.min(lo[a],q[k+a]);hi[a]=Math.max(hi[a],q[k+a]);}}});
    if(!(hi[0]>lo[0]))return null;
    lo[1]=Math.max(floor,-4);for(let a=0;a<3;a++){const free=a===1?1.5:3.5;lo[a]-=free;hi[a]+=free;}
    const wide=a=>hi[a]-lo[a],fit=()=>Math.max(cell,Math.cbrt(wide(0)*wide(1)*wide(2)/most));
    // A tower or a wide podium would get cells too large to hold a doorway. It keeps its lower floors, where people
    // stand near it, and the shade fades out towards the top of them.
    let cut=0;
    if(fit()>.4){const tall=Math.max(22,most*.4**3/(wide(0)*wide(2)));if(tall<wide(1)){hi[1]=lo[1]+tall;cut=tall*.35;}}
    cell=fit();
    const size=[0,1,2].map(a=>2*Math.ceil(wide(a)/cell/2)),[X,Y,Z]=size,XY=X*Y,area=new Float32Array(X*Y*Z);
    // Every triangle leaves its area in the cells it passes, so a wire darkens far less than a wall.
    for(const part of parts)each(part,q=>{
      for(let a=0;a<3;a++)if(Math.min(q[a],q[a+3],q[a+6])>hi[a]||Math.max(q[a],q[a+3],q[a+6])<lo[a])return;
      // Rows along the longest edge, so that a long thin bar takes a line of samples and not a square of them.
      const e=[0,3,6].map(k=>{const n=(k+3)%9;return Math.hypot(q[n]-q[k],q[n+1]-q[k+1],q[n+2]-q[k+2]);}),k=e[0]>=e[1]&&e[0]>=e[2]?0:e[1]>=e[2]?3:6,b=(k+3)%9,c=(k+6)%9;
      const ax=q[b]-q[k],ay=q[b+1]-q[k+1],az=q[b+2]-q[k+2],bx=q[c]-q[k],by=q[c+1]-q[k+1],bz=q[c+2]-q[k+2];
      const whole=Math.hypot(ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx)/2;
      if(!(whole>1e-7))return;
      const long=e[k/3],rows=Math.max(1,Math.ceil(2*whole/long/cell/.7)),along=long/cell/.7;
      for(let r=0;r<rows;r++){
        const v=(r+.5)/rows,n=Math.max(1,Math.ceil(along*(1-v))),share=whole*(2*rows-2*r-1)/(rows*rows)/n/(cell*cell);
        for(let i=0;i<n;i++){
          const u=(i+.5)/n*(1-v);
          const x=Math.floor((q[k]+ax*u+bx*v-lo[0])/cell),y=Math.floor((q[k+1]+ay*u+by*v-lo[1])/cell),z=Math.floor((q[k+2]+az*u+bz*v-lo[2])/cell);
          if(x>=0&&y>=0&&z>=0&&x<X&&y<Y&&z<Z)area[x+y*X+z*XY]+=share;
        }
      }
    });
    // Both faces of a thin sheet count, hence .6. The coarse grid serves the far part of each ray.
    const x2=X/2,y2=Y/2,z2=Z/2,full=new Float32Array(area.length),half=new Float32Array(x2*y2*z2);
    for(let z=0,i=0;z<Z;z++)for(let y=0;y<Y;y++)for(let x=0;x<X;x++,i++){full[i]=Math.min(1,area[i]*.6);half[(x>>1)+(y>>1)*x2+(z>>1)*x2*y2]+=area[i]*.15;}
    for(let i=0;i<half.length;i++)half[i]=Math.min(1,half[i]);
    const rays=[],many=40,far=reach/cell,steps=[1,2,3,4,5,6.2,7.6,9];
    for(let t=11;t<far;t+=2)steps.push(t);
    for(let i=0;i<many;i++){const y=1-(2*i+1)/many,r=Math.sqrt(1-y*y),a=i*2.399963;rays.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
    const near=new Uint8Array(full.length),sums=new Float32Array(full.length*4),out=new Uint8Array(full.length*4);
    for(let z=2;z<Z-2;z++)for(let y=2;y<Y-2;y++)for(let x=2;x<X-2;x++){const i=x+y*X+z*XY;if(full[i]>.2)for(let c=-2;c<3;c++)for(let b=-2;b<3;b++)for(let a=-2;a<3;a++)near[i+a+b*X+c*XY]=1;}
    // Where each step of a ray leads, counted in cells from where it begins: whole numbers, the same for every cell.
    const lead=(list,at)=>list.map(d=>{const path=new Int32Array(at.length*3);at.forEach((t,k)=>{for(let a=0;a<3;a++)path[k*3+a]=Math.floor(.5+d[a]*t);});return path;});
    // How many steps of a path stay inside the box, by where it begins along each side.
    const staying=(path,sides)=>sides.map((n,a)=>{const list=new Int32Array(n);for(let at=0;at<n;at++){let k=0;while(k*3<path.length&&at+path[k*3+a]>=0&&at+path[k*3+a]<n)k++;list[at]=k;}return list;});
    // On the coarse grid they depend on which half of a coarse cell the ray begins in, so there are eight tables.
    const S=steps.length,fine=steps.filter(t=>t<10).length,fades=steps.map(t=>1-(t/far)**2),paths=lead(rays,steps),stay=paths.map(path=>staying(path,size)),fineTo=new Int32Array(many*S),coarseTo=[];
    for(let r=0,k=0;r<many;r++)for(let n=0;n<S*3;n+=3,k++)fineTo[k]=paths[r][n]+paths[r][n+1]*X+paths[r][n+2]*XY;
    for(let odd=0;odd<8;odd++){const table=new Int32Array(many*S);for(let r=0,k=0;r<many;r++)for(let n=0;n<S*3;n+=3,k++)table[k]=((odd&1)+paths[r][n]>>1)+((odd>>1&1)+paths[r][n+1]>>1)*x2+((odd>>2)+paths[r][n+2]>>1)*x2*y2;coarseTo.push(table);}
    for(let z=0,i=0;z<Z;z++)for(let y=0;y<Y;y++)for(let x=0;x<X;x++,i++){
      if(!near[i]||full[i]>=.5)continue;
      const h=(x>>1)+(y>>1)*x2+(z>>1)*x2*y2,table=coarseTo[x&1|(y&1)<<1|(z&1)<<2];
      let c0=0,c1=0,c2=0,c3=0;
      for(let r=0;r<many;r++){
        const room=stay[r],end=Math.min(room[0][x],room[1][y],room[2][z]),turn=Math.min(end,fine),k=r*S;
        let left=1,seen=1,n=0;
        for(;n<turn;n++){const o=full[i+fineTo[k+n]];if(o>.02){const hit=left*o;seen-=hit*fades[n];left-=hit;if(left<.03)break;}}
        if(left>=.03)for(;n<end;n++){const o=half[h+table[k+n]];if(o>.02){const hit=left*o;seen-=hit*fades[n];left-=hit;if(left<.03)break;}}
        const d=rays[r];c0+=seen;c1+=seen*d[0];c2+=seen*d[1];c3+=seen*d[2];
      }
      sums[i*4]=c1*3/many;sums[i*4+1]=c2*3/many;sums[i*4+2]=c3*3/many;sums[i*4+3]=c0/many;near[i]=2;
    }
    // Cells inside a wall take over from the open cells beside them, so that reading between cells does not dip.
    const beside=[1,-1,X,-X,XY,-XY];
    for(let round=3;round<5;round++)for(let i=XY;i<full.length-XY;i++){
      if(near[i]!==1)continue;
      let n=0,a=0,b=0,c=0,d=0;
      for(const s of beside){const j=i+s;if(near[j]>=2&&near[j]<round){n++;a+=sums[j*4];b+=sums[j*4+1];c+=sums[j*4+2];d+=sums[j*4+3];}}
      if(n){sums[i*4]=a/n;sums[i*4+1]=b/n;sums[i*4+2]=c/n;sums[i*4+3]=d/n;near[i]=round;}
    }
    const byte=v=>Math.max(0,Math.min(255,Math.round(v*255)));
    for(let i=0;i<full.length;i++){const k=i*4;if(near[i]<2){out[k]=out[k+1]=out[k+2]=128;out[k+3]=255;continue;}
      for(let a=0;a<3;a++)out[k+a]=byte(sums[k+a]/2+.50196);out[k+3]=byte(sums[k+3]);}
    // Indoors: how much of the outside a large cell sees, along rays that end only at a wall. Glass lets them through.
    const sky=new Uint8Array(half.length),dirs=[],spread=26,xy=x2*y2,farthest=Math.ceil(Math.hypot(x2,y2,z2));
    for(let i=0;i<spread;i++){const y=1-(i+.5)/spread*1.25,r=Math.sqrt(1-y*y),a=i*2.399963;dirs.push([Math.cos(a)*r,y,Math.sin(a)*r]);}
    const strides=[];for(let t=1;t<farthest;t+=t<4?.7:1.1)strides.push(t);
    const ways=lead(dirs,strides).map(path=>({room:staying(path,[x2,y2,z2]),jump:Int32Array.from(strides,(t,k)=>path[k*3]+path[k*3+1]*x2+path[k*3+2]*xy)}));
    const dark=new Float32Array(half.length);for(let i=0;i<dark.length;i++)dark[i]=half[i]>.05?1-Math.min(1,half[i]*2):1;
    for(let z=0,i=0;z<z2;z++)for(let y=0;y<y2;y++)for(let x=0;x<x2;x++,i++){
      if(half[i]>=.45)continue;
      let free=0;
      for(let r=0;r<spread;r++){
        const {jump,room}=ways[r],n=Math.min(room[0][x],room[1][y],room[2][z]);
        let left=1;
        for(let k=0;k<n;k++){const o=dark[i+jump[k]];if(o!==1){left*=o;if(left<.05){left=0;break;}}}
        free+=left;
      }
      sky[i]=1+Math.round(free/spread*254);
    }
    // A cell inside a wall has no answer (0) and takes the brightest one beside it.
    for(let round=0;round<2;round++){const was=sky.slice();for(let i=xy;i<sky.length-xy;i++)if(!was[i])sky[i]=Math.max(was[i-1],was[i+1],was[i-x2],was[i+x2],was[i-xy],was[i+xy]);}
    return {data:out,size,cell,cut,min:lo,sky,skySize:[x2,y2,z2]};
  }
  // How much of the light a surface facing n gets there: 1 in the open.
  function read({data,size,cell,min},p,n){
    const at=p.map((v,a)=>Math.max(0,Math.min(size[a]-1,Math.floor((v+n[a]*cell-min[a])/cell)))),k=(at[0]+at[1]*size[0]+at[2]*size[0]*size[1])*4;
    return Math.max(0,Math.min(1,data[k+3]/255+2/3*n.reduce((s,v,a)=>s+v*(data[k+a]/255-.50196)*2,0)));
  }

  const solid=m=>m&&m.visible!==false&&!m.transparent&&!(m.alphaTest>0)&&m.colorWrite!==false&&!(m.opacity<1);
  function collect(root){
    const T=window.THREE,back=new T.Matrix4(),one=new T.Matrix4(),copy=new T.Matrix4(),parts=[];
    root.updateWorldMatrix(true,true);back.copy(root.matrixWorld).invert();
    root.traverse(o=>{
      // What the viewer only sets round the model (districts/ground/piece.js) is not weighed: the cells would have to cover it.
      if(!o.isMesh||o.userData.aside||![].concat(o.material).some(solid))return;
      for(let up=o;up&&up!==root;up=up.parent)if(!up.visible)return;
      const at=o.geometry.attributes.position,many=o.isInstancedMesh?o.count:1,matrices=new Float32Array(many*16);
      if(!at||!many)return;
      one.multiplyMatrices(back,o.matrixWorld);
      for(let i=0;i<many;i++){copy.copy(one);if(o.isInstancedMesh){o.getMatrixAt(i,copy);copy.premultiply(one);}copy.toArray(matrices,i*16);}
      let position=at.array;
      if(at.isInterleavedBufferAttribute||at.itemSize!==3){position=new Float32Array(at.count*3);for(let i=0;i<at.count;i++){position[i*3]=at.getX(i);position[i*3+1]=at.getY(i);position[i*3+2]=at.getZ(i);}}
      else position=position.slice(0,at.count*3);
      parts.push({position,index:o.geometry.index?o.geometry.index.array.slice():null,matrices});
    });
    return parts;
  }

  // Two at a time where there is room: a district opens with several of them waiting.
  const queue=[],workers=[];
  function hire(){
    const worker=new Worker(URL.createObjectURL(new Blob([`const bake=${bake};onmessage=e=>{const r=bake(e.data);postMessage(r,r?[r.data.buffer,r.sky.buffer]:[]);}`],{type:"text/javascript"})));
    const free=()=>{worker.job=null;hand();};
    worker.onmessage=({data})=>{worker.job.done(data);free();};
    // Nothing may fail unseen: without this the shade would only be missing.
    worker.onerror=error=>{worker.job?.fail(error.message);free();};
    workers.push(worker);return worker;
  }
  function hand(){
    while(queue.length){
      const worker=workers.find(one=>!one.job)??(workers.length<api.workers?hire():null);if(!worker)return;
      const job=worker.job=queue.shift(),parts=job.parts;
      worker.postMessage({parts,most:api.most},parts.flatMap(p=>[p.position.buffer,p.matrices.buffer,...(p.index?[p.index.buffer]:[])]));
    }
  }
  const behind=parts=>new Promise((done,fail)=>{queue.push({parts,done,fail});hand();});

  // Lets every solid material of a finished model read the texture. The cells are filled when the first of them is
  // compiled: at once in the tools, in a worker on the site, where the shade then fades in and `repaint` is called.
  const worn=new WeakSet();
  function apply(root,{repaint=api.repaint,strength=1,street=false}={}){
    const T=window.THREE,empty=()=>Object.assign(new T.Data3DTexture(new Uint8Array([128,128,128,255]),1,1,1),{needsUpdate:true});
    // A cutaway takes parts away, and with them the shade they threw.
    const shade={hkOcc:{value:empty()},hkOccAt:{value:new T.Matrix4()},hkOccCell:{value:0},hkOccCut:{value:0},hkOccOn:{get value(){return shown.every(o=>o.visible)?lit:0;}},hkOccDay:{value:empty()},hkOccDayOn:{value:street?1:2}},swapped=new Map();
    let begun=false,by=null,gone=false,whole=1,lit=0,shown=[];
    async function fill(r){
      if(!r||gone)return;
      const [x,y,z]=r.size,t=new T.Data3DTexture(r.data,x,y,z);
      t.format=T.RGBAFormat;t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;
      const sky=new T.Data3DTexture(r.sky,...r.skySize);
      sky.format=T.RedFormat;sky.minFilter=sky.magFilter=T.LinearFilter;sky.unpackAlignment=1;sky.needsUpdate=true;
      // On the map they go to the card a few layers a frame.
      if(repaint&&api.upload){await Promise.all([t,sky].map(cells=>api.upload(cells,by)));if(gone){t.dispose();sky.dispose();return;}}
      shade.hkOcc.value.dispose();shade.hkOcc.value=t;shade.hkOccCell.value=r.cell;shade.hkOccCut.value=r.cut;
      shade.hkOccDay.value.dispose();shade.hkOccDay.value=sky;
      // The numbers are kept: a prop of the pool is worn by several models, and when one of them is given up and its
      // textures with it, the next to be drawn sends them to the card again.
      root.updateWorldMatrix(true,false);
      shade.hkOccAt.value.makeTranslation(-r.min[0],-r.min[1],-r.min[2]).premultiply(new T.Matrix4().makeScale(1/(x*r.cell),1/(y*r.cell),1/(z*r.cell))).multiply(root.matrixWorld.clone().invert());
      if(!repaint){lit=strength*whole;return;}
      const from=performance.now(),rise=()=>{const k=Math.min(1,(performance.now()-from)/600);lit=strength*k*whole;repaint();if(k<1&&!gone)requestAnimationFrame(rise);};rise();
    }
    function begin(renderer){
      if(begun)return;begun=true;by=renderer;
      const parts=collect(root);shown=root.children.filter(o=>o.visible);
      if(repaint)behind(parts).then(fill,error=>console.warn("凹處變暗未能計算",error));else fill(bake({parts}));
    }
    function wear(material){
      if(!solid(material)||!(material.isMeshStandardMaterial||material.isMeshLambertMaterial||material.isMeshPhongMaterial))return material;
      if(swapped.has(material))return swapped.get(material);
      let m=material;
      // A material shared with another model gets a twin here: each model has its own cells.
      if(worn.has(material)){m=material.clone();if(Object.hasOwn(material,"onBeforeCompile")){m.onBeforeCompile=material.userData.hkBare?.[0]??material.onBeforeCompile;m.customProgramCacheKey=material.userData.hkBare?.[1]??material.customProgramCacheKey;}}
      swapped.set(material,m);swapped.set(m,m);worn.add(m);
      const own=Object.hasOwn(m,"onBeforeCompile"),before=own?m.onBeforeCompile:null,named=own||Object.hasOwn(m,"customProgramCacheKey")?m.customProgramCacheKey:null;
      const key=named?named.call(m):"",under=window.HK_LOOK?.of(m);
      Object.defineProperty(m.userData,"hkBare",{value:[before??(()=>{}),()=>key],enumerable:false,configurable:true});
      m.customProgramCacheKey=()=>`hk-occlusion|${named?named.call(m):""}`;
      m.onBeforeCompile=function(s,renderer){
        before?.call(m,s,renderer);begin(renderer);
        if(!s.fragmentShader.includes("#include <aomap_fragment>"))return;
        Object.assign(s.uniforms,shade);
        s.vertexShader="uniform mat4 hkOccAt;varying vec3 hkOccPos;\n"+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          {vec4 o=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            o=instanceMatrix*o;
          #endif
          hkOccPos=(hkOccAt*modelMatrix*o).xyz;}`);
        s.fragmentShader="uniform highp sampler3D hkOcc;uniform mat4 hkOccAt;uniform highp sampler3D hkOccDay;uniform float hkOccCell,hkOccCut,hkOccOn,hkOccDayOn;varying vec3 hkOccPos;\n"+s.fragmentShader.replace("#include <aomap_fragment>",`#include <aomap_fragment>
          if(hkOccOn>0.){
            // Along the face itself, not the bump on it; one cell out, past the cells the wall fills.
            vec3 wn=normalize((vec4(cross(dFdx(vViewPosition),dFdy(vViewPosition)),0.)*viewMatrix).xyz);
            if(dot(wn,(vec4(normal,0.)*viewMatrix).xyz)<0.)wn=-wn;
            vec3 size=vec3(textureSize(hkOcc,0))*hkOccCell,ln=normalize((hkOccAt*vec4(wn,0.)).xyz*size),at=hkOccPos+ln*hkOccCell/size;
            // Fades out over the last metres of the cells, so that a street shows no edge.
            vec3 rim=min(at,1.-at)*size;float in_=hkOccOn*smoothstep(0.,2.5,min(rim.x,rim.z))*step(0.,rim.y);
            if(hkOccCut>0.)in_*=smoothstep(0.,hkOccCut,(1.-at.y)*size.y);
            if(in_>0.){
              // Rooms: how little of the sky this place sees, and whether the eye stands in one too.
              // hkOccDayOn: 1 always seen from the street, 2 ask where the eye is.
              float room=in_*(1.-smoothstep(.02,.16,texture(hkOccDay,at+ln*hkOccCell/size).r)),within=0.;
              if(hkOccDayOn>1.5&&room>0.){vec3 eye=(hkOccAt*vec4(cameraPosition,1.)).xyz;
                if(all(greaterThan(eye,vec3(0.)))&&all(lessThan(eye,vec3(1.))))within=1.-smoothstep(.03,.12,texture(hkOccDay,eye).r);}
              vec4 o=texture(hkOcc,at);float open=clamp(o.a+.66667*dot((o.rgb-.50196)*2.,ln),.03,1.);
              // Lamps and walls light a room from all sides, so its corners keep more.
              open=mix(open,1.,.55*room*within);
              // Pale surfaces throw light into each other's corners, dark ones do not (Jimenez and others, 2016).
              vec3 a=2.0404*diffuseColor.rgb-.3324,b=-4.7951*diffuseColor.rgb+.6417,c=2.7552*diffuseColor.rgb+.6903;
              vec3 lit=mix(vec3(1.),max(vec3(open),((open*a+b)*open+c)*open),in_);
              // From across the street a room is far darker than the day. The eye gets used to it on the way to the
              // door, and whoever stands inside sees it as it is.
              float day=1.-mix(.3,.86,smoothstep(5.,20.,length(vViewPosition)))*room*(1.-within);
              reflectedLight.indirectDiffuse*=lit*day;reflectedLight.directDiffuse*=mix(vec3(1.),lit,.6)*day;
              reflectedLight.indirectSpecular*=lit*day;reflectedLight.directSpecular*=mix(vec3(1.),lit,.8)*day;
            }
          }`);
      };
      window.HK_LOOK?.set(m,{},shade,under);
      // It goes by the position in the world, so meshes may still be merged for the map.
      if(!own&&!named)m.userData.mergeable=true;
      m.needsUpdate=true;
      return m;
    }
    root.traverse(o=>{if(o.isMesh)o.material=Array.isArray(o.material)?o.material.map(wear):wear(o.material);});
    // Parts drawn away from each other no longer shade one another: whole falls from 1 to 0.
    root.userData.occlusion={dispose(){gone=true;shade.hkOcc.value.dispose();shade.hkOccDay.value.dispose();},apart(value){whole=Math.max(0,1-value*4);if(shade.hkOccCell.value)lit=strength*whole;}};
    return root;
  }
  // The page sets `repaint`; the tools leave it, and get the finished shade in their first frame.
  const api={apply,bake,collect,read,repaint:null,upload:null,most:3.6e6,workers:1};
  return api;
})();
