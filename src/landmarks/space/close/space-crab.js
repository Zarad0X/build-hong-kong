// "Fook Bor General", Cheung Yee, bronze, 1984: eight jointed legs, a thin plate, two upright arms with a claw lying across each.
// Measured on the photograph of 2018-01-09 (camera solved from nine nodes of the dome) and checked against 2017-11-25.
// Every foot stands where that photograph shows it, [x, z] from the middle.
window.SpaceMuseumCrab={
  feet:[[-1.08,-.06],[-.76,.79],[-.46,.98],[.51,.96],[1.10,.07],[.80,-.74],[.38,-1.01],[-.50,-1.00]],
  build({T,hk,M,CRAB,group,std}){
    const g=group,[X,Z]=CRAB,lots=new Map(),V=(x,y,z)=>new T.Vector3(x,y,z),part=m=>{if(!lots.has(m))lots.set(m,{p:[],n:[],c:[]});return lots.get(m);};
    const add=(m,geometry,matrix)=>{const q=(geometry.index?geometry.toNonIndexed():geometry).clone().applyMatrix4(matrix??new T.Matrix4()),l=part(m);for(const v of q.attributes.position.array)l.p.push(v);for(const v of q.attributes.normal.array)l.n.push(v);};
    // A limb: oval rings along a line. Each ring: place, half width in the plane of the leg, half width across it, slant of the cut.
    const loft=(m,rings,across,n=12)=>{const P=[],A=across.clone().normalize();rings.forEach(([p,a,b,cut=0],i)=>{const d=(rings[Math.min(i+1,rings.length-1)][0]).clone().sub(rings[Math.max(i-1,0)][0]).normalize(),u=new T.Vector3().crossVectors(A,d).normalize();P.push(Array.from({length:n},(_,k)=>{const f=k/n*Math.PI*2,c=Math.cos(f),s=Math.sin(f);return p.clone().addScaledVector(u,a*c).addScaledVector(A,b*s).addScaledVector(d,cut*c);}));});
      const pos=[],tri=(a,b,c)=>pos.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);for(let i=1;i<P.length;i++)for(let k=0;k<n;k++){const a=P[i-1][k],b=P[i-1][(k+1)%n],c=P[i][(k+1)%n],d=P[i][k];tri(a,b,c);tri(a,c,d);}
      for(const [ring,flip] of [[P[0],true],[P.at(-1),false]]){const c=ring.reduce((s,p)=>s.add(p),V(0,0,0)).multiplyScalar(1/n);for(let k=0;k<n;k++){const a=ring[k],b=ring[(k+1)%n];flip?tri(c,b,a):tri(c,a,b);}}
      const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      // smooth along and round the limb, sharp at the cuts
      const key=(i)=>[0,1,2].map(k=>Math.round(pos[i*3+k]*2000)).join(),N=new Map(),fn=[];for(let i=0;i<pos.length/9;i++){const a=V(...pos.slice(i*9,i*9+3)),b=V(...pos.slice(i*9+3,i*9+6)),c=V(...pos.slice(i*9+6,i*9+9)),f=b.sub(a).cross(c.sub(a));fn.push(f);for(let k=0;k<3;k++){const w=key(i*3+k);(N.get(w)??N.set(w,[]).get(w)).push(f);}}
      const nn=[];for(let i=0;i<fn.length;i++)for(let k=0;k<3;k++){const own=fn[i].clone().normalize(),s=V(0,0,0);for(const f of N.get(key(i*3+k)))if(f.lengthSq()>0&&f.clone().normalize().dot(own)>.55)s.add(f);s.normalize();nn.push(s.x,s.y,s.z);}
      q.setAttribute("normal",new T.Float32BufferAttribute(nn,3));add(m,q);};
    const eye=(p,dir,r=.013)=>{const q=new T.Quaternion().setFromUnitVectors(V(0,0,1),dir.clone().normalize()),k=new T.Matrix4().compose(p,q,V(1,1,1));add(M.bronzeDark,new T.RingGeometry(r,r*1.75,10),k);add(M.bore,new T.CircleGeometry(r*1.02,10),k);};
    M.bore=std("#0c0f0e",.9);M.verdigris=std("#66766b",.6,.1);
    const Y=1.64;                                        // top of the knees
    this.feet.forEach(([x,z],i)=>{
      const R=Math.hypot(x,z),o=V(x/R,0,z/R),t=V(-o.z,0,o.x),at=(r,y)=>V(X+o.x*r,y,Z+o.z*r),K=R-.02;
      // thigh: three pieces, sagging a little between the boss under the plate and the knee
      const thigh=[[.13,-.10,.05,.05],[.17,-.105,.062,.06],[.32,-.142,.068,.062],[.41,-.150,.072,.066],[.56,-.140,.070,.066],[.69,-.110,.066,.062],[.80,-.09,.066,.060],[K-.06,-.075,.072,.066]].filter(k=>k[0]<K);
      loft(M.bronze,thigh.map(([r,y,a,b,c=0])=>[at(r,Y+y),a,b,c]),t);
      const seam=(p,q,a,b,cut)=>loft(M.bore,[[p,a,b,cut],[q,a,b,cut]],t);
      seam(at(.402,Y-.149),at(.410,Y-.150),.0735,.0675,.012);seam(at(.684,Y-.112),at(.691,Y-.110),.0675,.0635,-.014);seam(at(R+.005,1.099),at(R+.005,1.092),.0825,.0665,.006);
      // knee, a big round knob, and the neck below it
      loft(M.bronze,[[-.085,.0,.02],[-.08,.048,.044],[-.055,.074,.066],[-.01,.086,.074],[.05,.082,.071],[.10,.062,.058],[.115,.03,.03]].map(([s,a,b])=>[at(K+.005+s*.35,Y-.10-s),a,b]),t);
      // upper shin: two pieces, the lower one a sleeve cut on the slant
      loft(M.bronze,[[1.41,.045,.045],[1.37,.062,.056],[1.30,.080,.064],[1.16,.084,.067],[1.09,.081,.065],[1.02,.082,.067],[.955,.080,.066,.05],[.95,.066,.052,.05]].map(([y,a,b,c=0])=>[at(R+.005,y),a,b,c]),t);
      // lower shin and foot
      loft(M.bronzeDark,[[1.0,.064,.052],[.80,.068,.054],[.55,.062,.048],[.345,.054,.043,.012],[.34,.040,.034,.012]].map(([y,a,b,c=0])=>[at(R,y),a,b,c]),t);
      loft(M.verdigris,[[.36,.042,.034],[.17,.043,.035],[-.12,.040,.033]].map(([y,a,b])=>[at(R-.004,y),a,b]),t);
      for(const [y,a,b] of [[1.29,.080,.064],[1.17,.084,.067],[1.05,.082,.067],[.78,.068,.054],[.42,.057,.045],[.13,.042,.034]]){eye(at(R+.006+a,y),o,.012);for(const s of [-1,1])eye(at(R+.004,y).addScaledVector(t,s*(b+.002)),t.clone().multiplyScalar(s),.012);}
      for(const [r,y,b] of [[.27,-.115,.063],[.49,-.13,.068],[.62,-.115,.065],[.77,-.095,.064]])for(const s of [-1,1])eye(at(r,Y+y+.012).addScaledVector(t,s*(b+.001)),t.clone().multiplyScalar(s),.011);
    });
    // the boss under the plate, the plate, and the low folded back of the shell on it
    loft(M.bronzeDark,[[Y-.17,.10,.10],[Y-.15,.17,.17],[Y-.05,.18,.18]].map(([y,a,b])=>[V(X,y,Z),a,b]),V(1,0,0),14);
    {const s=new T.Shape([[-.42,-.16],[-.24,-.36],[.10,-.44],[.33,-.30],[.36,-.05],[.27,.22],[.05,.42],[-.20,.37],[-.38,.16]].map(p=>new T.Vector2(p[0],-p[1]))),q=new T.ExtrudeGeometry(s,{depth:.018,bevelEnabled:false});q.rotateX(-Math.PI/2);add(M.bronzeDark,q,new T.Matrix4().makeTranslation(X,Y-.062,Z));
      const y=Y-.043,F=(...p)=>{const v=p.map(([a,h,b])=>V(X+a,y+h,Z+b)),e=new T.BufferGeometry(),l=[];for(let i=1;i<v.length-1;i++)l.push(...v[0],...v[i],...v[i+1]);e.setAttribute("position",new T.Float32BufferAttribute(l,3));e.computeVertexNormals();add(M.bronze,e);};
      // three folds, each a wedge that rises towards the arms
      const fold=(a,b,c,d,h,k)=>{const A=[a[0],0,a[1]],B=[b[0],0,b[1]],C=[c[0],h,c[1]],D=[d[0],k,d[1]],C0=[c[0],0,c[1]],D0=[d[0],0,d[1]];F(A,B,C,D);F(B,C0,C);F(A,D,D0);F(C,C0,D0,D);};
      fold([-.40,-.14],[-.37,.14],[-.07,.17],[-.09,-.03],.115,.135);fold([-.23,-.33],[-.39,-.15],[-.09,-.04],[-.02,-.20],.13,.08);fold([-.36,.17],[-.19,.35],[.0,.25],[-.07,.18],.06,.11);fold([.30,-.27],[.08,-.40],[.02,-.30],[.12,-.20],.05,.07);}
    for(const [a,b,h] of [[.03,.33,.13],[.17,.20,.12],[.20,.02,.10],[.22,-.12,.13]])loft(M.bronze,[[0,.030,.030],[.03,.022,.022],[h*.7,.016,.016],[h,.005,.005]].map(([y,r,s])=>[V(X+a,Y-.045+y,Z+b),r,s]),V(1,0,0),8);
    // arms and claws: the claw lies on the arm like a hammer's head, the elbow behind, two toothed pincers in front
    for(const [foot,top,dir,rise] of [[[-.03,.14],[-.10,.23],[.80,.60],-.03],[[.07,-.15],[.10,-.24],[.99,-.12],.03]]){
      const a=V(X+foot[0],Y-.05,Z+foot[1]),b=V(X+top[0],2.12,Z+top[1]),d=V(dir[0],0,dir[1]).normalize(),t=V(-d.z,0,d.x),L=(k,bend=0)=>a.clone().lerp(b,k).addScaledVector(d,bend);
      loft(M.bronze,[[0,.04,.04,.03],[.05,.055,.045,.028],[.2,.060,.046,.015],[.45,.068,.048,-.012],[.75,.076,.050,-.012],[.96,.076,.050,0],[1,.066,.040,0]].map(([k,u,v,e])=>[L(k,e),u,v]),t);
      for(const k of [.22,.74])for(const s of [-1,1])eye(L(k,k<.5?.012:-.012).addScaledVector(t,s*.0505),t.clone().multiplyScalar(s),.012);
      const pts=[[-.24,.03],[-.235,.12],[-.19,.145],[-.10,.135],[.02,.165],[.09,.225],[.17,.255],[.285,.262],[.255,.235],[.235,.222],[.22,.232],[.20,.205],[.18,.212],[.165,.182],[.145,.188],[.12,.145],[.15,.120],[.19,.128],[.205,.117],[.235,.137],[.25,.130],[.275,.160],[.29,.156],[.36,.205],[.335,.13],[.28,.065],[.20,.022],[.10,.0],[0,-.004],[-.12,.004]];
      const s=new T.Shape(pts.map(p=>new T.Vector2(...p))),q=new T.ExtrudeGeometry(s,{depth:.045,bevelEnabled:true,bevelSize:.012,bevelThickness:.026,bevelSegments:3});q.translate(0,0,-.0225);
      // thinner towards the tips
      const p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,p.getZ(i)*(x>0?1-.62*Math.min(1,x/.36):1+.25*Math.max(0,-x-.12)/.12));}q.computeVertexNormals();
      const m=new T.Matrix4().makeBasis(d.clone().multiplyScalar(Math.cos(rise)).add(V(0,Math.sin(rise),0)),V(-d.x*Math.sin(rise),Math.cos(rise),-d.z*Math.sin(rise)),new T.Vector3().crossVectors(d,V(0,1,0)));m.setPosition(b.clone().add(V(0,.005,0)));add(M.bronze,q,m);
      for(const [x,y] of [[-.18,.075],[.0,.08],[.14,.07]])for(const s_ of [-1,1]){const n=t.clone().multiplyScalar(s_),w=x>0?1-.62*x/.36:1+.25*Math.max(0,-x-.12)/.12;eye(V(x,y,0).applyMatrix4(m).addScaledVector(n,.0485*w+.002),n,.013);}
    }
    // Forty years of weather: pale grey green above, blue black below, run down in streaks.
    const AGE=(low,high)=>`{vec3 p=hkPos;float up=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz).y,a=atan(p.x-${X.toFixed(2)},p.z-${Z.toFixed(2)});
      float s=bNoise(vec2((p.x+p.z)*38.+bNoise(p.xy*9.)*2.,p.y*3.2+(p.x-p.z)*2.))*.6+bNoise(vec2((p.x-p.z)*90.,p.y*9.))*.4,b=bNoise(p.xz*7.+p.y*5.)*.6+bNoise(vec2(p.x*23.+p.z*17.,p.y*21.))*.4;
      float k=clamp(${low}+${high}*(.55*s+.45*b)+.22*up,0.,1.);float v=bNoise(vec2((p.x*1.3+p.z)*46.,p.y*1.5+(p.x-p.z)*3.))*.65+bNoise(vec2((p.x-p.z)*31.,p.y*4.))*.35;outgoingLight*=mix(vec3(.40,.47,.45),vec3(1.04),smoothstep(.34,.56,v+.18*up));outgoingLight*=mix(vec3(.26,.32,.32),mix(vec3(.72,.80,.76),vec3(1.08,1.04,.94),smoothstep(.3,.75,b)),smoothstep(.10,.75,k));}`;
    const DECL=`uniform mat4 hkLocal;float bHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float bNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bHash(i),bHash(i+vec2(1.,0.)),f.x),mix(bHash(i+vec2(0.,1.)),bHash(i+1.),f.x),f.y);}`;
    hk.shader(M.bronze,"space-bronze-v2",AGE(".08","1.30"),{},DECL);hk.shader(M.bronzeDark,"space-bronze-v2d",AGE("-.08","1.32"),{},DECL);hk.shader(M.verdigris,"space-bronze-v2g",AGE("-.25","1.3"),{},DECL);
    for(const [m,l] of lots){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(l.p,3));q.setAttribute("normal",new T.Float32BufferAttribute(l.n,3));const o=new T.Mesh(q,m);o.name="space_museum_crab_"+(m===M.bronze?"upper":m===M.bore?"holes":m===M.verdigris?"feet":"legs");g.add(o);}
  },
};
