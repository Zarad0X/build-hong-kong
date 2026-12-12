/* Wong Tai Sin Temple, Chuk Yuen. Local metres with X along the back
 * wall of the Main Altar and Z towards its front. OSM 264463013 for scale;
 * the Sik Sik Yuen master plan and EdUHK field photographs for the terraces. */
window.buildWongTaiSin=function buildWongTaiSin(detail){
  const T=window.THREE, map=detail==="map", root=new T.Group();
  const {lerp,clamp}=T.MathUtils, PI=Math.PI, TAU=2*PI;
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const group=(name,p=root)=>{
    const g=new T.Group();g.name=name;p.add(g);return g;
  };
  const architecture=group("wts_architecture");
  const terraces=group("wts_terraces"),planting=group("wts_planting");
  const ground=group("wts_outer_approach",terraces),garden=group("wts_good_wish_garden",terraces);
  const hall=group("wts_main_altar",architecture),forecourt=group("wts_main_courts",architecture);
  const entrance=group("wts_two_entrances",architecture),five=group("wts_five_elements",architecture);
  const support=group("wts_east_range",architecture),shrines=group("wts_west_range",architecture);
  const interior=group("wts_altar_interior");
  const facets=new Map(),instances=new Map(),dummy=new T.Object3D();
  const up=v(0,1,0),cube=new T.BoxGeometry(),column=new T.CylinderGeometry(1,1,1,map?7:16);
  const roller=new T.CylinderGeometry(1,1,1,map?4:6),stoneForm=new T.IcosahedronGeometry(1,0);
  const leafForm=new T.IcosahedronGeometry(1,1),sphere=new T.SphereGeometry(1,map?7:12,map?5:8);
  let seed=847253;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  const material=(color,roughness=.79,more={})=>new T.MeshStandardMaterial({color,roughness,...more});
  function texture(w,h,paint,repeat=false){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    paint(c.getContext("2d"),w,h);
    const image=new T.CanvasTexture(c);image.colorSpace=T.SRGBColorSpace;image.anisotropy=8;
    if(repeat)image.wrapS=image.wrapT=T.RepeatWrapping;
    return image;
  }
  function masonry(base,joint,pattern){
    return texture(512,512,(ctx,w,h)=>{
      const [sx,sy]=pattern;
      ctx.fillStyle=joint;ctx.fillRect(0,0,w,h);
      for(let j=0;j<sy;j++)for(let i=-1;i<sx;i++){
        const x=(i+(j%2)*.5)*w/sx,y=j*h/sy,d=rand()*17-8;
        ctx.fillStyle="rgb("+base.map(c=>Math.round(c+d)).join(",")+")";
        ctx.fillRect(x+1,y+1,w/sx-1.55,h/sy-1.65);
        ctx.fillStyle="#fff3da29";ctx.fillRect(x+1,y+1,w/sx-2,.69);
      }
      for(let i=0;i<5400;i++){
        ctx.fillStyle=i%3?"#2f302235":"#f8f0e244";
        const a=.28+rand()*1.25;
        ctx.fillRect(rand()*w,rand()*h,a,a);
      }
    },true);
  }
  const pavingMap=masonry([147,143,132],"#77756c",[8,8]);
  const paving=material("#e0dad0",.93,{map:pavingMap,bumpMap:pavingMap,bumpScale:.024});
  const redBricks=material("#eadacf",.91,{map:masonry([141,83,61],"#806e61",[8,16])});
  const stoneMap=masonry([163,164,154],"#878882",[3,6]);
  const granite=material("#e1dfd4",.93,{map:stoneMap,bumpMap:stoneMap,bumpScale:.035});
  const carved=material("#d3d1c6",.82),oldGranite=material("#919688",.90);
  const pinkStone=material("#b3988e",.92),slate=material("#5e6661",.85);
  const soil=material("#62634b",.99),cliff=material("#827f6b",.98),white=material("#e8e3cd",.87);
  const persimmon=material("#bd7945",.89),cream=material("#dbb76d",.88),plaster=material("#e1c492",.88);
  const lacquer=material("#8f2425",.54),darkLacquer=material("#521e23",.66),
    red=material("#a8312b",.70),edgeRed=material("#692523",.67),black=material("#201d1b",.89);
  const jade=material("#26716c",.74),marine=material("#23505c",.72),beamBlue=material("#203747",.72);
  const gold=material("#d4a452",.46,{metalness:.25}),lightGold=material("#ecd087",.51),
    tarnish=material("#5d5541",.65,{metalness:.35}),bronze=material("#363b33",.59,{metalness:.48});
  const shadowBronze=material("#292b24",.62,{metalness:.31});
  const silk=material("#b1272c",.63),rose=material("#8e2231",.73),paper=material("#dcad6d",.71);
  const amber=material("#f5b963",.52,{emissive:"#d66127",emissiveIntensity:.42});
  const greenery=["#4b6546","#526c42","#68814d","#718356","#3c5740","#5c7246"].map(c=>material(c,.92));
  const treeBark=material("#6c6050",.94);

  function inst(p,g,m,x,y,z,sx,sy,sz,orient=0){
    const id=p.id+"/"+g.id+"/"+m.id;
    if(!instances.has(id))instances.set(id,{p,g,m,poses:[]});
    dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);
    if(typeof orient==="number")dummy.rotation.set(0,orient,0);else dummy.quaternion.copy(orient);
    dummy.updateMatrix();instances.get(id).poses.push(dummy.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,a)=>inst(p,cube,m,x,y,z,w,h,d,a);
  const round=(p,m,x,y,z,r,h)=>inst(p,column,m,x,y,z,r,h,r);
  function beam(p,m,a,b,w,d=w,g=cube){
    const q=b.clone().sub(a),l=q.length();
    if(l<1e-5)return;
    const c=a.clone().lerp(b,.5);
    inst(p,g,m,c.x,c.y,c.z,w,l,d,new T.Quaternion().setFromUnitVectors(up,q.divideScalar(l)));
  }
  function face(p,m,pts,tex){
    const key=p.id+"/"+m.id;
    if(!facets.has(key))facets.set(key,{p,m,positions:[],uvs:[],indices:[]});
    const out=facets.get(key),base=out.positions.length/3;
    for(const q of pts)out.positions.push(q.x,q.y,q.z);
    out.uvs.push(...tex);
    for(let i=2;i<pts.length;i++)out.indices.push(base,base+i-1,base+i);
  }
  function quad(p,m,a,b,c,d,u=1,w=1){
    face(p,m,[a,b,c,d],[0,0,u,0,u,w,0,w]);
  }
  const rect=(l,r,n,s)=>[[l,n],[l,s],[r,s],[r,n]];
  function ellipse(x,z,rx,rz,n=40){
    return Array.from({length:n},(_,i)=>[x+rx*Math.cos(i*TAU/n),z+rz*Math.sin(i*TAU/n)]);
  }
  function surface(p,m,path,y,spacing=4){
    const poly=path.map(([x,z])=>new T.Vector2(x,-z));
    for(const tri of T.ShapeUtils.triangulateShape(poly,[])){
      const a=poly[tri[0]],b=poly[tri[1]],c=poly[tri[2]];
      if(b.clone().sub(a).cross(c.clone().sub(a))<0)tri.reverse();
      const q=tri.map(i=>poly[i]);
      face(p,m,q.map(a=>v(a.x,y,-a.y)),q.flatMap(a=>[a.x/spacing,-a.y/spacing]));
    }
  }
  function slab(p,m,path,base,y,top=m){
    surface(p,top,path,y);
    for(const [i,[x,z]] of path.entries()){
      const [a,b]=path[(i+1)%path.length];
      quad(p,m,v(x,base,z),v(a,base,b),v(a,y,b),v(x,y,z),Math.hypot(a-x,b-z)/3,(y-base)/3);
      quad(p,m,v(a,base,b),v(x,base,z),v(x,y,z),v(a,y,b),Math.hypot(a-x,b-z)/3,(y-base)/3);
    }
  }
  function mesh(p,g,m){
    const o=new T.Mesh(g,m);o.castShadow=!map&&!m.transparent;o.receiveShadow=!map;p.add(o);return o;
  }
  function local(p,x,z,angle=0){
    const c=Math.cos(angle),s=Math.sin(angle);
    return {
      p,
      point:(a,y,b)=>v(x+a*c+b*s,y,z-a*s+b*c),
      box:(m,a,y,b,w,h,d)=>box(p,m,x+a*c+b*s,y,z-a*s+b*c,w,h,d,angle),
      angle
    };
  }
  const paintedMap=texture(512,180,(c,w,h)=>{
    c.fillStyle="#173e51";c.fillRect(0,0,w,h);
    c.strokeStyle="#c3a467";c.lineWidth=6;c.strokeRect(6,7,w-12,h-14);
    c.fillStyle="#235b67";c.fillRect(15,26,w-30,h-52);
    c.lineWidth=3;c.strokeRect(17,28,w-34,h-56);
    c.fillStyle="#306b62";
    c.beginPath();c.moveTo(83,90);c.lineTo(132,44);c.lineTo(380,44);c.lineTo(429,90);
    c.lineTo(380,136);c.lineTo(132,136);c.closePath();c.fill();c.stroke();
    c.fillStyle="#653233";
    c.beginPath();c.ellipse(256,90,58,38,0,0,TAU);c.fill();c.stroke();
    c.fillStyle="#c8a663";
    for(let i=0;i<9;i++){
      const a=i*TAU/9;c.beginPath();c.ellipse(256+Math.cos(a)*31,90+Math.sin(a)*23,12,6,a,0,TAU);c.fill();
    }
    for(const s of [-1,1])for(let j=0;j<4;j++){
      const x=256+s*(78+j*36);
      c.beginPath();c.moveTo(x-18,110);c.bezierCurveTo(x-26,83,x+4,58,x+17,80);
      c.bezierCurveTo(x+28,103,x+3,114,x-2,94);c.stroke();
      c.beginPath();c.moveTo(x-8,65);c.quadraticCurveTo(x-12,44,x+8,55);c.stroke();
    }
    c.fillStyle="#722d31";c.fillRect(0,3,w,6);c.fillRect(0,h-9,w,6);
  });
  const paint=material("#ede6c9",.62,{map:paintedMap});
  function panel(f,m,x,y,z,w,h,back=false){
    const a=f.point(x-w/2,y-h/2,z),b=f.point(x+w/2,y-h/2,z);
    const c=f.point(x+w/2,y+h/2,z),d=f.point(x-w/2,y+h/2,z);
    if(back)quad(f.p,m,b,a,d,c);else quad(f.p,m,a,b,c,d);
  }
  function plaque(f,text,x,y,z,w,h,{vertical=false,background="#72242a",color="#e8c56c",back=false,reverse=false}={}){
    f.box(lightGold,x,y,z,w+.10,h+.106,.143);
    f.box(edgeRed,x,y,z,w+.01,h+.009,.173);
    const canvas=texture(vertical?144:768,vertical?768:210,(c,ww,hh)=>{
      c.fillStyle=background;c.fillRect(0,0,ww,hh);
      c.strokeStyle="#d9ac59";c.lineWidth=vertical?6:9;c.strokeRect(8,8,ww-16,hh-16);
      c.strokeStyle="#edcb856a";c.lineWidth=3;c.strokeRect(16,16,ww-32,hh-32);
      c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";
      if(vertical){
        const letters=[...text],stride=Math.min((hh-50)/letters.length,108);
        c.font="700 "+Math.round(Math.min(stride*.86,94))+"px 'Kaiti SC','Noto Serif CJK TC','PingFang HK',serif";
        letters.forEach((a,i)=>c.fillText(a,ww/2,hh/2+(i-(letters.length-1)/2)*stride,ww-25));
      }else{
        c.font="700 "+(text.length>6?112:130)+"px 'Kaiti SC','Noto Serif CJK TC','PingFang HK',serif";
        c.fillText(reverse?[...text].reverse().join(""):text,ww*.5,hh*.52,ww-65);
      }
    });
    panel(f,new T.MeshBasicMaterial({map:canvas}),x,y,z+(back?-.091:.091),w,h,back);
  }
  function frieze(f,x,y,z,w,h,depth=.32,back=false){
    f.box(beamBlue,x,y,z,w,h,depth);
    const n=Math.max(1,Math.round(w/2.22));
    for(let i=0;i<n;i++)panel(f,paint,x+(i-(n-1)/2)*w/n,y,z+(back?-1:1)*(depth*.5+.007),w/n-.014,h*.98,back);
  }

  // The two roofs consist of a curved gable above a lower hipped edge.
  // Individual barrel tiles, caps and ridge crests are instanced in the studio.
  const roofColors={
    orange:{tiles:["#ab6339","#bd723e","#ba713d","#ae6535","#bf793f","#a35834"],base:"#aa693e",ridge:"#8c4a31"},
    green:{tiles:["#346a61","#418072","#397367","#397b72","#4b8374","#2d625c"],base:"#306d63",ridge:"#245d55"},
    grey:{tiles:["#666b61","#777b70","#6f7268","#6c7367","#747569","#555e55"],base:"#616761",ridge:"#555b53"},
    gold:{tiles:["#ba8b42","#c79850","#d0a15a","#b58a4b","#cf9a4c","#af7a3c"],base:"#b58b4c",ridge:"#976936"}
  };
  const finishes={};
  for(const [key,d] of Object.entries(roofColors)){
    const diagram=texture(512,256,(c,w,h)=>{
      c.fillStyle=d.base;c.fillRect(0,0,w,h);
      for(let x=0;x<w;x+=32){
        c.fillStyle=d.tiles[Math.floor(rand()*d.tiles.length)];
        c.fillRect(x+2,0,27,h);
        c.fillStyle="#ffefc142";c.fillRect(x+8,0,3.6,h);
        c.fillStyle="#241e2249";c.fillRect(x+25,0,3,h);
        for(let y=0;y<h;y+=35){
          c.fillStyle="#3b2c253f";c.fillRect(x+1,y+(x%3)*2,28,1.4);
        }
      }
    },true);
    finishes[key]={
      base:material("#e6d5bf",.68,{map:diagram,bumpMap:diagram,bumpScale:.032,side:T.DoubleSide}),
      tiles:d.tiles.map(c=>material(c,.58,{metalness:.04})),
      crest:material(d.ridge,.65),lining:key==="grey"?oldGranite:darkLacquer
    };
  }
  function dragon(p,m,points,thick,trim=m){
    for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],radius=thick*lerp(.50,1,clamp((i-1)/(points.length*.6),0,1));
      beam(p,m,a,b,radius,radius*.77,roller);
      if(!map&&i%3===0){
        const crest=a.clone().add(v(0,radius*.73,0));
        beam(p,trim,crest,crest.clone().add(v((a.x-b.x)*.29,radius*.78,(a.z-b.z)*.29)),radius*.22,radius*.26,roller);
      }
    }
    const head=points.at(-1),d=head.clone().sub(points.at(-2)).normalize();
    const jaw=head.clone().addScaledVector(d,thick*.74).add(v(0,-thick*.16,0));
    const yaw=Math.atan2(-d.z,d.x);
    inst(p,sphere,m,head.x,head.y,head.z,thick*1.29,thick*.81,thick*.76,yaw);
    inst(p,stoneForm,m,jaw.x,jaw.y,jaw.z,thick*1.05,thick*.47,thick*.63,yaw);
    if(map)return;
    const side=v(-d.z,0,d.x).normalize();
    for(const s of [-1,1]){
      const eye=head.clone().addScaledVector(side,thick*.57*s).add(v(0,thick*.25,0));
      inst(p,stoneForm,trim,eye.x,eye.y,eye.z,thick*.22,thick*.16,thick*.19);
      const a=head.clone().addScaledVector(side,thick*.40*s);
      const b=a.clone().addScaledVector(d,-thick*.96).add(v(0,thick*.94,0));
      beam(p,trim,a,b,thick*.17,thick*.18,roller);
      beam(p,trim,b,b.clone().addScaledVector(d,thick*.13).add(v(0,thick*.43,0)),thick*.095,thick*.10,roller);
    }
  }
  function ridgeOrnament(f,half,y,m,extent){
    if(half<.41)return;
    const n=map?5:11;
    for(const s of [-1,1]){
      const tail=half*.90;
      const points=Array.from({length:n},(_,i)=>{
        const t=i/(n-1);
        return f.point(s*lerp(tail,Math.max(.24,tail-extent),t),
          y+.028+extent*(.031+.039*Math.sin(t*PI*2+.5)**2+.015*t),.044*s*Math.sin(t*PI));
      });
      dragon(f.p,m,points,Math.min(.14,extent*.048),lightGold);
      for(let j=0;j<5;j++){
        const p=f.point(s*(tail+.07-j*extent*.16),y+.061,0);
        inst(f.p,stoneForm,m,p.x,p.y,p.z,.092,.115,.078);
      }
    }
    const c=f.point(0,y+.276,0);
    inst(f.p,sphere,m,c.x,c.y,c.z,.147,Math.min(.41,extent*.20),.147);
    const d=f.point(0,y+.48,0);inst(f.p,stoneForm,lightGold,d.x,d.y,d.z,.095,.151,.095);
  }
  function roof(f,{w,d,y,rise,tone="orange",hip=.57,inset=w*.18,tiles=true,decor=true,upturn=.42}){
    const fin=finishes[tone],X=w/2,Z=d/2;
    const top=t=>y+rise*(.39*t+.61*t*t);
    const xAt=t=>X-inset*Math.min(1,t/hip);
    const zAt=t=>Z*(1-t);
    const front=(u,t,s)=>f.point(u*xAt(t),top(t)+upturn*Math.abs(u)**6*(1-t)**1.23,s*zAt(t));
    const end=(u,t,s)=>f.point(s*xAt(t),top(t)+upturn*(1-t)**1.23,u*zAt(t));
    const rows=map?4:8, widthN=map?10:22;
    const cap=(m,a,b)=>{
      beam(f.p,m,a,b,map?.095:.087,map?.11:.102,roller);
    };
    for(const s of [-1,1]){
      for(let j=0;j<rows;j++)for(let i=0;i<widthN;i++){
        const a=j/rows,b=(j+1)/rows,u=lerp(-1,1,i/widthN),v1=lerp(-1,1,(i+1)/widthN);
        const tileU=i*(w/widthN)/3.7,rowV=j*(Z/rows)/1.8;
        face(f.p,fin.base,[front(u,a,s),front(v1,a,s),front(v1,b,s),front(u,b,s)],
          [tileU,rowV,tileU+w/widthN/3.7,rowV,tileU+w/widthN/3.7,rowV+Z/rows/1.8,tileU,rowV+Z/rows/1.8]);
      }
      for(let j=0;j<rows-1;j++)for(let i=0;i<Math.max(6,Math.ceil(widthN*.55));i++){
        const n=Math.max(6,Math.ceil(widthN*.55)),a=j/(rows-1)*hip,b=(j+1)/(rows-1)*hip;
        const u=lerp(-1,1,i/n),v1=lerp(-1,1,(i+1)/n);
        quad(f.p,fin.base,end(u,a,s),end(v1,a,s),end(v1,b,s),end(u,b,s),.41,.52);
      }
      const a=end(-1,hip,s),b=end(1,hip,s);
      const gable=f.point(s*(X-inset),top(1)+.035,0);
      const gableMaterial=tone==="grey"?fin.lining:paint;
      face(f.p,gableMaterial,[a,b,gable],[0,0,1,0,.5,1]);
      face(f.p,gableMaterial,[b,a,gable],[1,0,0,0,.5,1]);
      beam(f.p,fin.crest,a,b,.124,.142);
      for(const endSide of [-1,1]){
        let last=front(endSide,0,s).add(v(0,.079,0));
        for(let i=1;i<=rows;i++){
          const t=i/rows,q=front(endSide,t,s).add(v(0,.079,0));
          cap(fin.crest,last,q);last=q;
        }
      }
      const count=Math.ceil(w/(map?1.17:.225));
      for(let i=0;i<=count;i++){
        const u=lerp(-1,1,i/count),m=fin.tiles[i%fin.tiles.length];
        const a=front(u,0,s).add(v(0,.028,0)),b=front(u,.124,s).add(v(0,.042,0));
        const first=a.clone().lerp(b,-.15);
        cap(m,first,b);
        if(tiles&&!map){
          let last=b;
          const segments=rise>2.3?7:4;
          for(let j=1;j<=segments;j++){
            const q=front(u,lerp(.124,1,j/segments),s).add(v(0,.038,0));
            cap(m,last.clone().lerp(q,-.026),q);last=q;
          }
        }
      }
      if(tiles&&!map){
        const n=Math.ceil(d/.235);
        for(let i=1;i<n;i++){
          const u=lerp(-1,1,i/n),m=fin.tiles[(i+2)%fin.tiles.length];
          let a=end(u,0,s).add(v(0,.038,0));
          for(let j=1;j<=5;j++){
            const b=end(u,j*hip/5,s).add(v(0,.045,0));cap(m,a,b);a=b;
          }
        }
      }
      const bottom=(u,s)=>front(u,0,s).add(v(0,-.098,0));
      for(let i=0;i<widthN;i++){
        const a=lerp(-1,1,i/widthN),b=lerp(-1,1,(i+1)/widthN);
        beam(f.p,fin.lining,bottom(a,s),bottom(b,s),.178,.158);
        beam(f.p,fin.lining,end(a,0,s).add(v(0,-.094,0)),end(b,0,s).add(v(0,-.094,0)),.176,.156);
      }
    }
    beam(f.p,fin.crest,f.point(-X+inset,top(1)+.092,0),f.point(X-inset,top(1)+.092,0),.215,.164);
    beam(f.p,fin.crest,f.point(-X+inset+.07,top(1)+.231,0),f.point(X-inset-.07,top(1)+.231,0),.121,.093);
    if(decor)ridgeOrnament(f,X-inset,top(1)+.245,fin.crest,Math.min(3.5,w*.31));
  }

  // The stepped public approach is independent of the northern garden.
  const datum={street:0,entry:1.15,lower:2.46,zodiac:4.48,court:6.94,altar:7.81,garden:7.26};
  function steps(f,x,z,width,run,y0,y1,{count=Math.max(1,Math.round((y1-y0)/.156)),m=granite}={}){
    const rise=y1-y0,tread=run/count;
    for(let i=0;i<count;i++){
      const height=rise*(i+1)/count;
      const zz=z-(i+.5)*tread;
      f.box(m,x,y0+height/2,zz,width+.002,height+.007,tread+.003);
      f.box(carved,x,y0+height-.021,zz+tread*.462,width+.04,.058,.055);
    }
  }
  function stoneRail(p,a,b,{pitch=1.83,h=.91,width=.24,cap=carved}={}){
    const n=Math.max(1,Math.ceil(a.distanceTo(b)/pitch));
    for(let i=0;i<=n;i++){
      const q=a.clone().lerp(b,i/n);
      box(p,oldGranite,q.x,q.y+.085,q.z,width*1.29,.17,width*1.27);
      box(p,carved,q.x,q.y+h*.48,q.z,width,h*.83,width);
      box(p,cap,q.x,q.y+h*.88,q.z,width*1.17,h*.113,width*1.17);
      inst(p,stoneForm,cap,q.x,q.y+h,q.z,width*.58,h*.127,width*.56);
      if(i===n)continue;
      const r=a.clone().lerp(b,(i+1)/n);
      beam(p,cap,q.clone().add(v(0,h*.76,0)),r.clone().add(v(0,h*.76,0)),.114,.168);
      beam(p,cap,q.clone().add(v(0,.196,0)),r.clone().add(v(0,.196,0)),.12,.155);
      for(const f of [.25,.5,.75]){
        const t=q.clone().lerp(r,f);
        beam(p,cap,t.clone().add(v(0,.19,0)),t.clone().add(v(0,h*.76,0)),.116,.119);
      }
    }
  }
  function drumColumn(f,x,z,y,h,r,{whiteStone=false,dragons=false}={}){
    const a=f.point(x,y+h*.5,z),b=f.point(x,y+.129,z),c=f.point(x,y+h-.059,z);
    const post=whiteStone?carved:lacquer;
    f.box(whiteStone?oldGranite:granite,x,y+.069,z,r*2.43,.14,r*2.43);
    round(f.p,whiteStone?carved:lightGold,b.x,b.y,b.z,r*1.14,.148);
    round(f.p,post,a.x,a.y,a.z,r,h);
    round(f.p,whiteStone?oldGranite:darkLacquer,c.x,c.y,c.z,r*1.045,.146);
    if(dragons){
      const points=Array.from({length:map?18:43},(_,i)=>{
        const t=i/((map?18:43)-1),ang=t*TAU*2.8+.24;
        return f.point(x+Math.cos(ang)*r*1.11,y+.51+t*(h-1.30),z+Math.sin(ang)*r*1.11);
      });
      dragon(f.p,whiteStone?oldGranite:gold,points,r*.22,whiteStone?carved:lightGold);
    }
  }
  function brackets(f,x,y,z,{scale=1,back=false}={}){
    const s=back?-1:1;
    if(map){
      f.box(jade,x,y+scale*.21,z+s*.08,.48*scale,.48*scale,.35*scale);
      return;
    }
    for(let i=0;i<4;i++){
      const w=(.34+i*.15)*scale,yy=y+i*.152*scale;
      f.box(i%2?jade:beamBlue,x,yy,z+s*i*.055*scale,w,.132*scale,(.24+i*.075)*scale);
      f.box(gold,x,yy+.07*scale,z+s*(.135+i*.087)*scale,w*.93,.026*scale,.036*scale);
      for(const side of [-1,1]){
        f.box(red,x+side*w*.43,yy-.021*scale,z+s*(.134+i*.086)*scale,.071*scale,.086*scale,.055*scale);
      }
    }
  }
  function lintel(f,y,z,width,{bay=2.18,size=1,back=false}={}){
    frieze(f,0,y,z,width,size*.52,.38,back);
    f.box(edgeRed,0,y+size*.459,z,width+.164,size*.101,.52);
    f.box(jade,0,y-size*.319,z,width+.084,size*.095,.45);
    for(let x=-width*.5+.26;x<width*.5;x+=bay){
      brackets(f,x,y+size*.245,z,{scale:size,back});
    }
  }
  function lantern(f,x,y,z,r,lit=false){
    const q=f.point(x,y,z),m=lit?amber:silk;
    inst(f.p,sphere,m,q.x,q.y,q.z,r,r*.74,r);
    const a=f.point(x,y+r*.69,z),b=f.point(x,y-r*.70,z);
    round(f.p,gold,a.x,a.y,a.z,r*.27,r*.128);
    round(f.p,gold,b.x,b.y,b.z,r*.27,r*.113);
    if(!map){
      for(let j=0;j<8;j++){
        const a=j*TAU/8;
        for(let i=0;i<4;i++){
          const u=lerp(-1.16,1.16,i/4),t=lerp(-1.16,1.16,(i+1)/4);
          const pt=k=>f.point(x+Math.cos(a)*Math.cos(k)*r*1.01,y+Math.sin(k)*r*.755,z+Math.sin(a)*Math.cos(k)*r*1.01);
          beam(f.p,lightGold,pt(u),pt(t),r*.027,r*.018,roller);
        }
      }
      beam(f.p,edgeRed,b,b.clone().add(v(0,-r*.43,0)),r*.051,r*.048,roller);
    }
  }
  function lattice(f,x,y,z,w,h){
    f.box(darkLacquer,x,y,z,w+.105,h+.138,.15);
    f.box(black,x,y,z,w-.065,h-.075,.18);
    const cells=Math.max(3,Math.round(w/.25));
    for(let j=0;j<=cells;j++){
      const t=lerp(-w*.5,w*.5,j/cells);
      f.box(edgeRed,x+t,y,z+.105,.045,h,.038);
    }
    for(let j=0;j<=5;j++){
      f.box(edgeRed,x,y+lerp(-h*.5,h*.5,j/5),z+.106,w,.046,.039);
    }
    if(map)return;
    const z2=z+.121;
    for(let j=0;j<cells;j++)for(let k=0;k<5;k++){
      const a=lerp(-w/2,w/2,j/cells),b=lerp(-w/2,w/2,(j+1)/cells);
      const c=lerp(y-h/2,y+h/2,k/5),dd=lerp(y-h/2,y+h/2,(k+1)/5);
      beam(f.p,j%3?lacquer:gold,f.point(x+a,c,z2),f.point(x+b,dd,z2),.022,.022);
    }
  }
  function pedestal(f,x,z,y,width=.96,depth=.93){
    f.box(oldGranite,x,y+.095,z,width+.13,.19,depth+.11);
    f.box(granite,x,y+.252,z,width,.165,depth);
    f.box(carved,x,y+.368,z,width+.11,.08,depth+.089);
  }
  function urn(f,x,y,z,r,h,m=bronze){
    const g=new T.LatheGeometry([[.35,0],[.45,.12],[.63,.34],[1.0,.54],[1.05,.71],[.98,.83],[1.1,.9],[1.1,1],[.91,1],[.88,.68], [.58,.45]]
      .map(([r,y])=>new T.Vector2(r,y)),map?12:34);
    const q=f.point(x,y,z);
    inst(f.p,g,m,q.x,q.y,q.z,r,h,r);
    for(let i=0;i<3;i++){
      const a=i*TAU/3+.16;
      const leg=f.point(x+r*.58*Math.cos(a),y+.025,z+r*.58*Math.sin(a));
      const shoulder=f.point(x+r*.77*Math.cos(a),y+h*.48,z+r*.77*Math.sin(a));
      beam(f.p,m,leg,shoulder,r*.19,r*.21,roller);
    }
    for(const s of [-1,1]){
      const a=f.point(x+s*r*.95,y+h*.58,z),b=f.point(x+s*r*1.24,y+h*1.18,z);
      beam(f.p,m,a,b,r*.16,r*.14,roller);
      beam(f.p,m,b,f.point(x+s*r*.90,y+h*1.16,z),r*.15,r*.14,roller);
    }
    if(!map){
      const lip=f.point(x,y+h*.932,z);
      round(f.p,tarnish,lip.x,lip.y,lip.z,r*.88,h*.014);
      for(let i=0;i<19;i++){
        const a=rand()*TAU,l=rand()**.5*r*.71,h0=h*(.16+rand()*.65);
        const b=f.point(x+l*Math.cos(a),y+h*.93,z+l*Math.sin(a));
        beam(f.p,red,b,b.clone().add(v(.02,h0*.76,.018)),.012,.012,roller);
        const c=b.clone().add(v(.02,h0*.76,.018));
        beam(f.p,paper,c,c.clone().add(v(.006,h0*.25,.004)),.012,.012,roller);
      }
    }
  }
  function statue(f,x,z,y,height,kind=0,finish=bronze){
    const size=height/1.91,q=(a,b,c)=>f.point(x+a*size,y+b*size,z+c*size);
    const model=[
      [0,.76,-.04,.35,.70,.25],[0,1.30,-.022,.34,.28,.24],
      [.13,.16,.11,.16,.12,.24],[-.16,.14,.11,.17,.11,.24],
      [.22,1.18,.13,.17,.35,.19],[-.24,1.11,.04,.18,.36,.19],
      [0,1.69,.06,.195,.242,.179]
    ];
    for(const [a,b,c,w,h,d] of model){
      const t=q(a,b,c);inst(f.p,map?stoneForm:sphere,finish,t.x,t.y,t.z,w*size,h*size,d*size);
    }
    for(let i=0;i<6;i++){
      const a=(i-2.5)*.104;
      beam(f.p,finish,q(a*.54,1.04,.16),q(a,.33,.244),size*.038,size*.064,roller);
    }
    if(kind===0||kind===3){
      const a=q(-.061,1.63,.213),b=q(.04,1.63,.215);
      beam(f.p,shadowBronze,a,b,size*.034,size*.025,roller);
    }else if(kind===2||kind===4||kind===7||kind===10){
      for(const s of [-1,1])beam(f.p,finish,q(s*.127,1.77,.059),q(s*.168,2.04-(kind%3)*.044,.042),size*.07,size*.061,roller);
    }else{
      const a=q(0,1.616,.172);
      inst(f.p,stoneForm,finish,a.x,a.y,a.z,size*.129,size*.125,size*.17);
    }
    if(kind%3===0){
      beam(f.p,tarnish,q(.35,.48,.26),q(.36,1.63,.26),.03*size,.033*size,roller);
    }else{
      beam(f.p,finish,q(-.2,1.08,.037),q(-.04,1.29,.282),.12*size,.12*size,roller);
    }
    if(!map&&kind%4!==3){
      beam(f.p,silk,q(-.28,1.37,.22),q(.265,1.14,.213),size*.087,size*.041);
      beam(f.p,silk,q(.25,1.15,.213),q(.28,.52,.205),size*.071,size*.039);
    }
  }

  // The grade-I Main Altar has a deep verandah and two separate tiled roofs.
  const hallBase=datum.altar,mainFrame=local(hall,0,0);
  slab(hall,granite,rect(-14.29,14.28,-10.55,11.17),datum.court-.16,hallBase);
  const lowerEdges=[-12.16,-7.46,-2.77,2.77,7.46,12.16];
  for(const z of [8.41,-8.10])for(const x of lowerEdges){
    drumColumn(mainFrame,x,z,hallBase,4.56,.338);
    if(!map&&z>0&&Math.abs(x)<11){
      mainFrame.box(darkLacquer,x,hallBase+2.42,z+.333,.28,3.19,.068);
      for(const s of [-1,1])mainFrame.box(gold,x+s*.135,hallBase+2.42,z+.371,.020,3.12,.015);
      for(let i=0;i<12;i++){
        const y=hallBase+1.03+i*.247;
        mainFrame.box(lightGold,x,y,z+.375,.10,.030,.010);
        mainFrame.box(lightGold,x+.026,y+.040,z+.377,.026,.100,.010);
        mainFrame.box(gold,x-.032,y-.029,z+.377,.089,.026,.012);
      }
    }
  }
  for(const x of [-12.16,12.16])for(const z of [-4.78,-.67,3.72])drumColumn(mainFrame,x,z,hallBase,4.56,.302);
  mainFrame.box(persimmon,0,hallBase+2.15,-7.31,24.10,4.3,.392);
  for(const x of [-11.87,11.87]){
    mainFrame.box(persimmon,x,hallBase+2.15,-1.04,.37,4.3,12.82);
  }
  const doors=6.74;
  for(const s of [-1,1]){
    mainFrame.box(darkLacquer,s*7.49,hallBase+2.0,5.44,8.24,4.0,.31);
    for(const x of [5.2,8.0,10.74])lattice(mainFrame,s*x,hallBase+2.18,5.637,1.83,2.90);
    mainFrame.box(lacquer,s*2.98,hallBase+1.91,5.73,.295,3.81,.653);
    mainFrame.box(gold,s*2.85,hallBase+1.96,5.96,.055,3.87,.024);
    mainFrame.box(darkLacquer,s*(doors/2-.565),hallBase+1.88,5.50,1.10,3.76,.19);
    for(const y of [.69,1.47,2.51,3.30]){
      mainFrame.box(gold,s*(doors/2-.565),hallBase+y,5.616,.83,.041,.025);
    }
  }
  for(const x of [-9.51,-4.51,0,4.51,9.51])lantern(mainFrame,x,hallBase+3.78,8.91,.36);
  lintel(mainFrame,hallBase+4.35,8.53,24.93,{bay:1.03,size:1.15});
  lintel(mainFrame,hallBase+4.35,-8.18,24.93,{bay:1.29,size:1.15,back:true});
  for(const s of [-1,1]){
    const side=local(hall,s*12.23,0,s*PI/2);
    lintel(side,hallBase+4.28,0,16.63,{bay:1.13,size:1.08});
  }
  plaque(mainFrame,"赤松黃仙祠",0,hallBase+4.48,8.89,4.46,.995,{reverse:true});
  for(const [x,char] of [[-5.10,"師"],[0,"道"],[5.10,"經"]]){
    const p=mainFrame.point(x,hallBase+3.49,8.785);
    inst(hall,column,rose,p.x,p.y,p.z,.682,.113,.682,new T.Quaternion().setFromAxisAngle(v(1,0,0),PI/2));
    const mark=texture(164,164,(c,w,h)=>{
      c.clearRect(0,0,w,h);c.strokeStyle="#d6ab62";c.lineWidth=5;
      c.beginPath();c.arc(w/2,h/2,w*.429,0,TAU);c.stroke();
      c.fillStyle="#eac476";c.font="700 94px 'Kaiti SC','PingFang HK',serif";c.textAlign="center";c.textBaseline="middle";c.fillText(char,w/2,h*.53);
    });
    panel(mainFrame,new T.MeshBasicMaterial({map:mark,transparent:true}),x,hallBase+3.49,8.855,1.31,1.31);
  }
  roof(mainFrame,{w:29,d:21.8,y:hallBase+5.34,rise:2.24,hip:.73,inset:4.25,upturn:.45,decor:false});
  mainFrame.box(beamBlue,0,hallBase+6.68,0,20.85,1.75,12.04);
  for(const z of [-6.08,6.08])lintel(mainFrame,hallBase+7.05,z,21.29,{bay:.91,size:.90,back:z<0});
  for(const s of [-1,1])lintel(local(hall,s*10.52,0,s*PI/2),hallBase+7.07,0,12.06,{bay:1.02,size:.89,back:s>0});
  roof(mainFrame,{w:25.86,d:16.13,y:hallBase+7.92,rise:4.22,hip:.50,inset:4.07,upturn:.49});
  steps(mainFrame,-8.12,13.83,9.22,2.61,datum.court,hallBase,{count:6});
  steps(mainFrame,8.12,13.83,9.22,2.61,datum.court,hallBase,{count:6});
  const stairRelief=[v(-2.15,datum.court+.043,13.65),v(2.15,datum.court+.043,13.65),
    v(2.06,hallBase+.032,11.09),v(-2.06,hallBase+.032,11.09)];
  quad(hall,oldGranite,...stairRelief);
  for(const z of [11.95,12.65,13.27]){
    const points=Array.from({length:19},(_,i)=>{
      const t=i/18,x=lerp(-1.88,1.75,t),zz=z+.104*Math.sin(t*TAU*1.8);
      return v(x,lerp(hallBase,datum.court,clamp((zz-11.09)/2.56,0,1))+.092,zz);
    });
    dragon(hall,carved,points,.093,oldGranite);
  }

  // Carved stone columns and the paired bell/drum towers flank the court gates.
  function paintedGate(f,base,{
    width=13.0,height=4.32,tone="orange",name="",sideNames=[],flank=true,reverse=true,backName="",inscriptions=[]
  }={}){
    const xs=[-.443,-.226,.226,.443].map(x=>x*width);
    for(const [i,x] of xs.entries()){
      const h=height*(i===0||i===3?.854:1);
      f.box(oldGranite,x,base+.159,0,.809,.32,.93);
      f.box(i===0||i===3?pinkStone:carved,x,base+.385,0,.701,.134,.80);
      f.box(carved,x,base+.40+h*.5,0,.547,h,.63);
      f.box(lacquer,x,base+.38+h*.5,.334,.096,h,.073);
      for(const s of [-1,1])f.box(lacquer,x+s*.233,base+.38+h*.5,.318,.078,h,.067);
      if(!map&&inscriptions[i-1])plaque(f,inscriptions[i-1],x,base+.44+h*.43,.349,.287,h*.72,
        {vertical:true,background:"#bbb0a0",color:"#a37d40"});
    }
    const middle=(xs[2]-xs[1])*1.29,side=(xs[1]-xs[0])*1.52;
    lintel(f,base+height+.20,0,width*.989,{bay:.73,size:.97});
    lintel(f,base+height+.97,0,middle,{bay:.55,size:.78});
    lintel(f,base+height+.20,-.008,width*.989,{bay:.84,size:.81,back:true});
    if(name)plaque(f,name,0,base+height+.78,.419,middle*.72,.754,{reverse,background:"#9f917c",color:"#f0cc79"});
    if(backName)plaque(f,backName,0,base+height+.79,-.245,middle*.75,.70,
      {reverse,back:true,background:"#a49474",color:"#f1d696"});
    roof(f,{w:middle+1.6,d:3.05,y:base+height+1.88,rise:1.06,tone,upturn:.275});
    if(flank)for(const s of [-1,1]){
      const g=f.point(s*(xs[3]+xs[2])*.5,0,0),ff=local(f.p,g.x,g.z,f.angle);
      lintel(ff,base+height*.831+.33,0,side,{bay:.64,size:.69});
      roof(ff,{w:side+1.07,d:2.52,y:base+height*.85+1.16,rise:.79,tone,upturn:.24});
      const sign=sideNames[(s+1)/2];
      if(sign)plaque(ff,sign,0,base+height*.83+.65,.258,side*.69,.51,{reverse,background:"#c9c3a9",color:"#a37537"});
    }
  }
  function floorGate(f,base,w=11){
    const xs=[-.48,-.235,.235,.48].map(x=>x*w);
    for(const [i,x] of xs.entries()){
      const h=i===0||i===3?4.98:6.00;
      f.box(oldGranite,x,base+.15,0,.887,.299,.84);
      f.box(granite,x,base+h*.5,0,.565,h,.668);
      f.box(carved,x,base+h-.33,0,.76,.24,.83);
      const q=f.point(x,base+h+.057,0);
      inst(f.p,stoneForm,oldGranite,q.x,q.y,q.z,.20,.32,.215);
      if(!map)for(let j=0;j<8;j++){
        f.box(gold,x+.03,base+1.04+j*.354,.342,.13,.033,.025);
        f.box(gold,x-.04,base+1.055+j*.354,.342,.030,.112,.025);
      }
    }
    f.box(granite,0,base+4.17,0,w+.42,.84,.645);
    f.box(carved,0,base+3.34,0,w+.26,.50,.615);
    f.box(granite,0,base+5.16,0,w*.51,.67,.61);
    for(const s of [-1,1]){
      const q=f.point(s*w*.353,0,0),r=local(f.p,q.x,q.z,f.angle);
      roof(r,{w:w*.274,d:1.02,y:base+4.65,rise:.29,tone:"grey",upturn:.10,decor:false});
    }
    roof(f,{w:w*.56,d:1.37,y:base+5.58,rise:.385,tone:"grey",upturn:.13,decor:false});
    plaque(f,"嗇色園",0,base+4.63,.384,w*.30,.81,{reverse:true,background:"#324c73"});
    plaque(f,"第一洞天",0,base+3.62,.372,w*.35,.415,{reverse:true,background:"#b7ac97",color:"#815c2c"});
  }

  // The main court, zodiac court and entrance terrace are joined by real flights.
  const levels=[
    [ground,[[-54,95],[-31,86],[-13,83],[14,85],[33,86.63],[45,86.48],[59,87],[75,81],
      [85,87],[65,104],[55,116],[24,122],[-15,121],[-50,111]],-1.6,datum.street],
    [terraces,[[-32,66],[-21,56],[7,50],[21,52],[29,48],[40,53],[51,53],[65,53],[71,48],[81,52],[72,67],[64,84],[47,86],[35,82],[12,83],[-4,87],[-16,85],[-19,79],[-27,76]],-.8,datum.lower],
    [terraces,[[-29,44],[-16,42],[9,41],[25,36],[33,40],[36,51],[29,57],[24,60],[10,64],[-1,62],[-15,61],[-25,57]],1.37,datum.zodiac],
    [terraces,[[-23.89,-12.1],[-17.85,-18.11],[15.82,-18],[23.67,-12.42],[25.08,1.33],[22.09,19.97],[21.38,29.78],[19.05,39.23],[-18.36,39.24],[-19.38,31.16],[-23.49,23.56],[-25.07,10.01],[-24.79,1.32]],3.00,datum.court],
    [terraces,[[14.48,-15.91],[28.75,-17.24],[34.71,-12.91],[61.14,-10.68],[63.4,12.65],[61.77,26.3],[51.90,30.71],[39.68,32.02],[28.51,30.12],[22.89,25.56],[18.81,15.77]],3.91,datum.court-.47],
    [terraces,[[26.29,25.73],[42.87,24.2],[61.38,24.04],[66.95,24.8],[61.08,44.14],[59.04,53.62],[48.21,58.07],[25.52,55.31],[22.55,45.34],[24.36,33.42]],2.98,datum.zodiac+.86],
    [terraces,[[60.01,-2.13],[101.95,-1.27],[106.85,9.45],[103.91,25.29],[90.52,32.75],[70.06,36.41],[57.6,31.21],[57.51,28.7]],4.21,datum.court-.31],
    [terraces,[[-32.51,-14.27],[-27.7,-20.63],[-17.32,-20.77],[-16.19,-10.4],[-17.02,-6.9],[-26.26,-8.7],[-33.92,-10.53]],4.77,datum.court+.23]
  ];
  for(const [p,path,b,y] of levels)slab(p,granite,path,b,y,paving);
  const axis=local(terraces,0,0);
  for(const s of [-1,1])steps(axis,s*6.09,48.68,7.69,9.64,datum.zodiac,datum.court,{count:14});
  steps(axis,-3.35,65.88,22.3,6.57,datum.lower,datum.zodiac,{count:12});
  steps(axis,39.3,87.23,10.42,5.01,datum.street,datum.lower,{count:14});
  steps(axis,26.30,31.42,5.01,4.19,datum.zodiac+.86,datum.court-.47,{count:7});
  steps(axis,20.10,18.88,4.48,2.81,datum.court-.47,datum.court,{count:3});

  const apron=local(entrance,-15.0,104.12,-.341);
  paintedGate(apron,datum.street,{width:12.925,height:4.0,name:"赤松黃大仙祠",backName:"天地鍾靈"});
  roof(apron,{w:8.64,d:2.6,y:datum.street+5.31,rise:.64,tone:"orange",upturn:.26,inset:1.44,decor:false});
  const mountainGate=local(entrance,48.66,71.55);
  floorGate(mountainGate,datum.lower,11.16);
  function guardian(f,x,z,y,s,scale=1){
    const p=f.point(x,0,z),a=local(f.p,p.x,p.z,f.angle),h=scale;
    pedestal(a,0,0,y,1.08*h,1.24*h);
    const body=a.point(0,y+.75*h,-.06*h),head=a.point(.05*s*h,y+1.16*h,.28*h);
    inst(f.p,sphere,bronze,body.x,body.y,body.z,.37*h,.45*h,.54*h,f.angle);
    inst(f.p,sphere,bronze,head.x,head.y,head.z,.36*h,.38*h,.331*h,f.angle);
    const jaws=a.point(.05*s*h,y+1.08*h,.52*h);
    inst(f.p,stoneForm,bronze,jaws.x,jaws.y,jaws.z,.254*h,.163*h,.219*h,f.angle);
    for(let i=0;i<13;i++){
      const t=i*TAU/13,q=a.point((.044*s+.315*Math.cos(t))*h,y+(1.11+.315*Math.sin(t))*h,.255*h);
      inst(f.p,stoneForm,shadowBronze,q.x,q.y,q.z,.124*h,.129*h,.109*h,i);
    }
    for(const side of [-1,1]){
      beam(f.p,bronze,a.point(side*.27*h,y+.93*h,.22*h),a.point(side*.296*h,y+.451*h,.49*h),.149*h,.134*h,roller);
      const eye=a.point(side*.151*h,y+1.249*h,.52*h);
      inst(f.p,stoneForm,tarnish,eye.x,eye.y,eye.z,.066*h,.039*h,.045*h);
    }
    const orb=a.point(s*.28*h,y+.49*h,.62*h);
    inst(f.p,sphere,tarnish,orb.x,orb.y,orb.z,.131*h,.129*h,.129*h);
    if(!map){
      const ribbon=a.point(0,y+1.04*h,.399*h);
      inst(f.p,sphere,silk,ribbon.x,ribbon.y,ribbon.z,.168*h,.153*h,.095*h);
      for(const k of [-1,1])beam(f.p,silk,a.point(.11*k*h,y+1.05*h,.418*h),a.point(.36*k*h,y+.430*h,.52*h),.09*h,.031*h);
    }
  }
  guardian(mountainGate,-4.0,1.25,datum.lower,-1);
  guardian(mountainGate,4.0,1.25,datum.lower,1);
  const jinhua=local(forecourt,0,39.23),r0=local(forecourt,0,0);
  paintedGate(jinhua,datum.court,{width:17.15,height:3.69,name:"金華分蹟",backName:"叱石成羊",sideNames:["回春","煉丹"],
    inscriptions:["數聲鳥語一亭鐘","兩徑松陰三徑菊"]});
  const rampFront=48.27,rampBack=39.18,reliefW=3.56;
  const rampY=z=>lerp(datum.court+.035,datum.zodiac+.145,clamp((z-rampBack)/(rampFront-rampBack),0,1));
  const rampMap=texture(400,900,(ctx,w,h)=>{
    ctx.fillStyle="#7aaeb6";ctx.fillRect(0,0,w,h);
    for(let i=0;i<105;i++){
      const x=rand()*w,y=rand()*h,r=9+rand()*31;
      ctx.strokeStyle=i%3?"#c7e1d5a0":"#417c966c";ctx.lineWidth=1.79+rand()*3;
      ctx.beginPath();ctx.moveTo(x-r,y);ctx.bezierCurveTo(x-r*.54,y-r*.65,x+r*.17,y+r*.59,x+r*.81,y);
      ctx.quadraticCurveTo(x+r*1.34,y-r*.36,x+r*.80,y-r*.39);ctx.stroke();
    }
    ctx.fillStyle="#367e5f";ctx.fillRect(0,0,20,h);ctx.fillRect(w-20,0,20,h);
    ctx.strokeStyle="#dfbd69";ctx.lineWidth=5;ctx.strokeRect(14,11,w-28,h-22);
  });
  const glazedRelief=material("#c9c3ab",.73,{map:rampMap,bumpMap:rampMap,bumpScale:.023});
  quad(forecourt,glazedRelief,v(-reliefW/2,rampY(rampFront),rampFront),v(reliefW/2,rampY(rampFront),rampFront),
    v(reliefW/2,rampY(rampBack),rampBack),v(-reliefW/2,rampY(rampBack),rampBack));
  const casts=[
    [0.0,40.14,1,"#d7b35b"],[-.73,41.42,-1,"#ad904e"],[.75,41.47,1,"#bb9e54"],
    [-.87,43.07,1,"#d4d6c1"],[.75,42.92,-1,"#673b46"],[-.86,44.62,-1,"#335980"],
    [.79,44.60,1,"#be7c3a"],[-.82,46.47,1,"#96634a"],[.79,46.39,-1,"#d9d8cc"]
  ];
  for(const [x,z,s,c] of casts){
    const m=material(c,.78);
    const curve=new T.CatmullRomCurve3([[-.54,.59],[-.44,.16],[.48,.17],[.43,-.35],[-.31,-.42],
      [-.45,-.72],[.06,-.77],[.19,-.88]].map(([u,d])=>{
      const zz=z+d;return v(x+u*s,rampY(zz)+.107,zz);
    }));
    dragon(forecourt,m,curve.getPoints(map?12:23),.083,lightGold);
    if(!map)for(const flag of [-1,1]){
      const q=curve.getPoint(flag===1?.32:.56),r=q.clone().add(v(.21*flag,.026,.14));
      beam(forecourt,m,q,r,.048,.052,roller);
      for(let j=0;j<3;j++)beam(forecourt,lightGold,r,r.clone().add(v(.08*flag,.027,.078+j*.04)),.015,.017,roller);
    }
  }
  for(const s of [-1,1]){
    for(let i=0;i<7;i++){
      const z=lerp(48.33,39.18,i/6),a=v(s*1.98,rampY(z),z);
      box(forecourt,edgeRed,a.x,a.y+.332,a.z,.208,.66,.211);
      box(forecourt,gold,a.x,a.y+.584,a.z,.237,.064,.262);
      if(i===6)continue;
      const z2=lerp(48.33,39.18,(i+1)/6),b=v(s*1.98,rampY(z2),z2);
      beam(forecourt,red,a.clone().add(v(0,.282,0)),b.clone().add(v(0,.282,0)),.245,.118);
      beam(forecourt,lightGold,a.clone().add(v(0,.436,0)),b.clone().add(v(0,.436,0)),.069,.121);
      const q=a.clone().lerp(b,.50);
      inst(forecourt,stoneForm,gold,q.x-s*.059,q.y+.283,q.z,.047,.079,.132);
    }
    stoneRail(forecourt,v(s*10.18,datum.zodiac,48.63),v(s*10.18,datum.court,39.13),{pitch:1.53});
    stoneRail(forecourt,v(s*13.68,datum.court,38.90),v(s*13.68,datum.court,12.81),{pitch:2.06});
    guardian(mainFrame,s*4.65,11.91,datum.court,s);
    pedestal(r0,s*13.21,49.26,datum.zodiac,1.38,1.36);
    drumColumn(r0,s*13.21,49.26,datum.zodiac+.38,5.03,.269,{whiteStone:true,dragons:true});
    r0.box(carved,s*13.21,datum.zodiac+5.61,49.26,1.34,.163,.246);
    const q=r0.point(s*13.21,datum.zodiac+5.90,49.26);
    inst(forecourt,stoneForm,oldGranite,q.x,q.y,q.z,.227,.279,.22);
  }
  if(!map)for(const s of [-1,1]){
    const f=local(hall,s*4.95,11.19,-s*.55),y=datum.court;
    pedestal(f,0,0,y,.64,.72);
    const body=f.point(0,y+1.16,-.05),neck=f.point(-s*.077,y+1.63,.14),head=f.point(-s*.088,y+1.96,.28);
    inst(hall,sphere,bronze,body.x,body.y,body.z,.221,.297,.31,f.angle);
    beam(hall,bronze,body,neck,.068,.067,roller);
    beam(hall,bronze,neck,head,.054,.048,roller);
    inst(hall,stoneForm,tarnish,head.x,head.y,head.z,.093,.090,.123,f.angle);
    beam(hall,tarnish,head,f.point(-s*.095,y+1.98,.535),.024,.026,roller);
    for(const [u,d] of [[-.12,-.08],[.083,.075]]){
      const a=f.point(u,y+.46,d),b=f.point(u+.044,y+.881,d+.072);
      beam(hall,bronze,a,b,.031,.029,roller);
      beam(hall,bronze,b,body,.042,.039,roller);
    }
    for(const wing of [-1,1])for(let j=0;j<10;j++){
      const a=j/9,root=f.point(wing*(.095+.274*a),y+1.26+.57*a,-.03+.17*a);
      const middle=f.point(wing*(.221+.43*a),y+1.35+.67*a,.002+.17*a);
      const tip=f.point(wing*(.32+.78*a),y+1.42+.86*a,-.015+.19*a);
      const widen=v(.018*wing,-.085,-.018);
      face(hall,bronze,[root,middle.clone().add(widen),tip,middle.clone().sub(widen)],[0,0,0,1,1,1,1,0]);
      face(hall,bronze,[root,middle.clone().sub(widen),tip,middle.clone().add(widen)],[1,0,1,1,0,1,0,0]);
      beam(hall,tarnish,root,middle,.021,.023,roller);
    }
    const tied=f.point(0,y+1.43,.22);
    inst(hall,sphere,silk,tied.x,tied.y,tied.z,.127,.116,.093);
    beam(hall,rose,tied,tied.clone().add(v(-s*.159,-.59,.061)),.071,.034);
  }
  for(const s of [-1,1])for(let j=0;j<6;j++){
    const z=51.31+j*1.94,x=s*(9.24+.057*j*j),f=local(forecourt,x,z,-s*PI*.424);
    pedestal(f,0,0,datum.zodiac,1.31,1.10);
    const i=j+(s>0?6:0),mark=["","孝","悌","忠","仁","義","廉","恥","禮","節","信",""][i];
    if(!map&&mark)plaque(f,mark,0,datum.zodiac+.251,.557,.81,.22,{background:"#7b7f71",color:"#a6a99a"});
    statue(f,0,0,datum.zodiac+.405,1.88,i);
  }
  for(const x of [-4.15,4.15])urn(mainFrame,x,datum.court+.223,13.37,.57,.84,gold);
  for(const [x,r,h] of [[-5.7,.38,1.25],[-3.1,.43,1.63],[0,1.01,1.72],[3.1,.43,1.63],[5.7,.38,1.25]]){
    const p=local(forecourt,0,37.61);
    pedestal(p,x,0,datum.court,r*2,h*.51);
    urn(p,x,datum.court+.41,0,r,h);
  }
  if(!map){
    const cushions=material("#8a3d3a",.94),incenseTable=material("#9c9b8c",.77,{metalness:.21});
    for(const s of [-1,1]){
      for(let j=0;j<4;j++){
        const x=s*(2.05+j*1.33),z=18.65;
        box(forecourt,cushions,x,datum.court+.063,z,.74,.112,.57);
        box(forecourt,rose,x,datum.court+.038,z+.253,.67,.054,.061);
      }
      for(const [x,z] of [[s*11.39,15.87],[s*11.51,20.68],[s*11.87,29.18]]){
        for(const a of [-.53,.53])for(const b of [-.29,.29])box(forecourt,shadowBronze,x+a,datum.court+.476,z+b,.073,.946,.073);
        box(forecourt,incenseTable,x,datum.court+.973,z,1.30,.08,.68);
        box(forecourt,shadowBronze,x,datum.court+.844,z+.335,1.22,.164,.025);
        const f=local(forecourt,x,z);
        urn(f,0,datum.court+1.03,0,.199,.248,tarnish);
      }
    }
  }
  function paintedDoors(f,base){
    const graphic=texture(320,350,(c,w,h)=>{
      c.fillStyle="#224450";c.fillRect(0,0,w,h);
      for(const [s,k] of [[-1,"#983e35"],[1,"#756233"]]){
        const x=w*.5+s*w*.198;
        c.fillStyle=k;
        c.beginPath();c.moveTo(x-40,106);c.lineTo(x+40,106);c.lineTo(x+62,292);c.lineTo(x-62,292);c.closePath();c.fill();
        c.fillStyle="#c98e55";
        c.beginPath();c.ellipse(x,91,21,28,0,0,TAU);c.fill();
        c.fillStyle="#343323";c.fillRect(x-24,56,48,18);
        c.strokeStyle="#d5ac69";c.lineWidth=3;
        for(let j=0;j<8;j++){
          c.beginPath();c.moveTo(x-30+j*7,118);c.bezierCurveTo(x-9,188,x+23,217,x-52+j*15,287);c.stroke();
        }
      }
      c.strokeStyle="#b99155";c.lineWidth=10;c.strokeRect(6,6,w-12,h-12);
    });
    panel(f,material("#fff4dd",.89,{map:graphic}),0,base+1.78,2.041,2.19,2.29);
  }
  for(const s of [-1,1]){
    const p=local(forecourt,s*13.21,38.48),base=datum.court;
    p.box(white,0,base+1.69,0,3.49,3.38,3.96);
    p.box(pinkStone,0,base+.35,0,3.73,.7,4.13);
    p.box(lacquer,0,base+1.62,2.007,2.43,2.55,.056);
    if(!map)paintedDoors(p,base);
    for(const sz of [-1,1])lintel(p,base+3.21,sz*2.013,3.71,{bay:.65,size:.65,back:sz<0});
    roof(p,{w:4.75,d:4.84,y:base+3.88,rise:1.09,inset:1.39,upturn:.23});
    p.box(cream,0,base+4.58,0,2.82,1.63,2.61);
    for(const sz of [-1,1])lintel(p,base+5.38,sz*1.34,3.04,{bay:.67,size:.59,back:sz<0});
    roof(p,{w:4.45,d:4.16,y:base+5.99,rise:1.33,inset:1.38,upturn:.29});
    plaque(p,s>0?"普濟":"勸善",0,base+4.69,1.39,1.31,.44,{reverse:true});
  }

  function hallWing(parent,name,x,z,w,d,base,{tone="green",color=cream,height=3.81,doors=3,angle=0}={}){
    const part=group(name,parent),f=local(part,x,z,angle);
    f.box(granite,0,base+.16,0,w+.12,.34,d+.11);
    f.box(color,0,base+height*.5,-d*.455,w*.93,height,d*.087);
    for(const s of [-1,1]){
      f.box(color,s*w*.447,base+height*.5,0,w*.08,height,d*.93);
    }
    for(let i=0;i<=doors;i++){
      const xx=lerp(-w*.431,w*.431,i/doors);
      drumColumn(f,xx,d*.408,base+.33,height-.13,Math.min(.25,w*.024));
      if(i===doors)continue;
      const centre=xx+w*.431/doors,bay=w*.862/doors;
      if(i===Math.floor(doors/2)) {
        f.box(darkLacquer,centre,base+1.52,-d*.242,bay*.89,2.68,.143);
      } else{
        lattice(f,centre,base+height*.55,d*.351,bay*.83,height*.58);
        f.box(persimmon,centre,base+.535,d*.352,bay*.89,.65,.171);
      }
      if(!map)lantern(f,centre,base+height-.408,d*.445,.181);
    }
    lintel(f,base+height+.07,d*.41,w*.952,{bay:.81,size:.62});
    lintel(f,base+height+.07,-d*.41,w*.952,{bay:1.28,size:.53,back:true});
    roof(f,{w:w*1.062,d:d*1.13,y:base+height+.66,rise:d*.187,tone,upturn:Math.min(.37,w*.033),tiles:w<25});
    return f;
  }
  function polygonPavilion(parent,name,x,z,r,base,{sides=8,height=3.18,tone="green",pillar=lacquer,angle=PI/8,underfloor=.27}={}){
    const p=group(name,parent),f=local(p,x,z);
    const plan=(radius,y,i)=>f.point(radius*Math.cos(i*TAU/sides+angle),y,radius*Math.sin(i*TAU/sides+angle));
    slab(p,granite,Array.from({length:sides},(_,i)=>{
      const a=plan(r*.87,0,i);return[a.x,a.z];
    }),base-.03,base+underfloor,oldGranite);
    const y=base+height,ridge=y+r*.61;
    for(let i=0;i<sides;i++){
      const foot=plan(r*.72,base+underfloor,i),top=plan(r*.72,y-.17,i);
      round(p,pillar,top.x,(top.y+foot.y)/2,top.z,r*.055,top.y-foot.y);
      round(p,oldGranite,foot.x,foot.y+.067,foot.z,r*.084,.135);
      const next=plan(r*.72,y-.17,i+1);
      beam(p,marine,top,next,r*.071,r*.145);
      beam(p,gold,top.clone().add(v(0,-.096,0)),next.clone().add(v(0,-.096,0)),r*.028,r*.038);
      const fin=finishes[tone];
      const vertices=(u,t)=>{
        const k=1-t;
        const a=plan(r*k,y+(ridge-y)*(.49*t+.51*t*t)+.18*k,i);
        const b=plan(r*k, a.y,i+1);
        const o=a.lerp(b,u);
        o.y-=.185*k*Math.sin(u*PI);
        return o;
      };
      const gr=map?5:8;
      for(let j=0;j<gr;j++){
        for(let k=0;k<gr;k++){
          quad(p,fin.base,vertices(k/gr,j/gr),vertices((k+1)/gr,j/gr),
            vertices((k+1)/gr,(j+1)/gr),vertices(k/gr,(j+1)/gr),.16,.18);
        }
      }
      const n=Math.ceil(plan(r,y,i).distanceTo(plan(r,y,i+1))/(map?.60:.198));
      for(let j=0;j<=n;j++){
        const u=j/n,seg=map?2:5;
        for(let k=0;k<seg;k++){
          beam(p,fin.tiles[j%fin.tiles.length],vertices(u,k/seg).add(v(0,.034,0)),
            vertices(u,(k+1)/seg).add(v(0,.039,0)),.057,.067,roller);
        }
      }
      if(!map)for(let k=0;k<6;k++)beam(p,fin.crest,vertices(0,k/6),vertices(0,(k+1)/6),.091,.074,roller);
    }
    round(p,finishes[tone].crest,x,ridge+.164,z,r*.11,.35);
    inst(p,stoneForm,gold,x,ridge+.439,z,r*.063,.27,r*.063);
    return f;
  }

  const saints=hallWing(five,"wts_three_saints",23.57,-11.16,14.14,10.40,6.48,{tone:"orange",color:persimmon});
  plaque(saints,"三聖堂",0,10.26,4.72,2.16,.49,{reverse:true});
  const archive=hallWing(five,"wts_scripture_hall",31.68,11.94,12.18,12.21,6.47,{tone:"green",color:cream,height:3.95});
  plaque(archive,"經堂",0,10.53,5.25,1.75,.44,{reverse:true});
  const memorial=hallWing(five,"wts_memorial_hall",44.87,-2.72,9.93,9.45,6.47,{tone:"green",color:plaster,height:3.61});
  plaque(memorial,"意密堂",0,10.10,4.26,1.73,.49,{reverse:true});
  const bronzePavilion=polygonPavilion(five,"wts_bronze_pavilion",31.93,-.89,4.08,6.48,{sides:8,tone:"grey",pillar:tarnish});
  urn(bronzePavilion,0,6.84,0,.52,.91,tarnish);
  plaque(bronzePavilion,"飛鸞台",0,8.91,3.07,1.96,.43,{reverse:true});
  const confucian=polygonPavilion(five,"wts_confucian",51.13,8.84,5.46,6.47,{tone:"orange",height:4.25});
  confucian.box(persimmon,0,8.05,-1.62,4.66,2.68,2.62);
  plaque(confucian,"麟閣",0,10.00,3.67,1.66,.46,{reverse:true});
  const yue=polygonPavilion(five,"wts_yue_heung",30.51,46.32,3.80,5.34,{tone:"green",height:3.18});
  statue(yue,0,-.48,5.73,1.13,3,gold);
  urn(yue,0,5.62,1.93,.50,.67);
  plaque(yue,"盂香亭",0,8.04,2.69,1.49,.37,{reverse:true});
  const screen=local(five,31.08,54.55);
  screen.box(granite,0,5.56,0,9.36,.46,.63);
  screen.box(persimmon,0,6.9,0,8.71,2.22,.39);
  screen.box(carved,0,6.91,.224,2.59,1.26,.101);
  plaque(screen,"清靈寶洞",0,7.07,.28,2.71,.49,{reverse:true});
  roof(screen,{w:9.1,d:1.86,y:8.18,rise:.62,tone:"green",decor:false,upturn:.21});
  const kong=local(five,51.33,20.24);
  paintedGate(kong,6.48,{width:8.53,height:2.65,tone:"green",name:"孔道門",flank:false});
  const crescent=group("wts_worship_side_halls",shrines);
  for(const [x,z,n] of [[-16.38,15.55,"福德祠"],[-16.34,23.48,"藥王殿"],[-15.67,31.77,"財神殿"]]){
    const q=hallWing(crescent,n,x,z,7.25,7.12,datum.court,{color:persimmon,height:3.17,tone:"orange",angle:PI/2});
    plaque(q,n,0,datum.court+3.22,3.15,1.66,.42,{reverse:true});
  }
  const canopy=local(shrines,13.18,26.15,0);
  for(const z of [18.4,22.8,27.4,31.91,36.34]){
    const q=canopy.point(-.56,datum.court+1.61,z-26.15);
    round(shrines,lacquer,q.x,q.y,q.z,.167,3.22);
    const pp=canopy.point(1.83,datum.court+1.61,z-26.15);
    round(shrines,lacquer,pp.x,pp.y,pp.z,.165,3.22);
  }
  roof(local(shrines,14.0,27.42,PI/2),{w:20.12,d:4.48,y:datum.court+3.44,rise:.99,tone:"orange",upturn:.21,decor:false});
  const caishen=hallWing(shrines,"wts_caishen",17.71,26.45,8.24,6.69,6.48,{tone:"orange",color:persimmon,height:3.75});
  plaque(caishen,"財神宮",0,10.26,3.02,1.44,.39,{reverse:true});
  const feng=hallWing(support,"wts_fung_ming_hall",82.15,10.31,37.94,20.73,6.61,
    {tone:"green",color:plaster,height:6.10,doors:7,angle:-.048});
  plaque(feng,"鳳鳴樓",0,12.14,8.71,3.0,.66,{reverse:true});
  for(let i=0;i<8;i++){
    const x=(i-3.5)*4.27;
    lattice(feng,x,11.3,9.052,1.31,1.42);
    feng.box(lightGold,x,9.82,8.65,1.11,.174,.27);
  }
  const culture=local(group("wts_cultural_centre_entry",support),11.53,48.12);
  const foyerGlass=material("#465d5d",.44,{metalness:.14});
  culture.box(granite,0,4.61,0,3.37,.26,6.78);
  culture.box(white,0,6.26,-.12,3.37,.23,6.71);
  culture.box(white,-1.57,5.42,0,.26,1.68,6.59);
  culture.box(white,1.57,5.42,0,.26,1.68,6.59);
  culture.box(foyerGlass,0,5.38,3.30,2.89,1.52,.091);
  for(let i=-3;i<=3;i++)culture.box(granite,i*.433,5.31,3.35,.049,1.41,.06);
  plaque(culture,"黃大仙信俗文化館",0,6.11,3.38,2.85,.28,{background:"#534938",color:"#eee6ca"});
  const clinic=hallWing(support,"wts_po_chai",58.15,54.67,12.64,22.85,3.11,
    {tone:"green",color:cream,height:5.35,doors:4,angle:-.104});
  plaque(clinic,"普濟樓",0,8.40,10.36,2.19,.48,{reverse:true});

  const arc=[[-49.2,28.18],[-45.99,38.75],[-38.8,48.3],[-30.2,57.97],[-23.02,65.39],[-17.33,73.32]];
  for(let i=1;i<arc.length;i++){
    const [ax,az]=arc[i-1],[bx,bz]=arc[i];
    const w=Math.hypot(ax-bx,az-bz)+.85,angle=Math.atan2(az-bz,bx-ax);
    const f=hallWing(shrines,"wts_fortune_arcade_"+i,(ax+bx)/2,(az+bz)/2,w,7.48,1.78,
      {tone:"green",color:persimmon,height:4.07,angle,doors:Math.max(3,Math.round(w/2.12))});
    f.box(white,0,4.69,3.31,w*.95,.276,.099);
    if(i===3)plaque(f,"簽品哲理中心",0,5.23,3.49,3.32,.47,{background:"#ad743c"});
  }

  const wall=local(group("wts_nine_dragon_wall",shrines),-21.82,-13.48,-.024);
  const reliefMap=texture(448,448,(c,w,h)=>{
    c.fillStyle="#687467";c.fillRect(0,0,w,h);
    for(let i=0;i<4500;i++){
      c.fillStyle=i%2?"#242b2349":"#e1dfc437";
      const r=.53+rand();
      c.fillRect(rand()*w,rand()*h,r,r);
    }
    for(let i=0;i<31;i++){
      const yy=302+i*3.89;
      c.strokeStyle=i%2?"#acac9358":"#30382f73";c.lineWidth=1.63;
      c.beginPath();c.moveTo(0,yy+Math.sin(i*.05)*19);
      c.bezierCurveTo(69,yy-45,115,yy-40,169,yy+7);
      c.bezierCurveTo(250,yy+67,254,yy-59,333,yy-33);
      c.quadraticCurveTo(369,yy-26,w,yy+12);c.stroke();
    }
    for(let i=0;i<25;i++){
      const x=rand()*w,y=12+rand()*291,a=12+rand()*23;
      c.strokeStyle=i%2?"#414b3e90":"#adb39968";c.lineWidth=.8+rand()*1.9;
      c.beginPath();c.moveTo(x-a,y);
      c.bezierCurveTo(x-a*.67,y-a*.87,x+a*.9,y-a*.89,x+a,y-.13*a);
      c.bezierCurveTo(x+a*1.15,y+a*.45,x,y+a*.62,x+a*.14,y-a*.04);c.stroke();
    }
  });
  const backdrop=material("#9d9e8a",.94,{map:reliefMap,bumpMap:reliefMap,bumpScale:.026});
  const carvedDragon=material("#758474",.85);
  wall.box(pinkStone,0,7.27,0,14.39,.35,1.57);
  wall.box(granite,0,8.92,0,14.24,3.11,.62);
  for(const y of [7.55,7.73,9.966,10.17])wall.box(pinkStone,0,y,.353,14.36,.12,.164);
  for(let i=0;i<9;i++)panel(wall,backdrop,(i-4)*1.50,8.86,.368,1.493,2.14);
  for(const end of [-1,1]){
    wall.box(granite,end*7.125,8.95,0,.52,3.28,.91);
  }
  roof(wall,{w:15.29,d:2.22,y:10.52,rise:.66,tone:"grey",upturn:.17,decor:false});
  if(!map)for(let i=-12;i<=12;i++)for(let s=0;s<3;s++){
    wall.box(pinkStone,i*.552,10.08+s*.134,.359+s*.046,.12+s*.133,.119,.123);
  }
  for(let i=0;i<9;i++){
    const x=(i-4)*1.47,dir=i%2===0?1:-1;
    const bend=i*.22;
    const anchors=[[.52,8.56],[-.38,8.45],[-.45,8.77],[.21,8.90],[.43,9.10],[-.04,9.36],[.16,9.58],[.49,9.58]];
    const path=new T.CatmullRomCurve3(anchors.map(([a,b],j)=>wall.point(x+dir*(a+.067*Math.sin(j+bend)),
      b+.068*Math.sin(j*.79+bend),.401+(j/anchors.length)*.067)));
    const warp=path.getPoints(map?11:26);
    dragon(wall.p,carvedDragon,warp,.079,oldGranite);
    for(const [u,s] of [[.27,1],[.41,-1],[.59,1],[.76,-1]]){
      const a=path.getPoint(u),b=a.clone().add(v(.205*s,.131,.037));
      const c=b.clone().add(v(.118*s,-.105,.010));
      beam(wall.p,carvedDragon,a,b,.053,.048,roller);
      beam(wall.p,carvedDragon,b,c,.045,.041,roller);
      if(!map)for(let j=-1;j<=1;j++)beam(wall.p,oldGranite,c,c.clone().add(v(.074*s,-.048+j*.051,0)),.021,.020,roller);
    }
    if(!map)for(let j=0;j<8;j++){
      const a=wall.point(x+(j-4)*.155,8.01+.055*Math.sin(j+i),.449);
      inst(wall.p,stoneForm,oldGranite,a.x,a.y,a.z,.087,.067,.027,j%3);
    }
  }

  const whole=[[-52.9,.12],[-42,-31],[-33.3,-49.5],[-19.8,-45.2],[-11.34,-73.27],
    [46.7,-54.2],[50.3,-45.3],[112.8,-32.95],[115.5,-8.32],[115.46,12.51],[104.1,24.11],
    [87.22,32.66],[72.32,41.18],[67.80,54.53],[70.08,81.26],[64.64,86.1],[52.5,83.77],
    [48.63,80.52],[21.72,80.07],[22.19,69.18],[6.21,62.79],[-13.94,62.43],[-24.1,57.18],
    [-38.91,41.78],[-43.97,35.84],[-34.43,26.63],[-39.59,17.08],[-40.41,4.88]];
  slab(terraces,cliff,whole,-1.89,1.18,soil);
  const waterTex=texture(512,512,(c,w,h)=>{
    c.fillStyle="#62775e";c.fillRect(0,0,w,h);
    for(let i=0;i<3700;i++){
      const x=rand()*w,y=rand()*h,r=2+rand()*15;
      c.strokeStyle=i%4?"#a0b49a35":"#223f346e";c.lineWidth=.46+rand()*.85;
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+r*.49,y-1.9,x+r,y-.18);c.stroke();
    }
  },true);
  const water=material("#5f8270",.61,{map:waterTex,bumpMap:waterTex,bumpScale:.059,metalness:.18});
  {
    const f=local(group("wts_yuk_yik_fountain",five),30.72,34.62),y=datum.zodiac+.86;
    const rings=[ellipse(30.72,34.62,2.19,2.17,36),ellipse(30.72,34.62,1.91,1.89,36)];
    surface(f.p,water,rings[1],y+.30,3.6);
    for(let i=0;i<36;i++){
      const j=(i+1)%36,p=(k,t,h)=>v(rings[k][t][0],y+h,rings[k][t][1]);
      quad(f.p,oldGranite,p(0,i,0),p(0,j,0),p(0,j,.48),p(0,i,.48));
      quad(f.p,granite,p(0,j,.48),p(1,j,.48),p(1,i,.48),p(0,i,.48));
      quad(f.p,carved,p(1,i,.48),p(1,j,.48),p(1,j,.30),p(1,i,.30));
    }
    const lotus=material("#b9857e",.79);
    for(let i=0;i<12;i++){
      const a=i*TAU/12,p=f.point(Math.cos(a)*.41,y+.47,Math.sin(a)*.41);
      inst(f.p,stoneForm,lotus,p.x,p.y,p.z,.25,.125,.155,-a);
    }
    f.box(bronze,0,y+.48,0,.24,.26,.26);
  }
  const moss=material("#738453",.98),lily=material("#667d40",.95);
  const reeds=material("#6e834e",.95),foliage=material("#7a8859",.97);
  const pink=material("#ddaaad",.87),fishColors=["#a95832","#be9461","#d7b581","#875c43"].map(c=>material(c,.81));
  const pondEast=[[32.1,-14.7],[36.6,-23],[42.0,-26.1],[47.62,-29.6],[53.16,-31.48],
    [61.13,-29.5],[70.48,-30.91],[80.83,-28.39],[88.31,-24.22],[87.46,-17.71],
    [84.5,-12.8],[78.47,-9.91],[69.06,-8.18],[60.23,-9.59],[51.2,-10.50],[42.65,-9.08],[36.8,-10.23]];
  const pondNorth=[[-15.90,-35.23],[-13.82,-43.14],[-6.37,-48.07],[3.5,-48.93],
    [10.83,-46.30],[16.72,-41.42],[18.12,-36.9],[13.98,-32.15],[7.64,-30.0],[-.67,-30.86],[-9.86,-30.11]];
  const pondWest=[[-38.71,-11.49],[-31.05,-15.52],[-26.0,-13.66],[-22.92,-9.5],
    [-20.61,-4.25],[-22.18,1.62],[-26.03,4.23],[-32.83,3.5],[-37.49,-.97]];
  const gardenTop=[[-41.78,-15.94],[-41.88,-38.81],[-32.74,-48.51],[-18.93,-46.83],
    [-10.9,-71.1],[44.15,-52.22],[51.02,-43.2],[77.06,-38.61],[104.48,-33.21],
    [110.03,-22.38],[105.61,-8.13],[101.27,-5.17],[88.05,-2.7],[73.32,-1.16],
    [62.6,-.87],[52.71,-4.16],[40.24,-5.8],[37.08,-5.87],[32.49,-9.37],[27.64,-15.70],
    [16.40,-15.60],[14.68,-13.35],[-14.15,-13.3],[-17.10,-8.8],[-20.02,5.62],
    [-25.74,9.63],[-35.19,8.18],[-43.13,2.2]];
  function landWithHoles(p,outline,holes,y){
    const contour=outline.map(([x,z])=>new T.Vector2(x,-z));
    const cuts=holes.map(path=>path.map(([x,z])=>new T.Vector2(x,-z)));
    const all=contour.concat(...cuts);
    for(const tri of T.ShapeUtils.triangulateShape(contour,cuts)){
      const a=all[tri[0]],b=all[tri[1]],c=all[tri[2]];
      if(b.clone().sub(a).cross(c.clone().sub(a))<0)tri.reverse();
      const q=tri.map(i=>all[i]);
      face(p,gardenSoil,q.map(a=>v(a.x,y,-a.y)),q.flatMap(a=>[a.x/16,-a.y/16]));
    }
  }
  const gardenSoil=material("#8f9674",.97,{map:texture(512,512,(c,w,h)=>{
    c.fillStyle="#72795d";c.fillRect(0,0,w,h);
    const palettes=["#394f36a3","#70814e90","#495a3f8c","#8b895473","#a2966265"];
    for(let i=0;i<195;i++){
      const x=rand()*w,y=rand()*h,r=20+rand()*71,k=palettes[i%palettes.length],g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,k);g.addColorStop(1,k.slice(0,7)+"00");
      c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
    }
    for(let i=0;i<10500;i++){
      c.fillStyle=i%3?"#3a4f3369":"#ceb87d40";
      c.fillRect(rand()*w,rand()*h,.58+rand()*2.6,.63+rand()*1.55);
    }
  },true)});
  landWithHoles(garden,gardenTop,[pondEast,pondNorth,pondWest],datum.garden-.32);
  const waterY=datum.garden-.87;
  for(const [i,path] of [pondEast,pondNorth,pondWest].entries()){
    const p=group("wts_pond_"+i,garden);
    surface(p,water,path,waterY,6.87);
    for(const [j,[x,z]] of path.entries()){
      const [xx,zz]=path[(j+1)%path.length],a=v(x,waterY-.12,z),b=v(xx,waterY-.12,zz);
      quad(p,oldGranite,a,b,b.clone().add(v(0,.69,0)),a.clone().add(v(0,.69,0)));
      quad(p,oldGranite,b,a,a.clone().add(v(0,.69,0)),b.clone().add(v(0,.69,0)));
      if(!map){
        const n=Math.max(1,Math.round(a.distanceTo(b)*1.75));
        for(let k=0;k<n;k++){
          const q=a.clone().lerp(b,(k+.29+rand()*.36)/n),r=.14+.45*rand();
          inst(p,stoneForm,k%4===0?moss:oldGranite,q.x,q.y+.44+rand()*.18,q.z,r*.95,r*1.29,r*.85,k);
        }
      }
    }
  }
  {
    // The 2024 lotus-pond statue is white-robed and stands on a blue lotus.
    const f=local(group("wts_guanyin_in_lotus_pond",garden),73.89,-19.07,-.76),y=waterY+.14;
    const aqua=material("#447b86",.62),porcelain=material("#eee7d6",.68),
      skin=material("#d6b698",.81),sash=material("#bdab91",.74);
    round(f.p,aqua,73.89,y+.09,-19.07,.751,.19);
    for(let i=0;i<14;i++){
      const a=i*TAU/14,q=f.point(.66*Math.cos(a),y+.212,.66*Math.sin(a));
      inst(f.p,stoneForm,i%2?aqua:jade,q.x,q.y,q.z,.262,.208,.146,f.angle-a);
    }
    const body=f.point(0,y+1.13,0),neck=f.point(0,y+1.83,.015),head=f.point(0,y+2.11,.032);
    inst(f.p,sphere,porcelain,body.x,body.y,body.z,.51,.857,.39,f.angle);
    inst(f.p,sphere,porcelain,neck.x,neck.y,neck.z,.38,.45,.24,f.angle);
    inst(f.p,sphere,skin,head.x,head.y,head.z,.182,.266,.175,f.angle);
    const hair=f.point(0,y+2.33,-.071);
    inst(f.p,sphere,tarnish,hair.x,hair.y,hair.z,.16,.235,.159,f.angle);
    const crown=f.point(0,y+2.503,-.037);
    inst(f.p,stoneForm,lightGold,crown.x,crown.y,crown.z,.083,.134,.076,f.angle);
    for(let i=-3;i<=3;i++){
      beam(f.p,i%2?porcelain:sash,f.point(i*.078,y+1.79,.138),f.point(i*.153,y+.36,.293),.066,.048,roller);
    }
    for(const [s,b] of [[-1,1.49],[1,1.83]]){
      beam(f.p,porcelain,f.point(s*.26,y+1.75,0),f.point(s*.49,y+b,.26),.128,.113,roller);
      const hand=f.point(s*.51,y+b,.288);
      inst(f.p,stoneForm,skin,hand.x,hand.y,hand.z,.078,.079,.068);
    }
    beam(f.p,bronze,f.point(.51,y+1.85,.29),f.point(.63,y+2.36,.31),.018,.016,roller);
    const vase=f.point(-.53,y+1.53,.282);
    inst(f.p,sphere,white,vase.x,vase.y,vase.z,.076,.146,.072);
  }
  function pathLine(parent,points,width,y,m=paving){
    const curve=new T.SplineCurve(points.map(([x,z])=>new T.Vector2(x,z)));
    const n=Math.max(4,Math.ceil(curve.getLength()/1.30));
    const edges=(t)=>{
      const q=curve.getPointAt(t),d=curve.getTangentAt(t);
      return [v(q.x-d.y*width/2,y,q.y+d.x*width/2),v(q.x+d.y*width/2,y,q.y-d.x*width/2)];
    };
    for(let i=0;i<n;i++){
      const a=edges(i/n),b=edges((i+1)/n),u=i*.34,k=(i+1)*.34;
      face(parent,m,[a[1],a[0],b[0],b[1]],[0,u,1,u,1,k,0,k]);
    }
  }
  const walkY=datum.garden-.263;
  pathLine(garden,[[-40,7.41],[-39,-7.9],[-35.2,-22.01],[-23.63,-25.03],[-11.43,-25.54],
    [2.89,-25.13],[16.04,-23.15],[23.78,-20.18],[27.36,-13.43],[33.40,-6.10],[54.14,-5.41],
    [71.83,-4.68],[88.0,-6.85],[95.13,-12.30]],2.38,walkY);
  pathLine(garden,[[-37.35,-20.44],[-30.01,-31.3],[-23.39,-36.09],[-20.11,-44.57],
    [-14.11,-52.79],[1.09,-54.08],[20.88,-48.05],[36.18,-44.62],[49.63,-40.26],
    [65.0,-34.73],[84.08,-33.48],[101.1,-28.97],[100.90,-18.17],[95.24,-12.17]],2.45,walkY+.004);
  function bridge(a,b,w,height){
    const [x,z]=a,[xx,zz]=b,d=v(xx-x,0,zz-z),length=d.length();
    const side=v(-d.z,0,d.x).normalize(),base=walkY-.035;
    const at=(t,s=0)=>v(x,base+height*Math.sin(t*PI)**1.19,z).addScaledVector(d,t).addScaledVector(side,s);
    const count=Math.ceil(length/.62);
    for(let i=0;i<count;i++){
      const t=i/count,u=(i+1)/count;
      const [l,r,p,q]=[at(t,-w*.5),at(t,w*.5),at(u,w*.5),at(u,-w*.5)];
      quad(garden,paving,l,r,p,q,.81,.29);
      for(const [a,b] of [[l,q],[p,r]])quad(garden,granite,a,b,b.clone().add(v(0,-.261,0)),a.clone().add(v(0,-.261,0)),.26,.18);
      if(i%2===0)for(const s of [-1,1]){
        stoneRail(garden,at(t,s*w*.43),at(Math.min(1,(i+2)/count),s*w*.43),{pitch:3.99,h:.81,width:.19});
      }
    }
  }
  bridge([58.97,-5.97],[62.91,-34.93],3.42,1.21);
  bridge([19.50,-39.10],[11.69,-46.25],1.78,.61);
  const westGazebo=polygonPavilion(garden,"wts_west_pond_pavilion",-21.34,-31.07,3.78,walkY,
    {sides:6,tone:"green",height:3.21});
  const eastGazebo=polygonPavilion(garden,"wts_east_pond_pavilion",87.96,-21.56,4.14,walkY,
    {sides:6,tone:"green",height:3.24});
  plaque(westGazebo,"從心苑",0,10.38,2.44,1.57,.40,{reverse:true,background:"#214a68"});
  for(const p of [westGazebo,eastGazebo]){
    for(const s of [-1,1])p.box(edgeRed,s*1.30,walkY+.57,0,.24,.145,2.6);
  }
  const walks=[[-21.32,-26.05,-12.47,-25.94],[-12.47,-25.94,-3.72,-28.05],
    [40.49,-34.27,50.22,-35.73],[69.68,-33.24,81.42,-32.11],[82.57,-30.13,90.84,-27.21]];
  for(const [x,z,xx,zz] of walks){
    const w=Math.hypot(xx-x,zz-z),f=local(garden,(x+xx)/2,(z+zz)/2,Math.atan2(z-zz,xx-x));
    f.box(granite,0,walkY-.086,0,w,.165,1.99);
    for(const s of [-1,1])for(let i=0;i<=Math.ceil(w/2.18);i++){
      const a=f.point(lerp(-w/2,w/2,i/Math.ceil(w/2.18)),walkY+1.38,s*.755);
      round(garden,lacquer,a.x,a.y,a.z,.107,2.75);
    }
    roof(f,{w:w+.56,d:2.85,y:walkY+3.01,rise:.642,tone:"green",upturn:.18,decor:false});
  }
  function tree(parent,x,z,y,h,spread=1){
    const a=v(x,y,z),b=v(x+(rand()-.5)*h*.25,y+h*.69,z+(rand()-.5)*h*.19);
    beam(parent,treeBark,a,b,h*.032,h*.037,roller);
    const clusters=map?6:(z<-37||x>89)?8:11;
    for(let i=0;i<clusters;i++){
      const radius=h*(.09+.26*rand())*spread,theta=i*2.399963;
      const f=b.clone().add(v(radius*Math.cos(theta),(rand()*.264+.035)*h,radius*Math.sin(theta)));
      beam(parent,treeBark,b.clone().lerp(a,.12+rand()*.43),f,h*.010,h*.012,roller);
      for(let j=0;j<(map?2:6);j++){
        const r=h*(.071+rand()*.081)*spread;
        const u=f.clone().add(v((rand()-.5)*h*.27,(rand()-.5)*h*.19,(rand()-.5)*h*.26));
        inst(parent,(j%3)?leafForm:stoneForm,greenery[(i+j)%greenery.length],
          u.x,u.y,u.z,r*1.37,r*.76,r*1.12,theta+j*.18);
      }
    }
  }
  for(const [x,z,h] of [[-37,-38,7.4],[-27,-44,8.2],[-18,-54,7.9],[-9,-56,9.7],[-1,-56,8.9],
    [8,-50,7.0],[15,-54,9.1],[24,-47,9.0],[31,-44,7.3],[38,-41,7.1],
    [48,-39,7.4],[58,-40,7.8],[66,-37,8.53],[77,-36,7.7],[89,-33,8.02],[98,-29,6.93],
    [105,-24,7.65],[105,-16,6.5],[99,-10,6.93],[91,-9,5.24],[-31,-24,5.87],
    [-15,-26,7.32],[-7,-27,7.21],[3,-27,6.64],[18,-22,5.6],[25,-21,6.19],
    [-39,-26,6.16],[-41,-8,7.20],[-25,6,5.14],[-21,-18,5.06],[29,-16,5.15],
    [34,-11,4.65],[47,-7,4.75],[77,-2,3.83],[95,-3,4.20]]){
    tree(planting,x,z,datum.garden-.35,h);
  }
  for(const [x,z,y,h] of [[-31.5,20.6,1.18,7.17],[-27,27.4,1.18,5.12],[-24.8,32,1.18,5.97],[-24.3,39,1.18,5.24],
    [54.48,76.5,2.46,5.92],[41,73,2.46,5.19],[32.2,71.2,2.46,5.79],[26.4,77.1,2.46,5.09],
    [6.92,77.4,2.46,6.17],[-7.72,79.4,2.46,6.42],[-16.6,88.2,0,6.62],[17.57,102.2,0,5.61]]){
    tree(planting,x,z,y,h);
  }
  if(!map){
    const wallBed=rect(-29.11,-14.55,-12.24,-10.91);
    slab(planting,oldGranite,wallBed,7.11,7.38,soil);
    for(let i=0;i<91;i++){
      const x=lerp(-28.91,-14.76,i/91),z=lerp(-11.86,-11.24,rand()),r=.19+rand()*.145;
      inst(planting,i%2?leafForm:stoneForm,greenery[(i+2)%greenery.length],x,7.49+rand()*.31,z,r,r*.85,r,rand()*TAU);
    }
    for(const [x,z,w,d] of [[-36.1,-22.2,2.4,1.4],[-17.53,-47.9,2.8,1.6],
      [2.77,-50.53,2.9,1.67],[22.25,-45.91,2.8,1.4],[40.17,-38.84,4.5,1.57],
      [85.15,-34.27,3.61,1.85],[100.12,-26.7,3.25,1.86],[93.73,-18.44,2.13,1.91],
      [76.87,-7.01,3.2,1.09],[33.2,-18.08,1.83,1.45]]){
      for(let i=0;i<30;i++){
        const a=rand()*TAU,l=rand()**.5,r=.18+rand()*.28;
        inst(planting,i%3?leafForm:stoneForm,greenery[i%greenery.length],
          x+w*.5*l*Math.cos(a),walkY+.11+rand()*.31,z+d*.5*l*Math.sin(a),r*.98,r*.77,r*1.1,a);
      }
    }
    for(const [x,z,r] of [[37.77,-21.6,.91],[46.15,-18.81,1.05],[51.62,-23.45,1.03],[65.71,-24.17,1.16],
      [70.99,-16.89,.96],[75.22,-22.88,1.21],[81.68,-19.89,1.0],[.57,-39.89,.83],[6.4,-37.63,1.05],[-28.39,-4.21,.84]]){
      const outline=ellipse(x,z,r,r,24);
      slab(garden,oldGranite,outline,waterY-.07,waterY+.09,soil);
      for(let j=0;j<24;j++){
        const a=rand()*TAU,l=rand()**.61*r*.86;
        const px=x+Math.cos(a)*l,pz=z+Math.sin(a)*l;
        inst(garden,stoneForm,j%4?lily:foliage,px,waterY+.13+rand()*.2,pz,.14+rand()*.09,.031,.15+rand()*.11,a);
        if(j%9===0)inst(garden,stoneForm,pink,px,waterY+.338,pz,.077,.115,.078);
      }
      const f=local(garden,x,z);
      for(let j=0;j<13;j++){
        const a=rand()*TAU,l=r*.54+rand()*.19;
        beam(garden,reeds,f.point(l*Math.cos(a),waterY+.068,l*Math.sin(a)),
          f.point(l*Math.cos(a)+.13,waterY+.342+rand()*.38,l*Math.sin(a)),.014,.015,roller);
      }
    }
    for(let i=0;i<36;i++){
      const a=rand()*TAU,j=rand(),x=38.42+rand()*45.0,z=-23.08+rand()*8.22;
      if(Math.abs(x-61.7)<1.87)continue;
      inst(garden,stoneForm,fishColors[i%fishColors.length],x,waterY+.014,z,.17+j*.068,.019,.064+j*.018,a);
    }
    for(const [x,z,n,r] of [[-10.47,-32.75,12,1.45],[16.94,-35.2,9,1.01],[37.7,-11.4,8,.76],
      [83.54,-25.91,9,1.04],[89.93,-26.11,11,1.18],[-30.76,-11.56,10,1.19]]){
      for(let i=0;i<n;i++){
        const a=i*2.40,l=r*(.24+rand()*.46),h=r*(.14+rand()*.89);
        inst(garden,stoneForm,i%4===0?moss:oldGranite,x+l*Math.cos(a),waterY+h*.75,z+l*Math.sin(a),r*.38,h,r*.46,a);
      }
    }
    for(const [x,z] of [[56.92,-9.04],[57.90,-15.18],[58.79,-21.04],[59.55,-27.18],[61.6,-33.71]]){
      round(garden,black,x,walkY+1.17,z,.043,1.39);
      inst(garden,sphere,white,x,walkY+1.89,z,.144,.145,.144);
    }
  }

  const chamberLights=group("wts_interior_lighting",interior);
  if(!map){
    // The central altar sits under the coffered ceiling behind the open doors.
    const f=local(interior,0,0),y=hallBase;
    const carpet=material("#78252a",.92),warmFloor=material("#b69d7e",.89,{map:pavingMap});
    f.box(warmFloor,0,y+.017,-1,22.72,.039,12.72);
    f.box(carpet,0,y+.049,-.68,4.73,.033,10.24);
    f.box(edgeRed,0,y+4.43,-1.124,23.2,.16,12.0);
    f.box(darkLacquer,0,y+2.19,-7.071,22.39,4.35,.202);
    for(const x of [-10.55,-5.22,5.22,10.55])for(const z of [2.96,-3.58]){
      drumColumn(f,x,z,y,4.32,.258);
    }
    for(const x of [-8.90,-6.53,-4.13,-1.71,.69,3.24,5.63,8.02,10.35]){
      f.box(darkLacquer,x,y+4.26,-1.21,.232,.257,11.89);
      for(const z of [-6.30,-4.8,-3.24,-1.67,-.12,1.44,2.98,4.53]){
        f.box(darkLacquer,x,y+4.26,z,2.19,.229,.166);
        f.box(gold,x,y+4.184,z+.21,1.37,.066,.086);
        f.box(beamBlue,x,y+4.308,z+.65,1.70,.045,1.15);
        const q=f.point(x,y+4.216,z+.60);
        inst(interior,stoneForm,gold,q.x,q.y,q.z,.189,.131,.175);
      }
    }
    const ceilingBoss=local(interior,0,-3.55),bossY=y+4.03;
    for(const [i,r] of [2.98,2.72,2.43,2.14,1.86,1.54,1.21,.94,.74].entries()){
      for(let s=0;s<8;s++){
        const a=(s+.5)*TAU/8,b=a+TAU/8;
        const p=ceilingBoss.point(r*Math.cos(a),bossY+i*.028,r*Math.sin(a)),q=ceilingBoss.point(r*Math.cos(b),bossY+i*.028,r*Math.sin(b));
        beam(interior,i%2?gold:darkLacquer,p,q,.108,.133);
        if(i%2)for(let k=1;k<5;k++){
          const a=p.clone().lerp(q,k/5);
          inst(interior,stoneForm,lightGold,a.x,a.y-.086,a.z,.052,.051,.053,k);
        }
      }
    }
    for(const [x,w] of [[-7.71,3.09],[0,4.83],[7.72,3.09]]){
      f.box(edgeRed,x,y+.28,-4.96,w,.561,2.84);
      f.box(darkLacquer,x,y+1.282,-5.56,w*.86,.181,1.20);
      f.box(lightGold,x,y+1.383,-5.56,w*.88,.052,1.27);
      f.box(darkLacquer,x,y+.921,-5.56,w*.84,.069,1.16);
      for(const sx of [-1,1])for(const sz of [-1,1]){
        f.box(gold,x+sx*w*.40,y+.721,-5.56+sz*.5,.104,1.126,.114);
      }
      f.box(gold,x,y+2.75,-6.61,w*.878,2.692,.159);
      f.box(darkLacquer,x,y+2.75,-6.51,w*.778,2.428,.185);
      for(const s of [-1,1]){
        const xx=x+s*(w*.43);
        f.box(edgeRed,xx,y+2.72,-6.245,.18,1.89,.039);
        for(let j=0;j<9;j++){
          const h=y+1.96+j*.183;
          f.box(lightGold,xx,h,-6.214,.071,.022,.016);
          f.box(gold,xx+.023,h+.021,-6.211,.024,.064,.017);
        }
      }
      for(let a=0;a<6;a++){
        const xx=x+(a-2.5)*w*.137;
        f.box(rose,xx,y+1.41,-5.01,.114,.094,.112);
        f.box(gold,xx,y+1.523,-5.01,.035,.234,.055);
      }
    }
    const portraitMap=texture(416,512,(c,w,h)=>{
      const glaze=c.createLinearGradient(0,0,w,h);glaze.addColorStop(0,"#57362a");glaze.addColorStop(1,"#8e673f");
      c.fillStyle=glaze;c.fillRect(0,0,w,h);
      c.strokeStyle="#dac38a";c.lineWidth=11;c.strokeRect(19,18,w-38,h-36);
      for(let r=75;r>41;r-=6){
        c.lineWidth=1.7;c.beginPath();c.arc(w*.50,h*.289,r,0,TAU);c.stroke();
      }
      c.fillStyle="#762d2b";c.beginPath();c.moveTo(158,218);c.lineTo(266,219);c.lineTo(339,419);
      c.quadraticCurveTo(209,466,72,419);c.closePath();c.fill();
      c.fillStyle="#e1b67e";c.beginPath();c.ellipse(207,172,40,53,0,0,TAU);c.fill();
      c.fillStyle="#3b2b27";c.beginPath();c.moveTo(164,137);c.quadraticCurveTo(208,48,249,136);c.lineTo(248,151);
      c.lineTo(163,151);c.fill();
      for(const s of [-1,1]){
        c.fillRect(207+s*12-5,164,9,2.4);
        for(let j=0;j<7;j++){
          c.strokeStyle="#d4a766";c.lineWidth=1.8;
          c.beginPath();c.moveTo(200+s*(16+j*6),218);c.quadraticCurveTo(201+s*(22+j*9),319,212+s*(12+j*13),428);c.stroke();
        }
      }
    });
    panel(f,material("#e7d2a5",.76,{map:portraitMap,emissive:"#67452a",emissiveIntensity:.14}),
      0,y+2.80,-6.30,1.93,2.37);
    for(const s of [-1,1]){
      const frame=local(interior,s*3.38,-6.44);
      frieze(frame,0,y+3.06,0,1.30,1.87,.09);
      frame.box(gold,0,y+2.026,.102,1.25,.101,.096);
      for(const a of [-.69,.69])frame.box(gold,a,y+3.03,.076,.066,1.91,.101);
    }
    for(let i=0;i<28;i++){
      const a=i*TAU/28,x=1.20*Math.cos(a),z=-6.13,y0=y+2.79+1.40*Math.sin(a);
      const q=f.point(x,y0,z);
      inst(interior,stoneForm,lightGold,q.x,q.y,q.z,.051,.052,.033,a);
    }
    statue(f,-7.71,-6.14,y+1.43,1.36,3,gold);
    for(const [x,r,h] of [[-1.69,.37,.69],[0,.48,.82],[1.69,.37,.69]])urn(f,x,y+.093,-3.29,r,h,tarnish);
    for(const [x,z] of [[-7.80,-3.12],[-5.18,-3.12],[-2.50,-3.12],[0,-3.12],[2.5,-3.12],[5.18,-3.12],[7.80,-3.12],
      [-7.79,1.96],[-4.98,1.96],[4.98,1.96],[7.79,1.96]]){
      lantern(f,x,y+3.50,z,.249,true);
    }
    for(const x of [-7.1,-2.83,2.83,7.1]){
      const light=new T.PointLight("#ffd196",38,8.5,1.81);
      light.position.set(x,y+3.18,-3.50);chamberLights.add(light);
    }
    for(const s of [-1,1]){
      for(const z of [-5.14,-2.61,0,2.5]){
        const side=local(interior,s*11.36,z,-s*PI/2);
        frieze(side,0,y+2.65,0,2.25,1.50,.095);
      }
    }
  }

  for(const {p,m,positions,uvs,indices} of facets.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uvs,2));
    g.setIndex(indices);g.computeVertexNormals();
    mesh(p,g,m);
  }
  for(const {p,g,m,poses} of instances.values()){
    const batch=new T.InstancedMesh(g,m,poses.length);
    poses.forEach((pose,i)=>batch.setMatrixAt(i,pose));batch.computeBoundingBox();
    batch.castShadow=!map&&!m.transparent;batch.receiveShadow=!map;
    p.add(batch);
  }
  root.userData.detailViews={
    overview:{target:[28,5.5,21.0],theta:-.62,phi:.85,span:162,frameWidth:185,mobile:{span:177,frameWidth:184}},
    street:{target:[-14.95,3.29,104.09],theta:-.35,phi:1.47,distance:14.44,fieldOfView:59,
      mobile:{distance:19.35,fieldOfView:61}},
    entrance:{target:[48.7,5.19,70.3],theta:-.075,phi:1.49,distance:18.4,fieldOfView:60,mobile:{distance:22.0}},
    forecourt:{target:[.04,7.51,36.72],theta:-.04,phi:1.524,distance:22.31,fieldOfView:60,mobile:{distance:26.42}},
    main:{target:[0,11.83,2.52],theta:.021,phi:1.641,distance:28.4,fieldOfView:58,
      mobile:{target:[0,11.32,2.52],distance:31.0,fieldOfView:67}},
    ridge:{target:[4.17,16.49,6.17],theta:.62,phi:1.19,span:14.35,frameWidth:24.3},
    altar:{target:[0,9.74,-4.65],theta:.03,phi:1.551,distance:9.34,fieldOfView:63,exposure:1.14,
      lightScale:[.27,.29,.23],mobile:{fieldOfView:66}},
    dragonwall:{target:[-21.85,8.98,-13.46],theta:.41,phi:1.50,distance:9.21,fieldOfView:60,mobile:{distance:13.5}},
    five:{target:[31.42,8.6,15.55],theta:.70,phi:.80,span:54,frameWidth:70,mobile:{span:68,frameWidth:58}},
    garden:{target:[67.73,7.96,-22.96],theta:-.56,phi:1.08,span:38.2,frameWidth:53.3,
      mobile:{target:[66.7,8.51,-22.5],theta:-.77,span:43.0,frameWidth:46.7}}
  };
  root.userData.setPreviewView=view=>{
    const inside=view==="altar";
    planting.visible=!inside;
    terraces.visible=!inside;
    architecture.visible=!inside;
    interior.visible=!map&&(inside||view==="main");
    chamberLights.visible=inside;
  };
  root.userData.setPreviewView("map");
  return root;
};
