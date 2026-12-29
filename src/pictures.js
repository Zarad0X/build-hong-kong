// The pictures of the models on the graphics card, no larger than can be seen.
//
// A picture is kept on the card with all its reductions, each half as wide as the one before, and the card reads the
// one that has a dot for every dot of the screen. Of a wall that is 80 dots wide the picture of 2048 is never read.
// Here the levels nobody can see are taken off the card, and put back, from a lossless copy packed in memory, before
// the visitor is near enough to see them. What is read stays the same, so the map looks the same.
//
// It needs nothing from a model. A picture is left alone when anything about it is unusual: painted again, shared
// through HK_KEPT, read by a shader of the model's own, or laid on a face so that one dot of it covers metres.
window.createPictureStore=function(renderer,{work,wake,least=80000,Worker:Hired=window.Worker}){
  const T=window.THREE,gl=renderer.getContext(),slots=["map","bumpMap","emissiveMap","normalMap","roughnessMap","metalnessMap","alphaMap"];
  // three.js and the map know a picture by the handle they were given. `now` is what stands behind it today.
  const {bindTexture,deleteTexture}=gl,known=new Map();
  gl.bindTexture=(target,handle)=>bindTexture.call(gl,target,handle?.now??handle);
  gl.deleteTexture=handle=>{
    if(!handle)return;
    if(handle.now){deleteTexture.call(gl,handle.now);handle.now=null;}else deleteTexture.call(gl,handle);
    const entry=known.get(handle);if(entry){entry.gone=true;known.delete(handle);}
  };

  // One packer beside the page. Without one, or where it cannot draw, every picture stays whole.
  let packer=null,able=Boolean(Hired&&window.OffscreenCanvas&&window.createImageBitmap),packing=0;
  const asked=new Map(),queue=[],own=new WeakSet();
  function hire(){
    packer=new Hired(URL.createObjectURL(new Blob([`onmessage=async({data:{id,bitmap}})=>{
      let blob=null;
      try{const c=new OffscreenCanvas(bitmap.width,bitmap.height);c.getContext("2d").drawImage(bitmap,0,0);bitmap.close();blob=await c.convertToBlob({type:"image/png"});}catch{}
      postMessage({id,blob});};`],{type:"text/javascript"})));
    packer.onmessage=({data:{id,blob}})=>{asked.get(id)?.(blob);asked.delete(id);};
    packer.onerror=()=>{able=false;for(const done of asked.values())done(null);asked.clear();};
  }
  async function pack(){
    if(packing)return;packing=1;
    while(queue.length&&able){
      const {entry,bitmap}=queue.shift();
      if(entry.gone){bitmap.close();continue;}
      if(!packer)hire();
      const id=known.size+":"+performance.now();
      entry.whole=await new Promise(done=>{asked.set(id,done);packer.postMessage({id,bitmap},[bitmap]);});
      if(entry.whole)wake();
    }
    packing=0;
  }

  // How many metres one dot of the picture covers at most, in the direction it is stretched most.
  const spreads=new WeakMap();
  function* spreadOf(geometry,picture,width,height){
    const uv=geometry.attributes[picture.channel?"uv"+picture.channel:"uv"],at=geometry.attributes.position;
    if(!uv||!at?.array?.length||!uv.array?.length)return Infinity;
    picture.updateMatrix?.();
    const [a,b,,c,d]=picture.matrix.elements,key=[width,height,a,b,c,d,picture.channel].join();
    let of=spreads.get(geometry);if(!of)spreads.set(geometry,of=new Map());
    if(of.has(key))return of.get(key);
    const index=geometry.index,n=index?index.count:at.count,p=i=>index?index.getX(i):i;let most=0;
    for(let i=0;i+2<n;i+=3){
      const A=p(i),B=p(i+1),C=p(i+2),x=at.getX(A),y=at.getY(A),z=at.getZ(A);
      const ex=at.getX(B)-x,ey=at.getY(B)-y,ez=at.getZ(B)-z,fx=at.getX(C)-x,fy=at.getY(C)-y,fz=at.getZ(C)-z;
      const ee=ex*ex+ey*ey+ez*ez,ff=fx*fx+fy*fy+fz*fz,ef=ex*fx+ey*fy+ez*fz;
      if(ee*ff-ef*ef<1e-12)continue;                       // no face at all
      const u=uv.getX(A),v=uv.getY(A),u1=uv.getX(B)-u,v1=uv.getY(B)-v,u2=uv.getX(C)-u,v2=uv.getY(C)-v;
      const s1=(a*u1+c*v1)*width,t1=(b*u1+d*v1)*height,s2=(a*u2+c*v2)*width,t2=(b*u2+d*v2)*height,det=s1*t2-s2*t1;
      if(Math.abs(det)<1e-3){most=Infinity;break;}         // one dot, or one row of them, drawn out over the face
      const k=1/(det*det),ss=(ee*t2*t2-2*ef*t1*t2+ff*t1*t1)*k,tt=(ee*s2*s2-2*ef*s1*s2+ff*s1*s1)*k,st=(-ee*s2*t2+ef*(s1*t2+s2*t1)-ff*s1*t1)*k;
      most=Math.max(most,(ss+tt+Math.sqrt((ss-tt)**2+4*st*st))/2);
      if(!(i%6144))yield;
    }
    most=Math.sqrt(most);of.set(key,most);return most;
  }

  // Called when the pictures of a finished model are on the card. `empty(canvas)` is called for each that may go.
  function adopt(model,done){
    const parts=[];model.traverse(part=>{if(part.geometry&&part.material)parts.push(part);});
    for(const part of parts)for(const material of [].concat(part.material)){
      const inputs=Object.values(renderer.properties.get(material).uniforms??{}).map(input=>input?.value).filter(value=>value?.isTexture);
      const plain=new Set(slots.map(slot=>material[slot]).filter(Boolean));
      for(const picture of new Set([...plain,...inputs])){
        const handle=renderer.properties.get(picture).__webglTexture;if(!handle)continue;
        let entry=known.get(handle);
        if(!plain.has(picture)){own.add(handle);continue;}     // read by a shader of the model's own
        if(!entry&&done.has(picture.source)){
          const {width,height}=picture.image;
          if(!able||!width||width*height*16/3<least||!picture.generateMipmaps||picture.mipmaps.length||picture.format!==T.RGBAFormat||picture.type!==T.UnsignedByteType)continue;
          entry={handle,picture,width,height,levels:Math.floor(Math.log2(Math.max(width,height)))+1,have:0,want:0,worn:[],whole:null};
          known.set(handle,entry);
          createImageBitmap(picture.image).then(bitmap=>{queue.push({entry,bitmap});pack();},()=>{});
        }
        if(entry)entry.worn.push({part,picture,model,spread:null});
      }
    }
  }
  function forget(model){for(const entry of known.values())if(entry.worn.some(one=>one.model===model))entry.worn=entry.worn.filter(one=>one.model!==model);}

  const corner=new T.Vector4(),ball=new T.Sphere();
  function* measure(entry){
    for(const one of entry.worn)if(one.spread===null){
      const {part}=one,{geometry}=part,scale=part.matrixWorld.getMaxScaleOnAxis();
      let grown=1;
      if(part.isInstancedMesh){const m=part.instanceMatrix.array;grown=0;for(let i=0;i<m.length;i+=16)grown=Math.max(grown,Math.hypot(m[i],m[i+1],m[i+2]),Math.hypot(m[i+4],m[i+5],m[i+6]),Math.hypot(m[i+8],m[i+9],m[i+10]));if(!part.boundingSphere)part.computeBoundingSphere();}
      else if(!geometry.boundingSphere)geometry.computeBoundingSphere();
      ball.copy(part.isInstancedMesh?part.boundingSphere:geometry.boundingSphere).applyMatrix4(part.matrixWorld);
      one.centre=ball.center.clone();one.radius=ball.radius;
      one.spread=(yield* spreadOf(geometry,one.picture,entry.width,entry.height))*scale*grown;
    }
  }
  let measuring=false;
  function measureAll(){
    if(measuring)return;
    const waiting=[...known.values()].filter(entry=>entry.whole&&entry.worn.some(one=>one.spread===null));
    if(!waiting.length)return;
    measuring=true;
    work.add((function*(){for(const entry of waiting){if(!entry.gone)yield* measure(entry);yield;}})(),1).catch(error=>console.warn("貼圖的大小未能計算",error)).then(()=>{measuring=false;wake();});
  }
  // How many levels may go so that a dot of the picture is still no larger than one of the screen, wherever one turns.
  function spare(entry,elements,wide){
    const perMetre=.5*wide*Math.hypot(elements[0],elements[4],elements[8]),deep=Math.hypot(elements[3],elements[7],elements[11]);
    let most=0;
    for(const {centre,radius,spread} of entry.worn){
      if(spread===null||!isFinite(spread)||!isFinite(radius))return 0;
      const w=elements[3]*centre.x+elements[7]*centre.y+elements[11]*centre.z+elements[15]-radius*deep;
      if(w<=0)return 0;
      most=Math.max(most,spread*perMetre/w);
    }
    return most?Math.min(entry.levels-1,Math.max(0,Math.floor(-Math.log2(most)))):entry.levels-1;
  }

  const dress={[T.RepeatWrapping]:gl.REPEAT,[T.ClampToEdgeWrapping]:gl.CLAMP_TO_EDGE,[T.MirroredRepeatWrapping]:gl.MIRRORED_REPEAT,
    [T.NearestFilter]:gl.NEAREST,[T.NearestMipmapNearestFilter]:gl.NEAREST_MIPMAP_NEAREST,[T.NearestMipmapLinearFilter]:gl.NEAREST_MIPMAP_LINEAR,
    [T.LinearFilter]:gl.LINEAR,[T.LinearMipmapNearestFilter]:gl.LINEAR_MIPMAP_NEAREST,[T.LinearMipmapLinearFilter]:gl.LINEAR_MIPMAP_LINEAR};
  const sharp=renderer.extensions.get("EXT_texture_filter_anisotropic");
  function fresh({picture,width,height,levels},from){
    const made=gl.createTexture();bindTexture.call(gl,gl.TEXTURE_2D,made);
    gl.texStorage2D(gl.TEXTURE_2D,levels-from,picture.colorSpace===T.SRGBColorSpace?gl.SRGB8_ALPHA8:gl.RGBA8,Math.max(1,width>>from),Math.max(1,height>>from));
    for(const [name,value] of [["WRAP_S",dress[picture.wrapS]],["WRAP_T",dress[picture.wrapT]],["MIN_FILTER",dress[picture.minFilter]],["MAG_FILTER",dress[picture.magFilter]]])gl.texParameteri(gl.TEXTURE_2D,gl["TEXTURE_"+name],value);
    if(sharp&&picture.anisotropy>1)gl.texParameterf(gl.TEXTURE_2D,sharp.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(picture.anisotropy,renderer.capabilities.getMaxAnisotropy()));
    return made;
  }
  function stand(entry,made,level){
    const old=entry.handle.now??entry.handle;
    entry.handle.now=made;entry.have=level;deleteTexture.call(gl,old);
  }
  let easel=null;
  // The levels that stay are copied as they are, on the card.
  function shrink(entry,level){
    const old=entry.handle.now??entry.handle,made=fresh(entry,level);
    easel??=gl.createFramebuffer();
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,easel);
    for(let l=level;l<entry.levels;l++){
      gl.framebufferTexture2D(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,old,l-entry.have);
      gl.copyTexSubImage2D(gl.TEXTURE_2D,l-level,0,0,0,0,Math.max(1,entry.width>>l),Math.max(1,entry.height>>l));
    }
    gl.framebufferTexture2D(gl.READ_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,null,0);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);
    stand(entry,made,level);
  }
  function put(entry,bitmap){
    const made=fresh(entry,0);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);
    gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,bitmap);gl.generateMipmap(gl.TEXTURE_2D);
    bitmap.close();stand(entry,made,0);
  }

  // Once a frame, before three.js draws. At rest pictures are made smaller, a few milliseconds at a time; larger at any time.
  const come=[];let opening=0,looked=0;
  function tend(projection,wide,resting){
    const from=performance.now(),{elements}=projection;let touched=false;
    while(come.length&&(!touched||performance.now()-from<4)){const {entry,bitmap}=come.shift();if(entry.gone)bitmap.close();else{
      put(entry,bitmap);touched=true;
      const room=entry.worn.some(one=>one.spread===null)?0:spare(entry,elements,wide);if(room>1)shrink(entry,room-1);
    }}
    if(!resting&&from-looked<100){if(come.length)wake();return touched;}
    looked=from;measureAll();
    const short=[];
    for(const entry of known.values()){
      if(!entry.whole||entry.asked||!entry.worn.length||entry.worn.some(one=>one.spread===null))continue;
      const room=own.has(entry.handle)?0:spare(entry,elements,wide);
      if(room<=entry.have&&entry.have)short.push([room-entry.have,entry]);
      else if(resting&&room>=entry.have+2&&performance.now()-from<4){shrink(entry,room-1);touched=true;}
      else if(resting&&room>=entry.have+2)wake();
    }
    short.sort((a,b)=>a[0]-b[0]);
    for(const [,entry] of short){
      if(opening>=4){wake();break;}
      opening++;entry.asked=true;
      createImageBitmap(entry.whole,{imageOrientation:entry.picture.flipY?"flipY":"none",premultiplyAlpha:entry.picture.premultiplyAlpha?"premultiply":"none",colorSpaceConversion:"none"})
        .then(bitmap=>come.push({entry,bitmap}),()=>{entry.whole=null;}).then(()=>{opening--;entry.asked=false;wake();});
    }
    return touched;
  }
  const bytes=({width,height,have})=>Math.max(1,width>>have)*Math.max(1,height>>have)*16/3;
  return {adopt,forget,tend,spreadOf,state(){const all=[...known.values()],sum=list=>list.reduce((a,b)=>a+b,0);
    return {pictures:all.length,whole:sum(all.map(one=>one.width*one.height*16/3))/1e6,now:sum(all.map(bytes))/1e6,packed:sum(all.map(one=>one.whole?.size??0))/1e6,unpacked:all.filter(one=>!one.whole).length,unmeasured:all.filter(one=>one.worn.some(w=>w.spread===null)).length,coming:opening+come.length,
      drawnOut:all.filter(one=>one.worn.some(w=>w.spread===Infinity)).length};}};
};
