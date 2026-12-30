// The pool's water seen from near by (photographs of 2018 to 2023): brown yellow, rippled, the square tiles of the bed showing
// through close to the feet and bent by the ripples, and on it the dome, the sky and the bronze's legs, worked out in the shader:
// the dome as two half ellipsoids, each leg as an upright line. No second rendering of the scene.
window.SpaceMuseumWater=({T,hk,M,D,CRAB,WATER,LEGS})=>{
  const f=x=>x.toFixed(4),NOISE=`float wHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float wNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wHash(i),wHash(i+vec2(1.,0.)),f.x),mix(wHash(i+vec2(0.,1.)),wHash(i+1.),f.x),f.y);}`;
  M.water.transparent=false;M.water.opacity=1;M.water.needsUpdate=true;
  hk.shader(M.water,"space-pool-near",`{
    vec3 eye=wAtlas?wEye:cameraPosition;vec2 q=hkPos.xz;vec3 see=normalize((hkLocal*vec4(hkWorld-eye,0.)).xyz);float px=max(length(fwidth(q)),1e-3),down=max(-see.y,.02);
    // ripples: three sizes, each fading out where a pixel no longer resolves it
    vec3 k=1.-smoothstep(vec3(.12,.05,.02),vec3(.6,.22,.09),vec3(px));vec2 e=vec2(.01,0.),g=vec2(wWave(q+e.xy,k)-wWave(q-e.xy,k),wWave(q+e.yx,k)-wWave(q-e.yx,k))/.02;
    vec3 n=normalize(vec3(-g.x,1.,-g.y));float facing=max(.02,-dot(see,n)),F=.03+.97*pow(1.-facing,5.),loose=1.-k.y;
    // the bed, .2 m down and bent by the ripples: square tiles, their joints, and the round slab under the bronze
    vec2 b=q+see.xz/max(down,.28)*.12-g*.26;float w=px*.8/sqrt(max(down,.05))+.002,c=distance(b,vec2(${f(CRAB[0])},${f(CRAB[1])}));vec2 id=floor(b/.11),j=abs(fract(b/.11)-.5)*.11;
    float joint=max(smoothstep(.0508-w,.0528+w*.3,j.x),smoothstep(.0508-w,.0528+w*.3,j.y))*(1.-smoothstep(.012,.05,w)),slab=1.-smoothstep(1.42-w,1.42+w,c);
    float mud=wNoise(b*.45)*.6+wNoise(b*1.7+3.)*.4,near=smoothstep(.12,.45,down),steep=smoothstep(.24,.55,down)*(1.-smoothstep(3.,8.5,distance(hkWorld,eye)));   // only right at the edge does the bed show grey; from any height the water is brown
   
    vec3 bed=mix(vec3(.62,.50,.33),vec3(.58,.66,.80),steep)*(.86+.28*mud)*(1.+(wHash(id)-.5)*.16*(1.-smoothstep(.016,.055,w)));
    bed*=mix(vec3(1.),vec3(.62,.58,.52),joint*mix(.45,1.,near)*(1.-slab));bed*=mix(vec3(1.),vec3(.70,.72,.76)*(.88+.24*wNoise(b*40.)),slab);bed*=1.-.4*smoothstep(.05+w,.0,abs(c-1.46));
    // Murky water evens out sun and shade: the colour is its own, the shadow of the dome on it faint.
    float L=dot(outgoingLight,vec3(.3,.59,.11));vec3 col=mix(outgoingLight,L*vec3(1.05,.98,.90),.85)*mix(1.60,.61,smoothstep(.07,.26,L))*bed*(1.+.9*wWave(b*1.3+7.,k)*8.*k.y);
    // what the mirrored ray meets
    vec3 r=reflect(see,n);r.y=abs(r.y)+.01;r=normalize(r);
    float side=atan(r.z,r.x),town=.10+.22*wNoise(vec2(side*5.,1.))*smoothstep(.5,-.4,r.z),blur=.05+.12*loose;
    vec3 back=mix(vec3(.15,.14,.115),mix(vec3(.36,.345,.31),vec3(.25,.265,.285),smoothstep(.15,.9,r.y)),smoothstep(town-blur,town+blur,r.y));
    vec2 o=q-vec2(${f(D.O[0])},${f(D.O[1])}),A=vec2(${f(D.along[0])},${f(D.along[1])}),X=vec2(${f(D.across[0])},${f(D.across[1])});
    vec3 P=vec3(dot(o,A)-30.5,dot(o,X),${f(WATER-D.Y)}),V=vec3(dot(r.xz,A),dot(r.xz,X),r.y);
    for(int i=0;i<2;i++){float L=i==0?30.8:20.85;vec3 S=vec3(L,20.86,20.75),p=P/S,v=V/S;float a=dot(v,v),h=dot(p,v),d=h*h-a*(dot(p,p)-1.);if(d>0.){float t=(-h-sqrt(d))/a;vec3 m=P+V*t;
      if(t>0.&&(i==0?m.x<=0.:m.x>=0.)){vec3 u=normalize(m/S/S);float rib=.9+.2*wNoise(vec2(m.x*1.7,m.y*1.7));back=mix(vec3(.115,.085,.06),vec3(.30,.30,.27)*(.80+.35*u.z)*rib,smoothstep(-1.15,-1.0,m.z));}}}
    ${LEGS.length?`for(int i=0;i<${LEGS.length};i++){vec2 u=wLegs[i]-q,h=normalize(r.xz);float l=dot(u,h),s=abs(u.x*h.y-u.y*h.x),y=l*r.y/max(length(r.xz),.001);if(l>0.)back=mix(back,vec3(.045,.060,.050),(1.-smoothstep(.07,.10+px,s))*(1.-smoothstep(1.75,1.95,y)));F=mix(F,max(F,.42),l>0.?(1.-smoothstep(.07,.10+px,s))*(1.-smoothstep(1.75,1.95,y))*(1.-smoothstep(3.,8.,l)):0.);}`:""}
    outgoingLight=mix(col,back*wDay,clamp(F*1.1,0.,.94));
  }`,{wDay:hk.strength,wEye:{value:hk.view.eye},wAtlas:hk.view.onMap,wLegs:{value:LEGS.map(p=>new T.Vector2(...p))}},`uniform mat4 hkLocal;uniform float wDay;uniform vec3 wEye;uniform bool wAtlas;uniform vec2 wLegs[${Math.max(1,LEGS.length)}];${NOISE}
    float wWave(vec2 q,vec3 k){vec2 s=q+.35*vec2(wNoise(q*.9),wNoise(q*.9+9.));return .016*k.x*wNoise(s*vec2(1.9,2.4))+.0082*k.y*wNoise(s*vec2(5.2,6.6)+3.)+.0050*k.z*wNoise(s*vec2(12.,15.)+7.);}`);
  // The jets are thin and broken, white where they fall in; the foam is ragged and sends out small rings.
  M.jet=new T.MeshStandardMaterial({color:"#eef1ef",roughness:.25,transparent:true,opacity:.8,depthWrite:false});M.foam=new T.MeshStandardMaterial({color:"#f2f3f0",roughness:.6,transparent:true,depthWrite:false,side:T.DoubleSide});
  for(const m of [M.jet,M.foam])m.defines={...m.defines,USE_UV:""};
  hk.shader(M.jet,"space-jet-v1",`diffuseColor.a*=mix(.62,1.,vUv.x)*smoothstep(.02+.24*vUv.x*vUv.x,.42,wNoise(vec2(vUv.x*26.+hkPos.x*9.,vUv.y*3.+hkPos.z*7.)));`,{},NOISE);
  hk.shader(M.foam,"space-foam-v1",`{vec2 p=(vUv-.5)*2.;float r=length(p),a=wNoise(hkPos.xz*34.)*.6+wNoise(hkPos.xz*80.)*.4;float white=smoothstep(.34,.92,a+.62-1.25*r),ring=(.5+.5*sin(r*34.+a*3.))*smoothstep(1.,.35,r)*.22;diffuseColor.a=max(white*.62,ring);}`,{},NOISE);
};
