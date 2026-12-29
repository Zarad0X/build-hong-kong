// What the shops of Chungking Mansions sell, near only: small boxes that are really there, each with a printed face from one
// picture. The kinds follow the shops of September and October 2024 (creams, medicine tins, gift boxes, jars with an orange
// label, white plastic baskets) and the arcade of August 2013 (phones, hair dye, snacks). The prints say nothing.
window.chungkingGoods=K=>{
  const {T,hk,kit}=K,rnd=hk.rng(4044),N=8,S=128;
  const tones={cream:[["#f4f5f4","#9fc3cf"],["#eef3f1","#e39cb0"],["#dfe9ee","#3c6f95"],["#f7f2ea","#c8a45a"],["#cfe3df","#2f7f72"],["#f3e4e8","#a8335a"],["#fbfbfa","#2b2f36"],["#e7dff0","#6d4f9a"]],
    drug:[["#f3efe2","#b8261f"],["#f6e7b4","#1e6a43"],["#efe9dc","#1f4d93"],["#c62f27","#f6e3a8"],["#f4f2ec","#d9782a"],["#2d7a4d","#f4efd8"],["#f7f4ee","#8c1f1c"],["#e9d9a8","#7c2a1c"]],
    gift:[["#a3241d","#e8bd5c"],["#c03a2c","#f4dfa6"],["#7d1916","#d8a548"],["#d9a83e","#8c1f18"],["#b4301f","#f0cf83"],["#8e4a1e","#f0d9a0"],["#c98f35","#fbeec9"],["#5b1512","#e0b254"]],
    phone:[["#f5f6f6","#22262c"],["#17191d","#d7dbe0"],["#1d1f24","#c2322c"],["#f1f3f4","#2f66ad"],["#e8edf0","#c23d6d"],["#2f4f86","#eef1f5"],["#fafafa","#7b858c"],["#262a30","#e8b13e"]],
    snack:[["#c7362c","#ffe9a8"],["#e2ad2f","#a4281f"],["#3d8a4c","#fff0c4"],["#7a3f8c","#f7dcef"],["#2d76ab","#f6f3e4"],["#d9713a","#fff2d8"],["#b7c942","#3b5a22"],["#e8508a","#fff"]]};
  // one printed face: ground, a band, a picture or a mark, lines that stand for small print, a shaded edge
  const print=(c,x,y,w,h,kind,r=rnd)=>{const [a,b]=tones[kind][Math.floor(r()*8)],f=r(),R=(t,u,v,p,q)=>{c.fillStyle=t;c.fillRect(x+w*u,y+h*v,w*p,h*q);};R(a,0,0,1,1);
    if(kind==="phone"){R(b,.3,.16,.4,.56);R("rgba(120,170,210,.75)",.34,.2,.32,.44);R(b,.12,.82,.4,.05);}
    else if(kind==="snack"){c.fillStyle=b;c.beginPath();c.ellipse(x+w/2,y+h*.42,w*.36,h*.2,-.2,0,7);c.fill();c.fillStyle=["#d9a441","#8b4a1f","#e8d7a5","#5c8a3a"][Math.floor(r()*4)];for(let i=0;i<5;i++){c.beginPath();c.ellipse(x+w*(.25+.12*i),y+h*(.72+.06*(i%2)),w*.11,h*.07,i,0,7);c.fill();}}
    else{if(f<.4)R(b,0,.62,1,.22);else if(f<.7)R(b,0,0,.24,1);else{c.fillStyle=b;c.beginPath();c.arc(x+w*.5,y+h*.36,Math.min(w,h)*.24,0,7);c.fill();}
      const u=f<.7&&f>=.4?.32:.14;R(f<.4?b:"rgba(40,36,34,.8)",u,.16,.52,.11);R("rgba(40,36,34,.55)",u,.34,.38,.04);R("rgba(40,36,34,.45)",u,.42,.46,.035);R(f<.4?a:"rgba(40,36,34,.4)",u,f<.4?.7:.76,.4,.05);}
    R("rgba(255,255,255,.28)",0,0,1,.03);R("rgba(0,0,0,.22)",0,.965,1,.035);R("rgba(0,0,0,.18)",.96,0,.04,1);};
  const rows=["cream","cream","drug","drug","gift","phone","snack"],pick={cream:[0,1],drug:[2,3],gift:[4],phone:[5],snack:[6]};
  const map=hk.canvas(N*S,N*S,c=>{const r=hk.rng(77);rows.forEach((k,j)=>{for(let i=0;i<N;i++)print(c,i*S,j*S,S,S,k,r);});
    for(let i=0;i<N;i++){const x=i*S,y=7*S;
      if(i<2){c.fillStyle="#b88a58";c.fillRect(x,y,S,S);c.fillStyle="#a37545";for(let k=0;k<S;k+=5)c.fillRect(x+k,y,1.4,S);c.fillStyle="#d7c09a";c.fillRect(x,y+S*.44,S,S*.12);c.fillStyle="rgba(60,40,20,.6)";c.fillRect(x+S*.12,y+S*.68,S*.36,S*.12);}
      else if(i<4){c.fillStyle="#e9ebea";c.fillRect(x,y,S,S);c.fillStyle="#7d8483";for(let k=0;k<7;k++)for(let l=0;l<6;l++)c.fillRect(x+6+k*17,y+18+l*17,12,11);c.fillStyle="#f8f9f8";c.fillRect(x,y,S,13);}
      else if(i<6){c.fillStyle="#caa24c";c.fillRect(x,y,S,S);const g=c.createLinearGradient(x,0,x+S,0);g.addColorStop(0,"#7a4a18");g.addColorStop(.35,"#d6a34e");g.addColorStop(1,"#6e4116");c.fillStyle=g;c.fillRect(x,y+16,S,S-16);c.fillStyle="#e7902c";c.fillRect(x+16,y+44,S-32,56);c.fillStyle="#fff3dc";c.fillRect(x+26,y+56,S-52,9);c.fillRect(x+34,y+74,S-68,7);c.fillStyle="#d8b45c";c.fillRect(x,y,S,16);}
      else{c.fillStyle=i<7?"#f7e04a":"#ffffff";c.fillRect(x,y,S,S);c.fillStyle="#c3241f";c.fillRect(x+S*.2,y+S*.26,S*.6,S*.34);c.fillStyle="#333";c.fillRect(x+S*.2,y+S*.72,S*.5,S*.08);}}});
  map.anisotropy=8;
  let light=1;const pos=[],nor=[],uv=[],col=[],cell={carton:()=>[Math.floor(rnd()*2),7],basket:()=>[2+Math.floor(rnd()*2),7],jar:()=>[4+Math.floor(rnd()*2),7],price:()=>[6+Math.floor(rnd()*2),7]};
  // a box standing on y with its printed face to the front; turn is about the upright
  const pack=(kind,x,y,z,w,h,d,turn=0)=>{const [i,j]=cell[kind]?cell[kind]():[Math.floor(rnd()*N),pick[kind][Math.floor(rnd()*pick[kind].length)]],c=Math.cos(turn),s=Math.sin(turn),e=.02,u0=(i+e)/N,u1=(i+1-e)/N,v1=1-(j+e)/N,v0=1-(j+1-e)/N;
    const at=(a,b,q)=>[x+a*c+q*s,y+b,z-a*s+q*c],quad=(p,n,k=1)=>{const t=[[u0,v0],[u0+(u1-u0)*k,v0],[u0+(u1-u0)*k,v1],[u0,v1]];for(const q of [0,1,2,0,2,3]){pos.push(...p[q]);nor.push(n[0]*c+n[2]*s,n[1],-n[0]*s+n[2]*c);uv.push(...t[q]);col.push(light,light,light*.96);}};
    const a=w/2,q=d/2;quad([at(-a,0,q),at(a,0,q),at(a,h,q),at(-a,h,q)],[0,0,1]);quad([at(a,0,q),at(a,0,-q),at(a,h,-q),at(a,h,q)],[1,0,0],.5);quad([at(-a,0,-q),at(-a,0,q),at(-a,h,q),at(-a,h,-q)],[-1,0,0],.5);
    quad([at(-a,h,q),at(a,h,q),at(a,h,-q),at(-a,h,-q)],[0,1,0]);};
  // a row of boxes side by side along the wall from a to b, up to three deep in height
  const shelf=(kinds,a,b,y,room,at)=>{let t=a;while(t<b-.05){const w=.07+.12*rnd()*rnd()+.02,n=1+Math.floor(rnd()*4),k=kinds[Math.floor(rnd()*kinds.length)],h=Math.min(room,.08+.15*rnd());for(let i=0;i<n&&t+w<b;i++){for(let l=0;(l+1)*h<=room&&l<(h<.12?2:1);l++)at(k,t+w/2,y+l*h,w-.008,h-.004);t+=w;}t+=.012;}};
  // an open heap in a white basket or a carton, or loose on a counter
  const heap=(kinds,x0,x1,y,z0,z1,n,layers=2.4)=>{for(let i=0;i<n;i++)pack(kinds[Math.floor(rnd()*kinds.length)],x0+rnd()*(x1-x0),y+.075*Math.floor(rnd()*layers),z0+rnd()*(z1-z0),.09+.09*rnd(),.07+.07*rnd(),.08+.08*rnd(),(rnd()-.5)*.5);};
  const basket=(kinds,x,z,y=0,w=.52,h=.34,d=.4,skin="basket")=>{pack(skin,x,y,z,w,h*.96,d);heap(kinds,x-w*.34,x+w*.34,y+h*.86,z-d*.3,z+d*.3,9,2);};
  const done=group=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("normal",new T.Float32BufferAttribute(nor,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setAttribute("color",new T.Float32BufferAttribute(col,3));
    const m=new T.Mesh(g,K.std("#ffffff",.6,0,{map,vertexColors:true,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.14}));m.name="chungking_goods";group.add(m);};
  return {light:v=>{light=v;},print,pack,shelf,heap,basket,done};
};
