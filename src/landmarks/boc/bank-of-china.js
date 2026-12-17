// Bank of China Tower, Central. Local -Z is the lower, harbour-side street.
// The structural tiers are inferred from PCF's axonometric and elevations.
window.buildBankOfChina=function(detail){
  const T=window.THREE,map=detail==="map",root=new T.Group(),pi=Math.PI;
  const exterior=detail==="mapExterior";
  let seed=198905;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const g=(name,parent=root)=>{const o=new T.Group();o.name=name;parent.add(o);return o;};
  const m=window.makeBocMaterials(T,map,random,exterior);
  const unit=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,map?6:exterior?10:16);
  const batches=new Map(),tmp=new T.Object3D(),up=v(0,1,0),q=new T.Quaternion();
  function add(p,geo,mat,pos,scale,rot=q){
    const key=[p.id,geo.id,mat.id].join("/");
    if(!batches.has(key))batches.set(key,{p,geo,mat,ms:[]});
    tmp.position.copy(pos);tmp.scale.copy(scale);tmp.quaternion.copy(rot);tmp.updateMatrix();
    batches.get(key).ms.push(tmp.matrix.clone());
  }
  const box=(p,mat,w,h,d,x,y,z,rot)=>add(p,unit,mat,v(x,y,z),v(w,h,d),rot);
  const cyl=(p,mat,r,h,x,y,z)=>add(p,rod,mat,v(x,y,z),v(r,h,r));
  function bar(p,mat,a,b,w,d=w,n=null,round=false){
    const axis=b.clone().sub(a),len=axis.length();
    if(len<.0001)return;
    axis.normalize();
    const rot=new T.Quaternion();
    if(n)rot.setFromRotationMatrix(new T.Matrix4().makeBasis(axis.clone().cross(n).normalize(),axis,n));
    else rot.setFromUnitVectors(up,axis);
    add(p,round?rod:unit,mat,a.clone().lerp(b,.5),v(w,len,d),rot);
  }
  function mesh(p,geo,mat,name){
    const node=new T.Mesh(geo,mat);node.name=name||"";
    node.castShadow=node.receiveShadow=!map&&!mat.transparent&&!mat.isMeshBasicMaterial;
    p.add(node);return node;
  }
  function panel(p,mat,pts,uv,name){
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pts.flatMap(o=>o.toArray()),3));
    geo.setIndex(pts.length===4?[0,1,2,0,2,3]:[0,1,2]);
    geo.setAttribute("uv",new T.Float32BufferAttribute(uv??[0,0,0,1,1,1,1,0].slice(0,2*pts.length),2));
    geo.computeVertexNormals();return mesh(p,geo,mat,name);
  }
  const tier=52.5,base=26.25,half=26,center=v();
  const corners=[v(-half,0,-half),v(half,0,-half),v(half,0,half),v(-half,0,half)];
  const tops=[1,3,5,2].map(k=>base+tier*k);
  const shafts=[],infill=[];
  function curtain(p,a,b,ha,hb,other){
    const main=other===undefined,L=a.distanceTo(b);
    const n=v(b.z-a.z,0,a.x-b.x).normalize();
    const point=(u,h,d=0)=>a.clone().lerp(b,u).setY(h).addScaledVector(n,d);
    const high=u=>ha+(hb-ha)*u;
    const low=u=>main?base:Math.min(high(u),other(u));
    const offset=(A,x)=>A.clone().addScaledVector(n,x);
    function sheet(parent,bottom,top,depth,name){
      const y=[bottom(0),top(0),top(1),bottom(1)];
      if(y[1]-y[0]<.001&&y[2]-y[3]<.001)return;
      panel(parent,m.glass,y.map((h,i)=>point(i<2?0:1,h,depth)),
        y.flatMap((h,i)=>[i<2?0:L/52,(h-base)/tier]),name);
    }
    if(!main&&!map&&!exterior){
      // Concealed faces exist only while separating. No coplanar double rendering.
      const back=g("split_face",p);back.visible=false;infill.push(back);
      sheet(back,()=>base,low,-.045,"inner_glazing");
      for(let y=base;y<low(.5)-1;y+=tier){
        const u=ha>hb?1:0;
        bar(back,m.metal,point(u,y,.08),point(1-u,y+tier/2,.08),.98,.18,n);
        if(y+tier<=low(u)+.1)bar(back,m.metal,point(1-u,y+tier/2,.08),point(u,y+tier,.08),.98,.18,n);
      }
      bar(back,m.metal,point(0,base,.04),point(0,low(0),.04),1,.25,n);
      bar(back,m.metal,point(1,base,.04),point(1,low(1),.04),1,.25,n);
    }
    if(low(.5)>=high(.5))return;
    sheet(p,low,high,0,"curtain_wall");
    if(!map){
      const divisions=main?36:26;
      for(let j=1;j<divisions;j++){
        const u=j/divisions;
        bar(p,m.mullion,point(u,low(u),.045),point(u,high(u),.045),.057,.105,n);
      }
      for(let j=1;j<5.51*39;j++){
        const y=base+j*tier/39;
        if(y>=Math.max(ha,hb)||y<=Math.min(low(0),low(1)))continue;
        let s=0,e=1;
        if(high(0)<y)s=(y-ha)/(hb-ha);
        if(high(1)<y)e=(y-ha)/(hb-ha);
        if(low(0)>y)s=(y-low(0))/(low(1)-low(0));
        if(low(1)>y)e=(y-low(0))/(low(1)-low(0));
        if(e>s)bar(p,m.mullion,point(s,y,.04),point(e,y,.04),j%3?.052:.095,.086,n);
      }
    }
    // Silver covers, folded returns, twin edge gaskets and a recessed joint.
    function cover(u,y,t,h,w,edge=false){
      const A=point(u,y),B=point(t,h),dir=B.clone().sub(A).normalize();
      const across=dir.clone().cross(n);
      bar(p,m.frames,offset(A,.22),offset(B,.22),w,.38,n);
      if(map)return;
      const rib=(shift,z,width,d,mat)=>{
        const delta=across.clone().multiplyScalar(shift).addScaledVector(n,z);
        bar(p,mat,A.clone().add(delta),B.clone().add(delta),width,d,n);
      };
      rib(0,.42,.043,.026,m.seam);
      for(const side of [-1,1]){
        rib(side*(w/2-.094),.417,.041,.028,m.mullion);
        rib(side*(w/2-.028),.414,.052,.056,m.neon);
        rib(side*(w/2+.028),.12,.07,.21,m.seam);
      }
      if(edge)return;
      const distance=A.distanceTo(B);
      for(let k=1;k<Math.round(distance/3.1);k++){
        const mid=offset(A.clone().lerp(B,k/Math.round(distance/3.1)),.416);
        bar(p,m.mullion,mid.clone().addScaledVector(across,-w*.455),mid.clone().addScaledVector(across,w*.455),.018,.014,n);
      }
    }
    if(!main)cover(0,low(0),1,low(1),1.05,true);
    for(const u of [0,1])cover(u,low(u),u,high(u),main?2.1:1.24,true);
    cover(0,ha,1,hb,1.13,true);
    if(main){
      for(let y=base;y<ha-.1;y+=tier){
        cover(0,y,1,y+tier,1.34);
        cover(1,y,0,y+tier,1.34);
        if(!map){
          // The crossing has a single flush cover. Stop the side seals at it.
          const mid=y+tier*.5;
          const diamond=(h,d)=>[point(.5-h/L,mid,d),point(.5,mid+h*tier/L,d),point(.5+h/L,mid,d),point(.5,mid-h*tier/L,d)];
          panel(p,m.frames,diamond(.953,.451),null,"brace_crossing");
          const pts=diamond(.93,.459);
          for(let j=0;j<4;j++){
            const end=pts[j].clone().lerp(pts[(j+1)%4],.5);
            bar(p,m.seam,point(.5,mid,.459),end,.042,.012,n);
          }
        }
        if(!map&&y>base){
          bar(p,m.black,point(.328,y,.12),point(.672,y,.12),.89,.20,n);
          for(let i=-2;i<=2;i++)bar(p,m.mullion,point(.328,y+i*.155,.24),point(.672,y+i*.155,.24),.036,.05,n);
        }
      }
    }else{
      const c=ha>hb?0:1,r=1-c;
      for(let y=low(r);y<high(r)-.1;y+=tier){
        cover(c,y+tier/2,r,y+tier,1.17);
        if(y+tier<high(r)-1)cover(r,y+tier,c,y+tier*1.5,1.17);
      }
    }
  }
  function skylight(p,a,b,h){
    const A=a.clone().setY(h),B=b.clone().setY(h),C=v(0,h+tier/2,0);
    const normal=C.clone().sub(A).cross(B.clone().sub(A)).normalize();
    const at=(u,t,lift=0)=>A.clone().lerp(B,u).lerp(C,t).addScaledVector(normal,lift);
    panel(p,m.roof,[A,C,B],[0,0,.5,.7,1,0],"sloping_glass");
    if(map)return;
    for(let j=1;j<26;j++){
      const t=j/26;
      bar(p,m.metal,at(0,t,.09),at(1,t,.09),.087,.13,normal);
    }
    for(let j=1;j<36;j++){
      const u=j/36,t=Math.min(u,1-u)*2;
      bar(p,m.metal,at(u,0,.12),at(u<.5?0:1,t,.12),j%3?.075:.145,.16,normal);
    }
    for(let side=0;side<=1;side++)bar(p,m.frames,at(side,0,.19),at(side,1,.19),.89,.31,normal);
    bar(p,m.metal,at(0,0,.18),at(1,0,.18),.84,.44,normal);
  }
  const names=["north","east","south","west"];
  for(let i=0;i<4;i++){
    const a=corners[i],b=corners[(i+1)%4],h=tops[i],p=g(names[i]+"_shaft");
    shafts.push({p,dir:a.clone().add(b).normalize()});
    curtain(p,a,b,h,h);
    curtain(p,b,center,h,h+tier/2,u=>tops[(i+1)%4]+u*tier/2);
    curtain(p,center,a,h+tier/2,h,u=>tops[(i+3)%4]+(1-u)*tier/2);
    skylight(p,a,b,h);
  }
  const crown=g("twin_masts",shafts[2].p);
  const r=8.45,z=8.58;
  for(const s of [-1,1]){
    const x=s*r;
    for(const [lo,hi,radius] of [[305,318,.55],[318,341,.398],[341,359,.305],[359,367.4,.223]])
      cyl(crown,m.frames,radius,hi-lo,x,(lo+hi)/2,z);
    if(!map)for(let y=308;y<367;y+=3.3){
      cyl(crown,m.mullion,y<318?.62:y<341?.45:.34,.127,x,y,z);
      if(y<321)cyl(crown,m.metal,.097,3.3,x-s*.71,y+1.65,z);
    }
    bar(crown,m.frames,v(x,306.5,z),v(-x,323.55,z),.36,.36,null,true);
    if(!map){
      for(let i=0;i<19;i++)box(crown,m.metal,.65,.07,.091,x-s*.51,308+i*.73,z);
      const beacon=new T.MeshBasicMaterial({color:0xff6642});
      cyl(crown,beacon,.25,.33,x,367.22,z);
    }
  }
  for(const y of [306.5,323.55])bar(crown,m.frames,v(-r,y,z),v(r,y,z),.412,.412,null,true);
  if(!map){
    for(const x of [-7.7,7.7])box(crown,m.metal,2.43,.21,1.68,x,307.17,z);
    for(let j=0;j<8;j++)box(crown,m.mullion,12-j*1.5,.20,.42,0,307+j,7.5-j);
  }
  window.buildBocPodium({T,map,exterior,m,g,v,box,cyl,bar,mesh,panel,add,random});
  for(const {p,geo,mat,ms} of batches.values()){
    const node=new T.InstancedMesh(geo,mat,ms.length);
    ms.forEach((matrix,i)=>node.setMatrixAt(i,matrix));
    node.castShadow=node.receiveShadow=!map&&!mat.transparent&&!mat.isMeshBasicMaterial;
    p.add(node);
  }
  if(map||exterior){
    // The static map can borrow just the high-resolution surfaces at mid range.
    root.userData.facade={glass:m.glass,roof:m.roof,view:m.mapView};
    return root;
  }
  root.userData.setSeparation=value=>{
    for(const {p,dir} of shafts)p.position.copy(dir).multiplyScalar(value*42);
    for(const part of infill)part.visible=value>0;
  };
  root.userData.setPreviewView=view=>m.twilight(view==="night");
  root.userData.detailViews={
    orbit:{target:[0,180,0],theta:-2.63,phi:1.42,span:403,frameWidth:162},
    harbour:{target:[0,181,0],theta:pi,phi:1.565,span:400,frameWidth:163},
    facet:{target:[1,114,-12],theta:-2.61,phi:1.31,span:120,frameWidth:95},
    upward:{target:[0,104,-22],theta:pi,phi:2.54,distance:115,fieldOfView:53,mobile:{fieldOfView:66}},
    joint:{target:[0,52.5,-26],theta:-2.58,phi:1.46,distance:19,fieldOfView:43},
    crown:{target:[0,309,11],theta:2.24,phi:.79,span:125,frameWidth:100},
    street:{target:[0,11,-22],theta:-2.96,phi:1.707,distance:49,fieldOfView:35,mobile:{distance:74}},
    arch:{target:[-6.2,5.45,-26],theta:-2.41,phi:1.704,distance:27,fieldOfView:35,mobile:{distance:42,theta:-2.6,target:[-7.65,5.5,-26]}},
    hall:{target:[0,4.07,-6],theta:pi,phi:1.657,distance:17.16,fieldOfView:48,lightScale:[.62,.16,.14],exposure:.93},
    pool:{target:[33,4.5,5],theta:-2.92,phi:1.54,distance:22.4,fieldOfView:45,mobile:{theta:-2.91,distance:24}},
    south:{target:[0,13,23],theta:.38,phi:1.46,distance:57,fieldOfView:35,mobile:{distance:77}},
    night:{target:[0,180,0],theta:-2.45,phi:1.50,span:403,frameWidth:162,lightScale:[.16,.12,.18],exposure:1.02}
  };
  return root;
};
