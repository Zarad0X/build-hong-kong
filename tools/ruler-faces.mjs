// The elevations of `npm run ruler -- <id> --faces`: the Lands Department's model with its photographs, and ours beside it,
// both seen square on at one scale with a rule in metres. Windows, storeys, bands and signs can be read off in metres, and
// colours by eye, on sides nobody has photographed from the street.
import {mkdir,writeFile} from "node:fs/promises";
import path from "node:path";
import {openPage,serve} from "./browser.mjs";
import {atlasRoutes,root} from "./registry.mjs";

// Runs in a page with THREE: puts one official piece, with its photographs, into a group.
export const pieceLoader=`const get=f=>fetch("/ruler/"+f).then(r=>r.arrayBuffer()),kind={5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array},wide={SCALAR:1,VEC2:2,VEC3:3};
  const loadPiece=async(name,inner)=>{
    const g=JSON.parse(new TextDecoder().decode(await get(name+".gltf"))),bin=await get(name+".bin"),maps=await Promise.all((g.images??[]).map(async i=>{const t=new T.Texture(await createImageBitmap(new Blob([await get(i.uri)])));t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t;}));
    const take=i=>{const a=g.accessors[i],v=g.bufferViews[a.bufferView],K=kind[a.componentType],w=wide[a.type],at=(v.byteOffset??0)+(a.byteOffset??0),step=v.byteStride??w*K.BYTES_PER_ELEMENT,out=new K(a.count*w);for(let k=0;k<a.count;k++)out.set(new K(bin.slice(at+k*step,at+k*step+w*K.BYTES_PER_ELEMENT)),k*w);return new T.BufferAttribute(out,w);};
    const add=(k,to)=>{const n=g.nodes[k],o=new T.Group();if(n.matrix)o.applyMatrix4(new T.Matrix4().fromArray(n.matrix));to.add(o);
      if(n.mesh!==undefined)for(const p of g.meshes[n.mesh].primitives){const q=new T.BufferGeometry();q.setAttribute("position",take(p.attributes.POSITION));if(p.attributes.TEXCOORD_0!==undefined)q.setAttribute("uv",take(p.attributes.TEXCOORD_0));if(p.indices!==undefined)q.setIndex(take(p.indices));
        const m=g.materials?.[p.material]?.pbrMetallicRoughness,t=m?.baseColorTexture;o.add(new T.Mesh(q,new T.MeshBasicMaterial({map:t?maps[g.textures[t.index].source]:null,color:t?"#fff":"#999",side:T.DoubleSide,toneMapped:false})));}
      for(const c of n.children??[])add(c,o);};
    for(const k of g.scenes[g.scene??0].nodes)add(k,inner);
  };`;

const inPage=job=>`(async()=>{
  const T=window.THREE,job=${JSON.stringify(job)};if(window.HK_OCCLUSION)window.HK_OCCLUSION.repaint=null;
  const model=window.buildHongKongLandmark(job.id);model.userData.setPreviewView?.("orbit");model.updateMatrixWorld(true);
  model.traverse(o=>{if(o.name==="studio_only_road_extension")o.visible=false;});
  const theirs=new T.Group(),inner=new T.Group();theirs.rotation.y=job.heading*Math.PI/180;inner.position.set(-job.at[0],-job.datum,job.at[1]);theirs.add(inner);
  ${pieceLoader}
  for(const name of job.pieces)await loadPiece(name,inner);
  theirs.updateMatrixWorld(true);
  const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.outputColorSpace=T.SRGBColorSpace;const A=new T.Scene(),B=new T.Scene();A.background=B.background=new T.Color("#b7c9d6");A.add(theirs);B.add(model);window.HK_STUDIO_LIGHT.rig(r,B);
  const box=new T.Box3().setFromObject(theirs),lo=box.min,hi=box.max,Y0=-1.5,Y1=hi.y+3,half=Math.max(Math.abs(lo.x),hi.x,Math.abs(lo.z),hi.z)+3,out=[];
  const view=(name,title,eye,up,u,[u0,u1],[v0,v1],most,scale)=>{
    const ppm=Math.min(scale,most/(u1-u0),1500/(v1-v0)),w=Math.round((u1-u0)*ppm),h=Math.round((v1-v0)*ppm),beside=w<h*1.25,M=46,c=document.createElement("canvas"),x=c.getContext("2d");
    c.width=beside?2*(w+M):w+M;c.height=(beside?h+M:2*(h+M));x.fillStyle="#10202a";x.fillRect(0,0,c.width,c.height);
    const mid=(u0+u1)/2,cam=new T.OrthographicCamera(-(u1-u0)/2,(u1-u0)/2,(v1-v0)/2,-(v1-v0)/2,.1,1200);
    const centre=new T.Vector3().addScaledVector(u,mid).addScaledVector(up,(v0+v1)/2);cam.up.copy(up);cam.position.copy(centre).addScaledVector(eye,600);cam.lookAt(centre);
    [[A,"官方"],[B,"模型"]].forEach(([scene,label],i)=>{
      r.setSize(w,h,false);r.toneMapping=i?T.ACESFilmicToneMapping:T.NoToneMapping;r.render(scene,cam);const ox=beside?i*(w+M):0,oy=beside?0:i*(h+M);x.drawImage(r.domElement,ox+M,oy);
      x.font="13px sans-serif";x.fillStyle="#ffd27a";x.strokeStyle="rgba(255,210,122,.8)";const step=ppm>24?1:ppm>9?5:10,every=ppm>24?2:1,sign=new T.Vector3(1,0,1).dot(u)<0?-1:1;
      for(let v=Math.ceil(v0/step);v*step<=v1;v++){const y=oy+(v1-v*step)*ppm;x.beginPath();x.moveTo(ox+M-(v%every?4:8),y);x.lineTo(ox+M,y);x.stroke();if(v%every===0)x.fillText(name==="roof"?-v*step:v*step,ox+4,y+4);}
      for(let q=Math.ceil(u0/step);q*step<=u1;q++){const X=ox+M+(q*step-u0)*ppm;x.beginPath();x.moveTo(X,oy+h);x.lineTo(X,oy+h+(q%every?4:8));x.stroke();if(q%every===0)x.fillText(q*step*sign,X-8,oy+h+22);}
      x.fillText(label+" · "+title,ox+M,oy+h+40);
    });
    out.push({name,data:c.toDataURL("image/jpeg",.9)});
  };
  const V=(a,b,c)=>new T.Vector3(a,b,c),U=V(0,1,0),names=["北","東北","東","東南","南","西南","西","西北"],bearing=b=>names[Math.round((((b+job.heading)%360+360)%360)/45)%8];
  for(const [name,eye,u,range,b] of [["front",V(0,0,1),V(1,0,0),[lo.x-2,hi.x+2],180],["right",V(1,0,0),V(0,0,-1),[-hi.z-2,-lo.z+2],90],["back",V(0,0,-1),V(-1,0,0),[-hi.x-2,-lo.x+2],0],["left",V(-1,0,0),V(0,0,1),[lo.z-2,hi.z+2],270]]){
    const axis=name==="front"||name==="back"?"x":"z",title="朝"+bearing(b)+"一面（橫 "+axis+"，直 y，米）";
    view(name,title,eye,U,u,range,[Y0,Y1],2400,40);if(Y1>30)view(name+"-low",title+" 下半截",eye,U,u,range,[Y0,Math.min(Y1,20)],3200,40);
  }
  view("roof","屋頂（橫 x，直 z，米）",V(0,1,0),V(0,0,-1),V(1,0,0),[lo.x-2,hi.x+2],[-hi.z-2,-lo.z+2],2000,40);
  r.dispose();return out;
})()`;

// `file(name)` gives the bytes of one file of the official pieces.
export async function drawFaces({id,heading,at,datum,pieces,files,file}){
  const routes={...atlasRoutes};for(const f of files)routes["/ruler/"+f]=async()=>({type:"application/octet-stream",body:await file(f)});
  const server=await serve(path.join(root,"src"),0,routes),page=await openPage(),dir=path.join(root,"shots",id,"faces");
  try{
    await page.goto(`${server.url}?map=overview`);if(!await page.waitFor("window.HK_LOADER&&window.THREE",30000))throw new Error("The atlas page did not load its scripts.");
    await page.evaluate(`HK_LOADER.load(${JSON.stringify(id)},"close").then(()=>1)`);await mkdir(dir,{recursive:true});
    const drawn=await page.evaluate(inPage({id,heading,at,datum,pieces}));
    for(const d of drawn)await writeFile(path.join(dir,d.name+".jpg"),Buffer.from(d.data.split(",")[1],"base64"));
    return drawn.map(d=>path.join("shots",id,"faces",d.name+".jpg"));
  }finally{await page.close();await server.close?.();}
}
