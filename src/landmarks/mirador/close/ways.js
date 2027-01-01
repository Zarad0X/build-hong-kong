// What the podium of Mirador Mansion shows close by only: paint that has come off, condensers in racks, shutters, old boards,
// ways in with their stairs, and the shops one can look into. podium.js says where they are; the pictures are in prints.js.
window.miradorWays=({F,run,coat,film,shine,say,cases,prints,steel,black,ARIAL,dice,letters,dark,detail})=>{
  function decal(w,m,a,b,y0,y1,d,holes,u0=0,u1=1){
    a=Math.max(.02,a);b=Math.min(w.len-.02,b);const A=a,B=b,near=holes.filter(h=>h[1]>a&&h[0]<b&&h[3]>y0&&h[2]<y1),ys=[...new Set([y0,y1,...near.flatMap(h=>[h[2],h[3]])])].filter(v=>v>=y0&&v<=y1).sort((p,q)=>p-q),put=(u,v,c,e)=>{if(v-u>.05)prints.pane(w,m,u,v,c,e,d,[u0+(u1-u0)*(u-A)/(B-A),(c-y0)/(y1-y0),u0+(u1-u0)*(v-A)/(B-A),(e-y0)/(y1-y0)]);};
    for(let i=0;i<ys.length-1;i++){const c=ys[i],e=ys[i+1],mid=(c+e)/2;if(e-c<.03)continue;let t=a;for(const [u,v] of near.filter(h=>h[2]<mid&&h[3]>mid).sort((p,q)=>p[0]-q[0])){put(t,u,c,e);t=Math.max(t,v);}put(t,b,c,e);}
  }

  // Condensers one over the other on a rack of angle iron that stands on its lowest shelf, just over a shop sign or, with `arms`, on two
  // braces where there is none. Nothing hangs below that shelf. The pipes come up behind the units in a bundle and go into the
  // underside of the next beam; cables lie on the wall over the rack. Rows from the bottom up, "s" a large single fan, "d" a tall one with two.
  const stacked=(w,t,y,rows,arms)=>{
    const wide=Math.max(...rows.map(v=>v.length))*1.02,l=t-.55,r=t+wide-.47;let h=y;
    for(const [j,row] of rows.entries()){[...row].forEach((k,i)=>{const x=t+i*1.02,c=F.pick(["#cfcbbd","#bdb5a2","#d8d6cd","#ab9f8a","#c4bcab"],t,j,i);if(k==="d")w.put("duo",x,h+.7,.06,c);else w.put("still",x,h+.41,.04,c,1.2);w.put("run",x+.2*dice(t,i),h+.55,.475,"#6a4a34",[.28,.3+.35*dice(t,j,i),1]);});
      for(const d of [.1,.58])w.put("pole",(l+r)/2,h+.02,d,d>.5?"#5f4632":"#4b4640",[r-l,.05,.05]);h+=row.includes("d")?1.48:.92;}
    for(const x of [l,r]){for(const d of [.1,.58])w.put("pole",x,(y+h)/2,d,"#55504a",[.045,h-y,.045]);if(arms)w.put("pole",x,y-.25,.3,"#55504a",[.04,.74,.04],.815);}
    const top=h<7?7.12:9.97;for(let i=0;i<7;i++)w.put("pole",r-.5+i*.055,(y+.1+top)/2,.05+.03*(i%2),["#24262a","#e0ded6","#8f8b80"][i%3],[.035,top-y-.1,.035]);
    for(let i=0;i<4;i++){const q=dice("cab",t,i);w.put("wire",l+.1*i,h+.2+.13*i,.03,"#1d1e20",[wide-.5+.05*i,.5+.5*q,1]);}
  };

  // Which old shutter closes which unit; street walls are told apart by their length (Nathan 61.4, Carnarvon 59.5, Mody 59.6, the lane 58.4 m).
  // Five of the 23 are sprayed, each in its own way, and no two walls that can be seen together share one. All of it is a guess.
  const LOOK={"61.4":{9.6:"light",14.1:"tag",22.95:"rusty",27.4:"paper",32.2:"light"},"59.5":{2:"stain",6.2:"line",13.2:"rusty",17.7:"light",22.3:"spike",28.4:"brown",50.9:"paper"},"59.6":{21.9:"light",26.9:"rusty",31.9:"scrawl",43.8:"green",48.7:"stain"},"58.4":{9.1:"rusty",27.9:"light",36.5:"hidden",42:"brown",50:"stain",54.2:"paper"}};
  function roller(w,a,b,head,kind){
    const m=kind.length>1?kind:LOOK[w.len.toFixed(1)]?.[a]??(kind==="S"?"brown":"light"),u=.3*dice("su",a),k=Math.min(1-u,(b-a)/4.4);
    prints.pane(w,prints.shutter(m,!!w.lane),a,b,0,head,-.13,dice("sf",a)<.5?[u,0,u+k,1]:[u+k,0,u,1]);
    w.bar(steel,a,a+.07,0,head,-.2,-.08);w.bar(steel,b-.07,b,0,head,-.2,-.08);w.bar(steel,a,b,.02,.1,-.2,-.09);w.bar(steel,a,b,head-.28,head,-.2,-.04);
  }

  // An old board: bleached, scratched, marked where letters have been; some with a tube on two arms over it.
  function cover(w,a,b,[y0,y1,out,colour],m=prints.board(colour,!!w.lane,Math.floor(3*dice("bv",w.len,a)))){
    prints.pane(w,m,a,b,y0,y1,out+.003,[0,0,Math.min(1,(b-a)/((y1-y0)*3)),1]);if(w.lane||dice("tb",a,colour)<.45)return;
    for(const t of [a+.35,b-.35])w.put("pole",t,y1+.12,out/2+.2,"#4a4a48",[.03,.03,out+.4]);w.put("pole",(a+b)/2,y1+.12,out+.38,"#d9d9d4",[b-a-.5,.07,.09]);w.bar(shine("#f6f8ff",.9),a+.3,b-.3,y1+.055,y1+.08,out+.36,out+.4);
  }

  // A way in to stairs that lead up behind the shops: steel frame, dull tiles, dark treads with a pale edge, one bare tube.
  const wayup=(w,a,b,h)=>{const m=coat("#8d8f8a"),n=9,D=-2.9;w.cheek(m,a,0,h,D,0,true);w.cheek(m,b,0,h,D,0,false);w.flat(coat("#5a5954"),a,b,h,D,0,false);w.flat(coat("#77736b"),a,b,.02,-.7,0,true);w.pane(coat("#4a4945"),a,b,0,h,D);
    for(let i=0;i<n;i++){const y=.17*(i+1),d=-.7-.24*i;w.pane(coat("#625f59"),a,b,y-.17,y,d);w.flat(coat("#8a867c"),a,b,y,d-.24,d,true);w.bar(coat("#c9c2ae"),a,b,y-.025,y+.002,d-.04,d+.004);}
    cases.L(w,a+.2,b-.2,h-.09,h-.05,-1.3,-1.24,"#f8faff");w.put("pole",b-.1,1.35,-1.75,"#a9aaa6",[.04,.04,2.4],.62);for(const t of [a+.04,b-.04])w.bar(steel,t-.04,t+.04,0,h,-.12,.03);w.bar(steel,a,b,h-.08,h,-.12,.03);
    prints.side(w,prints.paper("#e9e4d2",1),a+.004,1.3,1.62,-.62,-.38,true);prints.side(w,prints.paper("#f0d84a",2),a+.004,1.25,1.6,-.98,-.74,true);};
  // Salon Square in the basement, two photographs of December 2022: green mats, stairs down, a wall of upright metal bars with lamps
  // at its foot, a garland along the other wall and a lit list of prices. The prices are strokes only.
  const salon=(w,a,b,h)=>{const D=-3.3,tan=shine("#a59f94",.3),L=cases.L;w.cheek(coat("#2a2826"),a,-.82,h,D,0,true);w.cheek(tan,b,-.82,h,D,0,false);w.flat(shine("#8f8a80",.3),a,b,h,D,0,false);w.flat(coat("#4f4743"),a,b,.02,-.95,0,true);
    for(let i=0;i<9;i++){const y=.02-.085*(i+1),d=-.95-.26*i;w.flat(shine("#8b857b",.16),a,b,y,d-.26,d,true);w.bar(coat("#d9d2c2"),a,b,y+.058,y+.087,d-.03,d+.004);}
    w.pane(shine("#77726a",.25),a,b,-.06,h,D);w.pane(coat("#8d8980"),a,b,1.72,h,-2.6);{const m=coat("#77736b");if(detail){w.pane(m,a,b,-.21,-.02,0);w.pane(m,a,b,-.4,-.21,.3);w.pane(m,a,b,-.82,-.4,.6);w.flat(m,a,b,-.21,0,.3,true);w.flat(m,a,b,-.4,.3,.6,true);for(const [y,d] of [[-.4,.3],[-.82,.6]]){w.cheek(m,a,y,y+.42-.23*(d<.5),0,d,false);w.cheek(m,b,y,y+.42-.23*(d<.5),0,d,true);}}}   // two steps on the map, where the street lies lower; alone in the viewer the pavement is level
    L(w,a,b,.021,.034,-.97,-.92,"#fff0c0");w.pane(coat("#38342f"),a,b,-.82,-.06,D);L(w,a+.5,b-.5,.2,1.6,D+.02,D+.05,"#eef2f6");L(w,(a+b)/2-.02,(a+b)/2+.02,.2,1.6,D+.05,D+.07,"#26282a");L(w,(a+b)/2-.09,(a+b)/2+.09,h-.05,h-.02,-.9,-.72,"#fff3dc");L(w,(a+b)/2-.09,(a+b)/2+.09,h-.05,h-.02,-2.1,-1.92,"#fff3dc");
    w.flat(film("#0f7a5e"),a+.45,b-.45,.024,-.82,-.12,true);w.flat(film("#8fc4b0",2),a+.52,b-.52,.027,-.78,-.76,true);w.flat(film("#8fc4b0",2),a+.52,b-.52,.027,-.18,-.16,true);
    for(let i=0;i<15;i++){const d=-.25-i*.2;w.put("lit",a+.07,1.3-.03*i,d,i%2?"#8d8a84":"#b9b5ac",[.05,2.5,.045]);if(i%3===0)w.put("lit",a+.12,.07-Math.max(0,-d-.95)*.4,d,"#fff6e0",[.04,.04,.04]);}
    // the wall on the right, read from left to right: its far end first
    const p=w.at(b,0,D),q=w.at(b,0,0),f=run([p[0],p[2]],[q[0],q[2]]),K=2.35;f.turn=Math.atan2(-(q[2]-p[2]),q[0]-p[0]);
    f.bar(black,K,K+.76,.62,2.2,0,.09);L(f,K+.05,K+.71,.67,2.15,.09,.095,"#e9f6ef");say(f,K+.38,2,.1,{text:"SALON SQUARE",font:ARIAL,weight:400,height:.05,width:.44,colour:"#23303a",depth:0});say(f,K+.38,1.86,.1,{text:"HAIR TREATMENT",font:'Georgia,"Times New Roman",serif',weight:400,height:.045,width:.5,colour:"#1f6b46",depth:0});
    for(let i=0;i<9;i++){L(f,K+.1,K+.3+.08*dice("pr",i),1.7-i*.11,1.715-i*.11,.095,.1,"#3d4a50");L(f,K+.54,K+.66,1.7-i*.11,1.715-i*.11,.095,.1,"#3d4a50");}
    f.put("pole",1.405,1.16,.07,"#b9a37a",[2.1,.05,.05],0,0,.367);for(const t of [.7,1.4,2.1])f.put("pole",t,1.13+.385*(t-1.405),.035,"#6b6d6f",[.03,.03,.07]);
    for(let i=0;i<14;i++){const g=dice("gar",i);f.put("leaf",2.25-i*.13,1.5-.05*i+.13*Math.abs(Math.sin(i*1.1)),.09,["#e9ebe9","#b8232f","#2f6b46"][i%3],.36+.12*g,g*3,g*5);}
    for(const t of [a+.03,b-.03])w.bar(black,t-.04,t+.04,0,h,-.1,.04);w.bar(black,a,b,h-.1,h,-.1,.04);};
  // The shop on the corner of Mody Road: black foot, sheets of glass from it to the top, dark cabinets behind.
  const corner=(w,a,b,h)=>{w.bar(black,a,b,0,.42,-.9,.02);prints.stall(w,a,b,.42,h,"cabinet",{deep:.9,counter:false});w.pane(cases.glass,a,b,.42,h,-.04);const n=Math.round((b-a)/1.4);for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;w.bar(black,Math.max(a,t-.025),Math.min(b,t+.025),.42,h,-.08,.01);}};
  const show=(kind,v=0,sill=.35)=>(w,a,b,h)=>{w.bar(coat("#4a4845"),a,b,0,sill,-.9,.01);prints.stall(w,a,b,sill,h,kind,{v,deep:1,counter:false});w.pane(cases.glass,a,b,sill,h,-.05);const n=Math.max(1,Math.round((b-a)/1.6));for(let i=0;i<=n;i++){const t=a+(b-a)*i/n;w.bar(steel,Math.max(a,t-.03),Math.min(b,t+.03),sill,h,-.09,.01);}};

  return {decal,stacked,roller,cover,wayup,salon,corner,show};
};
