// Draw-call batching for the map layer.
//
// Landmark generators emit thousands of small meshes. On the map nothing in a
// landmark moves after it is built, so meshes that share a material can be drawn
// together without changing a single pixel:
//   1. meshes sharing geometry and material become one InstancedMesh,
//   2. remaining one-off meshes sharing a material are baked into one geometry; materials that
//      are alike but for their colour count as one, and the colours go into the geometry. So do
//      the roughness and metalness of bare paint, which reads no picture.
// Anything whose look depends on draw order or on its own model matrix
// (transparent or custom-shader materials, render hooks, sheared transforms)
// is left exactly where the generator put it.
// Batches are also split by part size, and each model lists them smallest first
// in userData.sizedParts, and those of the copies in one draw in userData.copySizes, so the map can skip parts far below one pixel.
(() => {
  "use strict";
  const T=window.THREE;
  const mirror=new T.Matrix4().makeScale(-1,1,1);
  const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
  const scratch=new T.Matrix4(),colour=new T.Color(),white=new T.Color(1,1,1);

  // The instancing shader derives normals assuming the matrix has no shear.
  function axes(matrix){
    a.setFromMatrixColumn(matrix,0);b.setFromMatrixColumn(matrix,1);c.setFromMatrixColumn(matrix,2);
    return [a.lengthSq(),b.lengthSq(),c.lengthSq()];
  }
  function unsheared(matrix){
    const [x,y,z]=axes(matrix);
    const limit=1e-8;
    return a.dot(b)**2<=limit*x*y&&a.dot(c)**2<=limit*x*z&&b.dot(c)**2<=limit*y*z;
  }
  function conformal(matrix){
    if(!unsheared(matrix)) return false;
    const [x,y,z]=axes(matrix);
    const mean=(x+y+z)/3;
    return Math.abs(x-mean)<=1e-5*mean&&Math.abs(y-mean)<=1e-5*mean&&Math.abs(z-mean)<=1e-5*mean;
  }

  function plainMaterial(material){
    if(!material||Array.isArray(material)||material.isShaderMaterial) return false;
    if(material.transparent||material.blending!==T.NormalBlending||!material.depthTest) return false;
    // A custom shader may read the mesh's own matrix, so it is left alone unless its
    // author has marked it as depending on world position only.
    return material.userData.mergeable===true||(!Object.hasOwn(material,"onBeforeCompile")&&!Object.hasOwn(material,"customProgramCacheKey"));
  }
  function plainMesh(mesh){
    const geometry=mesh.geometry;
    if(!mesh.isMesh||mesh.isSkinnedMesh||mesh.isBatchedMesh||mesh.children.length) return false;
    if(!mesh.frustumCulled||mesh.layers.mask!==1||mesh.customDepthMaterial||mesh.customDistanceMaterial) return false;
    if(Object.hasOwn(mesh,"onBeforeRender")||Object.hasOwn(mesh,"onAfterRender")) return false;
    if(!geometry?.attributes?.position||Object.keys(geometry.morphAttributes).length) return false;
    return geometry.drawRange.start===0&&geometry.drawRange.count===Infinity;
  }
  const batchable=mesh=>plainMesh(mesh)&&plainMaterial(mesh.material);

  // Everything about a material but its colour, as text: two with the same text may be drawn as one. Textures and
  // whatever may be changed later (the visitor's eye, night) count as the same only if they are the same object.
  const names=new WeakMap();let named=0;
  const nameOf=value=>{if(!names.has(value))names.set(value,++named);return "#"+names.get(value);};
  const own=/^(uuid|id|name|version|_listeners|userData|color|onBeforeCompile|customProgramCacheKey)$/;
  const say=value=>value===null||typeof value!=="object"?String(value):value.isColor?"c"+value.toArray():value.isVector2||value.isVector4?"v"+value.toArray()
    :value.constructor===Object?JSON.stringify(value):nameOf(value);
  // A shader of our own is known by its key and inputs (HK_LOOK in architectural-finishes.js).
  const known=material=>Object.hasOwn(material,"customProgramCacheKey")&&!Object.hasOwn(material,"onBeforeCompile")?null:window.HK_LOOK.of(material);
  const isPaint=material=>material.type==="MeshStandardMaterial"&&bare(material);
  // Roughness and metalness out of the geometry, times those of the material, which are 1.
  function paint(shader){
    shader.vertexShader="attribute vec2 hkFinish;varying vec2 hkSurface;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nhkSurface=hkFinish;");
    shader.fragmentShader="varying vec2 hkSurface;\n"+shader.fragmentShader.replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor*=hkSurface.x;")
      .replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>\nmetalnessFactor*=hkSurface.y;");
  }
  function look(material){
    const made=known(material);
    if(!made||!material.color)return "#"+material.uuid;
    const parts=[material.type],paint=isPaint(material);
    for(const key of Object.keys(material))if(!own.test(key)&&!key.startsWith("weather")&&!(paint&&(key==="roughness"||key==="metalness")))parts.push(key+"="+say(material[key]));
    parts.push(made.key);
    for(const key in made.fixed)parts.push(key+"="+(made.fixed[key].value?.toArray?.()??say(made.fixed[key].value)));
    for(const key in made.uniforms)parts.push(key+"="+say(made.uniforms[key].value));
    return parts.join();
  }
  // The same material under another name, for a mesh that needs something set differently: what is not set here is read
  // from the first, also later. Three.js keeps its programs apart.
  function twin(material,changes){
    const {uuid,id}=new T.Material(),other=Object.create(material,{uuid:{value:uuid,enumerable:true},id:{value:id},_listeners:{value:undefined,writable:true,enumerable:true}});
    for(const key in changes)Object.defineProperty(other,key,{value:changes[key],writable:true,enumerable:true,configurable:true});
    return other;
  }

  // A mesh with one material per face group costs one draw per group. When every group
  // uses a plain material, each group can leave as its own small geometry and be baked
  // with everything else that shares that material.
  function splittable(mesh){
    const {material,geometry}=mesh;
    if(!Array.isArray(material)||mesh.isInstancedMesh||!plainMesh(mesh)||!geometry.groups.length) return false;
    for(const group of geometry.groups) if(!plainMaterial(material[group.materialIndex])) return false;
    return true;
  }
  function slice(geometry,group){
    const total=geometry.index?geometry.index.count:geometry.attributes.position.count;
    const start=group.start,end=Math.min(total,start+group.count);
    const part=new T.BufferGeometry();
    const order=[],slot=new Map();
    for(let i=start;i<end;i++){
      const vertex=geometry.index?geometry.index.array[i]:i;
      if(!slot.has(vertex)){slot.set(vertex,order.length);order.push(vertex);}
    }
    for(const [name,source] of Object.entries(geometry.attributes)){
      const size=source.itemSize,values=new source.array.constructor(order.length*size);
      order.forEach((vertex,index)=>{for(let k=0;k<size;k++) values[index*size+k]=source.array[vertex*size+k];});
      part.setAttribute(name,new T.BufferAttribute(values,size,source.normalized));
    }
    if(geometry.index){
      const indices=new (order.length>65535?Uint32Array:Uint16Array)(end-start);
      for(let i=start;i<end;i++) indices[i-start]=slot.get(geometry.index.array[i]);
      part.setIndex(new T.BufferAttribute(indices,1));
    }
    return part;
  }

  // Largest edge of a part's bounding box in model metres. Parts are grouped by
  // this so the map can skip the ones that are far smaller than a pixel.
  const classes=[.6,1.2,2.5,5,10];
  const smallBatch=3000,fewTriangles=600;
  const extent=new T.Vector3();
  function span(geometry,matrix){
    if(!geometry.boundingBox) geometry.computeBoundingBox();
    geometry.boundingBox.getSize(extent);
    const [x,y,z]=axes(matrix);
    return Math.max(extent.x*Math.sqrt(x),extent.y*Math.sqrt(y),extent.z*Math.sqrt(z));
  }
  function featureSize(node,local){
    if(!node.isInstancedMesh) return span(node.geometry,local);
    let size=0;
    for(let i=0;i<node.count;i++){
      node.getMatrixAt(i,scratch);
      size=Math.max(size,span(node.geometry,scratch.premultiply(local)));
    }
    return size;
  }
  const sizeClass=size=>{let i=0;while(i<classes.length&&size>=classes[i])i++;return i;};

  // Bare paint reads no picture, so its geometry need not say where one would lie.
  const pictured=new WeakMap();
  function bare(material){
    if(!pictured.has(material))pictured.set(material,!known(material)||material.defines&&"USE_UV" in material.defines||Object.keys(material).some(key=>material[key]?.isTexture&&key!=="envMap"&&!key.startsWith("weather")));
    return !pictured.get(material);
  }
  function signature(geometry,material){
    const parts=[],plain=material&&bare(material);
    for(const name of Object.keys(geometry.attributes).sort()){
      const attribute=geometry.attributes[name];
      if(plain&&/^uv\d*$/.test(name))continue;
      if(attribute.isInterleavedBufferAttribute||name==="tangent") return null;
      parts.push(`${name}:${attribute.itemSize}:${attribute.normalized?1:0}:${attribute.array.constructor.name}`);
    }
    return parts.join("|");
  }

  function bake(entries){
    let material=entries[0].material;
    const first=entries[0].mesh.geometry,mixed=entries.some(entry=>entry.material!==material&&!entry.material.color.equals(material.color));
    const varied=isPaint(material)&&entries.some(entry=>entry.material.roughness!==material.roughness||entry.material.metalness!==material.metalness);
    const plain=bare(material),names=Object.keys(first.attributes).filter(name=>!plain||!/^uv\d*$/.test(name));
    const indexed=entries.some(({mesh})=>mesh.geometry.index);
    let vertices=0,indices=0;
    for(const {mesh} of entries){
      vertices+=mesh.geometry.attributes.position.count;
      indices+=(mesh.geometry.index??mesh.geometry.attributes.position).count;
    }
    const merged=new T.BufferGeometry();
    const targets={};
    for(const name of names){
      const source=first.attributes[name];
      targets[name]=new source.array.constructor(vertices*source.itemSize);
    }
    const tint=mixed?new Float32Array(vertices*3):null,tinted=mixed&&material.vertexColors&&first.attributes.color;
    const finish=varied?new Float32Array(vertices*2):null;
    const index=indexed?new (vertices>65535?Uint32Array:Uint16Array)(indices):null;
    const normalMatrix=new T.Matrix3();
    let vertexOffset=0,indexOffset=0;
    for(const entry of entries){
      const {mesh,matrix}=entry,geometry=mesh.geometry,count=geometry.attributes.position.count;
      for(const name of names){
        const source=geometry.attributes[name],size=source.itemSize,target=targets[name];
        target.set(source.array.subarray(0,count*size),vertexOffset*size);
        if(name==="position"){
          // Written out, as a district has a million of these; Vector3 does the same sums in the same order.
          const e=matrix.elements;
          for(let i=vertexOffset*3,end=i+count*3;i<end;i+=3){
            const x=target[i],y=target[i+1],z=target[i+2],w=1/(e[3]*x+e[7]*y+e[11]*z+e[15]);
            target[i]=(e[0]*x+e[4]*y+e[8]*z+e[12])*w;target[i+1]=(e[1]*x+e[5]*y+e[9]*z+e[13])*w;target[i+2]=(e[2]*x+e[6]*y+e[10]*z+e[14])*w;
          }
        } else if(name==="normal"){
          normalMatrix.getNormalMatrix(matrix);
          const e=normalMatrix.elements;
          for(let i=vertexOffset*3,end=i+count*3;i<end;i+=3){
            const x=target[i],y=target[i+1],z=target[i+2],nx=e[0]*x+e[3]*y+e[6]*z,ny=e[1]*x+e[4]*y+e[7]*z,nz=e[2]*x+e[5]*y+e[8]*z,one=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
            target[i]=nx*one;target[i+1]=ny*one;target[i+2]=nz*one;
          }
        }
      }
      if(finish)for(let i=0,at=vertexOffset*2;i<count;i++,at+=2){finish[at]=entry.material.roughness;finish[at+1]=entry.material.metalness;}
      if(tint){
        const {r,g,b:blue}=entry.material.color,worn=tinted&&geometry.attributes.color;
        for(let i=0,at=vertexOffset*3;i<count;i++,at+=3){
          tint[at]=worn?r*worn.getX(i):r;tint[at+1]=worn?g*worn.getY(i):g;tint[at+2]=worn?blue*worn.getZ(i):blue;
        }
      }
      if(indexed){
        const source=geometry.index?.array,length=source?.length??count;
        for(let i=0;i<length;i++) index[indexOffset+i]=(source?source[i]:i)+vertexOffset;
        indexOffset+=length;
      }
      vertexOffset+=count;
    }
    for(const name of names){
      const source=first.attributes[name];
      merged.setAttribute(name,new T.BufferAttribute(targets[name],source.itemSize,source.normalized));
    }
    if(tint){
      merged.setAttribute("color",new T.BufferAttribute(tint,3));
    }
    if(finish)merged.setAttribute("hkFinish",new T.BufferAttribute(finish,2));
    if(tint||finish){
      const {onBeforeCompile:under}=material,key="hk-paint|"+(Object.hasOwn(material,"customProgramCacheKey")?material.customProgramCacheKey():"");
      material=twin(material,{...tint&&{color:white,vertexColors:true},...finish&&{roughness:1,metalness:1,
        onBeforeCompile(shader,renderer){under.call(this,shader,renderer);paint(shader);},customProgramCacheKey:()=>key}});
    }
    if(index) merged.setIndex(new T.BufferAttribute(index,1));
    return new T.Mesh(merged,material);
  }

  // What three.js would work out anew for every draw, every frame, is settled here once, with the same picture:
  //   - a material worn by single and by instanced meshes is two programs, and each change between them a search for
  //     the right one, so each kind of mesh wears its own twin;
  //   - panes seen from both sides are drawn back first, then front, by changing their material in between. They wear
  //     two materials instead, one for each side. A pane whose faces all look one way needs that no more than a
  //     sheet of paper does: whatever line of sight goes through it meets only fronts or only backs;
  //   - where the numbers of a mesh lie on the card is remembered for each geometry. Two instanced meshes with one
  //     geometry would write it down again for every draw, so each has a description of its own.
  const taken=new WeakMap();
  // A second description of the same numbers, which are kept only once.
  function again(geometry){
    const other=new T.BufferGeometry();
    other.setIndex(geometry.index);for(const name in geometry.attributes)other.setAttribute(name,geometry.attributes[name]);
    if(!geometry.boundingSphere)geometry.computeBoundingSphere();
    other.boundingSphere=geometry.boundingSphere;other.boundingBox=geometry.boundingBox;other.drawRange=geometry.drawRange;
    for(const {start,count,materialIndex} of geometry.groups)other.addGroup(start,count,materialIndex);
    Object.assign(other.userData,geometry.userData);
    return other;
  }
  function oneWay(mesh){
    const {position}=mesh.geometry.attributes,{index}=mesh.geometry,n=(index??position).count,first=new T.Vector3();
    const corner=(to,i)=>to.fromBufferAttribute(position,index?index.getX(i):i);
    // The way a triangle looks, as the copy `at` stands; false once two differ.
    const agrees=(i,at)=>{
      corner(a,i);corner(b,i+1);corner(c,i+2);if(at){a.applyMatrix4(at);b.applyMatrix4(at);c.applyMatrix4(at);}
      const size=Math.max(b.sub(a).lengthSq(),c.sub(a).lengthSq());b.cross(c);
      if(b.lengthSq()<1e-12*size*size)return true;
      b.normalize();if(!first.lengthSq())first.copy(b);
      return b.dot(first)>.999999;
    };
    if(!mesh.isInstancedMesh){for(let i=0;i<n;i+=3)if(!agrees(i))return false;return true;}
    if(mesh.count*n>3000)return false;
    for(let k=0;k<mesh.count;k++){mesh.getMatrixAt(k,scratch);for(let i=0;i<n;i+=3)if(!agrees(i,scratch))return false;}
    return true;
  }
  const closet=new WeakMap(),worn=new WeakMap(),halves=new WeakMap();
  const of=mesh=>{const own=worn.get(mesh);return own&&own.as===mesh.material?own.material:mesh.material;};
  function dress(mesh,material=of(mesh)){
    const {geometry}=mesh;
    if(!material?.isMaterial||!geometry?.attributes?.position){mesh.material=material;return;}
    const both=material.transparent&&material.side===T.DoubleSide&&!material.forceSinglePass&&!(material.transmission>0)&&!geometry.isInstancedBufferGeometry&&!Object.keys(geometry.morphAttributes).length;
    const flat=both&&oneWay(mesh),pane=both&&!flat;
    const kind=(mesh.isInstancedMesh?1:0)+(mesh.instanceColor?2:0)+(geometry.attributes.color?.itemSize===4?4:0)+(geometry.attributes.tangent?8:0)+(pane?16:0)+(flat?32:0);
    if(!closet.has(material))closet.set(material,new Map());
    const kinds=closet.get(material);
    if(!kinds.has(kind))kinds.set(kind,pane?[twin(material,{side:T.BackSide}),twin(material,{side:T.FrontSide})]:flat?twin(material,{forceSinglePass:true}):kinds.size?twin(material,{}):material);
    mesh.material=kinds.get(kind);worn.set(mesh,{material,as:mesh.material});
    if(pane&&!geometry.userData.halves){
      // Both sides are all of the geometry.
      if(!halves.has(geometry)){
        const twice=again(geometry);twice.clearGroups();
        twice.addGroup(0,Infinity,0);twice.addGroup(0,Infinity,1);twice.userData.halves=true;halves.set(geometry,twice);
      }
      mesh.geometry=halves.get(geometry);
    }
    if(!mesh.isInstancedMesh||geometry.isInstancedBufferGeometry||Object.keys(geometry.morphAttributes).length)return;
    const user=taken.get(mesh.geometry);
    if(user&&user!==mesh)mesh.geometry=again(mesh.geometry);
    taken.set(mesh.geometry,mesh);
  }
  window.HK_WEAR={dress,of,all(model){model.traverse(mesh=>{if(mesh.isMesh)dress(mesh);});}};

  // The copies of an instanced mesh, largest first, with the size of each: seen from afar app.js draws only as many as
  // are large enough to see. In one draw there may be one long rail and a thousand bolts.
  function bySize(mesh,local){
    const n=mesh.count,{instanceMatrix:places,instanceColor:colours}=mesh,sizes=new Float32Array(n);
    if(!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere();
    if(!mesh.geometry.boundingBox)mesh.geometry.computeBoundingBox();
    // Written out on the arrays: a map holds a hundred thousand copies.
    const {center,radius}=mesh.geometry.boundingSphere,edges=mesh.geometry.boundingBox.getSize(extent).toArray(),m=places.array,l=local.elements,low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity];
    let least=Infinity,most=0,scale=0;
    for(let i=0;i<n;i++){
      const at=i*16;let long=0;
      for(let k=0;k<3;k++){
        const x=m[at+k*4],y=m[at+k*4+1],z=m[at+k*4+2],own=x*x+y*y+z*z;if(own>scale)scale=own;
        const u=l[0]*x+l[4]*y+l[8]*z,v=l[1]*x+l[5]*y+l[9]*z,w=l[2]*x+l[6]*y+l[10]*z,edge=edges[k]*edges[k]*(u*u+v*v+w*w);if(edge>long)long=edge;
        const middle=m[at+k]*center.x+m[at+4+k]*center.y+m[at+8+k]*center.z+m[at+12+k];if(middle<low[k])low[k]=middle;if(middle>high[k])high[k]=middle;
      }
      // Read back: it is a little rounded in the array, and none may come out larger than the largest.
      sizes[i]=Math.sqrt(long);const size=sizes[i];if(size<least)least=size;if(size>most)most=size;
    }
    if(!(least<most*.8))return;      // all alike, or all shrunk to nothing: they go together (sizedParts)
    // Sorted as numbers, which is ten times as fast: how much smaller than the largest, in thousandths, then its place.
    const order=new Float64Array(n);
    for(let i=0;i<n;i++)order[i]=Math.floor((1-sizes[i]/most)*1000)*n+i;
    order.sort();for(let i=0;i<n;i++)order[i]%=n;
    // Round all the copies, before some are left out; three.js would go through every one of them again, more slowly.
    const [x,y,z]=low.map((v,k)=>(v+high[k])/2);
    mesh.boundingSphere=new T.Sphere(new T.Vector3(x,y,z),Math.hypot(high[0]-x,high[1]-y,high[2]-z)+radius*Math.sqrt(scale));
    for(const list of [places,colours])if(list){
      const {array,itemSize}=list,old=array.slice(0,n*itemSize);
      order.forEach((from,to)=>{for(let k=0;k<itemSize;k++)array[to*itemSize+k]=old[from*itemSize+k];});
      list.needsUpdate=true;
    }
    // Within a thousandth the order is as it was: each size is taken as the largest that follows.
    const sorted=mesh.userData.copySizes=Float32Array.from(order,i=>sizes[i]);
    for(let i=n-2;i>=0;i--)if(sorted[i]<sorted[i+1])sorted[i]=sorted[i+1];
  }

  // Returns the meshes that count as the building itself for picking.
  window.batchLandmarkForMap=(model,isScenery)=>{
    model.updateMatrixWorld(true);
    const toLocal=new T.Matrix4().copy(model.matrixWorld).invert();
    const shared=new Map();
    const pickable=[];
    const sized=[];
    const keep=(mesh,size)=>{sized.push({mesh,size});},alive=new Set();
    const split=[];

    function visit(node,scenery,ordered){
      if(!node.visible) return;
      scenery||=isScenery(node.name);
      if(node.isGroup&&(node.renderOrder!==0||node.userData.liveTransform)) ordered=true;
      if(node.isMesh){
        if(!ordered&&batchable(node)){
          const local=new T.Matrix4().multiplyMatrices(toLocal,node.matrixWorld);
          const flipped=node.matrixWorld.determinant()<0;
          let eligible;
          if(node.isInstancedMesh){
            eligible=conformal(local);
            if(!eligible){
              eligible=true;
              for(let i=0;i<node.count&&eligible;i++){
                node.getMatrixAt(i,scratch);
                eligible=unsheared(scratch)&&unsheared(scratch.premultiply(local));
              }
            }
          } else eligible=true;
          if(eligible){
            const tinted=Boolean(node.isInstancedMesh&&node.instanceColor);
            const size=featureSize(node,local),tier=sizeClass(size);
            const key=[node.geometry.id,node.material.id,node.renderOrder,scenery?1:0,flipped?1:0,tier].join("_");
            let group=shared.get(key);
            if(!group) shared.set(key,group={geometry:node.geometry,material:node.material,
              renderOrder:node.renderOrder,scenery,flipped,tier,entries:[],tinted:false});
            group.tinted||=tinted;
            group.entries.push({mesh:node,matrix:local,size});
            return;
          }
        }
        if(!ordered&&splittable(node)&&signature(node.geometry)){
          split.push({node,scenery});
          return;
        }
        if(!scenery) pickable.push(node);
        if(ordered)alive.add(node);
        if(!node.children.length&&node.layers.mask===1&&node.geometry?.attributes?.position&&!node.isSkinnedMesh)
          keep(node,featureSize(node,new T.Matrix4().multiplyMatrices(toLocal,node.matrixWorld)));
      }
      for(const child of node.children) visit(child,scenery,ordered);
    }
    for(const child of model.children) visit(child,isScenery(model.name),false);

    let mirrored;
    function place(mesh,group,entries){
      keep(mesh,entries.reduce((most,entry)=>Math.max(most,entry.size),0));
      mesh.renderOrder=group.renderOrder;
      mesh.matrixAutoUpdate=false;
      if(group.flipped){
        if(!mirrored){
          mirrored=new T.Object3D();
          mirrored.scale.set(-1,1,1);
          model.add(mirrored);
        }
        mirrored.add(mesh);
      } else model.add(mesh);
      if(!group.scenery) pickable.push(mesh);
    }
    const singles=new Map(),looks=new Map(),facade=model.userData.facade;
    // The glazing is changed by name as the view comes nearer (boc-map-lod.js), so it keeps its own.
    const glazing=new Set(Object.values(facade?.surfaces??facade??{}).filter(material=>material?.isMaterial));
    for(const material of glazing)looks.set(material,"#"+material.uuid);
    const lookOf=material=>{if(!looks.has(material))looks.set(material,look(material));return looks.get(material);};

    const pool=(group,layout,entry)=>{
      const keyFor=tier=>[lookOf(group.material),group.renderOrder,group.scenery?1:0,group.flipped?1:0,tier,layout].join("_"),key=keyFor(group.tier);
      entry.material=group.material;
      let single=singles.get(key);
      if(!single) singles.set(key,single={...group,keyFor,entries:[]});
      single.entries.push(entry);
    };
    for(const {node,scenery} of split){
      const local=new T.Matrix4().multiplyMatrices(toLocal,node.matrixWorld);
      const flipped=node.matrixWorld.determinant()<0;
      if(flipped) local.premultiply(mirror);
      for(const part of node.geometry.groups){
        const geometry=slice(node.geometry,part),layout=signature(geometry,node.material[part.materialIndex]);
        const size=span(geometry,local);
        // Stands in for a mesh: bake() and place() only read its geometry.
        const piece={geometry,isInstancedMesh:false,removeFromParent(){}};
        pool({material:node.material[part.materialIndex],renderOrder:node.renderOrder,scenery,flipped,tier:sizeClass(size)},layout,{mesh:piece,matrix:local,size,piece:true});
      }
      node.removeFromParent();
    }
    for(const group of shared.values()){
      const {entries}=group;
      if(group.flipped) for(const entry of entries) entry.matrix.premultiply(mirror);
      // A handful of small copies costs less as plain triangles than as its own draw.
      const layout=!group.tinted&&signature(group.geometry,group.material);
      let vertices=0;
      for(const {mesh} of entries) vertices+=group.geometry.attributes.position.count*(mesh.isInstancedMesh?mesh.count:1);
      if(layout&&vertices<=smallBatch&&(entries.length>1||entries[0].mesh.isInstancedMesh)){
        for(const {mesh,matrix,size} of entries){
          if(!mesh.isInstancedMesh){pool(group,layout,{mesh,matrix,size});continue;}
          for(let i=0;i<mesh.count;i++){
            mesh.getMatrixAt(i,scratch);
            pool(group,layout,{mesh,matrix:scratch.clone().premultiply(matrix),size});
          }
        }
        continue;
      }
      if(entries.length===1){
        const {mesh,matrix,size}=entries[0];
        if(mesh.isInstancedMesh){
          keep(mesh,size);
          if(!group.scenery) pickable.push(mesh);
          continue;
        }
        const layout=signature(mesh.geometry,group.material);
        if(!layout){
          keep(mesh,size);
          if(!group.scenery) pickable.push(mesh);
          continue;
        }
        pool(group,layout,{mesh,matrix,size});
        continue;
      }
      // A plain mesh may only join an instanced draw when its transform has no shear.
      const instanced=[],rest=[];
      for(const entry of entries){
        if(entry.mesh.isInstancedMesh||unsheared(entry.matrix)) instanced.push(entry);
        else rest.push(entry);
      }
      for(const {mesh,size} of rest){keep(mesh,size);if(!group.scenery) pickable.push(mesh);}
      if(instanced.length<2){
        for(const {mesh,size} of instanced){keep(mesh,size);if(!group.scenery) pickable.push(mesh);}
        continue;
      }
      let count=0;
      for(const {mesh} of instanced) count+=mesh.isInstancedMesh?mesh.count:1;
      const batch=new T.InstancedMesh(group.geometry,group.material,count);
      let cursor=0;
      for(const {mesh,matrix} of instanced){
        if(mesh.isInstancedMesh){
          for(let i=0;i<mesh.count;i++){
            mesh.getMatrixAt(i,scratch);
            batch.setMatrixAt(cursor,scratch.premultiply(matrix));
            if(group.tinted){
              if(mesh.instanceColor) mesh.getColorAt(i,colour); else colour.copy(white);
              batch.setColorAt(cursor,colour);
            }
            cursor++;
          }
        } else {
          batch.setMatrixAt(cursor,matrix);
          if(group.tinted) batch.setColorAt(cursor,white);
          cursor++;
        }
        mesh.removeFromParent();
      }
      batch.instanceMatrix.needsUpdate=true;
      if(batch.instanceColor) batch.instanceColor.needsUpdate=true;
      place(batch,group,instanced);
    }

    // A batch of few triangles costs more as a draw of its own than drawn along with the next size up.
    const triangles=single=>single.entries.reduce((sum,{mesh})=>sum+(mesh.geometry.index??mesh.geometry.attributes.position).count/3,0);
    for(const [key,single] of [...singles].sort((x,y)=>x[1].tier-y[1].tier)){
      const larger=single.tier<classes.length&&singles.get(single.keyFor(single.tier+1));
      if(!larger||triangles(single)>fewTriangles)continue;
      larger.entries.push(...single.entries);singles.delete(key);
    }
    for(const single of singles.values()){
      if(single.entries.length<2&&!single.entries[0].piece){
        keep(single.entries[0].mesh,single.entries[0].size);
        if(!single.scenery) pickable.push(single.entries[0].mesh);
        continue;
      }
      // In the order they would be drawn in one by one, which decides between faces that lie in one plane.
      single.entries.sort((a,b)=>a.material.id-b.material.id);
      const baked=bake(single.entries);
      for(const {mesh} of single.entries) mesh.removeFromParent();
      place(baked,single,single.entries);
    }
    window.HK_WEAR.all(model);
    model.updateMatrixWorld(true);
    for(const {mesh} of sized)
      if(mesh.isInstancedMesh&&mesh.count>8&&!alive.has(mesh)&&![].concat(mesh.material).some(material=>material.transparent))bySize(mesh,new T.Matrix4().multiplyMatrices(toLocal,mesh.matrixWorld));
    // Smallest first, so a single cursor can hide and restore parts as the view changes.
    model.userData.sizedParts=sized.sort((a,b)=>a.size-b.size);
    return pickable;
  };
})();
