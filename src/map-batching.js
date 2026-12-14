// Draw-call batching for the map layer.
//
// Landmark generators emit thousands of small meshes. On the map nothing in a
// landmark moves after it is built, so meshes that share a material can be drawn
// together without changing a single pixel:
//   1. meshes sharing geometry and material become one InstancedMesh,
//   2. remaining one-off meshes sharing a material are baked into one geometry.
// Anything whose look depends on draw order or on its own model matrix
// (transparent or custom-shader materials, render hooks, sheared transforms)
// is left exactly where the generator put it.
// Batches are also split by part size, and each model lists them smallest first
// in userData.sizedParts, so the map can skip parts far below one pixel.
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
  const smallBatch=3000;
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

  function signature(geometry){
    const parts=[geometry.index?"i":"n"];
    for(const name of Object.keys(geometry.attributes).sort()){
      const attribute=geometry.attributes[name];
      if(attribute.isInterleavedBufferAttribute||name==="tangent") return null;
      parts.push(`${name}:${attribute.itemSize}:${attribute.normalized?1:0}:${attribute.array.constructor.name}`);
    }
    return parts.join("|");
  }

  function bake(entries,material){
    const first=entries[0].mesh.geometry;
    const names=Object.keys(first.attributes);
    const indexed=Boolean(first.index);
    let vertices=0,indices=0;
    for(const {mesh} of entries){
      vertices+=mesh.geometry.attributes.position.count;
      if(indexed) indices+=mesh.geometry.index.count;
    }
    const merged=new T.BufferGeometry();
    const targets={};
    for(const name of names){
      const source=first.attributes[name];
      targets[name]=new source.array.constructor(vertices*source.itemSize);
    }
    const index=indexed?new (vertices>65535?Uint32Array:Uint16Array)(indices):null;
    const normalMatrix=new T.Matrix3();
    let vertexOffset=0,indexOffset=0;
    for(const {mesh,matrix} of entries){
      const geometry=mesh.geometry,count=geometry.attributes.position.count;
      for(const name of names){
        const source=geometry.attributes[name],size=source.itemSize,target=targets[name];
        target.set(source.array.subarray(0,count*size),vertexOffset*size);
        if(name==="position"){
          for(let i=0;i<count;i++){
            a.fromArray(target,(vertexOffset+i)*3).applyMatrix4(matrix).toArray(target,(vertexOffset+i)*3);
          }
        } else if(name==="normal"){
          normalMatrix.getNormalMatrix(matrix);
          for(let i=0;i<count;i++){
            a.fromArray(target,(vertexOffset+i)*3).applyMatrix3(normalMatrix).normalize().toArray(target,(vertexOffset+i)*3);
          }
        }
      }
      if(indexed){
        const source=geometry.index.array;
        for(let i=0;i<source.length;i++) index[indexOffset+i]=source[i]+vertexOffset;
        indexOffset+=source.length;
      }
      vertexOffset+=count;
    }
    for(const name of names){
      const source=first.attributes[name];
      merged.setAttribute(name,new T.BufferAttribute(targets[name],source.itemSize,source.normalized));
    }
    if(index) merged.setIndex(new T.BufferAttribute(index,1));
    return new T.Mesh(merged,material);
  }

  // Returns the meshes that count as the building itself for picking.
  window.batchLandmarkForMap=(model,isScenery)=>{
    model.updateMatrixWorld(true);
    const toLocal=new T.Matrix4().copy(model.matrixWorld).invert();
    const shared=new Map();
    const pickable=[];
    const sized=[];
    const keep=(mesh,size)=>{sized.push({mesh,size});};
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
    const singles=new Map();

    const pool=(group,layout,entry)=>{
      const key=[group.material.id,group.renderOrder,group.scenery?1:0,group.flipped?1:0,group.tier,layout].join("_");
      let single=singles.get(key);
      if(!single) singles.set(key,single={...group,entries:[]});
      single.entries.push(entry);
    };
    for(const {node,scenery} of split){
      const local=new T.Matrix4().multiplyMatrices(toLocal,node.matrixWorld);
      const flipped=node.matrixWorld.determinant()<0;
      if(flipped) local.premultiply(mirror);
      for(const part of node.geometry.groups){
        const geometry=slice(node.geometry,part),layout=signature(geometry);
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
      const layout=!group.tinted&&signature(group.geometry);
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
        const layout=signature(mesh.geometry);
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

    for(const single of singles.values()){
      if(single.entries.length<2&&!single.entries[0].piece){
        keep(single.entries[0].mesh,single.entries[0].size);
        if(!single.scenery) pickable.push(single.entries[0].mesh);
        continue;
      }
      const baked=bake(single.entries,single.material);
      for(const {mesh} of single.entries) mesh.removeFromParent();
      place(baked,single,single.entries);
    }
    model.updateMatrixWorld(true);
    // Smallest first, so a single cursor can hide and restore parts as the view changes.
    model.userData.sizedParts=sized.sort((a,b)=>a.size-b.size);
    return pickable;
  };
})();
