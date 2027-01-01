// 灣仔北第一眼看到的四座：海港中心和鷹君中心、華潤大廈、瑞吉酒店的低座、光大中心。各自照自己的照片量出來（2021-04-22、2022-10-13、2023-07-21、2024-04-04、2024-07-21、2025-11-19）。
// 高低和間距由對準的鏡頭讀出，誤差約半米；柱的位置取自地圖輪廓。推斷：撐腳向外伸的長度、石塊的排法、凹入部分和門框的深度、照片沒拍到的南面和東面。
(window.HK_WC_SIDES??={}).fronts={shrubs:[...[[191.9,-136.3],[200.8,-134.9],[209.5,-133.4],[218.9,-132.3],[228.4,-131.2],[237.8,-130.1],[260.7,-128.9],[272.2,-129],[283.6,-129.1],[300.2,-130.2],[308.5,-130.7]].map(([x,z])=>[x,0,z,2.3,1,3]),...[[61,180,3.1],[66.5,179.3,3],[71.5,178.6,3.2],[79,177.6,3],[88,176.4,2.9]].map(([x,z,r])=>[x,0,z,r,0,3]),[-15.7,0,167.7,1.7,80,3],[40.2,0,161.8,1.7,58,3],[48,0,161,1.7,60,3],[-80,0,143,4.2,-235,3],[-80.03,0,143.02,5,-222,3],[-79.98,0,143.03,5.6,-208,3],[-80.05,0,142.97,6,-192,3],[-79.96,0,142.96,6.2,-176,3],[-41,0,141,4.8,-250,3],[-41.03,0,141.02,5.4,-236,3],[-40.98,0,141.03,5.9,-221,3],[-41.05,0,140.97,6.3,-205,3],[-40.96,0,140.96,6.6,-188,3],...[[313.1,9.8],[320.3,9.2],[326.9,8.7],[333.4,8.2],[339.9,7.6]].map(([x,z])=>[x,0,z,2.3,72,3]),...[[376.5,2.8],[380.5,2.7],[385.6,2.1],[390.1,1.6],[394.3,1.4],[399,.9],[404,.5]].map(([x,z])=>[x,0,z,2.3,1,3]),...[376.5,2.8,380.5,2.7,385.6,2.1,390.1,1.6,394.3,1.4,399,.9,404,.5].reduce((o,v,i,a)=>i%2?[...o,[a[i-1],.18,v,1.5,.5,1]]:o,[])],make(kit){
  const K=window.HK_WC_KIT(kit),{street,rand}=kit,{wall}=K,M={kind:"metal",dirt:.3};
  // A face of free corners [u, v, w] in the frame F, turned towards `n`, as a piece of folded sheet.
  const fold=(F,pts,n,o)=>{const q=pts.map(p=>F.P(...p)),a=F.P(0,0,0),b=F.P(...n);if(q.length===3)q.push(q[2]);street.tilt(q.map(p=>[p[0],-p[2],p[1]]),{kind:"paint",dirt:.25,...o},[b[0]-a[0],b[1]-a[1],b[2]-a[2]]);};

  // ==== 海港中心、鷹君中心：銀灰反光玻璃，深灰方柱凸出一米二，把長邊分四格、短邊分三格；柱頂高出天台成齒，柱腳向外撐開。 ====
  const DARK={colour:"3b3e43",kind:"panel",dirt:.35};
  for(const [nw,sw,se,ne] of [[[243.4,-46.1],[246.2,-12.2],[290.5,-15.8],[287.7,-49.8]],[[170.2,-40.5],[173,-6.5],[217.3,-10.2],[214.5,-44.1]]])for(const [a,b,n,foot] of [[ne,nw,4,3],[se,ne,3,4],[sw,se,4,2.4],[nw,sw,3,2.4]]){
    const F=wall(a,b),L=F.L,s=(L-1.3)/n;
    for(let i=0;i<=n;i++){const u=.65+s*i,end=i===0||i===n,h=end?.95:.66,u0=Math.max(-.3,u-h),u1=Math.min(L+.3,u+h);F.box(u0,u1,18.2,140.9,0,1.25,{...DARK,skip:"bu"});
      // The foot: a fin that leans out from 33 m down to the roof of the podium.
      for(const [x,k] of [[u0,-1],[u1,1]])fold(F,[[x,18.3,1.2],[x,18.3,1.2+foot],[x,33,1.3],[x,33,1.2]],[k,0,0],DARK);fold(F,[[u0,18.3,1.2+foot],[u1,18.3,1.2+foot],[u1,33,1.3],[u0,33,1.3]],[0,.3,1],DARK);}
    for(let i=0;i<n;i++){const u0=.65+s*i+.66,u1=u0+s-1.32;
      // Panes 1.3 m high: the thin level bars; the upright ones are in the wall itself.
      for(const [p,q] of [[33.4,72.7],[74.7,108.3],[110.3,132.4]]){const m=Math.round((q-p)/1.3);for(let k=1;k<m;k++)F.box(u0,u1,p+(q-p)*k/m-.03,p+(q-p)*k/m+.03,0,.05,{colour:"4a4d51",kind:"metal",small:true,skip:"blr"});}
      // Ledges at the belts and lamps under them; the crown of pale glass leans out over the last one.
      for(const v of [33.1,74.7,110.3])F.box(u0,u1,v-.35,v,0,.55,{colour:"25272a",...M});for(const v of [33.0,73.2,108.8,133.2])for(let k=.5;k<3;k++)F.box(u0+(u1-u0)*k/3-.2,u0+(u1-u0)*k/3+.2,v-.5,v-.4,.02,.3,{kind:"lamp",colour:"ffdcae",small:true,skip:"bt"});
      fold(F,[[u0,134.9,.25],[u1,134.9,.25],[u1,138.9,1.05],[u0,138.9,1.05]],[0,-.1,1],{colour:"93a0a3",kind:"glass",dirt:.1});for(let u=u0+.55;u<u1;u+=1.1)fold(F,[[u-.04,134.9,.28],[u+.04,134.9,.28],[u+.04,138.9,1.09],[u-.04,138.9,1.09]],[0,-.1,1],{colour:"4b5054",kind:"metal"});F.box(u0,u1,138.8,139.15,0,1.1,{colour:"5d6265",...M});}
  }
  // 平台上層是向外斜的黑色直肋（2022-10-13、2025-11-19）。
  for(const [a,b] of [[[292.8,-56.7],[162.5,-46.6]],[[166.2,.9],[296.5,-9.2]],[[296.5,-9.2],[292.8,-56.7]],[[162.5,-46.6],[166.2,.9]]]){const F=wall(a,b);F.slope(.1,F.L-.1,12.4,1.9,17.9,.1,{colour:"2a2b2e",kind:"panel",dirt:.4});F.box(.1,F.L-.1,12,12.4,0,1.95,{colour:"222326",...M});for(let u=.6;u<F.L;u+=1.45)for(const [x,k] of [[u-.07,-1],[u+.07,1]])fold(F,[[x,12.4,1.85],[x,12.4,2.25],[x,17.9,.45],[x,17.9,.05]],[k,0,0],{colour:"46484c",kind:"metal"});}

  // ==== 瑞吉酒店低座（2024-04-04）：白色摺板框，四行，每格一扇凹入的大玻璃，佔格闊七成半，靠右邊；框的左邊和頂邊摺成三角。 ====
  for(const [a,b] of [[[179.4,106.1],[210.8,103.7]],[[210.8,103.7],[208.7,76.9]],[[177.4,79.3],[179.4,106.1]]]){
    const F=wall(a,b),n=Math.round(F.L/5.25),s=F.L/n,h=5.5,pale="dcdee0",W=.9;
    for(let i=0;i<n;i++)for(let j=0;j<4;j++){const U=x=>s*(i+x),V=y=>12.3+h*(j+y),P=(x,y,w)=>[U(x),V(y),w],A=P(0,1,W),B=P(1,1,W),D=P(0,0,W),C=P(1,0,W),tl=P(.25,.8,.08),tr=P(.985,.8,.08),bl=P(.25,.03,.08),br=P(.985,.03,.08),m=P(.62,.9,W*.98),t=(pts,n,c)=>fold(F,pts,n,{colour:c});
      t([D,bl,tl],[.5,0,1],"c9ccd0");t([D,tl,A],[.4,0,1],pale);t([A,m,B],[0,.3,1],"e6e7e8");t([A,tl,m],[0,-.4,1],pale);t([tl,tr,m],[0,-1,.5],"8c9095");t([m,tr,B],[.1,-.4,1],"b9bdc1");t([tr,br,C],[-1,0,.3],"aeb2b6");t([tr,C,B],[-1,0,.3],"bfc3c6");t([D,C,br,bl],[0,1,.4],"d3d6d8");
      for(const x of [.49,.75])F.box(U(x)-.05,U(x)+.05,V(.03),V(.8),0,.12,{colour:"2b2f31",kind:"metal",small:true});}
    F.box(0,F.L,34.3,34.6,-.1,.9,{colour:"c9ccce",kind:"paint"});}
  // 低座下的平台：女兒牆頂一排矮植物，兩層深色開口前有欄（2024-04-04）。
  {const F=wall([176.1,111],[227.2,107.2]);F.box(0,F.L,12.1,12.35,-.5,.12,{colour:"5a5c5f",kind:"stone"});F.leaves(.3,34,12.3,-.25,{high:.55,wide:.5,n:900,tones:["5d7a3a","6f8c44","47622e"],size:2.2});for(const y of [7.9,8.4])F.box(0,F.L,y,y+.05,.05,.1,{colour:"8f9496",...M,small:true});for(let u=.5;u<F.L;u+=2)F.box(u,u+.05,7.3,8.45,.05,.1,{colour:"8f9496",...M,small:true});for(let u=4;u<F.L-3;u+=8.2)F.box(u-.6,u+.6,.05,3.6,0,.3,{colour:"55575a",kind:"stone",skip:"bu"});}

  // ==== 華潤大廈（2022-01-15 兩張向陽的照片）：銀白鋁直鰭，每三米一條，約佔開間三分之一，中間是整片藍黑反光玻璃；兩米闊的銀灰金屬板轉角柱，有橫縫；二十八米以下每條鰭分成兩片，中間透出玻璃。2024-04-04 一張陰天拍背光面，所以看來深灰；顏色取三張之間。 ====
  for(const [a,b] of [[[227.2,107.2],[284.2,103]],[[284.2,103],[281.5,66.2]],[[281.5,66.2],[224.5,70.5]],[[224.5,70.5],[227.2,107.2]]]){
    const F=wall(a,b),n=Math.round(F.L/3),low=a[1]>100&&b[1]>100||a[0]<230?.1:12.2;for(const u of [0,F.L]){F.box(u?u-2:-.9,u?u+.9:2,.1,172.6,0,1.3,{colour:"949a9e",kind:"panel",dirt:.2,skip:"bu"});for(let v=3.9;v<172;v+=3.9)F.box(u?u-2:-.9,u?u+.9:2,v-.03,v+.03,1.3,1.32,{colour:"5f6569",kind:"paint",small:true,skip:"b"});}
    for(let i=1;i<n;i++){const u=F.L*i/n;F.box(u-.42,u-.05,28.4,171.1,.43,.62,{colour:"a9afb3",kind:"panel",skip:"bu",dirt:.25});F.box(u+.14,u+.42,28.4,171.1,.43,.52,{colour:"8d9498",kind:"panel",skip:"bu",dirt:.25});
      for(const k of [-.62,.34])F.box(u+k,u+k+.28,low,28.4,.02,.72,{colour:k<0?"a9afb3":"8d9498",kind:"panel",skip:"b",dirt:.3});}
    for(const v of low<1?[28.3,20,12.4]:[28.3,20])F.box(2,F.L-2,v,v+.16,.5,.66,{colour:"b9bdbd",...M,skip:"b"});}
  // The glazed link to the low block of the hotel (2022-01); how far back it stands is inferred.
  {const F=wall([211.2,100.2],[226.6,99.1]),L=F.L;F.box(0,L,18,18.7,-4,0,{colour:"2e3234",kind:"metal",skip:""});F.box(0,L,24.1,24.6,-4,0,{colour:"6f7677",...M,skip:""});for(const w of [0,-4])F.plane(0,L,18.7,24.1,w,{kind:"glass",colour:"6d8a8b",dirt:-.5});for(let i=0;i<=8;i++)F.box(Math.min(L-.1,i*L/8),Math.min(L,i*L/8+.1),18.7,24.1,-.05,.06,{colour:"b9bdbb",...M,small:true});}

  // ==== 菲林明道 41 號酒店（2026-01-30）：白色橫帶、墨綠窗間帶，首層上有一道伸出的白簷，轉角直身墨綠字牌。層高照十二層平分；字牌的確實高低由照片比例讀出，是推斷。 ====
  for(const [a,b] of [[[176.2,195.6],[177.2,203.9]],[[178.7,203.7],[179.8,212.7]],[[179.8,212.7],[190.1,211.5]]]){const F=wall(a,b),h=44.7/12;for(let i=2;i<12;i++)F.box(0,F.L,h*i+.02,h*i+1.02,0,.06,{colour:"26332f",kind:"panel",dirt:.1,skip:"b"});
    F.box(-.2,F.L+.2,5.3,5.75,-.1,1.7,{colour:"dcdcd7",kind:"paint",dirt:.25,skip:"b"});F.box(0,F.L,5.75,7.5,0,.08,{colour:"26332f",kind:"panel",dirt:.1,skip:"b"});const n=Math.max(2,Math.round(F.L/2.6)),s=F.L/n;for(let i=0;i<n;i++){F.window(s*i+.2,s*(i+1)-.2,.25,4.9,{w:.05,deep:0,panes:2,top:.25,frame:"1f2624",glass:"5a5f58",curtain:null});}for(let i=0;i<=n;i++)F.box(Math.max(0,s*i-.2),Math.min(F.L,s*i+.2),0,5.3,0,.16,{colour:"d4d4ce",kind:"paint",dirt:.3});}
  {const F=wall([175.2,204.4],[177.6,204.1]);F.box(0,F.L,12,32.5,-.25,0,{colour:"2b3a35",kind:"panel",skip:"",dirt:.1});F.sign(.1,F.L-.1,12.3,32.2,{w:.03,deep:.04,ground:null,lines:[..."THE FLEMING"].map((c,i)=>[c,.5,.045+.091*i,.058,"#e9ebe6",{latin:true,weight:700}]).filter(l=>l[0]!==" ")});}

  // Small round beds at the feet of the tall palms: a low rim, red flowers (2023-07-21).
  for(const [x,z] of [[376.5,2.8],[380.5,2.7],[385.6,2.1],[390.1,1.6],[394.3,1.4],[399,.9],[404,.5]]){kit.pipe([[x,0,z],[x,.24,z]],.82,{colour:"8b8378",kind:"stone",sides:12});for(let i=0;i<26;i++){const a=i*2.4,r=.2+.55*Math.sqrt(rand()),F=wall([x+r*Math.cos(a)-.05,z+r*Math.sin(a)],[x+r*Math.cos(a)+.05,z+r*Math.sin(a)]);const v=.42+.25*rand();F.box(0,.1,v,v+.09,-.1,0,{colour:i%3?"b5301f":"d9652a",kind:"paint",small:true,skip:"u"});}}

  // ==== 灣仔游泳池（2022-05-06、2023-07-21）：深色橫向大玻璃，十二米高處一條白帶，帶上凹窗；英文字在帶上，中文字站在帶頂、凹窗之前；東端凸出部分的側面是通高黑色橫片。標誌不畫。 ====
  {const F=wall([303.5,-14.5],[365.5,-19.3]),B={colour:"23282d",kind:"metal",dirt:.2},P={colour:"dfdfdd",kind:"paint",dirt:.06};
    for(const v of [8.45,10.2,17.6,19.6,21.6,23.6,25.6,27.5])F.box(0,F.L,v-.05,v+.05,0,.07,{...B,skip:"b"});
    F.box(.4,55.3,12.1,14,0,.75,{...P,skip:"b"});let u=.4;for(const [a,b] of [[2.5,9.2],[11.8,24.4],[27.1,38],[39,46],[47,51.5],[55.3,55.3]]){if(a-u>.05)F.box(u,a,14,15.7,0,.75,{...P,skip:"b"});if(b>a){F.box(a,b,14,15.7,0,.04,{colour:"1d2429",kind:"glass",dirt:.1,skip:"b"});for(let m=a+2.2;m<b-.5;m+=2.2)F.box(m-.03,m+.03,14,15.7,.04,.09,{...B,skip:"b"});}u=b;}
    F.box(.2,55.5,11.95,12.1,0,.85,{...B,skip:"b"});F.box(.2,55.5,15.7,15.85,0,.85,{...B,skip:"b"});
    const ink="#6d6f70";F.sign(21.1,45.8,12.1,13.9,{w:.78,deep:.2,ground:null,lines:[["WAN CHAI SWIMMING POOL",.5,.5,.92,ink,{latin:true,weight:500}]]});F.sign(31,45.8,14.02,15.6,{w:.6,deep:.2,ground:null,lines:[["灣仔游泳池",.5,.5,.95,"#d3d4d2",{weight:700,gap:.22}]]});
    const E=wall([365.5,-19.3],[365.3,-22.9]);for(let v=5.2;v<29;v+=.42)E.box(0,E.L,v,v+.3,.02,.14,{colour:"17191c",kind:"metal",skip:"b",dirt:.15});}
  {const F=wall([365.2,-23.1],[415.9,-27.1]);for(const v of [8.45,10.2,12.1,14,15.8,17.6,19.6,21.6,23.6,25.6])F.box(.2,F.L,v-.05,v+.05,0,.07,{colour:"23282d",kind:"metal",dirt:.2,skip:"b"});}

  // ==== 灣景中心的平台（2022-05-06、2023-07-21）：三層銀白直片，每格一米二，一段是實板、一段是深窗、一段是黑白花板，上下層錯開；下面深色橫簷和銀白簷口，紅褐石柱。推斷：西面和東面的排法。 ====
  for(const [a,b,seed] of [[[348.5,14.4],[311.2,17.2],0],[[311.2,17.2],[317.1,94.6],5],[[354.4,91.7],[348.5,14.4],9]]){const F=wall(a,b),n=Math.round(F.L/1.2),s=F.L/n,W=1.3,K3=["ssssssssoooooooossssssssoooosss","ssssssssoooossssssssssssoooooos","oooooossssssspppppposossssspppp"],T3=[[19.8,24.6],[16.1,19.8],[12.5,16.1]];
    F.box(0,F.L,11.1,11.7,0,W+.5,{colour:"c3c8ca",kind:"metal",dirt:.25,skip:"b"});F.box(0,F.L,11.7,12.5,0,W+.1,{colour:"24272b",kind:"metal",skip:"b"});for(let v=11.78;v<12.45;v+=.2)F.box(0,F.L,v,v+.07,W+.1,W+.2,{colour:"3a3e43",kind:"metal",skip:"b",small:true});
    T3.forEach(([v0,v1],t)=>{F.box(0,F.L,v0,v0+.16,.02,W+.06,{colour:"d3d6d7",kind:"metal",skip:"b",dirt:.3});const top=t?v1:21;for(let i=0;i<n;i++){const k=K3[t][(i+seed*(t+1))%31],u=i*s;
      F.box(u-.05,u+.05,v0+.16,v1,.9,W,{colour:"ced2d3",kind:"metal",skip:"bu",dirt:.25});
      if(k==="s")F.box(u+.07,u+s-.07,v0+.16,t?v1:v1-.5,1,1.12,{colour:["a9aeb0","b2b6b7","a1a7aa"][i%3],kind:"panel",skip:"u",dirt:.35});
      else if(k==="p"){F.plane(u+.05,u+s-.05,v0+.9,v1-.6,.5,{colour:"83878a",kind:"panel"});for(let d=0;d<7;d++){const x=u+.12+rand()*(s-.45),y=v0+1+rand()*(v1-v0-2);F.plane(x,x+.1+.18*rand(),y,y+.1+.25*rand(),.515,{colour:"25272a",kind:"paint",small:true});}}
      else{F.plane(u+.05,u+s-.05,v0+.9,top-.3,.4,{colour:"2a3035",kind:"glass",dirt:.1});F.plane(u+.05,u+s-.05,v0+.16,v0+.9,.42,{colour:"8e9497",kind:"panel"});}}});
    F.box(0,F.L,20.9,21.05,0,.95,{colour:"b9bdbe",kind:"metal",skip:"b"});}

  // ==== 菲林明道口的教會大樓（2022-05-06、2024-04-04、2024-07-21）：橙粉紅磚，北面中央淺灰石格窗由地面直上，頂上山牆圓窗；西北斜角每層一個小露台；頂層縮入，灰色金屬斜頂，方座八角尖塔。推斷：南面和東面、塔的準確位置。 ====
  {const B={colour:"c8937c",kind:"plaster",dirt:.35},S={colour:"c6bfb4",kind:"stone",dirt:.35},R={colour:"8f9493",kind:"metal",dirt:.3},GL={colour:"39464a",kind:"glass",dirt:.1},F=wall([209.6,171.7],[179.4,175]),L=F.L,W=L+2.7,e=48.8,t=57.6,m=-9.4,b=-17.6;
    // the storey set back under the roof, its corner cut off with the wall below
    F.box(.6,L-.2,44.3,e,-1.2,-1.1,{...B,skip:"b"});fold(F,[[L-.2,44.3,-1.1],[W,44.3,-4.6],[W,52.5,-4.6],[L-.2,e,-1.1]],[.7,0,.7],B);F.box(.6,W,44.3,e,b-.1,b,{...B,skip:"f"});
    for(const [u,n] of [[W,1],[.6,-1]]){const z=u===W?-4.6:-1.1,v=u===W?52.5:e;fold(F,[[u,44.3,z],[u,44.3,b],[u,e,b],[u,v,z]],[n,0,0],B);fold(F,[[u,v,z],[u,e,b],[u,t,m]],[n,0,0],B);for(const w of [-7.2,-11.6])for(const [v0,v1] of [[45.4,47.4],[49.4,51.4]])fold(F,[[u+n*.06,v0,w-.55],[u+n*.06,v0,w+.55],[u+n*.06,v1,w+.55],[u+n*.06,v1,w-.55]],[n,0,0],GL);}
    for(let u=1.6;u<L-1;u+=1.55)if(Math.abs(u-16.2)>4.6)F.window(u-.5,u+.5,45.6,47.5,{deep:0,w:-1.04,panes:2,frame:"c6bfb4",glass:"39464a",curtain:null});
    fold(F,[[.3,e-.1,-.8],[L-.2,e-.1,-.8],[L-.2,t+.1,m],[.3,t+.1,m]],[0,.7,.7],R);fold(F,[[L-.2,e-.1,-.8],[W+.3,52.8,-4.5],[W+.3,t+.1,m],[L-.2,t+.1,m]],[0,.7,.7],R);fold(F,[[W+.3,e-.1,b-.3],[.3,e-.1,b-.3],[.3,t+.1,m],[W+.3,t+.1,m]],[0,.7,-.7],R);
    // pale edge of the brick storeys, and bands
    for(const [p,q,o] of [[[209.6,171.7],[179.4,175],.3],[[179.4,175],[175.2,180.4],.3],[[175.2,180.4],[176.7,193.3],.3]]){const G=wall(p,q);G.box(0,G.L,43.7,44.4,0,o,{...S,skip:"b"});G.box(0,G.L,12.5,13,0,.25,{...S,skip:"b"});for(let u=.3;u<G.L-.3;u+=.5)G.box(u,u+.16,44.4,45.2,.05,.2,{...S,skip:"b",small:true});G.box(0,G.L,45.2,45.34,0,.28,{...S,skip:""});}
    // the middle bay
    for(const u of [11.6,20.1])F.box(u,u+.75,12.8,49.2,0,.55,S);for(let k=0;k<8;k++){const v=12.9+k*4.5;F.box(12.35,20.1,v,v+1.5,0,.4,{...S,skip:"b"});F.window(12.4,20.05,v+1.5,Math.min(v+4.35,48.9),{deep:.05,w:.2,panes:6,top:.3,frame:"c6bfb4",glass:"333d41",curtain:null});for(let u=12.6;u<20;u+=.42)F.box(u,u+.12,v+1.5,v+2.2,.42,.5,{...S,skip:"b",small:true});F.box(12.35,20.1,v+2.2,v+2.32,.38,.54,{...S,skip:"b"});}
    F.box(11.6,20.85,48.9,49.4,-1,.55,{...S,skip:"b"});fold(F,[[11.5,49.3,.5],[20.9,49.3,.5],[16.2,57.4,.5]],[0,0,1],B);for(const [u,k] of [[11.2,-1],[21.2,1]]){fold(F,[[u,49,.75],[16.2,57.9,.75],[16.2,57.9,-9],[u,49,-1]],[k,.6,0],R);fold(F,[[u,48.9,.76],[u-k*.75,48.9,.76],[16.2,56.5,.76],[16.2,57.9,.76]],[0,0,1],S);}
    for(const [r,w,c] of [[2.25,.56,S],[1.95,.6,GL]])for(let k=0;k<20;k++){const q=a=>[16.2+r*Math.cos(a),52+r*Math.sin(a),w];fold(F,[q(k*Math.PI/10),q((k+1)*Math.PI/10),[16.2,52,w]],[0,0,1],c);}for(let k=0;k<4;k++){const a=k*Math.PI/4,c=Math.cos(a)*1.95,d=Math.sin(a)*1.95,x=-Math.sin(a)*.06,y=Math.cos(a)*.06;fold(F,[[16.2-c-x,52-d-y,.63],[16.2+c-x,52+d-y,.63],[16.2+c+x,52+d+y,.63],[16.2-c+x,52-d+y,.63]],[0,0,1],{colour:"d8d4ca",kind:"paint"});}
    // the spire
    const o=F.P(16.2,0,-6.4),H={colour:"6f7b7a",kind:"metal",dirt:.3},up=(y0,y1,r0,r1,n,c=H)=>kit.pipe([[o[0],y0,o[2]],[o[0],y1,o[2]]],[r0,r1],{...c,sides:n,cap:true});
    F.box(14.3,18.1,51,59.2,-8.3,-4.5,{...H,skip:"b"});F.box(14,18.4,59.2,59.6,-8.6,-4.2,{...H,skip:""});up(59.6,63.6,1.5,1.5,8);for(let k=0;k<4;k++){const a=k*Math.PI/2,G=K.facing([o[0]+1.42*Math.cos(a),o[2]+1.42*Math.sin(a)],[Math.cos(a),Math.sin(a)]);G.box(.15,.85,60.3,62.9,-.02,.08,{colour:"2f3637",kind:"paint"});}up(63.6,64.1,1.95,1.95,8);up(64.1,73,1.35,.04,8);
    // small balconies on the cut corner
    const C=wall([179.4,175],[175.2,180.4]),c=C.L/2;for(let k=0;k<7;k++){const v=13+k*4.5;C.box(c-1.5,c+1.5,v-.3,v,0,1,{...S,skip:"b"});C.window(c-.75,c+.75,v,v+2.6,{deep:.02,w:.06,panes:2,top:.25,frame:"d8d4ca",glass:"39464a",curtain:null});C.box(c-1.5,c+1.5,v+.92,v+1.05,.88,1,{...S,skip:""});for(let u=-1.45;u<1.5;u+=.24)C.box(c+u,c+u+.08,v,v+.95,.9,.98,{...S,skip:"bu",small:true});for(const q of [-1.5,1.42])C.box(c+q,c+q+.08,v,v+1.05,0,1,{...S,skip:"bu"});}}

  // 東惠天台北邊的招牌字架（2022-05-06、2024-07-21），淺色底、紅字；杜老誌道口西面那座的灰牆上一條直窗和方格板縫（2021-04-22）。
  {const F=wall([150.8,181.7],[124,184.7]);F.box(.6,F.L-.4,88.7,94.6,-.5,.1,{colour:"d6d1cc",kind:"metal",dirt:.4,skip:"b"});F.sign(1.2,F.L-1,89.1,94.3,{w:.14,deep:.12,ground:null,lines:[["李錦記",.5,.5,.9,"#b5392f",{weight:700,gap:.9}]]});for(let u=1;u<F.L;u+=3.2)F.box(u,u+.14,88.6,94.4,-2.6,-.5,{colour:"777b7c",kind:"metal",skip:"b",small:true});}
  {const F=wall([23.1,191.8],[25.6,214.7]);F.box(5.2,8.2,17,77,0,.05,{colour:"3f6da0",kind:"glass",dirt:.1,skip:"b"});for(let v=17;v<77;v+=3.35)F.box(5.2,8.2,v,v+.1,.05,.1,{colour:"5c6570",kind:"metal",skip:"b",small:true});for(let v=19;v<76;v+=3.35)F.box(13.4,14,v,v+1.1,0,.04,{colour:"2f353c",kind:"glass",skip:"b",small:true});for(let u=2;u<F.L;u+=1.9)if(u<5||u>8.4)F.box(u,u+.03,15,81,0,.02,{colour:"5e5d63",kind:"paint",skip:"b",small:true});}

  // ==== 光大中心（2021-04-22、2024-07-21）：深灰黑石，石塊長短不一；中間兩層高的凹入柱廊，兩端實牆；西北角凸出方框入口。 ====
  const TONES=["73746f","777873","6e6f6b","7a7a74","6b6d69","757370"];
  const blocks=(F,u0,u1,v0,v1,w)=>{const n=Math.round((v1-v0)/.75),h=(v1-v0)/n;for(let j=0;j<n;j++)for(let u=u0;u<u1-.05;){const l=Math.min(u1-u,1+1.6*rand());F.plane(u+.012,u1-u-l<.5?(u=u1,u1):(u+=l)-.012,v0+h*j+.012,v0+h*(j+1)-.012,w,{colour:TONES[Math.floor(rand()*6)],kind:"stone",dirt:.35});}};
  {const F=wall([123.5,181.4],[41,190.8]),at=a=>F.L-a;
    blocks(F,at(25.6),at(9.8),11.3,22,.05);blocks(F,at(71),at(60),11.3,22,.05);blocks(F,at(71),at(9.8),9.6,11.3,.05);blocks(F,at(27.8),at(12.6),3.4,9.6,.05);blocks(F,at(71),at(61),3.4,9.6,.05);
    for(const a of [71,60,25.6,9.8])F.box(at(a)-.03,at(a)+.03,9.6,22,0,.07,{colour:"2b2c2a",kind:"stone"});F.box(at(71),at(9.8),21.9,22.3,-.6,.16,{colour:"5d5d57",kind:"stone"});
    // Polished dark wall under the parapet with the name; an open way with round columns beneath.
    F.box(at(61),at(27.8),3.2,9.6,0,.03,{colour:"262b29",kind:"panel",dirt:.05});F.sign(at(46.4),at(36.3),4.8,8.3,{w:.05,deep:.05,ground:null,lines:[["光大中心",.5,.3,.5,"#c9ccca",{gap:.235,weight:700}],["Everbright Centre",.5,.8,.27,"#c9ccca",{latin:true,weight:600}]]});
    F.box(at(61),at(27.8),.02,3.2,0,.03,{colour:"6e6454",kind:"paint",dirt:0});for(let a=29.5;a<61;a+=3.9)F.box(at(a)-1.6,at(a)+.2,.1,2.9,.05,.08,{colour:"39474a",kind:"glass",dirt:.05});for(let a=30;a<61;a+=3.9)F.box(at(a)-.05,at(a)+.05,.02,3.2,.05,.14,{colour:"24282a",...M});for(let a=32;a<60;a+=7)F.box(at(a)-.6,at(a)+.6,3.12,3.18,.4,.9,{kind:"lamp",colour:"ffe9c4",skip:""});for(const a of [30.5,38,45.5,53,60])F.pipe([[at(a),0,.75],[at(a),3.3,.75]],.75,{colour:"5b5b55",kind:"stone",sides:16});F.box(at(61),at(27.8),3.2,3.55,0,1.6,{colour:"4b4c47",kind:"stone",skip:"b"});
    F.window(at(25.4),at(16.3),.35,3.4,{deep:0,w:.07,panes:5,frame:"2b2e2e",glass:"54605f",curtain:null});
    for(const a of [48.7,36.3,23.9].filter(a=>a>26))F.pipe([[at(a),11.3,-1.7],[at(a),24,-1.7]],1.35,{colour:"6a655e",kind:"stone",sides:20});F.box(at(60),at(25.6),11.3,21.9,-5.9,-5.84,{colour:"26241f",kind:"panel",dirt:.05});
    for(let u=at(69);u<at(13);u+=1.3)F.box(u-.05,u+.05,22.2,24,-2.96,-2.84,{colour:"5f6562",...M});F.box(at(69),at(13),23,23.1,-2.96,-2.84,{colour:"5f6562",...M});
    for(const a of [44.1,41.2,38.3])F.pipe([[at(a),11.3,-.5],[at(a),18.6,-.5]],[.07,.04],{colour:"c9cccb",sides:8,cap:true});
    // The square frame: 11.4 m wide, its underside at 7.3 m, its top at 12.8 m, with slats and glass set back in the opening.
    const p=at(9.7),q=at(-1.7),d=3.2,o={colour:"70716c",kind:"stone",dirt:.35};F.box(p,q,7.3,12.8,-1,d,{...o,skip:"b"});blocks(F,p,q,7.35,12.75,d+.04);for(const [x,y] of [[p,p+2.1],[q-3.4,q]]){F.box(x,y,0,7.3,-1,d,{...o,skip:"bt"});blocks(F,x,y,.1,7.3,d+.04);}
// In the opening (2024-07-21): a lit hall behind glass, dark slats over the upper two thirds with the white word on them, a low canopy of bronze plate over the doors.
    const g0=p+2.1,g1=q-3.4,gl=g1-g0;F.box(g0,g1,.02,7.3,-.98,-.92,{colour:"8a7d68",kind:"paint",dirt:0});F.box(g0,g1,.9,1,-.9,-.3,{colour:"4a4136",kind:"stone",skip:"b"});for(const t of [.2,.5,.8])for(const v of [2.5,7.1])F.box(g0+gl*t-.5,g0+gl*t+.5,v,v+.08,-.8,-.4,{kind:"lamp",colour:"ffe9c4",skip:""});
    F.plane(g0,g1,.05,7.3,.5,{kind:"glass",colour:"5d6e6b",dirt:-.5});for(let k=0;k<=4;k++)F.box(g0+gl*k/4-.04,g0+gl*k/4+.04,.05,7.3,.46,.58,{colour:"24282a",...M});
    for(let u=g0+.1;u<g1;u+=.17)F.box(u,u+.06,3.2,7.3,.72,.86,{colour:"2d2f2d",...M,small:true});F.sign(g0+.5,g1-.1,4.3,6.5,{w:.9,deep:.03,ground:null,lines:[["Bank",.5,.52,.95,"#eef0ec",{latin:true,weight:700}]]});
    F.box(g0-.1,g1+.1,2.55,3.1,.5,2.5,{colour:"6a6154",...M,skip:""});F.plane(g0+.3,g1-.3,2.545,2.549,1.5,{kind:"lamp",colour:"ffe9c4",small:true});for(const k of [-.14,.1])F.pipe([[g0+gl/2+k,.9,.7],[g0+gl/2+k,1.7,.7]],.022,{colour:"c9ccca",sides:6});
    for(let i=0;i<7;i++){const u=p+1+i*1.55;F.pipe([[u,12.8,2.2],[u,16.6,2.2]],[.05,.03],{colour:"c9cccb",sides:6,cap:true});}}
}};
