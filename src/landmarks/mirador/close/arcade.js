// The shopping lanes on the ground floor, as far as one can walk in. Tiles, shutters, bridges with black bars, pipes, tubes,
// lifts and stairs are drawn after photographs of 24 March 2024, the thick slanting pipe near Nathan Road after one of 2010; the
// signs of that year (L&K Tailor and the light boxes on the floor) are left out, for the lanes are shown as they were in 2024.
// Which shop stands on which side is seen in the photographs for the first metres from Carnarvon Road and from the lane behind.
// How the four lanes meet, the units without a name and the places of stair and lifts are guesses: each lane ends in a turn.
// About a third of the units have their shutters down. The open ones are shallow stalls with painted pictures of goods
// (close/prints.js), lit from within: the ceiling is dark, the shops and the tubes are what one sees by, day and night.
window.miradorArcade=({T,F,parent,box,front,pierce,board,say,cond,letters,cases,shine,materials,prints})=>{
  const {std,wall:run,dice}=F,{steel,black,shutterM,coat}=materials,wallM=std("#6f6c64",.95,0,{emissive:"#e0d4be",emissiveIntensity:.4});   // lit by tubes: daylight adds little
  const upperM=std("#6f6e69",.95),soffit=std("#34332f",.95,0,{emissive:"#a39a88",emissiveIntensity:.1}),worn=std("#57534c",.95,0,{emissive:"#c2b7a5",emissiveIntensity:.27}),edge=std("#6f6a62",.95,0,{emissive:"#d9cdbb",emissiveIntensity:.32}),tube=std("#ffffff",.4,0,{emissive:"#fbfbf6",emissiveIntensity:2.4}),hood=std("#c9c9c4",.6),plank=std("#d6cdb6",.6),nosing=std("#2d3033",.7),glazed=std("#7f8c96",.35),red=coat("#9c2f2a");
  for(const [m,d,n] of [[wallM,.4,.5],[soffit,.1,.12],[worn,.27,.32],[edge,.32,.38],[tube,2.4,3]])m.userData.dusk=[d,n];
  for(const m of [worn,edge]){m.map=m.emissiveMap=prints.grime;}
  const HEI='"PingFang HK","Noto Sans TC","Microsoft JhengHei",sans-serif',KAI='"Kaiti TC","BiauKai","DFKai-SB","Noto Serif TC",serif',ARIAL="Arial,Helvetica,sans-serif",ROMAN='Georgia,"Times New Roman",serif',SCRIPT='"Snell Roundhand","Brush Script MT",cursive';
  const lit={light:"face"};

  // ---- floor: narrow beige-grey tiles, 10 by 20 cm, laid along the lane, worn unevenly
  const cv=document.createElement("canvas");cv.width=cv.height=512;const g=cv.getContext("2d");g.fillStyle="#5e5a53";g.fillRect(0,0,512,512);
  for(let i=0;i<8;i++)for(let j=0;j<4;j++){const v=Math.round(158+15*dice("tile",i,j));g.fillStyle=`rgb(${v+7},${v-5},${v-17})`;g.fillRect(i*64+4,j*128+3,56,122);if(dice("tw",i,j)<.4){g.fillStyle="rgba(70,60,50,.12)";g.fillRect(i*64+4,j*128+3+80*dice("tz",i,j),56,40);}}
  const map=new T.CanvasTexture(cv);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;map.colorSpace=T.SRGBColorSpace;
  const tiles=new T.MeshStandardMaterial({map,roughness:.6,emissive:"#e2cdb6",emissiveMap:map,emissiveIntensity:.44}),P=[],UV=[];
  tiles.userData.dusk=[.44,.6];
  const quad=(x0,x1,z0,z1,y,turn)=>{for(const [x,z] of [[x0,z1],[x1,z1],[x1,z0],[x0,z1],[x1,z0],[x0,z0]]){P.push(x,y,z);UV.push((turn?z:x)/.8,(turn?x:z)/.8);}};
  quad(5.9,10.4,7.8,28.8,.48);quad(5.9,10.4,-13.8,6.9,.06);quad(-8.2,-4,-29.8,6.9,.06);quad(-30.5,-8.2,4.1,6.9,.06,1);quad(-4,5.9,4.1,6.9,.06,1);quad(-4,5.9,-13.8,-8.7,.06,1);quad(10.4,28.5,-13.8,-8.7,.06,1);
  const G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(P,3));G.setAttribute("uv",new T.Float32BufferAttribute(UV,2));G.computeVertexNormals();const floor=new T.Mesh(G,tiles);floor.receiveShadow=true;floor.name="mirador_arcade_floor";parent.add(floor);
  for(let k=0;k<3;k++){box(parent,plank,5.9,10.4,.02,.45-.15*k,7.5-.3*k,7.8-.3*k);box(parent,nosing,5.9,10.4,.45-.15*k-.02,.452-.15*k,7.5-.3*k,7.54-.3*k);}

  // ---- the walls of the lanes, each read from left to right by somebody standing in the lane
  // [from, to, head, kind, board, more] as on the street; nameless units have bare boards.
  // `N` a shutter, `O` an open stall under a light box that shows what it sells, `up` the same on the raised floor by Nathan Road;
  // W1's first shop, the bright one at the left hand of the steps in June 2020, has real clothes on real rails.
  const N=(a,b,c,k="s",m)=>[a,b,2.85,k,c&&[3,3.75,.35,c],m];
  const O=(a,b,c,kind,v=0)=>[a,b,2.85,(w,p,q,h)=>prints.stall(w,p,q,.06,h,kind,{v}),[3,3.75,.35,c],{box:kind}],up=(a,b,c,kind,v=0)=>[a,b,3.15,(w,p,q,h)=>prints.stall(w,p,q,.48,h,kind,{v}),[3.25,4,.35,c],{box:kind}],US=(a,b,c,k="s")=>[a,b,3.15,k,[3.25,4,.35,c]];
  const lane=(p,q,list)=>{const w=run(p,q);w.lane=true;w.skin=wallM;w.turn=Math.atan2(-(q[1]-p[1]),q[0]-p[0]);pierce(w,wallM,0,4.7,list.map(s=>[s[0],s[1],0,s[2]]));list.forEach(s=>front(w,s));return w;};
  const E1=lane([10.4,-8.7],[10.4,29.7],[N(.6,3.6,"#d7d6d0","paper"),N(4,7,"#365a49","brown"),O(7.4,10.4,"#d8c34a","clothes"),
    up(16.1,19.4,"#bdbcb6","tailor"),US(19.9,23.4,"#e2e2de","brown"),up(23.9,27.6,"#8f2f31","shoes"),US(28.1,33.4,"#cfcfca","light")]);
  const W1=lane([5.9,29.7],[5.9,6.9],[[.4,3.8,3.15,["glass",["door",.95]],[3.25,4,.35,"#e9e9e4"],{sells:"clothes",depth:1.5,floor:.45,steps:"none",lit:true,box:"clothes"}],US(4.2,7.6,"#8f2f31","light"),up(8.3,12.2,"#e4e8ec","clothes",1),up(12.7,16,"#2f4f7d","phones"),US(16.5,20.4,"#d7d6d0","rusty")]);
  const W2=lane([5.9,4.1],[5.9,-8.7],[O(.5,3.6,"#d58b3d","snacks"),O(4.1,7.3,"#e4e4e0","phones",1),N(7.8,12.2,"#d7d6d0","stain")]);
  const S1=lane([-4,-13.8],[28.2,-13.8],[O(.5,4,"#b9d0d8","optical"),N(4.6,8.4,"#2b2d30","brown"),N(9,12.4,"#e4e4e0","light"),O(13,16.6,"#2a6b51","exchange"),N(17.2,20.6,"#33609a","rusty"),O(21.2,24.6,"#d7d6d0","shoes",1),N(25,28,"#26282c","brown")]);
  const S2=lane([28.5,-8.7],[10.4,-8.7],[N(3.6,6.8,"#c7ac3a","stain"),O(7.3,10.7,"#e4e4e0","clothes",2),N(11.2,14.4,"#8f2f31","brown"),O(14.9,17.6,"#d7d6d0","phones")]);
  const S3=lane([5.9,-8.7],[-4,-8.7],[N(.4,3.2,"#d7d6d0","light"),O(3.7,6.7,"#3b6f58","bags"),N(7.2,9.5,"#33609a","paper")]);
  const X1=lane([-8.2,4.1],[-8.2,-8.7],[N(.5,4.2,"#e4e4e0","paper"),O(4.8,8.2,"#365a49","shoes"),O(8.7,12.3,"#d7d6d0","clothes",1)]);
  const X2=lane([-8.2,-13.8],[-8.2,-29.7],[N(.5,3.8,"#e4e4e0","stain"),O(4.3,7.5,"#d7d6d0","snacks",1),O(8,11,"#e8e8e4","snacks")]);
  const X3=lane([-4,-29.7],[-4,-13.8],[N(4.4,7.4,"#26325c","brown"),O(7.9,11.2,"#9c2f35","clothes",2),O(11.7,15.3,"#3b7a54","shoes")]);
  const X4=lane([-4,-8.7],[-4,4.1],[O(.5,4,"#d7d6d0","tailor"),N(4.5,8,"#9c2f35","rusty"),N(8.5,12.2,"#d8c34a","brown")]);
  const C1=lane([-30.4,4.1],[-8.2,4.1],[N(1.2,4.6,null,"brown"),N(5.6,9.2,"#8f2f31","brown"),N(9.8,13.2,"#d9d14a","rusty"),O(13.7,17.2,"#d7d6d0","clothes",1),O(17.7,21.6,"#c14b5b","cosmetics",1)]);
  const C3=lane([-4,4.1],[5.9,4.1],[O(.5,3.3,"#2f4f7d","phones"),N(3.8,6.4,"#d7d6d0","stain"),O(6.9,9.5,"#365a49","optical",1)]);
  const C2=lane([5.9,6.9],[-30.4,6.9],[O(.5,4,"#d7d6d0","optical"),N(4.5,8,"#33609a","paper"),N(8.5,11.6,"#e4e4e0","brown"),O(14.8,18,"#d7d6d0","snacks",1),O(18.5,21.9,"#e4e4e0","exchange"),N(22.4,25.4,"#33609a","light"),N(26,29,"#15161d","paper"),[33.1,35.9,2.85,(w,a,b,h)=>{cases.jewel(w,{...cases.LEE,a,b,deep:.42,key:"side"});for(const t of [a,b])w.bar(steel,t-.04,t+.04,0,h,-.42,.03);cases.L(w,a,b,2.46,h,-.42,-.02,"#a3b0ab");},null]]);
  // the end of the Mody Road lane, either side of the stair
  for(const [a,b] of [[-8.7,-10.3],[-12.2,-13.8]])run([-8.2,a],[-8.2,b]).pane(wallM,0,1.6,0,4.7,.04);
  // rails of clothes and nets of goods wheeled out in front of the stalls
  for(const [w,t,y,v] of [[E1,8.1,.06,0],[W1,9.4,.48,1],[S2,8.2,.06,2],[X1,9.6,.06,2],[X3,8.5,.06,0],[C1,14.6,.06,0],[X3,10.4,.06,2],[W1,17.2,.48,0]]){prints.pane(w,prints.rack(v),t,t+1.35,y,y+1.5,.42);prints.flat(w,prints.plain("#2a2927"),t+.02,t+1.33,y+1.42,.36,.48,true);}

  // The houses across Carnarvon Road keep the sun off this way in; alone in the viewer they are missing, so an unseen board casts their shadow.
  {const m=new T.Mesh(new T.PlaneGeometry(2.8,7.6),std("#808080",1,0,{colorWrite:false,depthWrite:false,side:T.DoubleSide}));m.rotation.y=Math.PI/2;m.position.set(-30.56,3.8,5.5);m.castShadow=true;m.name="mirador_shade";parent.add(m);}

  // ---- names the photographs of March 2024 show beside the ways in
  const band=(w,a,b,y0,y1,c)=>board(w,a,b,[y0,y1,.6,c]);
  band(C1,.2,5,3.1,4.2,"#a3302f");say(C1,1.5,3.85,.61,{text:"FASHIONS",font:ROMAN,weight:700,height:.3,colour:"#ecebe6"});say(C1,1.55,3.4,.61,{text:"CLOTHIERS",font:ROMAN,weight:700,height:.26,colour:"#ecebe6"});
  band(C2,28.6,36.2,3.1,4.2,"#1b1c25");say(C2,32.6,3.65,.61,{text:"LEE'S JEWELLERY",font:ARIAL,weight:700,height:.42,colour:"#b9b9b4"});
  // dark panel with framed pictures and a steel one, then the glass case at the corner
  C2.bar(coat("#17181f"),29.2,32,0,3.1,0,.06);C2.bar(coat("#a4a6a6"),32,33,0,3.1,0,.09);for(const t of [29.7,30.5,31.3]){C2.bar(coat("#b08a4a"),t-.22,t+.22,1.1,2,.06,.09);C2.pane(coat("#3b3346"),t-.17,t+.17,1.16,1.94,.092);}
  say(C2,32.5,1.9,.1,{text:"Lee's",font:SCRIPT,weight:700,height:.24,colour:"#8fa39a",depth:.02});
  // lamps let into the underside of the bands
  for(const [w,a,b] of [[C1,.6,4.6],[C2,29,36],[X3,.5,4.4]])for(let t=a;t<b;t+=1.05)cases.L(w,t-.08,t+.08,3.055,3.07,.22,.38,w===X3?"#ffe2b4":"#f4f1e6");
  // on the white panel between the shutters, March 2024
  C1.bar(coat("#c9c7c0"),.22,1.08,.9,2.75,0,.03);["BOBBY'S","LEATHER","FACTORY","OUTLET"].forEach((q,i)=>say(C1,.65,2.42-i*.36,.035,{text:q,font:ARIAL,weight:800,height:.17,width:.62,colour:"#2a3358",depth:0}));

  band(X3,.2,4.6,3.1,4.3,"#2f62a0");say(X3,2.3,3.7,.61,{text:"winerack",font:ARIAL,weight:400,height:.5,width:2.9,colour:"#ecefef",depth:.02});
  // winerack: wooden shelves, bottles below and boxed ones above, over a dark blue panel
  {
    const L=cases.L,a=.5,b=3.6,GLASS=["#1c2a1e","#2b1618","#14181a","#3a2a14","#1f2f2a"],LABEL=["#e6e1d3","#cbb27a","#d8d8d6","#a83a35"];
    L(X3,a,b,1.1,2.98,.0,.03,"#7a5636");L(X3,a-.05,b+.05,2.95,3.02,0,.4,"#8f6a45");
    for(let k=0;k<5;k++){const y=1.12+k*.37;L(X3,a,b,y-.03,y,.03,.36,"#9a744c");
      for(let t=a+.07,i=0;t<b-.05;t+=k<3?.1:.27,i++){const q=dice("wine",k,i);if(q<.1)continue;if(k<3){const c=GLASS[Math.floor(q*5)];X3.put("bottle",t,y,.24,c,1.02);X3.put("lit",t,y+.09,.279,LABEL[Math.floor(dice("lab",k,i>>2)*4)],[.045,.07,.004]);}else L(X3,t,t+.2,y,y+.16+.14*q,.08,.3,["#d9cfb8","#8a6238","#efe9dc","#3a2c24"][Math.floor(q*4)]);}}
    for(const t of [a,a+1.03,b-1.03,b])L(X3,t-.02,t+.02,1.1,2.98,.03,.37,"#a47c52");X3.pane(cases.glass,a,b,1.12,2.95,.4);
    X3.bar(coat("#24305c"),a-.05,b+.05,0,1.08,0,.42);say(X3,2.05,.66,.43,{text:"winerack",font:ARIAL,weight:700,height:.34,width:1.95,colour:"#ecefef",depth:.02});say(X3,2.4,.3,.43,{text:"winerack.com.hk",font:ARIAL,weight:400,height:.12,width:1.3,colour:"#ecefef",depth:0});
  }
  // HK Liquor Store: a round white light with dark glasses and a bottle on it, then the name in single glowing letters
  const liq=X2.len;X2.bar(coat("#15171c"),liq-4.6,liq-.2,0,4.4,0,.1);X2.bar(coat("#1f2229"),liq-4.6,liq-.2,3.1,4.4,.1,.6);X2.bar(coat("#15171c"),liq-4.6,liq-.2,3.06,3.1,.1,.6);
  {
    const m=liq-1.95,y=2.32,ink="#23262e",L=(a,b,c,d,z=.142)=>X2.pane(cases.lamp(ink,4),m+a,m+b,y+c,y+d,z);cases.disc(X2,m,y,.6,.13,"#f7f8ff",1,36);cases.disc(X2,m,y,.565,.134,ink,2,36);cases.disc(X2,m,y,.545,.138,"#f7f8ff",3,36);
    for(const [x,h] of [[-.27,.05],[0,-.02]]){X2.quad(cases.lamp(ink,4),[[m+x-.055,y+h],[m+x+.055,y+h],[m+x+.085,y+h+.26],[m+x-.085,y+h+.26]],.142);L(x-.012,x+.012,-.3+h,h);L(x-.07,x+.07,-.33+h,-.3+h);}
    L(.17,.33,-.36,.1);L(.215,.285,.1,.34);
    let t=liq-2.95;for(const [word,big] of [["HK",2],["LIQUOR",1]]){word.split("").forEach((q,i)=>{const h=i<big?.29:.23,wide=q==="I"?.07:h*.72;say(X2,t+wide/2,1.42+h/2,.112,{text:q,font:ROMAN,weight:400,height:h,width:wide,colour:"#f7f7ff",...lit,depth:.012});t+=wide+.068;});t+=.16;}
  }
  // a light box hung across the lane, read from both sides, 5 cm thick; names from the photographs of 24 March 2024
  const OLD=coat("#a3a39c"),hang=(x,y,z,turn,rows,W,H,c)=>{const along=Math.abs(Math.cos(turn))>.5,m=cases.lamp(c),y0=y-.12-H/2,y1=y-.12+H/2,put=(mat,u,v,a,b,d)=>along?box(parent,mat,x+u,x+v,a,b,z-d,z+d):box(parent,mat,x-d,x+d,a,b,z+u,z+v);put(m,-W/2,W/2,y0,y1,.025);for(const [a,b] of [[y0-.035,y0],[y1,y1+.035]])put(OLD,-W/2-.035,W/2+.035,a,b,.034);for(const q of [-W/2-.035,W/2])put(OLD,q,q+.035,y0,y1,.034);
    for(const [text,h,dy,colour,font=ARIAL,weight=700,dx=0] of rows)for(const s of [0,Math.PI])letters({at:[x+Math.sin(turn+s)*.028+Math.cos(turn+s)*dx,y+dy,z+Math.cos(turn+s)*.028-Math.sin(turn+s)*dx],turn:turn+s,text,font,weight,height:h,colour,light:"face",depth:0});for(const q of [-W/2+.1,W/2-.1])put(black,q-.008,q+.008,y1,4.31,.008);};
  hang(-22.5,2.93,5,-Math.PI/2,[["眼鏡堂",.17,0,"#8f2f22",HEI],["OPTICAL ALLEY",.09,-.22,"#3b3a30"]],1.15,.55,"#dcd46a");
  hang(-6.1,3.15,-24.8,Math.PI,[["FAVOURITE FASHIONS",.125,-.03,"#f4f0e6",ROMAN],["LADIES & GENTS CUSTOM TAILORS",.065,-.24,"#f4f0e6"]],2.2,.5,"#a83432");
  hang(-6.2,3,-19.6,Math.PI,[["美居地產",.3,.05,"#a8251f",KAI],["MEI KUI",.15,-.22,"#a8251f"],["PROPERTY AGENCY CO.",.08,-.4,"#a8251f",ARIAL,700,-.2],["9D舖",.12,-.4,"#a8251f",HEI,700,.6]],1.7,.78,"#d9d8d2");
  hang(-7.1,2.95,-22.2,Math.PI,[["兌換",.2,.02,"#f0d648",HEI],["CHANGE",.11,-.24,"#f0d648"]],.8,.7,"#22306e");
  hang(-5.2,3.05,-16.4,Math.PI,[["A. BEAUTY SHOES CO.",.09,.02,"#2f7a4c"],["美一皮鞋公司",.13,-.2,"#2f7a4c",HEI]],1.6,.55,"#e9efe9");
  hang(-6.3,2.95,-2.6,Math.PI,[["ASTOR CO.",.25,0,"#9c2f33"],["JEWELLERY & WATCH",.12,-.27,"#9c2f33"]],1.95,.85,"#eeede6");
  hang(8.6,2.95,1.2,0,[["FLETCHER JONES CO.",.12,0,"#2b2a24"],["CUSTOM TAILOR",.14,-.22,"#2b2a24"]],2,.72,"#b89a3c");
  hang(8.2,3.1,10.5,0,[["H.K.",.13,.22,"#66171b",SCRIPT,700,-.55],["Broadway",.25,.02,"#66171b",SCRIPT,700],["Custom Tailor",.15,-.27,"#66171b",SCRIPT,700,.08],["百老匯洋服",.09,-.47,"#66171b",KAI,700,-.22],["No.61",.09,-.47,"#66171b",SCRIPT,700,.58]],1.85,.9,"#e9e6de");
  hang(7.1,3.15,17.2,0,[["培記工藝",.15,0,"#26262a",HEI],["PUI KEE ARTS",.1,-.21,"#26262a"]],1.15,.52,"#d8d6cc");
  hang(16.5,3,-11,Math.PI/2,[],1.7,.5,"#2f7a4c");hang(-14.5,3,5.6,-Math.PI/2,[],1.3,.5,"#e9ecef");hang(1,3,5.4,-Math.PI/2,[],1.4,.5,"#c8443c");hang(19.9,3,-11.6,Math.PI/2,[],1.4,.55,"#e6d66a");
  // green letters on the first beam behind the steps, June 2020
  {const f=run([5.9,28.3],[10.4,28.3]);f.turn=0;f.bar(edge,0,4.5,3.06,4.25,-.25,0);f.bar(coat("#d9dbd4"),1.05,3.55,3.09,3.34,0,.03);say(f,1.8,3.21,.034,{text:"58 NATHAN ROAD",font:ARIAL,weight:800,height:.15,width:1.25,colour:"#1f8a4a",light:"face",depth:0});say(f,3,3.21,.034,{text:"彌敦道58號",font:HEI,weight:800,height:.17,colour:"#1f8a4a",light:"face",depth:0});}
  // fans under the ceiling, seen in the same photograph
  for(const [x,z] of [[8.2,23.4],[8.2,15.6],[-6.1,-15.2]]){box(parent,black,x-.012,x+.012,3.6,4.25,z-.012,z+.012);if(z===23.4)box(parent,black,5.88,10.42,4.2,4.26,z-.03,z+.03);box(parent,hood,x-.1,x+.1,3.52,3.62,z-.1,z+.1);for(let i=0;i<4;i++){const f=run([x,z],[x+Math.cos(i*1.571+.4),z+Math.sin(i*1.571+.4)]);f.put("pole",.33,3.56,0,"#b9b5a8",[.5,.012,.11],.12);}}

  // two light boxes on the white panels inside the Nathan Road entrance, June 2020; their pictures are ours
  cases.poster(E1,34.5,35.5,1.05,2.75,.07,["#8f2430","#d9534a","#f2d9c6"],"e1");cases.poster(E1,36.5,37.7,1.05,2.75,.07,["#1f6b46","#8fce9a","#f1f4e4"],"e2");
  // the wall they hang on: sheets of dull grey metal, and over it a casing whose face slopes in
  {const m=std("#8b8983",.42,.35,{emissive:"#d8d4ca",emissiveIntensity:.16}),q=std("#77756f",.42,.35,{emissive:"#d8d4ca",emissiveIntensity:.13}),L=E1.len;m.userData.dusk=[.16,.24];q.userData.dusk=[.13,.2];E1.bar(m,33.45,L-.02,.48,3.05,0,.03);for(let t=34.3;t<L-.3;t+=1.15)E1.bar(coat("#4c4b48"),t-.006,t+.006,.48,3.05,.03,.033);
    const s=(a,b,c,d)=>prints.quad(q,E1.at(...a),E1.at(...b),E1.at(...c),E1.at(...d));s([33.45,3.05,.03],[L-.02,3.05,.03],[L-.02,3.5,.55],[33.45,3.5,.55]);s([33.45,3.5,.55],[L-.02,3.5,.55],[L-.02,4.25,.55],[33.45,4.25,.55]);E1.cheek(q,33.45,3.5,4.25,0,.55,false);}

  // ---- lifts at the inner end of the Carnarvon Road lane
  const c0=12.8,LF=(t,n)=>{E1.bar(steel,t,t+.09,0,2.25,0,.12);E1.bar(steel,t+1.01,t+1.1,0,2.25,0,.12);E1.bar(steel,t,t+1.1,2.13,2.25,0,.12);E1.pane(coat("#9aa0a8"),t+.09,t+1.01,.03,2.13,.03);E1.bar(black,t+.545,t+.555,.03,2.13,.03,.034);E1.bar(coat("#d5d4cc"),t-.02,t+1.12,2.36,2.52,0,.03);say(E1,t+.6,2.44,.031,{text:"G 1 2 3 5 7 9 11 13 15",font:ROMAN,weight:400,height:.055,colour:"#2a2a2a",depth:0});say(E1,t+.07,2.44,.031,{text:String(n),font:ARIAL,weight:700,height:.1,colour:"#a02a26",depth:0});E1.bar(black,t+.42,t+.7,2.62,2.8,0,.05);};
  LF(c0+.15,1);LF(c0+1.45,2);

  // ---- stair up from the inner end of the Mody Road lane: cream treads with dark edges, blue-grey tiles, black bars
  for(let k=0;k<10;k++){const x=-8.6-.28*k,y=.165*(k+1);box(parent,plank,-12.6,x,y-.165,y,-12.1,-10.4);box(parent,nosing,x-.045,x+.003,y-.03,y+.003,-12.1,-10.4);}
  box(parent,glazed,-12.7,-12.6,0,4.2,-12.2,-10.3);box(parent,glazed,-12.6,-8.2,0,4.2,-12.2,-12.1);box(parent,glazed,-12.6,-8.2,0,4.2,-10.4,-10.3);box(parent,soffit,-12.6,-8.2,4.1,4.2,-12.1,-10.4);box(parent,tube,-12.5,-12.45,3.6,3.65,-11.9,-10.6);
  const plaque=run([-12.59,-10.6],[-12.59,-11.9]);plaque.turn=Math.PI/2;plaque.bar(coat("#b89a6d"),.1,1.2,2.55,3.35,0,.03);const words=(y,t,h,c,f)=>say(plaque,.65,y,.031,{text:t,font:f,weight:700,height:h,colour:c,depth:0});words(3.22,"MIRADOR MANSIONS",.075,"#8f2a25",ARIAL);words(2.9,"美麗都大廈",.12,"#8f2a25",KAI);
  for(const z of [-12.02,-10.48])for(let k=0;k<12;k++){const x=-8.5-.27*k,y=.16*k+.1;box(parent,steel,x-.28,x,y+.82,y+.87,z-.02,z+.02);}

  // ---- overhead: open to the upper shopping floors for the first metres, crossed by bridges; a low ceiling further in.
  // All of it is dark in the photographs: soot on the slabs, bare pipes and cables, and only the tubes are bright.
  const glow=(x,y,z,dx,dz)=>prints.quad(prints.halo,[x-dx,y,z-dz],[x+dx,y,z-dz],[x+dx,y,z+dz],[x-dx,y,z+dz]);
  const tubes=(along,x,y,z,l=1.2)=>{const h=l/2;if(along==="x"){box(parent,hood,x-h,x+h,y+.045,y+.1,z-.08,z+.08);for(const e of [-.045,.045])box(parent,tube,x-h+.03,x+h-.03,y,y+.045,z+e-.02,z+e+.02);glow(x,y+.13,z,h+.7,.95);}else{box(parent,hood,x-.08,x+.08,y+.045,y+.1,z-h,z+h);for(const e of [-.045,.045])box(parent,tube,x+e-.02,x+e+.02,y,y+.045,z-h+.03,z+h-.03);glow(x,y+.13,z,.95,h+.7);}};
  const rods=[],rod=(a,b,r,c)=>rods.push([a,b,r,c]),GREY="#8d8a82",DARK="#4a4844",sag=(a,b,drop,r=.012,c="#1b1b1c")=>{let p=a;for(let i=1;i<=4;i++){const k=i/4,q=a.map((v,j)=>v+(b[j]-v)*k-(j===1?drop*4*k*(1-k):0));rod(p,q,r,c);p=q;}};
  // [along, across from, to, low ceiling from, to, bridges at, the end at the street]
  for(const [along,c0,c1,a,b,bridges,mouth] of [["z",5.9,10.4,-13.8,19,[25.6,20.8],29.4],["z",-8.2,-4,-18.5,6.9,[-25.4,-20.6],-29.5],["x",4.1,6.9,-20.5,10.4,[-27.2,-23],-30.2],["x",-13.8,-8.7,-8.2,17,[24.5,19.6],28.2]]){
    const bar=(m,p,q,y0,y1,r,s,c)=>along==="z"?box(parent,m,r,s,y0,y1,p,q,c):box(parent,m,p,q,y0,y1,r,s,c),mid=(c0+c1)/2,out=mouth>b?1:-1,open=out>0?b:a,pt=(t,y,c)=>along==="z"?[c,y,t]:[t,y,c],K=k=>c0+(c1-c0)*k;
    bar(soffit,a,b,4.25,4.4,c0,c1);bar(soffit,Math.min(open,mouth),Math.max(open,mouth),7.48,7.54,c0,c1);
    for(let t=a+1.2,i=0;t<b;t+=1.7,i++){along==="z"?tubes(i%2?"z":"x",mid+(i%2?.9:-.3),3.95,t,1.5):tubes(i%2?"x":"z",t,3.95,mid+(i%2?.6:-.3),1.5);if(i%2)bar(worn,t-.12,t+.13,4.02,4.25,c0,c1);}
    for(const [k,y,r,c] of [[.72,4.02,.08,GREY],[.8,4.1,.04,DARK],[.85,4.05,.028,GREY],[.18,4.1,.05,DARK],[.24,4.13,.025,"#6d5a48"]])rod(pt(a,y,K(k)),pt(b,y-.05,K(k)),r,c);
    for(let t=a+1;t<b;t+=2.4)bar(black,t-.02,t+.02,4.05,4.2,K(.7),K(.87));
    // cables tied together under the hangers, slack between one and the next; a second, thinner bundle on the other side
    for(let t=a+1,j=0;t<b-1.3;t+=2.4,j++)for(let i=0;i<6;i++){const two=i>3,k=two?.3:.765,u=(i%4)*.034,e=Math.min(b,t+2.4),m=(t+e)/2+.5*(dice("bu",along,c0,j,i)-.5),drop=.07+.13*dice("bd",along,c0,j,i),c=["#1b1b1c","#d2cfc6","#2a2c30","#1b1b1c","#8f8a7e","#1b1b1c"][i],r=[.02,.013,.017,.014,.014,.018][i],y=4.03-(i%2)*.03;rod(pt(t,y,K(k)+u),pt(m,y-drop,K(k)+u+.04*(i%3-1)),r,c);rod(pt(m,y-drop,K(k)+u+.04*(i%3-1)),pt(e,y,K(k)+u),r,c);}
    // pipes that run on through the open part, under the upper floor, and a tube on chains
    for(const [k,y,r,c] of [[.12,6.9,.06,DARK],[.3,7.2,.045,GREY],[.62,7,.1,DARK],[.88,6.7,.05,GREY]])rod(pt(open,y,K(k)),pt(mouth,y+.1,K(k)),r,c);
    for(const [k,y,r,c] of [[.1,4.22,.05,GREY],[.16,4.24,.03,DARK],[.21,4.25,.022,"#b4aea2"],[.78,4.2,.07,DARK],[.86,4.24,.035,GREY],[.93,4.22,.05,"#6d5a48"]])rod(pt(open,y,K(k)),pt(mouth-out*.6,y+.04,K(k)),r,c);   // hung under the bridges
    for(let i=0;i<5;i++){const t=open+(mouth-open)*(i+.5)/5;bar(worn,t-.12,t+.12,7.15,7.48,c0,c1);}
    for(const [i,t] of [...bridges,...(b>10&&along==="z"?[19]:[])].entries()){          // a worn concrete edge with a black barred rail over it
      bar(edge,t-.75,t+.75,4.3,5.05,c0,c1);for(const e of [t-.7,t+.7]){bar(black,e-.02,e+.02,6.02,6.07,c0,c1);bar(black,e-.012,e+.012,5.15,5.19,c0,c1);for(let u=c0+.1;u<c1;u+=.13)rod(pt(e,5.05,u),pt(e,6.05,u),.009,"#1a1a1b");}
      along==="z"?tubes("x",mid,4.18,t,1.6):tubes("z",t,4.18,mid,1.6);along==="z"?tubes("x",mid+.4,6.6,t+1.8,1.4):tubes("z",t+1.8,6.6,mid+.4,1.4);for(const e of [-.5,.5])along==="z"?box(parent,black,mid+.4+e-.01,mid+.4+e+.01,6.68,7.5,t+1.79,t+1.81):box(parent,black,t+1.79,t+1.81,6.68,7.5,mid+.4+e-.01,mid+.4+e+.01);
      // on its face to the street: conduits along the lower edge, one that turns up, loops of cable, soot run down from the rail
      const f=t+out*.75,o=out*.05;rod(pt(f+o,4.42,c0),pt(f+o,4.4,c1),.03,GREY);rod(pt(f+o,4.5,c0),pt(f+o,4.52,K(.6)),.018,DARK);const u=K(.35+.3*dice("up",along,c0,i));rod(pt(f+o,4.42,u),pt(f+o,5.3,u),.028,GREY);rod(pt(f+o,4.42,u+.14),pt(f+o,5.05,u+.14),.016,"#b4aea2");
      for(let j=0;j<5;j++){const p=K(.05+.6*dice("s",along,c0,i,j)),q=Math.min(c1,p+.8+1.6*dice("l",along,c0,i,j));sag(pt(f+o*1.3,5.0-.5*dice("y",along,c0,i,j),p),pt(f+o*1.3,4.9-.4*dice("z",along,c0,i,j),q),.1+.3*dice("d",along,c0,i,j),.009);}
      const A=pt(f,0,out>0?(along==="z"?c0:c1):(along==="z"?c1:c0)),Z=pt(f,0,out>0?(along==="z"?c1:c0):(along==="z"?c0:c1)),w=run([A[0],A[2]],[Z[0],Z[2]]);
      for(let j=0;j<9;j++){const q=dice("soot",along,c0,i,j);w.put("run",.2+(w.len-.4)*(j+q)/9,5.05,.012,q<.5?"#5c4433":"#3d3b38",[.2+.5*q,.35+.4*q,1]);}
      if(i<2)for(const k of [.3,.74]){const t1=w.len*k;w.put("pole",t1,5.35,.35,"#26272a",[.035,.035,.8],-.2);w.put("pole",t1,5.2,.75,"#2f3134",[.36,.27,.09],.55);w.put("lit",t1,5.18,.8,i?"#dfe3e6":"#9a9ea2",[.3,.21,.015],.55);}      // floodlights on arms
    }
    for(const t of bridges)for(let i=0;i<4;i++){const k=dice("un",along,c0,t,i),l=dice("ul",along,c0,t,i);bar(i%2?worn:soffit,t-.7+.3*i,t-.7+.3*i+.12+.3*l,4.292-.002*i,4.299,K(.05+.5*k),K(.3+.5*k+.2*l));sag(pt(t-.7,4.27,K(.12+.7*k)),pt(t+.7,4.27,K(.12+.7*k+.12*l)),.06,.008);}   // damp and loose cables on their undersides
    for(let i=0;i<7;i++){const k=dice("run",along,c0,i),t0=open+(mouth-open)*dice("t",along,c0,i),t1=t0+(mouth-t0)*.7;sag(pt(t0,5.9+k,K(.05+.1*k)),pt(t1,6.3-k*.8,K(.9-.3*k)),.5,.012);}
  }
  rod([9.3,4.62,29.2],[7.7,3.72,10.5],.13,"#96958f");for(const k of [.15,.4,.65,.9])rod([9.3-1.6*k,4.62-.9*k,29.2-18.7*k-.05],[9.3-1.6*k,4.62-.9*k,29.2-18.7*k+.05],.15,"#7f7e78");       // the thick pipe that slants inwards, 2010 photograph
  rod([-26,6.6,4.2],[-26,6.6,6.8],.17,"#8f4a26");rod([-29.6,5.9,6.7],[-22,5.7,6.7],.055,GREY);rod([-29.6,5.7,4.3],[-22,5.85,4.3],.07,"#5d6470");      // the rust-red duct over the Carnarvon Road lane, 2024
  rod([-7.95,4.5,-28.8],[-7.95,4.4,-19],.06,GREY);rod([-4.5,5.3,-28.9],[-4.5,5.25,-19],.075,GREY);rod([-7.7,4.45,-24.6],[-7.7,5.6,-24.6],.06,GREY);
  {
    const g=new T.CylinderGeometry(1,1,1,7,1,true),mesh=new T.InstancedMesh(g,std("#ffffff",.7,.1),rods.length),m=new T.Matrix4(),q=new T.Quaternion(),Y=new T.Vector3(0,1,0),col=new T.Color();
    rods.forEach(([a,b,r,c],i)=>{const p=new T.Vector3(...a),e=new T.Vector3(...b),d=e.clone().sub(p),l=d.length();q.setFromUnitVectors(Y,d.normalize());m.compose(p.add(e).multiplyScalar(.5),q,new T.Vector3(r,l,r));mesh.setMatrixAt(i,m);mesh.setColorAt(i,col.set(c));});mesh.name="mirador_rods";mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);
  }
  for(const [w,t] of [[W1,3],[W1,6.6],[E1,31],[E1,34],[X3,2.4],[X3,6.8],[X2,liq-3],[X2,liq-6],[C1,2.2],[C1,5.2],[C2,30],[C2,33.4],[S1,29],[S1,25.6],[S2,4],[S2,1.4]])for(const y of [5.35,6.2])if(dice("u",t,y)<.8)cond(w,t+.5*dice("w",t,y),y);

  // ---- things standing about: racks of packets by the liquor shop, a string of small flags, cartons, a wet-floor board
  // stands of wire baskets that lean out, one over the other, filled with packets
  for(const [w,t,y0,v] of [[X2,liq-5.6,.06,0],[X2,liq-6.7,.06,1],[X3,7.02,.06,2],[W1,12.02,.48,1]]){const wide=w===X2?.98:.72;for(let k=0;k<6;k++){const m=prints.basket((v+k)%3),y=y0+.16+k*.32,o=.02*k,P=(a,b,c)=>w.at(t+a,y+b,c),u=.13*((k*2+v)%3);
      prints.quad(m,P(0,0,.44-o),P(wide,0,.44-o),P(wide,.25,.58-o),P(0,.25,.58-o),[u,0,u+.7,1]);prints.quad(m,P(0,.2,.56-o),P(wide,.2,.56-o),P(wide,.27,.1),P(0,.27,.1),[u,.15,u+.7,1]);prints.quad(m,P(0,0,.1),P(0,0,.44-o),P(0,.25,.58-o),P(0,.25,.1),[0,0,.4,1]);prints.quad(m,P(wide,0,.44-o),P(wide,0,.1),P(wide,.25,.1),P(wide,.25,.58-o),[.5,0,.9,1]);}
    for(const x of [0,wide])for(const d of [.1,.44])w.put("pole",t+x,y0+1.03,d,"#b9bab6",[.018,2.06,.018]);}
  for(let i=0;i<14;i++){const c=["#a8322b","#d8c24a","#2f6b46","#2c4d8a","#dcdcd6"];box(parent,coat(c[Math.floor(dice("fl",i)*5)]),-7.9+i*.27,-7.72+i*.27,2.98-.3*Math.sin(Math.PI*i/13),3.12-.3*Math.sin(Math.PI*i/13),-24.4,-24.39);}
  for(const [x,z,y,c] of [[-7.5,-18.2,.03,"#24407f"],[-7.5,-18.2,.35,"#24407f"],[-7.6,-2,.03,"#a88a5c"],[9.9,3.2,.03,"#a88a5c"],[9.8,3.7,.03,"#8d7450"],[-16.4,6.5,.03,"#24407f"],[7,-13.3,.03,"#a88a5c"]])box(parent,coat(c),x-.27,x+.27,y,y+.3,z-.2,z+.2);
  // a pink light box on the floor of the Carnarvon Road lane and the string of lamps under the bands, March 2024
  box(parent,coat("#e9e7e2"),-20.9,-20.72,.06,1.75,4.25,4.85);box(parent,shine("#d98aa8",.6),-20.94,-20.9,.2,1.65,4.3,4.8);
  box(parent,coat("#d8b526"),-23.2,-22.9,.03,.68,6.4,6.43);
};
