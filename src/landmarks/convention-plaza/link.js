// The atrium link of 2009 between the old wing and the new wing, whole: a block of halls that hangs over the roads
// (underside 8.6 m), stepping back to a roof garden at 52 m under two arched trusses. Plan, steps and trusses: official
// 3D model. Boards, fins and the stone foot on the west side: photograph of January 2019. East side: March 2021.
// It closes itself on the line where the new wing (hkcec) begins; that line is in `shut`. A degree of latitude is 0.4 %
// longer on the map than on the ground, so the new wing stands 1 m further north there than in the official model: `shift`
// carries the link on to it.
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
window.CONVENTION_PLAZA.link=K=>{
  const{m,wall,flat,quad,B,beam,link:g}=K,far=K.far,foot=8.6,top=37.4,rim=38.5;
  const run=(pts,rows)=>{for(let i=1;i<pts.length;i++)wall(pts[i-1],pts[i],rows,{g});};
  const on=(pts,z)=>{const i=Math.max(1,pts.findIndex((p,k)=>k&&(pts[k-1][1]-z)*(p[1]-z)<=0)),[a,b]=[pts[i-1],pts[i]];return a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]);};
  // A line moved sideways: positive is outwards for a line that runs the way its walls do.
  const off=(pts,d)=>pts.map((b,i)=>{const a=pts[i-1],c=pts[i+1],n=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/l,(q[0]-p[0])/l];},u=n(a??b,a?b:c),v=n(c?b:a,c??b),k=d/Math.max(.4,1+u[0]*v[0]+u[1]*v[1]);return[b[0]+(u[0]+v[0])*k,b[1]+(u[1]+v[1])*k];});
  // Outlines, north to south on the west, south to north on the east.
  const west=[[-44.3,-162.3],[-43.7,-114],[-42.4,-95.6],[-40.5,-69.6],[-38.3,-51],[-37.6,-47.6]];
  const east=[[78.7,-47.6],[79.6,-101.5],[86.5,-114],[92,-126],[97,-137],[102,-149],[106,-162],[109.1,-174.1],[109.35,-175.1]];
  // The stone foot runs on outside the glass of the new wing and narrows to an end .8 m wide (official model; October 2020).
  const shift=1,corner=[-38.2,-160.7],base=[[-47.15,-195.1],[-46.3,-164.5],[-44.3,-114]],wing=[corner,[-38.16,-161.7],[-44.46,-189.9],[-46.48,-195.1]];
  const shut=[[109.35,-174.1],[97,-174],[91,-174],[77,-159],[54,-160],[7,-160],[4,-160],[-15,-150],[-26,-160],[-38.1,-160.65]].map(([x,z])=>[x,z-shift]);

  K.linkLines={west,east,base,wing};

  // ---- West side: glass behind white boards; north of z −114 a foot of stone and dark glass in front ----
  // Between the boards the glass is green and near the front, or dark and set back, by turns (nw19a).
  const upper=f=>[[f,19.37,m.green],[19.37,23.37,m.greenDeep],[23.37,24.7,m.green],[24.7,30.05,m.greenDeep],[30.05,32.7,m.green],[32.7,36.7,m.greenDeep]];
  const bend=west.findIndex(p=>p[1]===-114);
  run(west.slice(0,bend+1),upper(18.3));run(west.slice(bend),[[foot,10.4,m.white],...upper(10.4)]);run([corner,west[0]],upper(18.3));run([wing[1],corner],[[18.3,rim,m.seam]]);
  const stoneFoot=[[foot,9.9,m.render],[9.9,16.3,m.strip],[16.3,18.3,m.render]];
  run(base,stoneFoot);run([base[2],west[bend]],stoneFoot);run(wing.slice(1),[[foot,18.3,m.render]]);run([wing[3],base[0]],stoneFoot);flat(m.render,[...base,...west.slice(0,bend+1).reverse(),...wing],18.3,{g});
  for(const y of[11.9,14.1])for(let i=1;i<base.length;i++)beam(g,m.grey,[base[i-1][0]-.05,y,base[i-1][1]],[base[i][0]-.05,y,base[i][1]],.12,.12);
  // A board along the wall between two z, standing off the glass.
  const board=(y0,y1,zs,ze,off,thick,k=m.white)=>{
    const p=[[on(west,zs),zs],...west.filter(q=>q[1]>zs&&q[1]<ze),[on(west,ze),ze]];
    for(let i=1;i<p.length;i++)beam(g,k,[p[i-1][0]-off,(y0+y1)/2,p[i-1][1]],[p[i][0]-off,(y0+y1)/2,p[i][1]],thick,y1-y0);
  };
  const round=(y0,y1,off,thick)=>beam(g,m.white,[corner[0],(y0+y1)/2,corner[1]-off],[west[0][0]-off,(y0+y1)/2,west[0][1]-off],thick,y1-y0);
  // Fifteen places 1.335 m apart, .65 m high; one is left out. The lower six stop at the stone foot, and towards the old
  // wing they end one after another.
  for(let i=0;i<15;i++){
    if(i===9)continue;
    const y=13.7+1.335*i,n=i<6?-113.9:-162.2,s=i%4===2?-88:i===0||i===4?-80:-64,fin=i===8||i===12;
    board(y,y+.65,fin?-147.9:n,s,.32,.2);if(n<-160&&!fin)round(y,y+.65,.32,.2);
  }
  for(let i=0;i<5;i++){const y=33.7+.55*i;board(y,y+.08,-162.2,-51.5,.2,.08);round(y,y+.08,.2,.08);}
  for(let i=0;i<29;i++)board(11.5+.83*i,11.65+.83*i,-64,-51.5,.28,.3);
  board(20.7,20.78,-162.2,-113.9,.28,.1);round(20.7,20.78,.28,.1);
  // Three white fins, like wings: each is a board that leaves the wall at z −148 and reaches past the north corner, .8 m thick with a
  // rounded rim. Outline: rays of the photograph of January 2019 cut with the height of each fin; they come back to the short north
  // wall halfway, 3 m clear of the glass of the new wing.
  let fin=[[-44,-147.9],[-44.75,-147.9],[-45.35,-155],[-45.75,-164],[-45.72,-167.6],[-45.45,-169.1],[-44.9,-169.75],[-44.2,-169.5],[-43.5,-168.5],[-42.8,-166.8],[-41.8,-163.6],[-41,-161.43],[-44,-162.2]];
  // Close by, the corners of the outline are cut twice, so that the nose is round.
  if(!far)for(let t=0;t<2;t++)fin=fin.flatMap((p,i,f)=>{if(i<2||i>10&&i>=f.length-2)return[p];const a=f[i-1],b=f[i+1],m=q=>[p[0]+(q[0]-p[0])*.25,p[1]+(q[1]-p[1])*.25];return[m(a),m(b)];});
  const turns=far?[[.16,0],[0,.22],[0,.58],[.16,.8]]:[[.3,0],[.13,.05],[.03,.16],[0,.3],[0,.5],[.03,.64],[.13,.75],[.3,.8]];
  for(const mid of[30.05,24.7,19.37]){
    const rings=turns.map(([d,h])=>[K.inset(fin,d),mid-.4+h]),n=fin.length;
    for(let i=1;i<rings.length;i++){const[p,y]=rings[i-1],[q,t]=rings[i];for(let k=0;k<n;k++){const l=(k+1)%n;K.quad(m.white,[p[k][0],y,p[k][1]],[p[l][0],y,p[l][1]],[q[l][0],t,q[l][1]],[q[k][0],t,q[k][1]],undefined,g);}}
    flat(m.white,rings[0][0],rings[0][1],{g,down:true});flat(m.white,rings.at(-1)[0],rings.at(-1)[1],{g});
  }

  // ---- East side: stone at the old wing, then bands that swing out to the harbour ----
  // Heights and setbacks: official model (shelves 16.5, 24.1 and 31.5 m, parapet 35.8 to 38.5) and, between them, the photographs of
  // March 2021 (m21) and June 2016 (e16), whose cameras were solved from the official corners. From one shelf up: green glass
  // between two shelves, white, ribbed grey-green panels, dark louvre with white rods, white, ribbed, louvre.
  const end=[109.3,-174.9],tip=[109.58,-176.05],split=31.08,line=[...east.slice(0,-2),end],shelves=[16.5,24.1,31.5],wells=[11.4,14.9,19.05,22.45,26.65,30.05,34.05];
  const part=(z0,z1,l=line)=>[[on(l,z0),z0],...l.filter(p=>p[1]<z0&&p[1]>z1),z1<=l[l.length-1][1]?l[l.length-1]:[on(l,z1),z1]];
  const rows=[[foot,10.45,m.white],[10.45,11.4,m.ribbed],[11.4,12.95,m.well],[12.95,13.95,m.white],[13.95,14.9,m.ribbed],[14.9,16.5,m.well]];
  for(const s of shelves){rows.push([s,s+.9,m.jade],[s+.9,s+1.6,m.white],[s+1.6,s+2.55,m.ribbed]);if(s<30)rows.push([s+2.55,s+4,m.well],[s+4,s+5,m.white],[s+5,s+5.95,m.ribbed],[s+5.95,s===24.1?31.5:s+7.6,m.well]);else rows.push([34.05,35.8,m.well]);}
  const low=rows.flatMap(([a,b,k])=>a>=split?[]:[[a,Math.min(b,split),k]]),up=rows.flatMap(([a,b,k])=>b<=split?[]:[[Math.max(a,split),b,k]]),plain=rows.map(([a,b,k])=>[a,b,k===m.jade?m.white:k]),last=[106,-162];
  run(part(-47.6,-75.2),[[foot,35.8,m.render]]);run(part(-75.2,-109.4),plain);run(part(-109.4,-162),rows);run([last,end],low);run([last,tip],up);
  // The upper half reaches a metre further, over the stone corner of the new wing; below, a dark recess parts the two.
  run([tip,[104,-176.05],[104,-175]],[[split,35.8,m.render]]);flat(m.under,[end,tip,[104,-176.05],[104,-174.9]],split,{g,down:true});run([end,[109,-174.9],[109.05,-175.1]],[[foot,split,m.seam]]);
  // A strip along the wall, `o` metres off it.
  const strip=(pts,y,o,w,h,k=m.white)=>{const q=off(pts,o);for(let i=1;i<q.length;i++)beam(g,k,[q[i-1][0],y,q[i-1][1]],[q[i][0],y,q[i][1]],w,h);};
  const full=part(-83.4,-175),upper2=[...full.slice(0,-1),tip],beyond=(l,d)=>{const[a,b]=l.slice(-2),n=Math.hypot(b[0]-a[0],b[1]-a[1]);return[...l.slice(0,-1),[b[0]+(b[0]-a[0])*d/n,b[1]+(b[1]-a[1])*d/n]];};
  for(const b of wells){const close=b===26.65,l=b>split?beyond(upper2,.15):full;for(let i=0;i<(close?far?4:8:b>34?5:3);i++)strip(l,b+.03+i*(close?far?.34:.17:b>34?.27:.32),.14,.07,.07);if(!far&&!close&&b<34)for(const u of[1,1.18,1.36])strip(l,b+u,-.1,.1,.05,m.grey);}
  for(const s of shelves){const l=part(-109.4,-175),q=s>split?beyond([...l.slice(0,-1),tip],.5):l;strip(q,s+.07,.2,.4,.14);strip(q,s+.85,.2,.4,.14);}
  const[ex,ez]=off([last,end],.14)[1];B(m.white,ex-.05,ex+.05,10.45,split,ez-.02,ez+.08,g);
  // Upright joints every 2.2 m, and the two lines across the lowest white band.
  {let u=2.2,d=0;for(let i=1;i<full.length;i++){const[a,b]=[full[i-1],full[i]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(;u<d+l;u+=2.2){const f=(u-d)/l,x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f;B(m.groove,x-.06,x+.06,foot+.02,35.8,z-.025,z+.025,g);}d+=l;}}
  for(const y of[9.14,9.82])strip(part(-75.3,-175),y,0,.12,.03,m.groove);
  // White boards at the stone end cover the louvres: from z −65.3 to −83.4.
  for(const y of[16.5,20.5,24.1,28.1,31.5])strip(part(-65.3,-83.4),y-.76,.12,.24,1.52);
  // The parapet stands .2 m proud and a metre thick; the lower step under the wall stands .65 m back (both official).
  const ring=(pts,o,i,y0,y1,k)=>K.prism(k,[...off(pts,o),...off(pts,-i).reverse()],y0,y1,{g,under:true});
  ring([...line.slice(0,-1),tip],.2,.9,35.8,rim,m.render);ring(part(-80.9,-174.6),-.65,2,7.75,foot+.02,m.post);ring([corner,...west],.06,1,36.7,rim,m.white);

  // ---- The line where the new wing begins ----
  run([[109.05,-175.1],shut[1]],[[foot,top,m.render]]);run(shut.slice(1,5),[[foot,40.4,m.grey]]);run(shut.slice(4,6),[[foot,47.9,m.grey]]);run(shut.slice(5,9),[[foot,40.4,m.grey]]);run(shut.slice(8),[[foot,40.4,m.grey]]);run([shut[9],[-41.6,-161.6]],[[top,40.4,m.grey]]);
  const whole=[...west,...east,...shut.slice(1,-1),wing[1],corner];
  run([west[west.length-1],east[0]],[[foot,top,m.render]]);flat(m.linkRoof,whole,top,{g});
  flat(m.under,[...west.slice(bend),...east,...shut.slice(1),...wing.slice(1),...base],foot,{g,down:true});

  // ---- Steps back ----
  const second=[[-41.6,-161.6],[-40.2,-95],[-38.8,-86],[-35.6,-84],[-33,-50]],n2=[[76,-134.5],[84,-135.5],[90.5,-148],[95.5,-160],[97,-174-shift]];
  run(second,[[top,40.4,m.render]]);run([[-33,-50],[-30.2,-50]],[[top,40.4,m.render]]);run(n2,[[top,40.4,m.groove]]);
  flat(m.linkRoof,[...second,[76,-50],...n2,...shut.slice(2)],40.4,{g});
  const t3=[[-31.5,-140.5],[-30.2,-50],[76,-50],[76,-136],[54,-136],[54,-160-shift],[7,-160-shift],[7,-140.5]],third=(f,k)=>[[f,47.9,k]];
  run([t3[0],[-31.4,-137]],third(40.4,m.groove));run([[-31.4,-137],[-30.3,-58.3]],[[40.4,41.7,m.groove],[41.7,45,m.green],[45,47.9,m.groove]]);run([[-30.3,-58.3],t3[1]],third(40.4,m.groove));
  for(const y of[42.5,43.4,44.3])beam(g,m.white,[-31.6,y,-137],[-30.5,y,-58.3],.15,.12);
  run([t3[1],t3[2]],third(top,m.grey));run([t3[2],[76,-136]],[[top,41.2,m.groove],[41.2,47.9,m.grey]]);run([t3[3],t3[4],t3[5]],third(40.4,m.groove));run([t3[6],t3[7],t3[0]],third(40.4,m.groove));flat(m.linkRoof,t3,47.9,{g});
  const t4=[[-19.3,-136],[-20.2,-65.9],[76,-65.9],[76,-136]];
  run([...t4,t4[0]],[[47.9,52.9,m.groove]]);flat(m.terrace,t4,52,{g});
  for(const[a,b]of[[t4[0],t4[1]],[t4[1],t4[2]],[t4[3],t4[0]]])beam(g,m.grey,[a[0]*.998,52.5,a[1]],[b[0]*.998,52.5,b[1]],.3,.9);beam(g,m.grey,[75.78,52.5,-65.9],[75.78,52.5,-136],.3,.9);
  // Window strips, the pale panel and the corner window of the east side.
  B(m.dark,75.9,76.06,42.9,44.1,-126,-87,g);B(m.dark,75.9,76.06,48.3,49.4,-126,-87,g);B(m.render,75.9,76.08,39.3,45.2,-76,-65,g);B(m.dark,75.9,76.08,40,43.8,-64.6,-55.2,g);

  // ---- Roof garden: lawns in two bows round two leaves ----
  const lawns=[
    [[57.1,-67],[43.7,-67],[43.8,-70.6],[50.1,-78.7],[60.9,-75.3]],[[62.1,-77.4],[51.5,-81.1],[54.8,-87.2],[63.7,-82.5]],
    [[64.9,-84.8],[56.3,-89.1],[61.1,-98.7],[63.9,-108.4],[63.1,-116.9],[60.7,-123.2],[55,-129.3],[47.3,-134],[58,-133.9],[65.3,-126.6],[70.1,-116.2],[70.9,-105.6],[69.1,-94.9]],
    [[37,-83.6],[30,-78.4],[19.5,-76.5],[12.6,-76.7],[7.5,-81.5],[5.9,-87.2],[6.8,-94.7],[10.5,-101.9]],[[46.7,-95],[23,-115.3],[25.2,-119.4],[34.1,-122.1],[44.2,-122.3],[50.3,-117.8],[52.6,-111],[51.1,-102.4]],
    [[14.7,-73.1],[5.8,-73.2],[-2.4,-76.7],[-8.6,-83.3],[-11.4,-90.6],[-10.4,-101.3],[-5.8,-115.9],[-1,-111.6],[-5.8,-101.5],[-7.1,-91.9],[-4.8,-83.5],[1.3,-77.4],[8.9,-74.6]],
    [[.5,-113.6],[-4.6,-118.4],[-.2,-126.3],[4.9,-133.8],[11.4,-124.8]],[[13.6,-126.5],[8.1,-134.8],[25.5,-133],[19.3,-130]]];
  for(const p of lawns)flat(m.lawn,p,52.12,{g});

  // ---- Two arched trusses, 27 m apart, from the old wing to the roof of the new one ----
  const arch=[[-53,55.6],[-58,57.4],[-64,59.6],[-70.2,62.1],[-77,63.9],[-84,65.3],[-90.5,66.4],[-97.4,66.9],[-104,67.1],[-111,66.9],[-118,66.3],[-124.5,65.2],[-131,63.8],[-138,61.9],[-146,58.9],[-153,55.6]],posts=[-70.2,-84,-97.4,-111,-124.5,-138];
  const high=z=>arch.find(p=>p[0]===z)[1];
  for(const x of[16.3,43.2]){
    for(let i=1;i<arch.length;i++)beam(g,m.white,[x,arch[i-1][1],arch[i-1][0]],[x,arch[i][1],arch[i][0]],1.3,1.5);
    posts.forEach((z,i)=>{const f=z<-136?47.9:52;B(m.render,x-.6,x+.6,f,high(z)-.4,z-.9,z+.9,g);if(i<5)beam(g,m.post,[x,high(z)-.6,z-.6],[x,52.2,posts[i+1]+1.2],1,1.1);});
    beam(g,m.post,[x,55,-53],[x,52.3,-65],1,1.1);
    for(const z of[-52.2,-54.2])B(m.render,x-.5,x+.5,47.9,55.2,z-.3,z+.3,g);B(m.render,x-.9,x+.9,47.9,55.4,-154,-152.2,g);
  }
  for(const z of posts)beam(g,m.post,[16.3,high(z),z],[43.2,high(z),z],.5,.6);

  // ---- Under it: everything that stands on the street (official model, 0 to 8.6 m). All of it is clear of the roads, which run at
  // z −113 to −134 and north of −167; the lobby west of x −24.5 belongs to hkcec. Only the slanting east end, pale stone with a dark way beside it, shows in a photograph (e16,
  // June 2016); behind it the same picture is dark, so the rest is one dark tone (inferred). ----
  const G=K.ground,put=(x0,x1,z0,z1)=>B(m.dim,x0,x1,0,foot,z0,z1,G),closed=pts=>K.edges(pts,(a,b)=>wall(a,b,[[0,foot,m.dim]],{g:G}));
  for(const b of[[-20.7,-15.6,-82.6,-66.1],[-13.7,-1.9,-68.7,-66.1],[.3,3.3,-67.8,-66.1],[5.4,9.6,-67.8,-66.1],[11.6,19,-67.8,-66.1],[20.8,24.8,-67.8,-66.1],[29.4,46.9,-76.7,-66.2],[68.7,76,-71.8,-66.1],[-38.9,-36.2,-71.8,-68.9],
    [41.9,44.9,-157,-153.9],[41.9,44.9,-162.7,-159.7],[-43,-40,-162,-159],[-24,-9.5,-166.2,-165.8],[14.7,18,-163,-161.5],[25.3,34.2,-164.3,-157.6],[34.5,45,-153.3,-152.9]])put(...b);
  const rooms=[[-9.5,-153],[5.5,-153],[5.5,-157.5],[27,-157.5],[27,-161.5],[-9.5,-161.5]];closed(rooms);flat(m.dim,rooms,.05,{g:G});
  const hall=[[104.3,-161.1],[95,-161.1],[95,-166],[69,-166],[69,-162],[66.3,-161],[66.3,-154],[102.2,-154]];for(let i=1;i<hall.length;i++)wall(hall[i-1],hall[i],[[0,foot,m.dim]],{g:G});wall(hall[7],hall[0],[[0,foot,m.render]],{g:G});flat(m.dim,hall,.05,{g:G});
  for(const[x,z]of[[61.3,-160],[61.3,-165.5],[52,-160],[39,-160],[34,-165.5],[25.3,-165.5],[-1.7,-165.5]])K.post(m.dim,x,0,foot,z,.4,G);
  // A lower mass hangs at the old wing, underside 5.2 m: the grey wall below the stone in e16.
  K.prism(m.grey,[[46,-50],[78.85,-50],[78.85,-80.9],[68.5,-80.9],[66,-74.7],[46,-74.7]],5.2,foot-.02,{g,under:true});
  // Hanging lamps seen in e16; how far in each one hangs is inferred.
  for(const[x,y,z]of[[75,6.5,-116],[66,6.5,-121],[70,7,-127],[57,7,-129],[62,5.05,-95],[74,5,-118]]){B(m.lamp,x-.35,x+.35,y-.12,y+.12,z-.35,z+.35,g);B(m.dim,x-.03,x+.03,y+.12,foot,z-.03,z+.03,g);}
};
