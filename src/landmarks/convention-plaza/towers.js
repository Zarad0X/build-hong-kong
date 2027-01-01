// The four towers. Each wall is stacked from real strips of stone and glass. On one part of a wall the stone is 1.3 m
// high, on the other .75 m with a narrow pane over it: both parts stand in the photographs and in the official model.
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
window.CONVENTION_PLAZA.towers=K=>{
  const{m,wall,flat,inset,edges,B,post,round}=K,base=51.2,thick=1.3,slim=.75;
  // first: foot of one band; pitch: storey; rim: [foot of the cornice, top].
  function volume(pts,{glass,first,pitch,rim,thin,from=()=>base,to=rim[1],floor,gap=()=>null,shaded=()=>false,cap=true}){
    const start=first+Math.ceil((base-first-thick)/pitch)*pitch;
    edges(pts,(a,b)=>{
      const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2],low=from(...mid),rows=[];
      if(low>=to)return;
      const plain=gap(...mid);if(plain)return wall(a,b,[[low,to,plain]]);
      const h=thin(...mid)?slim:thick,pane=shaded(...mid)?m.slot:glass,clip=(y0,y1,k,v)=>{const p=Math.max(y0,low),q=Math.min(y1,to);if(q>p)rows.push([p,q,k,v]);};
      let y=start;
      clip(base,start,m.louvre);
      for(;y+thick<rim[0]-.3;y+=pitch){clip(y,y+h,y<52?m.stone:m.belt);clip(y+h,Math.min(y+pitch,rim[0]),pane,y+thick);}
      clip(Math.min(y,rim[0]),rim[1],m.belt);
      wall(a,b,rows);
    });
    if(!cap)return;
    (K.tops??=[]).push({pts,to,floor});
    const q=round(pts),i=inset(pts,2.4);
    q.forEach((a,j)=>{const n=(j+1)%q.length;K.quad(m.rim,[a[0],to,a[1]],[q[n][0],to,q[n][1]],[i[n][0],to,i[n][1]],[i[j][0],to,i[j][1]]);wall(i[n],i[j],[[floor,to,m.concrete]]);});
    flat(m.roof,i,floor);
  }
  // 會景閣: the tall part, and the west part that stops at 147.5 m.
  const flats={glass:m.hotel,first:53.7,pitch:3.029,thin:(x,z)=>z>23?x<-62:x<-95&&z>5.7};
  const inner=(x,z)=>x>-99.5&&x<-82.5&&z<27&&z>13&&x-z>-123;
  volume([[-99,27.3],[-80,46.5],[-62,46.55],[-34.3,46.6],[-24.7,37.1],[-24.7,26.8],[-71.8,26.7],[-85.1,13.4],[-88,13.4]],{...flats,rim:[162.7,164.7],floor:162.9,from:(x,z)=>inner(x,z)&&x<-86?147.5:base});
  const west=[[-88,13.4],[-99,27.3],[-102.8,23.5],[-102.8,5.7]],tail=[[-82.9,-2.7],[-82.9,15.6],[-85.1,13.4]];
  const shared=(x,z)=>z>13.3&&x>-98.2&&x<-83.5;
  for(const[lo,hi,cut]of[[base,105.19,[[-102.8,-.6],[-100.6,-2.7]]],[105.19,147.5,[[-102.8,-2.7],[-100.6,-2.7]]]])
    volume([...west,...cut,...tail],{...flats,rim:[144.6,147.5],floor:147.3,to:hi,from:(x,z)=>shared(x,z)?999:lo,cap:hi>110,gap:(x,z)=>x<-100.7&&Math.abs(z+2.7)<.02?m.slot:null});
  // 君悅: tall to the west, lower to the east.
  const hyatt={glass:m.hotel,first:51.41,pitch:3.029,thin:(x,z)=>x<-71&&(z<-23.7||x<-102&&z<-12.5)};
  // West slot (gh14, gh15, ap15 and sw23 agree): above 105 m a dark slot 1.1 m wide; below it the mouth opens to 5.3 m.
  // Window and stone bands run on over the slanting sides; at the back stand two stone piers with a thin dark joint.
  const slot=(x,z)=>x>-102.7&&x<-100.7&&Math.abs(z+3.8)<.02?m.slot:Math.abs(x+100.6)<.05?(Math.abs(z+3.25)<.1?m.slot:m.stone):null;
  const narrow=(x,z)=>slot(x,z)?m.slot:null;
  for(const[lo,hi,cut]of[[base,105.93,[[-100.6,-3.05],[-100.6,-3.45],[-100.6,-3.8],[-102.8,-5.9]]],[105.93,132.4,[[-100.6,-3.8],[-102.8,-3.8]]]])
    volume([[-100.6,-2.7],...cut,[-102.75,-12.5],[-102.7,-23.7],[-78,-48.5],[-75.9,-48.5],[-69,-41.7],[-69.1,-29.5],[-82.9,-15.6],[-82.9,-2.7]],{...hyatt,rim:[130.5,132.4],floor:127.4,to:hi,cap:hi>110,gap:hi>110?narrow:slot,
      from:(x,z)=>x>-76&&z<-28?Math.max(lo,115.2):lo});
  volume([[-75.9,-48.5],[-69,-41.7],[-69.1,-28.7],[-48.2,-28.7],[-37.7,-39.2],[-37.7,-48.4],[-71,-48.48]],{...hyatt,rim:[112.9,115.8],floor:115.1,from:(x,z)=>x<-69&&z>-48.4?999:base});
  // 萬麗: tall to the east, lower to the west.
  const view={glass:m.hotel,first:57.5,pitch:3.02,thin:(x,z)=>x>78&&(z<-23||x>107&&z<-15)};
  for(const[lo,hi,cut]of[[base,117,[[107.8,-5.5],[105.8,-3.4]]],[117,149,[[107.8,-3.4],[105.8,-3.4]]]])
    volume([[62.4,-46.1],[64.5,-48.2],[78,-48.2],[83.1,-48.2],[107.9,-23.3],[107.85,-15],...cut,[105.8,-2.1],[92.4,-2.2],[91,-3.2],[91.1,-16.5],[77.7,-30],[62.4,-30]],{...view,rim:[145.7,149],floor:146,to:hi,cap:hi>130,
      gap:(x,z)=>Math.abs(x-105.8)<.05||x>105.9&&x<107.7&&z>-3.6&&z<-2?m.slot:null,shaded:(x,z)=>x>106&&x<107.7&&z>-5&&z<-4,from:(x,z)=>x<64&&z<-30.1?Math.max(lo,118):lo});
  volume([[44.5,-48.3],[44.4,-39],[53.4,-30],[62.4,-30],[62.4,-46.1],[64.5,-48.2]],{...view,rim:[118,121.3],floor:118.2,from:(x,z)=>x>62.3&&z>-48.1?999:base});
  // 辦公樓.
  volume([[91,-2.2],[67.5,21.2],[67.5,46.8],[79,46.85],[90.6,46.9],[107.7,29.9],[107.75,9.5],[107.8,-2.1]],{glass:m.office,first:172.1-3.221*38,pitch:3.221,rim:[177.4,181.3],floor:177.6,thin:(x,z)=>z>40?x>79:x>90&&z>9.5&&z<46});
  // Plant rooms, and the small dark boxes where the slots between two towers change.
  K.prism(m.plant,[[77,28],[96.3,8.8],[103.3,14.3],[103.3,18],[85.2,36],[77,36]],177.6,182.3,{cap:m.roofGreen});
  B(m.roofGreen,-66,-36,162.9,164.9,31,35);B(m.plant,-58,-38,162.9,165.1,39,43);B(m.plant,-92.5,-85.5,127.4,132.45,-16,-5);K.prism(m.plant,[[-84.5,-39],[-77,-46],[-71.5,-40.8],[-71.5,-31],[-84.5,-18]],127.4,132.4,{cap:m.roof});B(m.plant,66,84,146,148.9,-44,-36);B(m.plant,94,100,146,148.9,-18,-6);
  flat(m.gap,[[-102.8,-2.7],[-102.8,-.6],[-100.6,-2.7]],105.19,{down:true});flat(m.gap,[[-102.8,-5.9],[-102.8,-3.8],[-100.6,-3.8]],105.93,{down:true});flat(m.gap,[[-102.8,-3.8],[-102.8,-2.7],[-100.6,-2.7],[-100.6,-3.8]],105.3,{down:true});B(m.stone,-102.78,-100.6,105.32,106.6,-3.78,-2.72);B(m.stone,105.9,107.95,115.6,118.3,-5.6,-1.4);
};
