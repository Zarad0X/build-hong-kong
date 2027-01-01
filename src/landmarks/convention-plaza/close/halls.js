// Behind the glass: the foyers of the north window with their escalators, the lobby behind the bow on Harbour Road, the
// lobbies of the two hotels, the floors of the atrium link. What can be seen through the glass in photographs of 2007 to
// 2021; depths and what lies further in are estimates.
Object.assign((window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{}).close=window.CONVENTION_PLAZA.close||{},{
halls(K){
  const{m,wall,flat,quad,B,post,box,beam,tube,body,T,link:g}=K,inner=(a,b,k,y0,y1)=>wall(a,b,[[y0,y1,k]],{flush:true});
  // ---- North window: five foyers, open to the glass, escalators running along it (photograph of January 2019) ----
  const x0=-57.3,x1=-24.2,zf=-47.1,zs=-41,zb=-31,levels=[12.7,19,24,30,35],top=38;
  inner([x1,zb],[x0,zb],m.shade,12.7,top);inner([x0,zb],[x0,zf],m.pale,12.7,top);inner([x1,zf],[x1,zb],m.pale,12.7,top);flat(m.ceiling,[[x0,zf],[x1,zf],[x1,zb],[x0,zb]],top-.02,{down:true});flat(m.floor,[[x0,zf],[x1,zf],[x1,zb],[x0,zb]],12.72);
  levels.forEach((y,i)=>{
    if(i){flat(m.floor,[[x0,zs],[x1,zs],[x1,zb],[x0,zb]],y+.02);flat(m.ceiling,[[x0,zs],[x1,zs],[x1,zb],[x0,zb]],y-.6,{down:true});B(m.pale,x0,x1,y-.6,y+.05,zs-.15,zs);
      for(const[a,b]of[[-30,x1],[x0,-48.5]]){B(m.pale,a,b,y-.5,y+.02,-45.6,zs-.15);K.railing({path:[[b-.1,y,-45.5],[a+.1,y,-45.5]],height:1.1,infill:"glass",gap:.1,posts:1.8,fixings:"plates"});}
      K.railing({path:[[-30.2,y,zs-.1],[-48.3,y,zs-.1]],height:1.1,infill:"glass",gap:.1,posts:1.8,fixings:"plates"});}
    if(i<4){const rise=levels[i+1]-y,L=window.HK_PROPS.escalator.plan({rise,flights:2,gap:.25}).length,west=i%2===0;K.escalator(west?-39.3+L/2:-39.3-L/2,y+.02,-43.4,rise,west?Math.PI:0);}
    const lid=i<4?levels[i+1]-.66:top-.1;for(let x=x1-2;x>x0;x-=3.1)for(const z of[zs+1.2,zs+4.5])K.spot(x,lid,z,.14);
    // What hangs on the walls of the halls: doors, posters with light behind them.
    for(let x=x1-4;x>x0+4;x-=7.4){B(m.shade,x-1.5,x+1.5,y+.02,y+2.7,zb-.12,zb-.02);B(i%2?m.gold:m.cool,x-3.2,x-2.1,y+.8,y+2.4,zb-.1,zb-.02);}
  });
  for(const x of[-28.5,-39.3,-50])post(m.column,x,12.7,top,-39.4,.65);
  // The storey under it, and the low lobby of the Grand Hyatt round the corner to its drive.
  K.storeys([[-26,-50.3],[-57.8,-50.3]],11.2,[5.8],{d:6,posts:7.5});
  // ---- Glass set back under the overhangs: two storeys at the north-west, two at the north-east ----
  K.storeys([[-66.4,-46.2],[-88.5,-46.2],[-93.5,-41],[-93.5,23.5]],19.1,[12.42],{d:6,posts:7.4,wallOf:m.brown,lamp:m.lampR});
  K.storeys([[-66.4,-45.6],[-84,-45.6],[-88.5,-40.5],[-88.5,-6]],10.58,[3.56],{d:11,ground:m.marble,posts:8.6,postAt:4,step:2.2,rows:[1.2,3.4,5.6],r:.5,wallOf:m.wood,lamp:m.lampR});
  for(const z of[-36,-31,-26,-21.5,-10.5]){B(m.brass,-88.2,-88,3.56,10.5,z-.16,z+.16);}
  K.storeys([[107.9,-4.7],[107.9,-29.2],[89.6,-48.1],[71.6,-48.15]],11.98,[6.32],{d:8,posts:7.5,postAt:3,r:.55,step:2.4,ends:true,wallOf:m.brown,lamp:m.lampR});
  for(const[x,z]of[[105.4,-25.4],[103.6,-31],[96.8,-38]])post(m.brass,x,6.35,11.95,z,.5);
  {const q=[[90.1,-25.7],[105,-25.7],[105,-10.1],[90.1,-10.1]];flat(m.floor,q,.12);flat(m.ceiling,q,4.16,{down:true});inner([90.1,-10.1],[90.1,-25.8],m.wood,.1,4.16);inner([105.1,-10.1],[90.1,-10.1],m.brown,.1,4.16);inner([90.1,-10.2],[105.1,-10.2],m.brown,.1,4.16);for(let x=92;x<105;x+=2.1)for(let z=-24.5;z<-11;z+=2.1)K.spot(x,4.13,z,.1,m.lampR);
    K.escalator(97,.12,-14,4,Math.PI,{flights:1,directions:["up"]});}
  // ---- Harbour Road: the lobby behind the bow. Dark ceiling with pairs of hanging lamps, a curved trough of gold light ----
  const[a,b]=[-20.7,26.7],zg=33,sl=[-16.3,zg],sr=[22.3,zg],bow=K.bow,line=[[a,38.1],sl,...bow,sr,[b,38.3]],room=[...K.out(line,-.2),[b,12],[a,12]];
  flat(m.floor,room,10.12);// Ceiling, walls and columns run up to the porch ceiling (22.9 m), a dark trim where the glass meets it (ent, sculp21).
  const hi=22.88;flat(m.shade,room,hi,{down:true});inner([a,12],[b,12],m.brown,10.1,hi);inner([a,38.1],[a,12],m.brown,10.1,hi);inner([b,12],[b,38.3],m.brown,10.1,hi);
  {const o=K.out(line,.06),q=K.out(line,-.16);for(let i=1;i<line.length;i++){wall(o[i-1],o[i],[[hi-.24,hi,m.rail]],{flush:true});quad(m.rail,[q[i-1][0],hi-.24,q[i-1][1]],[q[i][0],hi-.24,q[i][1]],[o[i][0],hi-.24,o[i][1]],[o[i-1][0],hi-.24,o[i-1][1]]);}}
  // Gilded soffit in a curve behind the glass, let into the ceiling, a thin line of light along both its edges; spots in it
  // (sculp21). Further in, rows of slender warm lamps hang close under the ceiling (ent).
  const r0=K.out(bow,-1.6),r1=K.out(bow,-5.2),P=(p,y)=>[p[0],y,p[1]];for(let i=1;i<bow.length;i++){flat(m.gilt,[r1[i-1],r1[i],r0[i],r0[i-1]],hi-.03,{down:true});for(const r of[r0,r1])beam(body,m.glow,P(r[i-1],hi-.05),P(r[i],hi-.05),.07,.05);}
  for(const[x,z]of K.walk(K.out(bow,-3.4),1.9))K.spot(x,hi-.04,z,.11,m.lampR);
  for(let k=0;k<4;k++)for(let i=0;i<11;i++)beam(body,m.glow,[-17+1.05*i,16.4,27.4-1.3*k],[-16.45+1.05*i,16.4,26.5-1.3*k],.12,.08);
  for(let x=a+2;x<b-1;x+=2.9)for(const z of[19.6,17,14.4])for(const[e,f]of[[-.35,0],[.35,0],[0,-.4],[0,.4]])K.spot(x+e,hi-.03,z+f,.08,m.lampR);
  // Short dark air slots in the ceiling inside the ring (sculp21).
  for(const[x,z]of K.walk(K.out(bow,-7.2),2.6))box(body,m.rail,x,hi-.03,z,.07,.03,1.3);
  flat(m.floor,[[a,12],[b,12],[b,19],[a,19]],15.5);flat(m.ceiling,[[a,12],[b,12],[b,19],[a,19]],14.9,{down:true});B(m.pale,a,b,14.9,15.52,18.9,19.1);K.railing({path:[[a+.2,15.5,18.95],[b-.2,15.5,18.95]],height:1.1,infill:"glass",gap:.1,posts:1.8,fixings:"plates"});
  for(const x of[-10.2,14.7])post(m.drum,x,10.1,hi,31.4,.95);
  K.escalator(-14,10.12,23.5,5.4,0);
  // Timber wall. By the glass four plants in pots (ent, 2005; the cloth and the blue backdrop of that day were an event's).
  // What else stands in the lobby no dated photograph shows, so it stays out.
  B(m.wood,a+.1,b-.1,10.12,14.9,11.95,12.04);
  for(const[x,s]of[[-5.2,1.1],[1.4,.9],[6.7,1],[10.5,.85]]){const z=zg-22.4+Math.sqrt(625-(x-2.5)**2)-1.3;tube(body,m.brown,x,10.34,z,.26*s,.44,.2*s,14);K.plants.shrubs([[x-.1,10.5,z],[x+.1,10.5,z]],{height:.95*s,width:.8*s,kind:"dark",seed:Math.round(x*10)});}
  // Over the glass beside the bow the ceiling stands higher in a pale trough (2005, hr21c of July 2021).
  for(const q of[[[a,38.1],sl,bow[0]],[bow[12],sr,[b,38.3]]]){const e=K.out(q,-2.2);for(let i=1;i<3;i++)wall(e[i-1],e[i],[[20.9,hi-.02,m.pale]],{flush:true});}
  // The foyers behind the great window over the porch.
  K.storeys([[a+.1,48],[b-.1,48]],43,[25,31,37],{d:9,posts:9.4,postAt:4.5,r:.6,rows:[4],step:7,wallOf:m.brown,ceil:m.shade,ground:m.shade,lamp:m.lampR,edge:m.brown});
  // ---- The covered court: lamps in the ceiling, further in a lit grid ----
  flat(m.brown,[[-24.9,12],[28.9,12],[28.9,32.95],[-24.9,32.95]],7.47,{down:true});flat(m.brown,bow,7.47,{down:true});const rim=x=>zg-22.4+Math.sqrt(Math.max(0,625-(x-2.5)**2));
  for(let x=-23.6;x<28.6;x+=1.75)for(let z=12.9;z<36;z+=1.75)if((z<32.6||Math.abs(x-2.5)<10.6&&z<rim(x)-.3)&&[[-10.2,32],[14.7,32],[-10.2,25],[14.7,25],[14.7,16]].every(([u,v])=>Math.hypot(x-u,z-v)>1.35))K.spot(x,7.46,z,.115,m.lampR);
  // Further in a gilded grid hangs under the lamps: deep enough to hide them when one looks along it.
  flat(m.gilt,[[-24.8,-30.8],[28.8,-30.8],[28.8,11.6],[-24.8,11.6]],7.44,{down:true});for(let x=-24.8;x<29;x+=1.34)box(body,m.coffer,x,7.26,-9.6,.12,.34,42.4);for(let z=-30.8;z<11.7;z+=1.34)box(body,m.coffer,2,7.26,z,53.6,.34,.12);B(m.brown,-25,29,6.9,7.5,11.6,12);
  // Shops with their lights on behind the glass at the far end (hr21d shows light there, not which shops).
  K.storeys([[-24.9,-31],[28.9,-31]],5,[1.62],{d:5.5,wallOf:m.beige,ceil:m.brown,lamp:m.lampR,step:1.6,rows:[1,2.6,4.2]});for(let i=0;i<7;i++){const x=-22+7*i;B(m.brown,x+5.6,x+6,1.64,5,-36.4,-31.3);B(i%2?m.screen:m.wood,x,x+3.4,2.1,4.1,-36.4,-36.3);B(m.glow,x-.2,x+5.2,4.4,4.52,-36.4,-36.25);B(m.pale,x+.4,x+2.8,1.64,2.5,-33.6,-32.9);}
  // ---- Atrium link: floors, lamps and the white bracing behind the green glass ----
  const L=K.linkLines,south=L.west.slice(2),floors=[18.34,25.9,33.5];
  const tier=(pts,y0,o)=>K.storeys(pts,36.68,y0,{d:7.5,wallOf:m.shade,ceil:m.ceiling,step:3.4,rows:[1.5,4.5],...o});
  tier(L.west.slice(0,2),floors,{ends:false});tier(L.west.slice(1),[10.42,...floors],{});
  // Diagonals, two storeys high, leaning alternately (photograph of July 2015).
  const line2=K.walk(K.out(L.west.slice(1),-1.6),13.5,1);for(let i=1;i<line2.length;i++)for(const[y0,y1]of[[10.5,25.7],[25.9,36.6]]){const[p,q]=i%2?[line2[i-1],line2[i]]:[line2[i],line2[i-1]];beam(body,m.white,[p[0],y0,p[1]],[q[0],y1,q[1]],.55,.55);}
  const line3=K.walk(K.out(L.west.slice(0,2),-1.6),13.5,1);for(let i=1;i<line3.length;i++){const[p,q]=i%2?[line3[i-1],line3[i]]:[line3[i],line3[i-1]];beam(body,m.white,[p[0],18.5,p[1]],[q[0],36.5,q[1]],.55,.55);}
  K.storeys(L.east.slice(1),34.7,[14.9,22.5,30.1],{d:5,step:2.8,rows:[1.2],wallOf:m.inside,ends:false});
  K.storeys([[-31.4,-137],[-30.3,-58.3]],45,[41.72],{d:6,step:3,rows:[1.4]});
}});
