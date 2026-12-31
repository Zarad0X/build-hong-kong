// Old trees and old walls, for any street area: window.HK_STREET_OLD(seed). Each area gives the measured trees and lengths of wall;
// the boughs and the cutting of the stones are drawn by lot, always the same for the same seed.
// 推斷：每枝樹椏的走勢和每塊石的大小；位置、樹高、樹幹粗幼和牆高由各區按記錄和照片給。
(()=>{
window.HK_STREET_OLD=seed=>{
const rnd=()=>{seed=Math.imul(seed^seed>>>15,2246822519)+0x9e3779b9|0;const v=Math.imul(seed^seed>>>13,3266489917);return ((v^v>>>16)>>>0)/4294967296;};
const pick=a=>a[Math.floor(rnd()*a.length)],mix=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2,limbs=[],shrubs=[];
// trees: [a, b, height, crown radius, trunk radius, lean, measured], a along the row, b across it; a tree leans towards smaller b.
// measured, where a photograph shows them: {trunk: [[a, y, b], ...], boughs: [[[a, y, b], ...], ...], thick: radius of the first bough}.
// place(a, b) gives the area's own metres, foot(a, b) the height it stands at, `low` where it forks.
// A trunk that forks low into long winding boughs, each with side branches; leaves sit in flat tufts along their outer half.
// `level` below 1: boughs rise at once and then run level, the lower the sooner (banyans about .45).
const grow=(trees,{place,foot,low=2.6,level=.75})=>{for(const [tree,[d,s,high,wide,girth,lean,seen]] of trees.entries()){
  const y0=foot(d,s),fork=low+rnd()*1.2,turn=rnd()*TAU,o=seen?seen.trunk.at(-1):[d+(rnd()-.5)*.8,y0+fork,s-lean*.45];
  const stem=seen?.trunk??[[d,y0,s],[d+(o[0]-d)*.3+.12,y0+fork*.45,s-lean*.12],o];
  limbs.push({tree,p:stem,r:stem.map((_,i)=>girth*(i?mix(.9,.82,(i-1)/Math.max(1,stem.length-2)):1.25))});
  const tuft=([a,y,b],k)=>{const w=(3.3+1.6*rnd())*k,h=w*(.36+.12*rnd()),[x,z]=place(a,b);shrubs.push([x,+(y-h*.08).toFixed(2),z,+w.toFixed(2),+h.toFixed(2),2]);};
  for(const [i,p] of (seen?.boughs??[]).entries()){
    const thick=seen.thick*(i?.6:1),r=p.map((_,k)=>thick*mix(1,.3,k/(p.length-1)));limbs.push({tree,p,r});tuft(p.at(-1),.85);
    for(let k=2;k<p.length-1;k++){const b=p[k],a=Math.atan2(p[k+1][2]-b[2],p[k+1][0]-b[0])+(k%2?1:-1)*(.6+.5*rnd()),l=1.5+1.2*rnd(),e=[b[0]+Math.cos(a)*l,b[1]+.9+1.1*rnd(),b[2]+Math.sin(a)*l];
      limbs.push({tree,p:[b,b.map((v,j)=>mix(v,e[j],.5)+(rnd()-.5)*.3),e],r:[r[k]*.5,r[k]*.34,.03],thin:true});if(k%2)tuft(e,.7);}
  }
  const n=seen?4:6;
  for(let i=0;i<n;i++){
    const upright=i>=4,way=turn+(upright?i*2.4:i*TAU/4)+(rnd()-.5)*.7,out=wide*(upright?.42:.86)*(.85+.25*rnd()),top=y0+high*(upright?.86:.5+.22*rnd());
    const p=[o],r=[girth*(upright?.5:.55)];let side=(rnd()-.5)*1.2;
    for(let k=1;k<=5;k++){const t=k/5;side=-side*(.7+.5*rnd());const a=way+side*.32,far=out*Math.pow(t,.9),lift=upright?t:Math.pow(t,level);
      p.push([o[0]+Math.cos(a)*far,mix(o[1],top,lift)+(rnd()-.5)*.5,o[2]+Math.sin(a)*far-lean*t]);r.push(girth*mix(.5,.09,Math.pow(t,.8)));}
    limbs.push({tree,p,r});tuft(p[5],1.05);
    for(let k=2;k<=4;k++)for(const h of k===3&&!upright?[-1,1]:[rnd()<.5?-1:1]){
      const b=p[k],a=way+h*(.7+.5*rnd()),l=wide*(.24+.14*rnd()),e=[b[0]+Math.cos(a)*l,b[1]+.6+1.5*rnd(),b[2]+Math.sin(a)*l],m=[mix(b[0],e[0],.5)+(rnd()-.5)*.6,mix(b[1],e[1],.4)+.25*rnd(),mix(b[2],e[2],.5)+(rnd()-.5)*.6];
      limbs.push({tree,p:[b,m,e],r:[r[k]*.62,r[k]*.42,.035],thin:true});tuft(e,.95);if(rnd()<.3)tuft(m,.75);}
  }
}
return {limbs,shrubs};};
// One tree in the frame of a front, joint by joint; `at` turns [a, y, b] into the frame's own. A banyan lets down roots from its boughs.
const draw=(F,at,tree,colour,roots=0)=>{
  for(const {p,r,thin} of limbs.filter(l=>l.tree===tree))for(let i=0;i+1<p.length;i++){
    // A bough bends all along: between two joints it passes through the point where the curve through its neighbours has it,
    // a little thicker or thinner there. Each length reaches into the next.
    const a=p[i],b=p[i+1],u=p[i-1]??a,w=p[i+2]??b,m=a.map((v,j)=>(9*(v+b[j])-u[j]-w[j])/16),thick=(r[i]+r[i+1])/2*(1+.12*Math.sin(i*2.7+tree*1.9));
    for(const [f,t,rf,rt] of thin?[[a,b,r[i],r[i+1]]]:[[a,m,r[i],thick],[m,b,thick,r[i+1]]]){
      const l=Math.hypot(...f.map((v,j)=>t[j]-v)),k=1+Math.min(.3,rt*.55/l);F.pipe([at(f),at(f.map((v,j)=>mix(v,t[j],k)))],[rf,rt],{colour,sides:thin?5:8,kind:"bark",dirt:.5,small:thin});}
    if(roots&&!thin&&i)for(let k=0;k<roots;k++){const t=rnd(),q=p[i].map((v,j)=>mix(v,p[i+1][j],t)),l=Math.min(q[1]-2.6,.25+1.9*rnd()*rnd()+(rnd()<.12?1.6:0));if(l>.2)F.pipe([at(q),at([q[0]+(rnd()-.5)*.2,q[1]-l,q[2]+(rnd()-.5)*.2])],[.022,.008],{colour,sides:3,kind:"bark",small:true});}}
  if(roots){const {p,r}=limbs.find(l=>l.tree===tree);for(let k=0;k<7;k++){const a=k/7*TAU+rnd()*.5,o=p[0],c=Math.cos(a),e=Math.sin(a),R=r[0];
    for(const [m,n] of [[[.42,1.5+.8*rnd(),.1],[.74,.6,.26]],[[.74,.6,.26],[1.15,.2,.24]],[[1.15,.2,.24],[2,0,.07]]])F.pipe([at([o[0]+c*R*m[0],o[1]+m[1],o[2]+e*R*m[0]]),at([o[0]+c*R*n[0],o[1]+n[1],o[2]+e*R*n[0]])],[R*m[2],R*n[2]],{colour,sides:5,kind:"bark",dirt:.6});}}
};
// Rubble brought to rough courses: large blocks, now and then two small ones in the place of one, thick raised joints.
const rubble=(F,u0,u1,top,tones,joint)=>{
  F.plane(u0,u1,0,top,0,{colour:joint,kind:"stone",dirt:.8});
  for(let a=u0;a<u1-.05;){const b=Math.min(u1,a+3.5+3*rnd());let v=.03;
    while(v<top-.12){let h=.3+.24*rnd();if(top-v-h<.22)h=top-v;const tier=v/top;
      for(let u=a;u<b-.02;){let l=.38+.62*rnd();if(b-u-l<.3)l=b-u;const c=pick(tones[tier>.6?1:0]),w=.01+.015*rnd(),g=.022+.02*rnd(),o={colour:c,kind:"stone",dirt:.55+.4*rnd()};
        const j=()=>(rnd()-.5)*.075,put=(x0,x1,y0,y1)=>F.slab([[x0+g+j(),y0+g+j()*.6],[x1-g+j(),y0+g+j()*.6],[x1-g+j(),Math.min(top,y1-g+j()*.6)],[x0+g+j(),Math.min(top,y1-g+j()*.6)]],w,w,o);
        if(h>.42&&l<.6&&rnd()<.5){const m=v+h*(.4+.2*rnd());put(u,u+l,v,m);put(u,u+l,m,v+h);}else put(u,u+l,v,v+h);
        u+=l;}
      v+=h;}
    a=b;}
  F.plane(u0,u1,0,.12,.075,{colour:"4d463c",kind:"stone",dirt:1,small:true});
};
return {rnd,pick,grow,draw,rubble};
};
// A tuft of an old crown, TUFT metres wide and high, which trees.js sets out a quarter larger: sprays of true-sized leaves in loose bunches with
// air between them. Never a shrub drawn large: its leaves would stretch and its dark core stand in the crown as a plane.
const TUFT=[3.2,1.3];
window.HK_STREET_OLD.TUFT=TUFT;
window.HK_STREET_OLD.tuft=(grow,seed,tint=[1,1,1])=>{
  const {Vector3}=window.THREE;let s=seed*7919+13;const rnd=()=>{s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0;const v=Math.imul(s^s>>>13,3266489917);return ((v^v>>>16)>>>0)/4294967296;},free=()=>{const a=rnd()*Math.PI*2;return [Math.cos(a),Math.sin(a)];};
  for(let i=0;i<9;i++){const a=i*2.4+seed,q=i?.45+.5*rnd():.1,c=[Math.cos(a)*q*TUFT[0]/2,TUFT[1]*(i?.3+.4*rnd():.72),Math.sin(a)*q*TUFT[0]/2];
    for(let k=0;k<5;k++){const [x,z]=free(),l=.15+.45*rnd(),up=(rnd()-.4)*.45,p=new Vector3(c[0]+x*l,Math.max(.12,c[1]+up),c[2]+z*l),k0=.42+.5*p.y/TUFT[1];
      grow.clip(p,new Vector3(x*.5,.75+up,z*.5).normalize(),.8,[.5,.53,.37].map((v,j)=>v*tint[j]*k0*(.8+.4*rnd())),rnd);}}
};
})();
