// The permanent signs of the place, each as it reads in a dated photograph. Shop names and advertising are left out.
window.centralFerrySigns=k=>{
  const{T,S,Y,m,hk,v,PI,span,hall,pier7,pier8}=k,{deck,l2,l3,l4,hw,gable}=S;
  const SONG='"Songti TC","Noto Serif CJK TC","Noto Serif TC","PMingLiU",serif',KAI='"Kaiti TC","BiauKai","DFKai-SB","LXGW WenKai TC",'+SONG,HEI='"PingFang TC","Noto Sans CJK TC","Noto Sans TC","Microsoft JhengHei",sans-serif',
    ROMAN='"Hoefler Text","Big Caslon",Georgia,"Times New Roman",serif',SANS='"Frutiger","Myriad Pro","Helvetica Neue",Arial,sans-serif',NARROW='"Avenir Next Condensed","Helvetica Neue Condensed","Arial Narrow","Liberation Sans Narrow",Impact,sans-serif';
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
      const map=hk.canvas(256,256,(c,w)=>{c.textAlign="center";c.textBaseline="middle";c.font=`900 196px ${font}`;c.fillStyle=c.strokeStyle="#fff";c.lineWidth=9;c.lineJoin="round";c.fillText(ch,w/2,w*.54);c.strokeText(ch,w/2,w*.54);});
      const make=color=>{const q=new T.MeshStandardMaterial({color,map,alphaTest:.5,roughness:.5,side:T.DoubleSide});return q;};
      letters.set(key,[make("#7d1b1f"),make("#c0282d")]);
    }
    const g=new T.Group();g.position.set(x,y,z);g.rotation.y=yaw;
    const n=6;for(let i=0;i<n;i++){const o=new T.Mesh(panel,letters.get(key)[i===n-1?1:0]);o.scale.set(size*1.3*wide,size*1.3,1);o.position.z=.02+i*.018;o.rotation.z=roll;g.add(o);}
    p.add(g);
  }
  for(const[z,dir]of[[-38.4,1],[-57.6,-1]]){
    const yaw=dir>0?0:PI;
    [..."中環碼頭"].forEach((c,i)=>raised(hall,c,.78,(i-1.5)*2*dir,Y(14.62),z+dir*.01,yaw,0,SONG));
    const word="CENTRAL PIER",a0=132.5,a1=47.5;
    [...word].forEach((c,i)=>{if(c===" ")return;const a=(a0+(a1-a0)*i/(word.length-1))*PI/180;raised(hall,c,.82,Math.cos(a)*5.72*dir,Y(7.87)+Math.sin(a)*5.72,z+dir*.01,yaw,a-PI/2,NARROW,c==="I"?.8:.95);});
  }
  {
    const word="CENTRAL PIER",a0=134,a1=46;
    [...word].forEach((c,i)=>{if(c===" ")return;const a=(a0+(a1-a0)*i/(word.length-1))*PI/180;raised(pier7,c,.52,S.px+Math.cos(a)*3.5,14+Math.sin(a)*3.5,S.end+.01,0,a-PI/2,NARROW,c==="I"?.8:.95);});
  }

  // ---- Lower entrance of Pier 7 (2013, 2022): white pillars with a blue box on top, a long blue board between.
  for(const s of[-1,1]){
    const x=S.px+s*6.42,z=-21.62;
    print(pier7,2.4,2.55,x,deck+1.5,z,PI,(c,w)=>{text(c,"7",w/2,.52,1.02,ROMAN,"#24453c");text(c,"STAR",w/2,1.32,.36,ROMAN,"#24453c");text(c,"FERRY",w/2,1.74,.36,ROMAN,"#24453c");text(c,"天星小輪",w/2,2.17,.33,KAI,"#24453c");},{clear:true,res:200});
    print(pier7,2.26,.88,x,5.9,-21.42,PI,(c,w,h)=>{c.fillStyle=blue;c.fillRect(0,0,w,h);const l=s>0?.12:.86;text(c,"往尖沙咀",l,.17,.2,KAI,"#fff","left");text(c,"(下層入口)",l,.38,.18,KAI,"#fff","left");text(c,"To Tsim Sha Tsui",.12,.6,.18,SANS,"#fff","left");text(c,"(Lower Deck Entrance)",.12,.78,.16,SANS,"#fff","left",2);arrow(c,s>0?1.95:.42,.27,.4,s>0?PI*.75:-PI*.75);},{glow:.8});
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
  // Exit signs on both floors.
  for(const y of[l2-.86,l3-.98])for(const z of[-9,17])print(pier7,1.1,.36,S.px+1.4,y,z,PI,(c,w,h)=>{c.fillStyle="#eef4ee";c.fillRect(0,0,w,h);text(c,"EXIT 出口",w/2,h/2,.23,HEI,"#1c8a55");},{glow:1});

  // ---- Museum: name on the bridge (2015), and on the gables over the berths (2014 with the junk, 2023 a plain grey disc).
  const b=S.l3-.62;
  print(pier8,11.6,.95,-S.px+6.93,b,-30,PI/2,(c,w,h)=>{text(c,"香港海事博物館",2.3,h/2,.56,SONG,"#27509a");junk(c,w/2-.35,h/2-.05,.42,"#3a78b8");text(c,"HONG KONG  MARITIME MUSEUM",w-2.75,h/2,.40,SANS,"#27509a","center",5.1);},{clear:true,res:170});
  for(const s of[-1,1])print(pier8,4.7,2.1,-S.px+s*(hw+.765),10.72,gable,s*PI/2,(c,w)=>{const q=s>0?"#2b5488":"#3e4241";text(c,"香港海事博物館",w/2,.42,.52,SONG,q);text(c,"HONG KONG",w/2,1.05,.40,SANS,q);text(c,"MARITIME MUSEUM",w/2,1.6,.46,SANS,q,"center",4.4);},{clear:true,res:200});
  print(pier8,1.8,1.8,-S.px+hw+.80,13.05,gable,PI/2,(c,w)=>junk(c,w/2,w/2-.05,.72,"#2f6fb0"),{clear:true});

  // ---- Name of the ferry on both bows, as on the boat photographed at this berth in 2023 and 2025.
  for(const s of[-1,1])for(const e of[-1,1]){
    const z=e*13.1,x=k.bx+s*(k.half(z)+.11),
      g=print(k.boat,2.7,.42,x,1.98+k.sheer(z),k.bz+z,s*PI/2,(c,w,h)=>{text(c,"星",.22,h/2,.35,SONG,"#d9b45a");text(c,"DAY STAR",w/2,h/2,.33,SANS,"#d9b45a");text(c,"晨",w-.22,h/2,.35,SONG,"#d9b45a");},{clear:true,res:300});
    // Turn with the curve of the bow.
    g.rotation.y=Math.atan2(s,-(k.half(z+.9)-k.half(z-.9))/1.8);
  }
  return{setNight(on){for(const[q,g]of lit)q.emissiveIntensity=on?g:0;}};
};
