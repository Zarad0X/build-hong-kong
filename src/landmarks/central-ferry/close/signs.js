// The permanent signs of the place, each as it reads in a dated photograph. Shop names and advertising are left out.
window.centralFerrySigns=k=>{
  const{T,S,Y,m,hk,v,PI,span,hall,pier7,pier8}=k,{deck,l2,l3,l4,hw,gable}=S;
  const SONG='"Songti TC","Noto Serif CJK TC","Noto Serif TC","PMingLiU",serif',KAI='"Kaiti TC","BiauKai","DFKai-SB","LXGW WenKai TC",'+SONG,HEI='"PingFang TC","Noto Sans CJK TC","Noto Sans TC","Microsoft JhengHei",sans-serif',
    SERIF='Georgia,"Times New Roman",serif',DIDONE='"Bodoni 72","Bodoni MT","Didot","Playfair Display",Georgia,serif',ROMAN='"Hoefler Text","Big Caslon",Georgia,"Times New Roman",serif',SANS='"Frutiger","Myriad Pro","Helvetica Neue",Arial,sans-serif',NARROW='"Avenir Next Condensed","Helvetica Neue Condensed","Arial Narrow","Liberation Sans Narrow",Impact,sans-serif';
  const panel=new T.PlaneGeometry(1,1),blue="#254a86";
  // A printed face. paint draws on a canvas of w by h metres at `res` pixels a metre.
  function print(p,w,h,x,y,z,yaw,paint,{res=220,clear=false,glow=0}={}){
    const map=hk.canvas(Math.min(2048,Math.round(w*res)),Math.min(1024,Math.round(h*res)),(c,W,H)=>{c.scale(W/w,H/h);c.textBaseline="middle";c.textAlign="center";paint(c,w,h);});
    const mat=new T.MeshStandardMaterial({map,roughness:.6,transparent:clear,alphaTest:clear?.08:0,depthWrite:!clear,polygonOffset:clear,polygonOffsetFactor:-2});
    if(glow){mat.emissive=new T.Color("#fff");mat.emissiveMap=map;mat.emissiveIntensity=0;lit.push([mat,glow]);}
    const o=new T.Mesh(panel,mat);o.scale.set(w,h,1);o.position.set(x,y,z);o.rotation.y=yaw;p.add(o);return o;
  }
  const lit=[];
  const text=(c,s,x,y,size,font,color="#fff",align="center",max)=>{c.font=`${size}px ${font}`;c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y,max);};
  const arrow=(c,x,y,s,turn,color="#fff")=>{c.save();c.translate(x,y);c.rotate(turn);c.fillStyle=color;c.beginPath();for(const[a,b]of[[0,-.5],[.42,-.05],[.24,.08],[.09,-.10],[.09,.5],[-.09,.5],[-.09,-.10],[-.24,.08],[-.42,-.05]])c.lineTo(a*s,b*s);c.fill();c.restore();};
  const starLogo=(c,x,y,r)=>{c.fillStyle="#fff";c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle="#c3272c";c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.36:r*.88;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a));}c.fill();};
  const junk=(c,x,y,s,color)=>{c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=color;
    c.beginPath();c.moveTo(-.95,.42);c.quadraticCurveTo(0,.72,.95,.30);c.lineTo(.78,.62);c.quadraticCurveTo(0,.86,-.70,.70);c.fill();
    for(const[a,b,w,h,l]of[[-.62,.36,.40,.72,-.06],[-.05,.48,.62,1.22,-.10],[.58,.34,.34,.60,-.05]]){c.beginPath();c.moveTo(a-w*.35,b);c.quadraticCurveTo(a-w*.62,b-h*.5,a-w*.05,b-h);c.lineTo(a+w*.55,b-h*.82);c.quadraticCurveTo(a+w*.62,b-h*.4,a+w*.5,b-.04);c.fill();
      c.strokeStyle="#fff";c.lineWidth=.03;for(let i=1;i<5;i++){c.beginPath();c.moveTo(a-w*.6,b-h*i/5);c.lineTo(a+w*.62,b-h*(i/5)*.95-.04);c.stroke();}}
    c.restore();};
  const back=(p,x,y,z,w,h,d,mat=m.blue)=>k.box(p,mat,x,y,z,w,h,d);

  // ---- Raised red letters: a stack of cut-out faces gives them their thickness.
  const letters=new Map();
  function raised(p,ch,size,x,y,z,yaw,roll,font,wide=1){
    const key=ch+font;
    if(!letters.has(key)){
      const map=hk.canvas(512,512,(c,w)=>{c.textAlign="center";c.textBaseline="middle";c.font=`900 392px ${font}`;c.fillStyle=c.strokeStyle="#fff";c.lineWidth=font===S.song?26:20;c.lineJoin="round";c.fillText(ch,w/2,w*.54);c.strokeText(ch,w/2,w*.54);});
      const make=color=>{const q=new T.MeshStandardMaterial({color,map,alphaTest:.5,roughness:.5,side:T.DoubleSide});q.emissive=new T.Color(color);q.emissiveMap=map;q.emissiveIntensity=0;lit.push([q,.55]);return q;};
      letters.set(key,[make("#7d1b1f"),make("#c0282d")]);
    }
    const g=new T.Group();g.position.set(x,y,z);g.rotation.y=yaw;
    const n=6;for(let i=0;i<n;i++){const o=new T.Mesh(panel,letters.get(key)[i===n-1?1:0]);o.scale.set(size*1.3*wide,size*1.3,1);o.position.z=.02+i*.018;o.rotation.z=roll;g.add(o);}
    p.add(g);
  }
  for(const[z,dir]of[[-38.4,1],[-57.6,-1]]){
    const yaw=dir>0?0:PI;
    [..."中環碼頭"].forEach((c,i)=>raised(hall,c,.86,(i-1.5)*1.95*dir,Y(14.95),z+dir*.01,yaw,0,S.song));
    S.arc("CENTRAL PIER",(c,x,y,roll,wide)=>raised(hall,c,1.04,x*dir,Y(7.87)+y,z+dir*.01,yaw,roll,S.serif,wide));
  }
  S.arc("CENTRAL PIER",(c,x,y,roll,wide)=>raised(pier7,c,.70,S.px+x,14+y,S.end+.01,0,roll,S.serif,wide*1.05),3.5,86);

  // ---- Lower entrance of Pier 7 (2013, 2022): white pillars with a blue box on top, a long blue board between.
  for(const s of[-1,1]){
    const x=S.px+s*6.42,z=-21.62;
    print(pier7,2.4,2.55,x,deck+1.5,z,PI,(c,w)=>{text(c,"7",w/2,.52,1.02,ROMAN,"#24453c");text(c,"STAR",w/2,1.32,.36,ROMAN,"#24453c");text(c,"FERRY",w/2,1.74,.36,ROMAN,"#24453c");text(c,"天星小輪",w/2,2.17,.33,KAI,"#24453c");},{clear:true,res:200});
    print(pier7,2.26,.88,x,5.9,-21.42,PI,(c,w,h)=>{c.fillStyle=blue;c.fillRect(0,0,w,h);{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(.30,"rgba(190,215,255,0)");g.addColorStop(.42,"rgba(190,215,255,.13)");g.addColorStop(.52,"rgba(190,215,255,0)");c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle="rgba(205,222,250,.45)";c.lineWidth=.006;for(const q of[[.02,.34,.5,.30,.86,.02],[.62,.88,.7,.62,.84,.44],[1.3,.02,1.36,.16,1.31,.27]]){c.beginPath();c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[2],q[3],q[4],q[5]);c.stroke();}}const l=s>0?.12:.86;text(c,"往尖沙咀",l,.17,.2,KAI,"#fff","left");text(c,"(下層入口)",l,.38,.18,KAI,"#fff","left");text(c,"To Tsim Sha Tsui",.12,.6,.18,SANS,"#fff","left");text(c,"(Lower Deck Entrance)",.12,.78,.16,SANS,"#fff","left",2);arrow(c,s>0?1.95:.42,.27,.4,s>0?PI*.75:-PI*.75);},{glow:.8});
    // A small lamp above the figure, a pipe and a louvred vent beside the pillar (2013).
    k.post(pier7,m.greySteel,x-s*.30,z-.05,deck+2.56,deck+2.72,.07);k.box(pier7,m.greySteel,x-s*.30,deck+2.74,z-.02,.1,.06,.14);
    k.post(pier7,m.white,x+s*1.34,-21.45,deck,5.4,.05);for(let i=0;i<6;i++)k.box(pier7,m.greySteel,x+s*1.28,deck+2.0+i*.09,-20.6,.05,.03,.6);
  }
  back(pier7,S.px+2.4,4.45,-19.8,3.4,.44,.09);
  print(pier7,3.36,.4,S.px+2.4,4.45,-19.86,PI,(c,w,h)=>{c.fillStyle=blue;c.fillRect(0,0,w,h);arrow(c,.22,.2,.3,PI);starLogo(c,.58,.2,.13);text(c,"天星小輪往尖沙咀 (下層)",2,.13,.17,HEI);text(c,"Star Ferry to Tsim Sha Tsui (Lower Deck)",2,.3,.13,SANS);},{glow:.8,res:300});
  // Pier 8, the same pillars (2016).
  for(const s of[-1,1])print(pier8,2.4,2.55,-S.px+s*6.42,deck+1.5,-21.62,PI,(c,w)=>{text(c,"8",w/2,.55,1.02,ROMAN,"#24453c");text(c,"公眾觀景層",w/2,1.28,.27,HEI,"#1f3c8c");text(c,"Public Viewing Deck",w/2,1.56,.2,SANS,"#1f3c8c");text(c,"博物館辦事處",w/2,1.95,.27,HEI,"#1f3c8c");text(c,"Museum Office",w/2,2.23,.2,SANS,"#1f3c8c");},{clear:true,res:200});

  // ---- Upper level: boards across the way to the bridges, seen from the hall with the ringed floor (2014, 2026).
  const over=(p,cx,z,parts)=>{for(const[x,w,paint]of parts){back(p,cx+x,11.12,z,w,.62,.1);print(p,w-.06,.56,cx+x,11.12,z-.06,PI,(c,W,H)=>{c.fillStyle=blue;c.fillRect(0,0,W,H);paint(c,W,H);},{glow:.8,res:230});}};
  const deckSign=(c,w)=>{text(c,"往公眾觀景層及餐廳",w/2,.18,.22,KAI);text(c,"Public Viewing Deck & Restaurant",w/2,.43,.17,SANS,"#fff","center",w-.2);};
  over(hall,S.px,-39.95,[[4.75,3.7,deckSign],[-4.75,3.7,deckSign],[0,5.6,(c,w)=>{arrow(c,.4,.28,.42,0);arrow(c,w-.4,.28,.42,0);text(c,"往尖沙咀 (上層入口)",w/2,.18,.22,KAI);text(c,"To Tsim Sha Tsui (Upper Deck Entrance)",w/2,.43,.17,SANS);}]]);
  back(pier7,S.px,l3+2.32,-22.2,4.6,.46,.09);
  print(pier7,4.54,.42,S.px,l3+2.32,-22.26,PI,(c,w,h)=>{c.fillStyle="#2a77b0";c.fillRect(0,0,w,h);starLogo(c,.3,.21,.15);text(c,"天星小輪往尖沙咀 (上層)",w/2+.2,.13,.18,HEI);text(c,"Star Ferry to Tsim Sha Tsui (Upper Deck)",w/2+.2,.31,.14,SANS);},{glow:.8,res:300});
  // Over the west door of the pavilion, read on the way out to the pier.
  back(hall,14.55,Y(9.2),-41.6,.1,.44,4.4);
  print(hall,4.3,.4,14.49,Y(9.2),-41.6,-PI/2,(c,w,h)=>{c.fillStyle=blue;c.fillRect(0,0,w,h);text(c,"往 尖 沙 咀",1.1,.21,.27,KAI);text(c,"To  Tsim  Sha  Tsui",3,.22,.25,SANS);},{glow:.8,res:260});
  // The beam over the way in to Pier 8 (10 December 2026).
  print(pier8,5.2,1.5,-S.px-1.9,6.65,-19.86,PI,(c,w)=>{text(c,"HONG KONG",.25,.24,.26,SANS,"#24356e","left");text(c,"maritime museum",1.35,.66,"700 .46",DIDONE,"#24356e","left");text(c,"香港海事博物館",1.35,1.17,.46,SONG,"#24356e","left");},{clear:true,res:200,glow:.4});

  // Two blue boards on stands at the mouth of the bridge repeat it, arrows turned to either side (2014).
  for(const s of[-1,1]){
    const x=S.px+s*2.95,y=Y(7)+1.06;back(hall,x,y,-39.7,.76,1.96,.12);back(hall,x,Y(7)+.05,-39.7,.92,.1,.42,m.steel);
    for(const e of[-1,1])back(hall,x+e*.39,y,-39.7,.035,1.98,.14,m.greySteel);
    print(hall,.72,1.92,x,y,-39.77,PI,(c,w,h)=>{
      c.fillStyle=blue;c.fillRect(0,0,w,h);const at=(t,y,q,f,max)=>text(c,t,w/2,y,q,f,"#fff","center",max);
      arrow(c,s>0?w-.11:.11,.13,.15,s>0?PI*.75:-PI*.75);at("往尖沙咀渡輪",.32,.108,KAI);at("(上層入口)",.44,.10,KAI);at("Ferries to",.55,.09,SERIF);at("Tsim Sha Tsui",.655,.09,SERIF);at("Upper Deck Entrance",.76,.06,SERIF,w-.06);
      c.fillStyle="#9fb4d8";c.fillRect(.02,.81,w-.04,.008);
      arrow(c,s>0?.11:w-.11,.92,.15,s>0?-PI*.75:PI*.75);at("公眾觀景層",1.08,.10,KAI);at("及餐廳",1.20,.10,KAI);at("Public Viewing",1.32,.09,SERIF);at("Deck",1.42,.09,SERIF);at("&",1.51,.08,SERIF);at("Restaurant",1.61,.09,SERIF);
      c.fillStyle="#9fb4d8";c.fillRect(.02,1.68,w-.04,.008);
    },{glow:.8,res:420});
  }
  // Blue side of the escalator (2025, 2026).
  {const e=k.escalator,q=e.at(.56,-.12,e.z),o=print(hall,6.2,.62,q.x,q.y,q.z,PI,(c,w,h)=>{text(c,"香港海事博物館",1.35,h/2,.33,HEI);text(c,"Hong Kong Maritime Museum",4.35,h/2,.27,SANS);},{clear:true,res:200,glow:.5});o.rotation.order="YXZ";o.rotation.z=-e.roll;}
  // Shop names that can be read in the gallery of the west wing (6 March 2026), plain lettering on their hanging boards.
  {
    const gz=-43.02;
    const oval=(x,s,bg,ink,font,wide=1,card)=>{const y=Y(9.02),z=gz+.62;k.beam(hall,m.frame,v(x,y+.42,gz),v(x,y+.42,z+.5),.035,.035);for(const yaw of[PI/2,-PI/2]){const o=print(hall,.78,.42,x+Math.sin(yaw)*.02,y,z,yaw,(c,w,h)=>{c.fillStyle="#e7dfc8";c.beginPath();c.ellipse(w/2,h/2,w/2,h/2,0,0,7);c.fill();c.fillStyle=bg;c.beginPath();c.ellipse(w/2,h/2,w/2-.03,h/2-.03,0,0,7);c.fill();if(card){c.fillStyle=card;c.fillRect(w*.24,h*.21,w*.52,h*.58);}text(c,s,w/2,h/2,.17*wide,font,ink,"center",w-.16);},{clear:true,res:300,glow:.4});}};
    oval(26.2,"Laurence Lai","#22312f","#d8d6c4",ROMAN,.72);oval(31.9,"自然派","#c2401f","#1d1b18",HEI,.74,"#e9dfc0");oval(36.4,"SUBWAY","#1f2e33","#c9d3d0",SERIF,.72);
    print(hall,1.9,.62,21.3,Y(9.13),gz+.12,0,(c,w,h)=>{text(c,"STAR",w/2,h/2,"900 .62",SANS,"#e2a51f","center",w);},{clear:true,res:260,glow:.9});
  }
  // ---- Museum: name on the bridge (2015), and on the gables over the berths (2014 with the junk, 2023 a plain grey disc).
  const b=S.l3-.62;
  print(pier8,11.6,.95,-S.px+6.93,b,-30,PI/2,(c,w,h)=>{text(c,"香港海事博物館",2.3,h/2,.56,SONG,"#27509a");junk(c,w/2-.35,h/2-.05,.42,"#3a78b8");text(c,"HONG KONG  MARITIME MUSEUM",w-2.75,h/2,.40,SANS,"#27509a","center",5.1);},{clear:true,res:170});
  for(const s of[-1,1])print(pier8,4.8,2.1,-S.px+s*(hw+.775),10.62,gable,s*PI/2,(c,w)=>{const q=s>0?"#2b5488":"#2f3231";text(c,"香港海事博物館",w/2,.44,`900 .56`,SONG,q);text(c,"HONG KONG",w/2,1.04,`700 .36`,SANS,q);text(c,"maritime museum",w/2,1.58,`900 .66`,DIDONE,q,"center",4.5);},{clear:true,res:200});
  print(pier8,1.8,1.8,-S.px+hw+.80,13.12,gable,PI/2,(c,w)=>junk(c,w/2,w/2-.05,.72,"#2f6fb0"),{clear:true});

  // ---- Name of the ferry on both bows, as on the boat photographed at this berth in 2023 and 2025.
  for(const s of[-1,1])for(const e of[-1,1]){
    const z=e*13.1,x=k.bx+s*(k.half(z)+.11),
      g=print(k.boat,2.7,.42,x,1.98+k.sheer(z),k.bz+z,s*PI/2,(c,w,h)=>{text(c,"星",.22,h/2,"900 .34",SONG,"#e0bd66");c.letterSpacing=".045px";text(c,"DAY STAR",w/2,h/2,"900 .31",ROMAN,"#e0bd66");c.letterSpacing="0px";text(c,"晨",w-.22,h/2,"900 .34",SONG,"#e0bd66");},{clear:true,res:300});
    // Turn with the curve of the bow.
    g.rotation.y=Math.atan2(s,-(k.half(z+.9)-k.half(z-.9))/1.8);
    // White draught marks beside the stem: 10, 9, 8 going down.
    const zz=e*16.55,q=print(k.boat,.34,1.15,k.bx+s*.58,.86,k.bz+zz,Math.atan2(s,e*1.1),(c,w)=>["10","9","8"].forEach((t,i)=>text(c,t,w/2,.17+i*.38,"700 .24",SANS,"#e8e8e0")),{clear:true,res:200});q.rotation.order="YXZ";q.rotation.x=.12;
  }
  return{setNight(on){for(const[q,g]of lit)q.emissiveIntensity=on?g:0;}};
};
