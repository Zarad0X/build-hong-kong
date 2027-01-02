// 尖沙咀東部各座樓的地舖：好時中心、冠華中心、永安廣場、新文華中心、南洋中心、帝國中心，和唯港薈的街面。牆退後多少由 east-tst-blocks.js 的地下一層定，這裏放店面、門、招牌、簷篷和傘。
// 位置和闊度量自地政總署三維模型（Open3Dhk）的正視圖；顏色和字照有日期的照片：好時、冠華 2022-05-04、2023-03-04；永安 2022-05-04；新文華、南洋 2022-05-04、2026-10-28；東海 2026-08-26、2026-10-28。
// 看不清的招牌留空。三維模型的貼圖沒有日期，只在那裏見到的字也留空，用低調的顏色。推斷：各店退後的深淺、店內的陳設、照片拍不到的幾面。
(window.HK_EAST_SIDES??={}).shops={make(kit){
  const E=window.HK_EAST_KIT(kit),{at,ring,walls,put,along,rand}=E,pick=a=>a[Math.floor(rand()*a.length)];
  const QUIET=["4a4743","55514b","615c55","3f3d3b"],STONE={colour:"6f665c",kind:"stone",dirt:.5},near=o=>({small:true,...o});

  // The room behind a shop window, u0..u1, from the glass at w = z back by `deep`: seen from close by only.
  const room=(F,u0,u1,top,z,deep,{sells="goods",tone="cfc4ac",floor="77716a",lit=.9,full=.6,foot=.03}={})=>{const b=z-deep,o=near({dirt:.1});top-=.04;u0+=.035;u1-=.035; // clear of the piers and the beam
    put(F,[[u0,foot,b],[u1,foot,b],[u1,foot,z],[u0,foot,z]],{...o,colour:floor,kind:"room",light:lit*.8},[0,1,0]);put(F,[[u0,top,b],[u1,top,b],[u1,top,z],[u0,top,z]],{...o,colour:tone,kind:"room",light:lit},[0,-1,0]);
    for(const [u,n] of [[u0,1],[u1,-1]])put(F,[[u,foot,b],[u,foot,z],[u,top,z],[u,top,b]],{...o,colour:tone,kind:"room",light:lit*.85},[n,0,0]);
    F.plane(u0,u1,foot,top,b,{...o,colour:tone,kind:full?sells:"room",light:lit,dirt:full});
    for(let i=0,n=Math.max(1,Math.round((u1-u0)/2.2));i<n;i++){const u=u0+(u1-u0)*(i+.5)/n;F.box(u-.07,u+.07,top-.08,top-.03,b+.3,z-.3,near({kind:"lamp",colour:"fff1d6",skip:"tblr"}));}};
  // Glass in a frame: posts at `pitch`, and a pair of leaves with handles where a door is said.
  const glass=(F,u0,u1,v0,v1,z,{frame="33312f",pitch=1.6,tint="20262a",door=null,bar=null}={})=>{const M=near({colour:frame,kind:"metal",dirt:.3,skip:"btu"}),H={...M,skip:"blr"};
    F.plane(u0,u1,v0,v1,z,{kind:"glass",colour:tint,dirt:-1,uv:[[0,0],[u1-u0,0],[u1-u0,v1-v0],[0,v1-v0]]});
    F.box(u0,u1,v1-.08,v1,z,z+.07,H);F.box(u0,u1,v0,v0+.1,z,z+.07,H);const n=Math.max(1,Math.round((u1-u0)/pitch));for(let i=0;i<=n;i++){const u=u0+(u1-u0-.06)*i/n;F.box(u,u+.06,v0,v1,z,z+.07,M);}
    if(bar)F.box(u0,u1,bar,bar+.06,z,z+.07,H);
    if(door!==null){for(const k of [0,1])F.box(door-.95+k*.97,door-.02+k*.97,v0+.02,2.3,z+.07,z+.1,near({colour:tint,kind:"glass",skip:"btulr"}));for(const u of [door-.97,door-.025,door+.92])F.box(u,u+.05,v0,2.35,z+.08,z+.14,M);F.box(door-.97,door+.97,2.3,2.38,z+.08,z+.14,H);for(const u of [door-.12,door+.12])F.pipe([[u,.8,z+.2],[u,1.5,z+.2]],.02,near({colour:"c9c9c4",sides:5}));}};
  const TABLE=(F,u,w,c="3b3a38")=>{const o=near({kind:"paint",skip:"u",dirt:.2});F.box(u-.4,u+.4,.70,.75,w-.4,w+.4,{...o,colour:"8a6a48"});F.box(u-.04,u+.04,.03,.7,w-.04,w+.04,{...o,colour:"3a3836",skip:"tu"});for(const [a,b] of [[-.75,0],[.75,0]]){F.box(u+a-.2,u+a+.2,.43,.48,w+b-.2,w+b+.2,{...o,colour:c});F.box(u+a+(a<0?-.2:.16),u+a+(a<0?-.16:.2),.03,.9,w+b-.2,w+b+.2,{...o,colour:c});}};
  const PARASOL=(F,u,w,c,r=1.35)=>{F.pipe([[u,.03,w],[u,2.75,w]],.03,near({colour:"8c8b86",sides:6}));F.pipe([[u,2.15,w],[u,2.8,w]],[r,.04],{colour:c,kind:"cloth",sides:8,dirt:.3});F.pipe([[u,2.0,w],[u,2.16,w]],[r*1.01,r],{colour:c,kind:"cloth",sides:8,dirt:.3});TABLE(F,u,w);};

  // One row of ground floor. F: the wall over it; s: how far the shop windows stand back; D: how far the dark wall behind them; top: height of the openings; board: [low, high] of the boards.
  // bays: [u0, u1, what, {…}], metres from the left. What is not said is pier of stone.
  const row=(F,{s,D,top=2.9,board=[3,4.1],pier=STONE,frame="33312f",fascia="3c3935",ends=[0,F.L]},bays)=>{// At a corner both walls stand back: a row ends where the next one begins.
    ends=[ends[0]===0?s:ends[0],ends[1]===F.L?F.L-s:ends[1]];const z=-s,back=-D+.06;let u=ends[0];const B=near({});
    const post=(a,b)=>{if(b-a>.04&&b>ends[0]&&a<ends[1])F.box(a,b,.02,top+.02,back,z+.12,{...pier,skip:"bt"});};
    for(const [a,b,what,o={}] of [...bays].sort((p,q)=>p[0]-q[0])){post(u,a);u=b;const t=o.top??top;
      if(what==="shop"||what==="open"){room(F,a,b,t,z,D-s-.1,o);
        if(what==="shop")glass(F,a,b,.1,t,z,{frame,door:o.door===undefined?a+(b-a)*.3:o.door,...o});
        else for(let k=a+.15;k+.9<b;k+=1.35){if(Math.abs(k+.45-(a+b)/2)<.9)continue;F.box(k,k+1.15,.03,.95,z-.75,z-.05,{...B,kind:"goods",colour:pick(["c9c2b0","b8c4b6","cdb9a0"]),skip:"b",dirt:.7});}}
      else if(what==="eat"){room(F,a,b,t,z,D-s-.1,{full:0,tone:"8a6648",...o});if(!o.bare)glass(F,a,b,.1,t,z,{frame,door:o.door===undefined?a+(b-a)*.5:o.door});for(let k=a+1;k<b-.8;k+=2)TABLE(F,k,z-1.1,o.seat);}
      else if(what==="shut"){F.plane(a,b,.03,t,z-.08,{kind:"shutter",colour:o.c??"a3a39e",dirt:.7});for(const k of [a,b-.08])F.box(k,k+.08,.03,t,z-.08,z,B&&{...B,kind:"metal",colour:"6d6a63"});}
      else if(what==="lobby"){const d=back+.35;room(F,a,b,t,z,d<z?z-d-.3:.5,{full:0,tone:o.tone??"b9ad98",lit:1});glass(F,a,b,.05,t,d+.35,{frame:o.frame??"b08d4e",pitch:1.1,door:(a+b)/2});for(const k of [a,b])F.box(k-.12,k+.12,.02,t,d+.3,z+.2,{...STONE,colour:o.side??"5d5047",skip:"b"});}
      else if(what==="hoard"){for(let k=a;k<b-.05;k+=1.25)F.box(k+.01,Math.min(b,k+1.24),.06,Math.min(t,o.high??2.5),z-.05,z+.06,{colour:k%2>1?"dfe0de":"e6e6e3",kind:"paint",dirt:.25,skip:"b"});F.plane(a,b,.03,t,z-.1,{colour:"2b2927",kind:"paint"});}
      else if(what==="dark"){F.plane(a,b,.03,t,z-.06,{kind:"glass",colour:o.c??"23292c",uv:[[0,0],[b-a,0],[b-a,t],[0,t]],dirt:.25});const n=Math.max(1,Math.round((b-a)/1.5));for(let i=0;i<=n;i++){const k=a+(b-a-.06)*i/n;F.box(k,k+.06,.03,t,z-.06,z+.02,near({colour:frame,kind:"metal",skip:"btu"}));}F.box(a,b,2.2,2.28,z-.06,z+.02,near({colour:frame,kind:"metal",skip:"blr"}));}
      else if(what==="door"){F.plane(a,b,.03,t,z-.5,{kind:"paint",colour:"1f1e1d"});F.box(a+.12,b-.12,.05,2.15,z-.5,z-.42,{colour:o.c??"5c5a56",kind:"metal",skip:"b"});}
      if(o.awning){const [c,stripe]=o.awning;F.awning(a-.1,b+.1,board[0]-.02,{reach:1.35,drop:.42,colour:c,stripe,w:z+.15,scallop:false});}
      if(o.sign){const [v0,v1,ground,lines,more={}]=o.sign,[p,q]=more.span??[a+.04,b-.04];F.sign(p,q,v0,v1,{w:z+.14,deep:.16,ground,lines,...more});}
      else if(o.sign!==null&&what!=="hoard")F.box(a+.04,b-.04,board[0]+.06,board[1]-.06,z+.12,z+.22,{colour:pick(QUIET),kind:"metal",dirt:.3,skip:"b"});}
    post(u,ends[1]);F.box(ends[0],ends[1],top,board[1],back,z+.12,{colour:fascia,kind:"metal",dirt:.4,skip:"b"});F.plane(ends[0],ends[1],.022,.026,z,{colour:"6a665f"});};
  // The floor over the shops: long dark windows, here and there warm light behind them.
  const upper=(F,u0,u1,v0,v1,s,{frame="2f2d2b",pitch=1.6,lit=.25,tint="252b2e"}={})=>{u0=Math.max(u0,s);u1=Math.min(u1,F.L-s);const z=-s-.05;F.plane(u0,u1,v0,v1,z,{kind:"glass",colour:tint,uv:[[0,0],[u1-u0,0],[u1-u0,v1-v0],[0,v1-v0]],dirt:.2});const n=Math.max(1,Math.round((u1-u0)/pitch)),w=(u1-u0)/n;
    for(let i=0;i<=n;i++){const u=Math.min(u1-.07,u0+w*i);F.box(u,u+.07,v0,v1,z,z+.08,near({colour:frame,kind:"metal",skip:"btu"}));if(i<n&&rand()<lit)F.plane(u+.12,u+w-.06,v0+(v1-v0)*.35,v1-.15,z+.012,near({kind:"lamp",colour:pick(["8a6a3c","7a6246","6b5a44"]),light:.5}));}F.box(u0,u1,v1-.1,v1,z,z+.08,near({colour:frame,kind:"metal",skip:"blr"}));};
  // A front of which no photograph is at hand: piers, dark glass and a door now and then, nothing on the boards.
  const plain=(F,o,{pitch=5.6,up=null}={})=>{const n=Math.max(1,Math.round(F.L/pitch)),w=F.L/n;row(F,o,Array.from({length:n},(_,i)=>[i*w+.35,(i+1)*w-.35,i%4===2?"door":i%3===1?"shut":"dark",{sign:null,c:i%4===2?"5c5a56":i%3===1?"8f8e89":undefined,...(i%4===2?{}:{})}]));if(up)upper(F,.1,F.L-.1,up[0],up[1],o.s,{lit:.06});};
  const gold="#d6ab4c",white="#f0efea",toward=(Fs,n,least=10)=>Fs.filter(F=>F.L>=least&&F.out[0]*n[0]+F.out[1]*n[1]>.85);
  const NE=[.74,-.67],SW=[-.74,.67],SE=[.67,.74],NW=[-.67,-.74];

  // ==== 好時中心：店面在棕色斜板簷下退後；簷上刻樓名；轉角是通頂石柱（east-tst-forms.js）。 ====
  {const Fs=walls(ring(29403979,7.7),7),O={s:1,D:3.1,top:2.95,board:[3,4.35],fascia:"45413d"},BAND={colour:"4b3a30",kind:"shutter",dirt:.35};
    for(const F of walls(ring(29403979,7.7),2)){along(F,-.1,F.L+.1,[[0,6.2],[.1,6.2],[.75,7.6],[.75,7.78],[0,7.78]],BAND);}
    const A=at([-309.3,105.3],[-297.5,94.6]),B=at([-294.9,92.3],[-262.3,63.1]),C=at([-258.7,59.9],[-246.9,49.1]),D=at([-246.9,49.1],[-258.5,35.9]);
    row(A,O,[[1.5,5.2,"shop",{sells:"goods",full:.25,tone:"d9d8d2",door:3.9,sign:[3.3,4.15,"e9e8e4",[["Fed",.33,.42,.62,"#4b2f83",{latin:true}],["Ex",.66,.42,.62,"#d8642a",{latin:true}],["Ship Center",.5,.84,.2,"#6a6a68",{latin:true,weight:500}]],{span:[1.7,4.1]}]}],
      [5.5,10.3,"shop",{tone:"e6e2d6",door:8.9,sign:[3.05,4.3,"2f8f46",[["茶",.13,.5,.5,"#c8302a"],["永福茶莊",.58,.38,.5,white],["THE ORIGINAL TEA HOUSE",.58,.8,.2,white,{latin:true}]],{glow:.15,draw:(c,w,h)=>{c.fillStyle="#e9d36a";c.beginPath();c.arc(w*.13,h*.5,h*.4,0,7);c.fill();}}]}],
      [10.5,14,"open",{sells:"medicine",lit:1,sign:[3.05,4.5,"1f5fa8",[["德壽堂",.5,.5,.66,white,{kai:true}]],{glow:.25,draw:(c,w,h)=>{c.fillStyle="#e7c832";c.fillRect(0,0,w*.1,h);c.fillRect(w*.9,0,w*.1,h);}}]}],
      [14.3,15.9,"lobby",{top:2.9,sign:[3.1,4.2,"6b5138",[["好時中心",.5,.36,.4,"#c9a468",{kai:true}],["HOUSTON CENTRE",.5,.76,.24,"#c9a468",{latin:true,serif:true}]],{span:[13.9,16]}]}]]);
    A.box(10.5,14,2.5,2.95,-1,-.8,{colour:"b3332c",kind:"paint",skip:"b"});
    upper(A,.2,15.8,4.5,6.2,1,{lit:.35});A.sign(3.2,9.6,4.55,6.05,{ground:null,w:-.95,deep:.02,glow:.9,lines:[["CHINESE CARPET CENTRE LTD.",.5,.76,.34,"#3fb6c9",{latin:true,weight:600}]],draw:(c,w,h)=>{c.strokeStyle="#c8468a";c.lineWidth=h*.03;c.strokeRect(w*.02,h*.06,w*.96,h*.88);}});
    row(B,O,[[1.2,5.2,"shut",{sign:[3.1,4.2,"b9b7b0",[]]}],[5.5,8.7,"shop",{sells:"wear",tone:"b79c70",lit:1,door:6.4,sign:[3.05,4.5,"4a2a5c",[["珍藝行",.5,.34,.46,"#d79ae6",{kai:true}],["CHINESE CARPET CENTRE",.5,.78,.24,"#e6d2ee",{latin:true}]],{glow:.35}]}],
      [9,12.4,"shop",{sells:"wear",tone:"6d5a48",sign:[3.05,4.5,"171717",[["EMPIRE",.5,.3,.38,white,{latin:true,serif:true}],["TAILORS",.5,.74,.38,white,{latin:true,serif:true}]]]}],[12.7,15.1,"shut",{}],[15.4,17.9,"shut",{}],
      [18.3,21.6,"lobby",{sign:[3.1,4.2,"5a4532",[["好時中心 HOUSTON CENTRE",.5,.5,.42,"#c9a468",{kai:true}]]]}],[21.9,24.5,"shop",{tone:"4a4a48",lit:.7}],[24.8,27.2,"dark",{}],[27.5,30.2,"shop",{sells:"jewels",tone:"d5dad8",sign:[3.05,4.3,"c9cac6",[]]}],[30.6,33.3,"shut",{}],[33.7,36.7,"shut",{}],[37,40,"shop",{tone:"d8d5c8",lit:1}],[40.3,42.8,"open",{sells:"drinks"}]]);
    upper(B,.2,43.6,4.6,6.2,1);B.sign(16.8,28.2,6.35,7.6,{ground:null,w:.55,deep:.1,lines:[["HOUSTON CENTRE",.5,.5,.8,"#a67a50",{latin:true,serif:true,fit:1}]]});B.sign(32.2,40,6.35,7.6,{ground:null,w:.55,deep:.1,lines:[["好時中心",.5,.5,.8,"#a67a50",{gap:.25}]]});
    row(C,O,[[.5,2.6,"dark",{sign:null}],[2.9,5,"dark",{sign:null}],[5.3,9,"shop",{sells:"wear",tone:"d9c9a8",lit:1,awning:["7d7c78","c9c8c2"],sign:[3.05,4.5,"d9dada",[]]}],[9.3,15.7,"open",{sells:"medicine",lit:1,full:.9,awning:["3d8f6d","dfe0d8"],sign:[3.05,4.7,"b9ae94",[["華仁藥業集團",.5,.5,.66,"#a8272d",{kai:true}]]]}]]);
    upper(C,.2,15.8,4.7,6.2,1);C.sign(3.6,7.4,7.95,9.5,{w:.03,deep:.05,ground:"2b2f32",lines:[["PAUL",.5,.52,.72,"#cfc9b6",{latin:true}]]});
    row(D,O,[[.3,5.7,"open",{sells:"medicine",lit:1,full:.9,sign:[3.05,4.7,"b9ae94",[["華仁藥業集團",.44,.5,.6,"#c98a2c",{kai:true}]]]}],[6,9.2,"shut",{sign:[3.05,4.5,"cfd0ce",[]]}],[9.7,12.2,"lobby",{}],[12.6,17,"shop",{}]]);upper(D,.2,17.3,4.7,6.2,1);
    for(const F of Fs){if(toward([F],SE,7).length||F.L<9&&F.out[0]>0)continue;if(toward([F],NE).length&&Math.abs(F.a[0]+246.9)<1)continue;
      if(F.L>40)row(F,{...O,pier:{...STONE,colour:"5f574e"}},[[1,4.2,"dark",{}],[4.5,8.6,"dark",{}],[9.6,10.9,"door",{sign:null}],[11.6,13.4,"door",{sign:null}],[15.3,18.7,"shop",{}],[19.6,23.2,"shut",{}],[23.5,27.4,"hoard",{}],[32.6,33.9,"door",{sign:null}],[34.2,35.6,"door",{sign:null}],[40.9,42.2,"door",{sign:null}]]);
      else plain(F,O);upper(F,.2,F.L-.2,4.6,6.2,1,{lit:.08});}}

  // ==== 冠華中心：米棕色金屬板外飄成簷，簷底店面；東南面簷上有樓名，東角是藥房。 ====
  {const M=[[-361.2,115.2],[-331.9,88.9],[-305.6,118.4],[-335,144.6]],O={s:.7,D:2.5,top:2.75,board:[2.8,3.85],fascia:"8b7558",pier:{colour:"54473c",kind:"stone",dirt:.4}},TAN={colour:"a58a66",kind:"panel",dirt:.3};
    const S=at(M[3],M[2]),N=at(M[2],M[1]),W=at(M[1],M[0]),G=at(M[0],M[3]),on=(text,o={})=>[2.9,3.8,"8b7558",text,o];
    row(S,O,[[.4,5.2,"eat",{sign:on([])}],[5.6,10.2,"shop",{sells:"drinks",tone:"4a3a30",sign:on([])}],[10.6,16.4,"eat",{sign:on([])}],[17,23.4,"open",{sells:"goods",tone:"3b342e",lit:1,full:.8,sign:null}],[24,28.3,"eat",{door:null,lit:1,sign:[2.95,3.8,"1d1a19",[],{span:[27,30.5],edge:"c8362c",glow:.3}]}],[28.3,33,"eat",{door:29.4,lit:1,sign:null}],[33.9,38.9,"open",{sells:"medicine",lit:1,full:.95,sign:[2.85,4.0,"8b7558",[["藥",.5,.5,.86,"#f2f0f6"]],{glow:.3}]}]]);
    S.sign(34.2,38.7,2.3,2.75,{w:-.55,deep:.1,ground:"a82d2c",lines:[["官燕莊藥業",.5,.52,.7,"#e9dcc4",{gap:.18}]],glow:.15});
    along(S,6.2,33.2,[[0,4],[1.1,4],[1.1,5.35],[0,5.35]],TAN);S.sign(19.8,27.6,4.2,5.15,{ground:null,w:1.02,deep:.1,lines:[["MIRROR TOWER",.5,.5,.86,"#33291f",{latin:true,serif:true,fit:1}]]});S.sign(11.4,16.4,4.2,5.15,{ground:null,w:1.02,deep:.1,lines:[["冠華中心",.5,.5,.86,"#33291f",{kai:true,gap:.25}]]});
    row(N,O,[[.5,5.4,"open",{sells:"medicine",lit:1,full:.95,sign:null}],[5.9,10.6,"open",{sells:"medicine",lit:1,full:.95,sign:null}],[13.4,14.6,"door",{sign:null}],[17,18.5,"door",{sign:null}],[20,22.5,"door",{sign:null}],[26,30,"shut",{sign:null}]]);
    N.sign(4,10,2.95,3.75,{ground:null,w:-.5,deep:.05,lines:[["官燕莊藥業",.5,.5,.8,"#efe3c0",{gap:.2}]],glow:.3});for(const [a,b] of [[.6,5.3],[6,10.5]])N.box(a,b,2.4,2.72,-.68,-.56,{colour:"c8743a",kind:"lamp",skip:"b",light:.6});
    N.box(11,N.L-.1,.02,3.9,-.62,-.5,{colour:"5d2f2c",kind:"tile",dirt:.35,skip:"b"});
    row(G,O,[[.5,6,"dark",{}],[6.4,12,"eat",{}],[12.5,18,"dark",{}],[18.5,24,"eat",{}],[24.5,29.5,"shop",{}],[30,35,"lobby",{sign:[2.9,3.8,"8b7558",[["冠華中心",.5,.34,.44,"#ece6da"],["MIRROR TOWER",.5,.78,.28,"#ece6da",{latin:true}]]]}]]);plain(W,O);}

  // ==== 永安廣場：斜玻璃簷、棕色帶、紅白布帶，柱間大櫥窗（2022-05-04 西北面）。其餘各面只有簷和深色玻璃。 ====
  {const R=[[-345.7,183.7],[-348.9,180.1],[-375.4,203.1],[-337.9,246.4],[-298.1,211.6],[-332.5,172]],PEB={colour:"5f5142",kind:"pebble",dirt:.35},O={s:-.5,D:1.7,top:2.9,board:[2.9,3.85],pier:PEB,frame:"5a4a38",fascia:"5b4338"};
    R.forEach((p,i)=>{const q=R[(i+1)%6],F=at(p,q),L=F.L,open=i===0||i===5;
      along(F,-.9,L+.9,[[0,7.25],[1.95,4.95],[1.95,4.8],[0,4.8]],{colour:"a9bcc4",kind:"glass",dirt:.2});for(let u=0;u<=L+.05;u+=L/Math.round(L/1.9))along(F,u-.04,u+.04,[[0,7.3],[2,5],[2,4.9],[0,7.1]],{colour:"a08a78",kind:"metal"});along(F,0,L,[[.95,6.17],[1,6.2],[1.06,6.1],[1,6.05]],{colour:"a08a78",kind:"metal"});
      F.box(-.9,L+.9,3.85,4.98,.3,2,{colour:"54382e",kind:"metal",dirt:.3,skip:"b"});
      if(i===1){row(F,O,[[1.2,6.3,"shop",{sells:"wear",tone:"c9b48e",lit:1,door:null,sign:null}],[6.6,8.3,"door",{sign:null,c:"2b2927"}],[8.4,9.6,"door",{c:"c9cccb",sign:null}],[11.8,17,"shop",{sells:"wear",tone:"c9b48e",lit:1,door:16,sign:null}],[17.3,21.5,"shop",{sells:"wear",tone:"c9b48e",lit:1,door:null,sign:null}],[21.9,26,"shop",{sells:"goods",tone:"7f8f62",lit:1,door:null,sign:null}],[26.3,30.2,"shop",{sells:"goods",tone:"6f8560",lit:1,door:null,sign:null}],[30.5,34.7,"shop",{sells:"wear",tone:"c9b48e",lit:1,sign:null}]]);
        // Two boys' height of cloth over the windows: white with the name, red with pale rounds, in turn.
        for(let k=0;k<5;k++){const u=.4+k*7;F.sign(u,u+3.1,2.95,3.8,{w:.66,deep:.06,ground:"ebe9e4",lines:[["wing on",.46,.38,.46,"#c4203a",{latin:true}],["永安 Plus",.6,.8,.3,"#c4203a"]]});if(u+3.1<34.6)F.sign(u+3.1,Math.min(L-.1,u+7),2.95,3.8,{w:.66,deep:.06,ground:"c0243c",draw:(c,w,h)=>{c.fillStyle="rgba(240,225,222,.85)";for(let y=0;y<2;y++)for(let x=0;x<9;x++){c.beginPath();c.arc(w*(x+.5)/9,h*(.27+.46*y),h*(x+y&1?.15:.07),0,7);c.fill();}}});}
        F.sign(5.6,14.6,4.0,5.6,{ground:null,w:2,deep:.12,lines:[["永安廣場",.5,.5,.84,"#d2ab2a",{gap:.25}]]});F.sign(17.6,30.4,4.05,5.35,{ground:null,w:2,deep:.12,lines:[["WING ON PLAZA",.5,.5,.88,"#d2ab2a",{latin:true,fit:1}]]});}
      else if(i===5)row(F,O,[[.8,4,"shut",{c:"b5ab98",sign:null}],[4.2,7.4,"shut",{c:"b5ab98",sign:null}],[8,12.3,"shop",{sign:null,tone:"c9b48e"}],[12.8,17,"shop",{sign:null,tone:"c9b48e",sells:"wear"}]]);
      else if(L>10)plain(F,{...O,fascia:"5b4338"});});}

  // ==== 新文華中心：下面兩層店舖退入，上面是深棕紅鋼框大玻璃；花園一面中間有招牌框（2026-10-28）。 ====
  {const g=ring(236028361,7.7),Fs=walls(g,10),O={s:.5,D:1.8,top:2.95,board:[3,4.3],fascia:"3a322e",pier:{colour:"5b3c34",kind:"metal",dirt:.45}},RED={colour:"533a33",kind:"metal",dirt:.45,skip:"b"};
    for(const F of walls(g,5)){along(F,-.2,F.L+.2,[[0,14.25],[.35,14.3],[.95,15.7],[.95,15.95],[0,15.95]],{...RED,colour:"583c36",kind:"shutter"});F.box(-.1,F.L+.1,7.65,8.4,0,.6,RED);F.box(-.1,F.L+.1,7.05,7.66,-.4,.35,{...RED,colour:"4a322c",kind:"shutter"});}
    for(const F of Fs){const garden=F.out[0]<-.6&&F.out[1]>0,road=F.out[0]>.6&&F.out[1]<0;
      for(const u of garden?[1.2,6.3,31.4,36.5]:Array.from({length:Math.round(F.L/7.4)+1},(_,i)=>.4+(F.L-.8)*i/Math.round(F.L/7.4)))F.box(u-.33,u+.33,8.4,14.3,0,.35,RED);
      if(garden){
        row(F,{...O,ends:[0,14.4]},[[.2,6.9,"open",{sells:"medicine",lit:1,full:.95,awning:["b3262e",null],sign:[3.15,4.15,"1f4fa8",[["譽隆中西藥業",.5,.52,.66,white]],{glow:.25}]}],[7.4,13.9,"lobby",{tone:"6d625a",frame:"2b2826",sign:[3.15,4.1,"b9b2ae",[["新文華中心",.3,.5,.52,"#4a3b36"],["NEW MANDARIN PLAZA",.72,.53,.36,"#4a3b36",{latin:true,serif:true,fit:.46}]]]}]]);
        for(const u of [.5,6.2])F.sign(u-.35,u+.55,.25,2.6,{w:-.3,deep:.08,ground:"2f66b8",lines:[["藥",.5,.3,.2,white]]});F.sign(7.5,8.7,.2,2.7,{w:-.38,deep:.1,ground:"161515",lines:[["心意足",.5,.2,.1,white]]});
        F.box(.1,6.8,4.3,7.05,-.55,-.4,{colour:"8f9294",kind:"metal",dirt:.2,skip:"b"});F.sign(3.4,4.6,4.6,7,{w:-.38,deep:.12,ground:"df7a2a",lines:[["大快活",.5,.2,.24,white,{up:true}]],glow:.15});
        room(F,8.2,14,7,-.6,1.1,{full:0,tone:"5a4636",lit:1,foot:5.05});glass(F,8.2,14,5.05,7,-.6,{pitch:1.9});F.sign(6.9,9.4,5,7,{w:-.5,deep:.06,ground:"d9dbd8"});for(let u=10;u<13.5;u+=1.6)F.box(u,u+1.1,5.1,5.75,-.95,-.65,near({colour:"a5794a",kind:"paint",skip:"b"}));
        F.sign(6.9,14.2,4.25,5,{w:-.3,deep:.14,ground:"d6d7d4"});
        // The frame: from the pavement to 14.2 m, its upper corners cut; an orange board with nothing on it, the name over that, three boards and an eating place at the foot.
        const u0=14.6,u1=23,U=[[u0,0],[u1,0],[u1,13.1],[u1-1.1,14.2],[u0+1.1,14.2],[u0,13.1]],hole=[[u0+1,.0],[u1-1,0],[u1-1,13.9],[u0+1,13.9]];
        for(const [a,b] of [[u0,u0+1],[u1-1,u1]])F.box(a,b,0,13.1,-.6,1.15,{...RED,skip:"bt"});E.solid(F,[[u0,11.9],[u1,11.9],[u1,13.1],[u1-1.1,14.2],[u0+1.1,14.2],[u0,13.1]],-.1,1.15,{...RED});
        for(const [a,b,c,d,w] of [[u0+.5,u0+.7,0,13.3,1.3],[u1-.7,u1-.5,0,13.3,1.3],[u0+.9,u1-.9,13.55,13.75,1.3]])F.box(a,b,c,d,1.1,w,{...RED,colour:"7b4a3d"});
        F.sign(u0+1.2,u1-1.2,12.05,13.45,{ground:null,w:1.1,deep:.1,lines:[["NEW",.5,.26,.42,"#c9c6c1",{latin:true}],["MANDARIN PLAZA",.5,.74,.46,"#c9c6c1",{latin:true,fit:1}]]});
        F.box(u0+1,u1-1,6.1,11.85,.3,.7,{colour:"b8702c",kind:"panel",dirt:.4,skip:"b"});for(const u of [u0+2.4,u0+4.2,u0+6])for(let v=7;v<11.5;v+=.95)F.box(u-.05,u+.05,v,v+.1,.7,.74,near({colour:"6a4019",kind:"metal",skip:"b"}));
        F.sign(u0+1,u1-1,5.05,6.05,{w:.55,deep:.2,ground:"151515",lines:[["McDonald's",.62,.52,.58,"#f2f1ee",{latin:true,fit:.56}]],glow:.25});F.sign(u0+1,u1-1,4.05,5,{w:.55,deep:.2,ground:"1d2c4c",lines:[["室內哥爾夫球練習場",.44,.34,.44,white],["INDOOR GOLF SIMULATOR CENTER",.44,.8,.26,white,{latin:true}]]});F.sign(u0+1,u1-1,3.1,4,{w:.55,deep:.2,ground:"d9b868",lines:[["源記",.46,.5,.7,"#7a2a1f",{kai:true}],["Yuen Kee",.75,.58,.36,"#7a2a1f",{latin:true}]]});
        F.awning(u0+.9,u1-.9,3.05,{reach:1.6,drop:.55,colour:"d8cbb5",stripe:"8b6a52",w:.9,scallop:false});room(F,u0+1,u1-1,3,.2,1.9,{full:0,tone:"a07a50",lit:1});for(let u=u0+1.9;u<u1-1.5;u+=1.9)TABLE(F,u,-.5,"8c3a2c");
        for(const [u,w,c] of [[16.4,3.6,"b8323a"],[19.6,3.9,"b8323a"],[35.8,3.6,"5b8fb8"]])PARASOL(F,u,w,c,1.5);
        row(F,{...O,ends:[23.2,F.L]},[[23.5,29.6,"hoard",{sign:null}],[29.6,31.2,"door",{c:"2a2624",sign:null}],[31.2,32.4,"hoard",{sign:null}],[32.8,37.5,"eat",{bare:true,lit:1,tone:"4d4641",sign:[3.1,4.9,"1a1918",[["AWESOME",.47,.5,.72,"#de6a22",{latin:true,fit:.86}]],{glow:.2}]}]]);
        F.sign(23.6,31.6,3.1,4.15,{w:-.35,deep:.16,ground:"463a33",lines:[["西塔老太太",.5,.5,.72,"#ece7de",{kai:true}],["烤肉",.86,.5,.36,"#ece7de"]]});F.box(23.5,32.5,4.3,5.3,-.55,-.35,{colour:"6f7478",kind:"metal",dirt:.2,skip:"b"});
        for(const [a,b] of [[23.6,32.2],[33,37.4]]){room(F,a,b,7,-.6,1.1,{full:0,tone:"7a5e40",lit:1,foot:5.35});glass(F,a,b,5.35,7,-.6,{pitch:2.1});for(let u=a+.3;u+1.6<b;u+=2.1)F.box(u,u+1.6,5.4,6.1,-1.3,-.75,near({colour:"a17a45",kind:"cloth",skip:"b"}));}
        for(let u=23.7;u<31.5;u+=2.1)F.box(u+.05,u+1.95,6.15,7,-.58,-.55,near({colour:"a9bcc2",kind:"cloth",skip:"b"}));}
      else if(road){ // 2026-10-28: shut off with boards, the panels over the shops partly taken down
        row(F,O,[[.3,8.4,"hoard",{high:2.9}],[9,17,"hoard",{high:2.9}],[17.6,26,"hoard",{high:2.9}],[26.6,31.6,"shut",{sign:null}],[32.2,37.4,"hoard",{high:2.9}]]);F.box(0,F.L,4.3,7.1,-.5,-.1,{colour:"4d2f29",kind:"panel",dirt:.5,skip:"b"});for(let u=.6;u<17;u+=1.1)F.box(u,u+.12,4.4,7,-.1,-.02,near({colour:"6e625a",kind:"metal",skip:"b"}));
        F.sign(18.5,28.5,5,6.7,{ground:null,w:-.1,deep:.1,lines:[["NEW MANDARIN PLAZA",.5,.3,.34,"#cfcac4",{latin:true}],["新文華中心",.5,.74,.38,"#cfcac4",{gap:.1}]]});}
      else plain(F,{...O,pier:{...O.pier,colour:"4e3831"}},{pitch:6.2,up:[4.35,7.05]});}}

  // ==== 南洋中心：米棕石面，大方窗兩旁有斜板；花園一面有長簷，簷邊立字，簷外有傘和枱（2022-05-04、2026-10-28）。 ====
  {const S={colour:"8b7464",kind:"stone",dirt:.35},O={s:.6,D:2.2,top:2.95,board:[3.05,4.2],fascia:"2c2a29",pier:{colour:"3b3735",kind:"stone",dirt:.3}},
    G=at([-151.7,-142.7],[-91,-74.4]),R=at([-62.5,-100],[-123.2,-168.1]),L1=at([-123.2,-168.1],[-151.7,-142.7]),M=at([-91,-74.4],[-62.5,-100]),WIN=[[8,5.6],[16.4,5.6],[24.7,5.6],[32.9,5.6],[45.6,13],[57.9,5.6],[66.4,5.6],[74.9,5.6],[83.3,5.6]];
    // A window in the stone: glass, two slanting cheeks that stand out and a hood over both.
    const win=(F,c,w)=>{const a=c-w/2,b=c+w/2;F.plane(a,b,8.7,13.1,.11,{kind:"glass",colour:"323a40",uv:[[0,0],[w,0],[w,4.4],[0,4.4]],dirt:.15});for(let k=0,n=Math.round(w/1.9);k<=n;k++){const u=a+(w-.1)*k/n;F.box(u,u+.1,8.7,13.1,.06,.12,near({colour:"2b2c2d",kind:"metal"}));}F.box(a,b,10.5,10.75,.03,.14,near({colour:"4a4a49",kind:"metal"}));
      for(const k of [a,b]){const o=k===a?-1:1;put(F,[[k,8.3,.05],[k,13.4,.05],[k+o*.75,13.6,.95],[k+o*.75,7.9,.95]],S,[-o,0,.6]);put(F,[[k+o*.75,7.9,.95],[k+o*.75,13.6,.95],[k+o*1.15,13.6,.02],[k+o*1.15,7.9,.02]],S,[o,0,.4]);}
      along(F,a-1.1,b+1.1,[[0,13.35],[.95,13.55],[.95,14.2],[0,14.45]],S);along(F,a-.1,b+.1,[[0,8.1],[.3,8.1],[.03,8.72],[0,8.72]],S);};
    for(const [c,w] of WIN){win(G,c,w);win(R,91.2-c,w);}for(const c of [8,24.6])win(L1,c+2.5,5.6);for(const c of [8.5,26])win(M,c,7);
    const up=[["南洋中心",.5,.13,.235,"#e6dcc8",{up:true,kai:true}]],flat=(t="SOUTH SEAS CENTRE")=>[[t,.5,.5,.86,"#e6dcc8",{latin:true,fit:1}]];
    for(const [F,u] of [[G,2.3],[G,G.L-2.3],[R,R.L-2.6],[R,2.4]])F.sign(u-.6,u+.6,9.6,14.2,{ground:null,w:.03,deep:.1,lines:up});
    along(G,-.6,G.L+.3,[[0,7.3],[3,5.5],[3,4.45],[2.9,4.35],[0,4.35]],{colour:"9a7c6c",kind:"stone",dirt:.35});along(G,-.6,G.L+.3,[[0,7.45],[3.05,5.62],[3.05,5.5],[0,7.3]],{colour:"a8a39b",kind:"metal",dirt:.4});
    G.sign(.4,7.6,4.65,5.4,{ground:null,w:3.1,deep:.06,lines:flat()});G.sign(42,55.6,5.5,6.7,{ground:null,w:2.9,deep:.1,lines:flat()});G.sign(35.4,40.8,5.5,6.7,{ground:null,w:2.9,deep:.1,lines:[["南洋中心",.5,.5,.86,"#e6dcc8",{kai:true,gap:.25}]]});
    R.sign(R.L-10.6,R.L-.9,7.55,8.35,{ground:null,w:.03,deep:.1,lines:flat()});
    const TH=[3.15,4.15,"2c2826",[["NARA THAI",.5,.52,.56,"#e6d5cf",{latin:true}]],{glow:.3}];
    row(G,O,[[.4,5.6,"dark",{sign:[3.15,4,"20303f",[["南洋中心 South Seas Centre",.5,.52,.46,"#8fb4d6"]],{glow:.2}]}],[6,11.4,"lobby",{tone:"57504a",sign:null}],[11.8,16,"open",{sells:"gadgets",lit:1,tone:"2b3a55",full:.9,sign:null}],[16.5,25.4,"eat",{tone:"8a5a34",lit:1,sign:[3.1,4.15,"c8702e",[]]}],[25.8,34.5,"eat",{tone:"7a5236",lit:1,sign:[3.1,4.15,"c8702e",[]]}],[35,39,"eat",{sign:[3.1,4.15,"5a524b",[]]}],[39.4,49,"eat",{tone:"6b3a2e",lit:1,sign:TH}],[49.5,55,"dark",{}],[55.5,60,"shop",{sells:"drinks"}],[60.5,66,"eat",{}],[66.5,71,"lobby",{sign:null}],[71.5,77,"dark",{}],[77.5,83,"eat",{}],[83.5,90.6,"dark",{}]]);
    for(const [u,c] of [[13.6,"2f3f9a"],[17.6,"33353a"],[20.8,"33353a"],[24,"33353a"],[27.2,"33353a"],[30.4,"33353a"],[33.6,"33353a"],[39.8,"a8272f"],[43,"a8272f"],[46.2,"a8272f"],[49.4,"a8272f"]])PARASOL(G,u,4.9,c,1.5);
    row(R,O,[...Array.from({length:12},(_,i)=>[i*6+.5,i*6+5.6,i%3===1?"shut":i===6?"lobby":"dark",{sign:null}]),[74.5,76,"door",{sign:null}],[76.6,83.6,"door",{top:2.9,c:"1a1a19",sign:[3.05,4.25,"9c9a8c",[["南洋中心停車場",.5,.34,.42,"#b8892a",{gap:.11}],["SOUTH SEAS CENTRE CAR PARK",.5,.8,.24,"#b8892a",{latin:true}]]]}],[84,90,"shut",{c:"96958f",sign:[3.05,4.25,"3a2a28",[["龍城免稅藥粧",.5,.52,.6,"#d9b23c",{kai:true}]]]}]]);
    R.sign(77.6,82.6,2.35,2.75,{w:-.5,deep:.1,ground:"2a86b8",lines:[["ENTER 入口      EXIT 出口",.5,.52,.5,white]]});R.box(68,R.L-.2,4.3,7.15,-.6,-.2,{colour:"6a5f57",kind:"slats",dirt:.5,skip:"b"});upper(R,.3,67.8,4.35,7.1,.6,{lit:.08});
    for(const F of [G])upper(F,.3,F.L-.3,4.3,4.36,.6,{lit:0});for(const F of [L1,M]){plain(F,O,{pitch:5.4,up:[4.35,7.1]});}}

  // ==== 半島中心向花園一面（2026-10-28）：左半是小店，上面灰帶、淺色石牆和白肋；右半外伸，兩條灰帶夾長玻璃，白色門框有時鐘、樓名，旁邊是車道。 ====
  {const F=at([-192,-78.6],[-216.4,-106.3]),W=F.L,GREY={colour:"75747a",kind:"metal",dirt:.3},PALE={colour:"d9d7d0",kind:"plaster",dirt:.3},LINE={colour:"1d1e1f",kind:"paint",skip:"b"},WHITE={colour:"e6e7e4",kind:"panel",dirt:.15},O={s:.7,D:2.5,top:2.35,board:[2.4,3.5],fascia:"2e2c2b",ends:[.01,17.4]};
    row(F,O,[[.3,4.6,"eat",{lit:.9,awning:["2f4a44","2f4a44"],sign:[2.5,3.5,"d8d4c8",[]]}],[4.8,8.6,"open",{sells:"medicine",lit:1,full:.9,awning:["cfc4ae","cfc4ae"],sign:[2.4,3.6,"1c1f45",[],{glow:.1}]}],
      [8.8,12,"open",{sells:"medicine",lit:1,full:.9,sign:[2.4,3.7,"141414",[["譽",.3,.38,.5,white,{kai:true}],["藥",.5,.42,.56,"#a8272d"],["港",.7,.38,.5,white,{kai:true}],["烟酒 雪茄 茶葉",.5,.84,.18,white]],{glow:.3,edge:"c9c9d4",draw:(c,w,h)=>{c.fillStyle="#efe9ec";c.beginPath();c.arc(w*.5,h*.42,h*.34,0,7);c.fill();c.fillStyle="#b23a2e";c.fillRect(w*.07,h*.2,w*.07,h*.62);c.fillRect(w*.86,h*.2,w*.07,h*.62);}}]}],
      [12.2,15,"shop",{lit:.5,tone:"4a4844",sign:[2.4,3.5,"26282a",[["Cowboy",.34,.5,.34,"#8d8a80",{latin:true,serif:true}]]]}],[15.2,17.3,"shop",{door:null,lit:.8,tone:"8a8038",full:0,sign:[2.35,3.6,"8f2f2c",[["三興行外幣找換公司",.5,.7,.3,"#2c1512",{fit:.94}]],{draw:(c,w,h)=>{c.fillStyle="#1b1c2c";c.fillRect(0,0,w,h*.42);}}]}]]);
    F.box(.1,17.3,3.6,6.3,-.5,-.1,{colour:"2a2b2c",kind:"glass",skip:"b"});F.box(-.1,17.4,6.3,8,0,1.3,{...GREY,skip:"b"});for(const u of [3,7.6,12.2,17]){along(F,u-.25,u+.25,[[-.1,3.7],[.1,3.7],[1.3,6.3],[-.1,6.3]],{...GREY,colour:"8b8a8c"});F.box(u-.3,u+.3,8,12.5,0,.45,{...PALE,skip:"b"});F.box(u+.3,u+1,8.2,12.3,0,.02,{colour:"26282a",kind:"glass",skip:"b"});}
    // 外伸的一半。
    const a=17.5;F.box(a,W,10.5,12.3,0,2,{...GREY,skip:""});F.box(a,W,6.3,7.9,0,2,{...GREY,skip:""});F.box(a-.05,a+.5,3.55,12.35,0,2.1,{...PALE,skip:""});F.box(a,W,3.6,10.5,0,.1,{colour:"5d5d5c",kind:"panel",skip:"b"});
    for(const [v0,v1,w0,w1,n] of [[7.9,10.5,1.5,1.7,11],[3.6,6.3,.9,1.7,11]]){put(F,[[a+.5,v0,w0],[W-.1,v0,w0],[W-.1,v1,w1],[a+.5,v1,w1]],{kind:"glass",colour:"3a4446",dirt:.15},[0,0,1]);for(let i=0;i<=n;i++){const u=a+.5+(W-a-.7)*i/n;put(F,[[u,v0,w0+.04],[u+.08,v0,w0+.04],[u+.08,v1,w1+.04],[u,v1,w1+.04]],{colour:"1f2223",kind:"metal"},[0,0,1]);}}
    F.box(a,W-.6,2.6,3.6,0,.95,{...WHITE,skip:""});for(let u=a+4;u<W-1;u+=1.5)F.box(u-.02,u+.02,2.6,3.6,.95,.96,LINE);F.sign(a+9.4,W-2.2,2.72,3.45,{ground:null,w:.95,deep:.06,lines:[["PENINSULA   CENTRE",.5,.5,.86,"#8d9196",{latin:true,fit:1}]]});
    F.box(a,a+3.7,.02,6.3,0,1,{...WHITE,skip:"b"});for(const v of [.7,1.9,3,3.6,5,6.2])F.box(a,a+3.7,v-.025,v+.025,1,1.01,LINE);for(const [u,v0,v1] of [[.8,.7,1.9],[2.4,.7,1.9],[1.9,1.9,3],[2.8,1.9,3.6],[.9,3.6,6.2],[2.9,3.6,6.2]])F.box(a+u-.025,a+u+.025,v0,v1,1,1.01,LINE);
    F.box(a+1.45,a+2.45,3.95,4.95,1,1.08,{colour:"e9e9e6",kind:"paint",skip:"b"});for(let i=0;i<12;i++){const t=i*Math.PI/6,x=a+1.95+.38*Math.sin(t),y=4.45+.38*Math.cos(t);F.box(x-.03,x+.03,y-.03,y+.03,1.08,1.09,LINE);}F.box(a+1.93,a+1.97,4.45,4.78,1.08,1.1,LINE);F.box(a+1.95,a+2.2,4.43,4.47,1.08,1.1,LINE);
    F.box(a+3.7,a+7.4,.02,2.6,0,.04,{colour:"2b2724",kind:"glass",skip:"b"});F.box(a+4.4,a+6.6,2.35,2.45,.2,.5,near({colour:"fff0d0",kind:"lamp",skip:"t"}));F.box(a+7.4,a+8.6,.02,2.6,0,.9,{...WHITE,skip:"b"});F.box(a+8.6,W-1.7,.02,2.6,0,.03,{colour:"1f2122",kind:"paint",skip:"b"});F.box(W-1.9,W-.7,.02,2.6,0,1,{...WHITE,skip:"b"});F.box(a+8.6,W-.7,.1,1.05,1.3,1.33,{colour:"8fa6a3",kind:"glass",skip:"b"});}

  // ==== 東海商業中心向花園一面（2026-08-26、2026-10-28）：藍玻璃斜簷下，由左至右是銀行、正門、印滿珠寶圖案的圍板、藥房、樓上、第二個門口。位置和闊度由兩張照片反算；銀行和藥房的標誌沒有做，最右邊的店看不清，招牌留空。 ====
  {const F=at([-233.2,-149.7],[-171.7,-202.1]),BEIGE={colour:"94857a",kind:"stone",dirt:.3},O={s:.1,D:1.45,top:2.75,board:[2.8,3.55],pier:BEIGE,fascia:"857769",frame:"3c3a38"},W=.06,ink="#2e2926",GREY="e2e0e2",seed=k=>Math.abs(Math.sin(k*12.9898)*43758.5453)%1;
    const snack={sells:"goods",full:1,tone:"f0b55c",lit:1,frame:"5a4636",sign:null},flat=(a,b,v0,v1,ground,lines=[],draw=null,o={})=>F.sign(a,b,v0,v1,{w:W,deep:.06,ground,lines,draw,...o});
    row(F,O,[[7.75,9.6,"shop",{sells:"room",tone:"e8a85a",lit:1,door:8.6,sign:null}],[13.5,18.1,"lobby",{tone:"c98a44",side:"6e6156",frame:"7a5a34",sign:null}],[36.8,41.3,"shop",{sells:"medicine",full:1,tone:"f3ead2",lit:1,door:38.9,sign:null}],[42.4,45,"shop",{...snack,door:null}],[47.7,52.2,"open",snack],[53.5,57.7,"shop",{...snack,door:null}],[59.5,64.6,"lobby",{tone:"8a6a48",side:"6e6156",frame:"6a5a48",sign:null}],[65.4,71,"shop",{...snack,tone:"d9a05a",full:.6}],[72,75.8,"dark",{sign:null}],[76.2,80,"dark",{sign:null}]]);
    F.box(0,F.L,3.57,4.2,-1.5,.04,{...BEIGE,skip:"bt"});
    const bank=(a,b,u)=>flat(a,b,2.76,3.55,"efefec",[["滙豐",u,.3,.36,"#1d1d1b"],["HSBC",u,.7,.4,"#1d1d1b",{latin:true}]]);
    bank(.8,6.5,.58);bank(7.6,12.4,.58);
    // Posters: the colours and the large shapes only, no words.
    flat(.8,6.5,.05,2.74,"efefec",[],(c,w,h)=>{c.fillStyle="#b3182d";c.beginPath();c.moveTo(w*.62,h*.04);c.lineTo(w*.97,h*.04);c.lineTo(w*.97,h*.94);c.lineTo(w*.44,h*.94);c.fill();c.fillStyle="#f6d9da";c.fillRect(w*.03,h*.04,w*.4,h*.9);c.fillStyle="#b3182d";c.fillRect(w*.07,h*.16,w*.28,h*.09);for(let i=0;i<9;i++){c.fillStyle=i%2?"#d9a441":"#e9cf9a";c.beginPath();c.arc(w*(.5+.45*seed(i+1)),h*(.12+.74*seed(i+20)),h*.07,0,7);c.fill();}},{px:44});
    flat(9.7,12.4,.05,2.74,"efefec",[],(c,w,h)=>{for(const [y,d,col] of [[.02,.3,"#a9cdd2"],[.32,.1,"#8a6a72"],[.42,.3,"#6fb0b8"],[.72,.25,"#cdb89a"]]){c.fillStyle=col;c.fillRect(w*.03,h*y,w*.9,h*d+1);}});
    F.sign(12.5,13.4,.35,3.45,{ground:null,w:W,deep:.04,lines:[["東海商業中心",.5,.1,.15,ink,{up:true}]]});F.sign(58.6,59.4,.35,3.45,{ground:null,w:W,deep:.04,lines:[["東海商業中心",.5,.1,.15,ink,{up:true}]]});
    for(const [a,b] of [[14,17.8],[60.2,64]])F.sign(a,b,3.62,4.12,{ground:null,w:.05,deep:.05,lines:[["EAST OCEAN CENTRE",.5,.5,.86,ink,{latin:true,fit:1}]]});
    // The hoarding: white panels over a dark print with rings, stones and watches in pale green and yellow.
    flat(19.3,35.7,2.66,3.55,"e6e9e6",[],(c,w,h)=>{c.fillStyle="#b9bdb9";for(let i=1;i<6;i++)c.fillRect(w*i/6,0,2,h);},{px:36});
    flat(19.3,35.7,.05,2.65,"16211f",[],(c,w,h)=>{for(let i=0;i<46;i++){const x=w*(i+.5)/46+w*.01*(seed(i)-.5),y=h*(i%3===0?.24:i%3===1?.76:.5+.1*seed(i+7)),r=h*(.09+.1*seed(i+50)),col=["#a9c9b0","#c7cf7a","#7fae9a","#dfe6d2","#4f7f72"][i%5];c.fillStyle=col;c.strokeStyle=col;c.lineWidth=h*.03;c.beginPath();if(i%4===0){for(let k=0;k<6;k++)c.lineTo(x+r*Math.cos(k*1.047),y+r*.8*Math.sin(k*1.047));c.fill();}else{c.arc(x,y,r,0,7);if(i%4===1)c.fill();else c.stroke();c.fillStyle="#16211f";c.beginPath();c.arc(x,y,r*.45,0,7);if(i%4===1)c.fill();}}c.fillStyle="#dfe6e2";c.fillRect(0,h*.53,w,h*.055);},{px:44});
    flat(36.7,41.9,2.76,3.55,"2a211f",[["百年藥業",.5,.36,.5,"#f4f6f8",{gap:.085}],["CENTURY MEDICINES COMPANY",.5,.82,.24,"#f4f6f8",{latin:true,fit:.5}]],(c,w,h)=>{c.fillStyle="#d8482e";c.fillRect(w*.77,h*.06,w*.08,h*.88);for(const x of [.865,.93]){c.fillStyle=x<.9?"#c9a23a":"#d9d6cc";c.fillRect(w*x,h*.06,w*.055,h*.88);}c.fillStyle="#c47aa6";c.beginPath();c.arc(w*.13,h*.5,h*.4,0,7);c.fill();},{glow:.25});
    F.box(39.95,41.2,1.25,2.7,-.02,.05,{colour:"9fd3e2",kind:"lamp",light:.5,skip:"b"});
    // A chequered board of white and coloured squares over the whole of the next shop.
    flat(42.2,58.4,2.76,3.55,"f3f1ea",[["樓上",.86,.5,.66,"#f1eef8",{kai:true}]],(c,w,h)=>{const q=h/2,C=["#9a94c4","#a98a72","#86b83e","#e8d21c","#c81e50","#e2882a"];for(let i=0;i*q<w;i++){c.fillStyle=C[(i>>1)%3+(i%2?3:0)];c.fillRect(i*q,i%2?q:0,q,q);}c.fillStyle="#6a5bb0";c.fillRect(w*.81,0,w*.1,h);},{glow:.25});
    for(const [a,b] of [[45.1,47.6],[52.3,53.4],[57.8,58.4]])F.box(a,b,.05,2.74,0,.06,{colour:GREY,kind:"panel",dirt:.1,skip:"b"});
    F.sign(45.9,47.5,.9,3.0,{ground:null,w:.13,deep:.03,draw:(c,w,h)=>{c.fillStyle="#2b2f5e";c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w*.72,h);c.fill();},lines:[["樓上",.55,.2,.2,"#f1eef8",{kai:true}]]});
    flat(65.3,71.1,2.76,3.55,"221c18");}

  // ==== 帝國中心（2026-08-26 麼地道花園一面；2022-05-04 麼地里一面；其餘兩面照三維模型）：棕紫色石牆深淺相間，二層是亮着燈的食肆，簷口一條棕色石帶有樓名。 ====
  {const M=[[-91.1,33.2],[-127.6,-7],[-163,25.1],[-126.5,65.4]],DARK={colour:"594a46",kind:"stone",dirt:.4},PALE={...DARK,colour:"8b7a75"},O={s:.25,D:1.45,top:3.05,board:[3.3,4.2],pier:DARK,fascia:"4a3b37",frame:"3a3532"},yellow="#e0cc35",BLANK=c=>({colour:c,kind:"paint",dirt:.2,skip:"b"});
    const G=at(M[0],M[1]),N=at(M[1],M[2]),W=at(M[2],M[3]),S=at(M[3],M[0]),courses=(F,list)=>{for(const [a,b] of list)for(const v of [.5,1.4,2.3])F.box(a,b,v,v+.45,-.13,-.085,{...PALE,skip:"b"});};
    // The storey over the shops: [u0, u1, share of lit rooms]; stone between.
    const above=(F,list)=>{let u=.25;for(const [a,b,lit=.3] of [...list,[F.L-.25,F.L-.25]]){if(a-u>.05){F.box(u,a,4.2,6.6,-1.4,-.13,{...DARK,skip:"bt"});F.box(u,a,5.1,5.55,-.13,-.085,{...PALE,skip:"b"});}if(b>a)upper(F,a,b,4.2,6.6,.25,{lit,pitch:1.9});u=b;}};
    const crown=(F,list=[[-1.1,F.L+1.1]])=>{for(const [a,b] of list)F.box(a,b,6.6,7.7,0,1.1,{colour:"5c463d",kind:"stone",dirt:.4,skip:"b"});},name=(F,a,b,c)=>{F.sign(a,b,6.72,7.6,{ground:null,w:1.1,deep:.12,glow:.25,lines:[["EMPIRE CENTRE",.5,.5,.86,yellow,{latin:true,fit:1}]]});F.sign(b+1.1,c,6.68,7.64,{ground:null,w:1.1,deep:.12,glow:.25,lines:[["帝國中心",.5,.5,.88,yellow,{gap:.3}]]});};
    row(G,O,[[12.3,13.9,"door",{sign:null}],[14.2,15.3,"door",{sign:null}],[17.1,21,"shut",{c:"8e9190",sign:null}],[26.5,28.2,"lobby",{tone:"d79a3c",sign:null,side:"5d5047"}],[33.8,35.5,"door",{sign:null}]]);courses(G,[[.3,12.2],[15.4,17],[35.6,41],[49.7,54]]);
    for(const [a,b,c] of [[21.8,23.3,"8d8583"],[23.4,26.3,"b79aa0"],[28.4,30,"9c9592"],[30.1,33.6,"c6c7c9"]])G.box(a,b,.35,2.95,-.1,.02,BLANK(c));for(const [a,b,c] of [[41.2,43.4,"d6cd8e"],[43.6,46,"6f6d6b"],[46.2,49.5,"8fb27a"]])G.box(a,b,.5,3,-.1,.1,{...BLANK(c),kind:"lamp",light:.5});
    G.box(26.3,28.4,3.1,3.95,-.1,.06,BLANK("e4e2dc"));above(G,[[2,12,.3],[15.9,18.1,.2],[18.4,20.9,1],[22.7,27.6,.1],[27.7,30.4,1],[31.4,32.5,1],[32.9,37,.15],[38,44.6,.25]]);for(const a of [45.3,47.8])G.box(a,a+2.35,4.5,6.5,-.1,.06,{...BLANK("8fc3cf"),kind:"lamp",light:.5});
    crown(G);name(G,3.2,16.6,24.6);for(let k=0;k<3;k++)G.sign(27.2+8*k,35.1+8*k,6.68,7.64,{w:1.1,deep:.04,ground:"5c463d",glow:.3,draw:(c,w,h)=>{for(let i=0;i<150;i++){const x=Math.abs(Math.sin(i*12.9898+k*7.1)*43758.5453)%1,y=Math.abs(Math.sin(i*78.233+k*3.7)*12543.123)%1;c.fillStyle=i%3?"#e9b85a":"#a87a3a";c.fillRect(x*w*.98,y*h*.9,w*.006,h*.05);}}});
    // 轉角的停車場牌。
    G.sign(51.6,53.1,3.2,5.9,{w:.7,deep:.2,ground:"6b2a22",lines:[["P",.5,.5,.44,"#efd63a",{latin:true}]],glow:.3,draw:(c,w,h)=>{c.fillStyle="#1b1a19";c.fillRect(w*.14,h*.26,w*.72,h*.5);c.fillStyle="#e8b53a";c.fillRect(w*.06,h*.84,w*.88,h*.1);}});G.box(52.25,52.45,3.4,5.6,-.1,.7,{colour:"4a4542",kind:"metal",skip:"b"});
    // 麼地里一面：白色大簷篷下是正門，柱頭包金；左右是店。
    row(W,O,[[.8,7,"shop",{full:.2,tone:"d9d4c6",lit:1,sign:null}],[8.4,10.4,"dark",{sign:null}],[11.1,14.7,"eat",{sign:[3.3,4.15,"1d4131",[["Valeria",.5,.5,.72,white,{latin:true,serif:true}]]]}],[15.2,21,"shop",{sells:"drinks",tone:"5b4a3b",frame:"54575a",lit:.9,sign:[3.3,4.1,"54575a",[["STARBUCKS COFFEE",.5,.5,.5,white,{latin:true,fit:.8}]]]}],[22.7,31.7,"lobby",{tone:"6b4a38",frame:"6b5a44",sign:null}],[33,37.3,"shop",{sells:"drinks",tone:"c9a678",frame:"8a5a30",lit:1,sign:[3.3,4.1,"8a5a30",[]]}],[37.7,41.7,"shop",{tone:"cfc4ac",sign:null}],[43.2,46.4,"dark",{c:"15181a",sign:null}],[46.8,50.6,"eat",{lit:.9,sign:[3.2,4.15,"2c2927",[["Spasso",.5,.5,.72,white,{latin:true,serif:true}]]]}]]);courses(W,[[7.1,8.3],[50.7,54.1]]);
    above(W,[[7.4,11,.05],[13.5,20.2,.05],[22.7,31.7,.3],[33.4,42,.1],[43.2,49,.05],[50,53,.7]]);W.box(1.3,7,4.4,6.5,-.1,.06,BLANK("dedfdd"));W.sign(14.6,18.6,4.9,6.1,{ground:null,w:-.16,deep:.03,lines:[["Valeria",.5,.5,.8,white,{latin:true,serif:true}]]});
    crown(W,[[-1.1,22.4],[32,43],[49,W.L+1.1]]);W.box(22.3,32.1,6.55,7.95,0,3.3,{colour:"d9d6cd",kind:"panel",dirt:.25,skip:"b"});for(let u=23.3;u<32;u+=1.95)for(const k of [1,2.3])W.box(u,u+.2,6.5,6.55,k,k+.2,near({colour:"fff1d6",kind:"lamp",skip:"t"}));
    W.sign(23.8,30.6,6.85,7.7,{ground:null,w:3.3,deep:.06,lines:[["EMPIRE CENTRE",.5,.36,.6,"#b89a5a",{latin:true,serif:true,fit:1}],["帝國中心",.8,.84,.26,"#b89a5a"]]});for(const u of [21.7,31.8]){W.box(u,u+.9,.02,6.55,1.9,2.8,{colour:"d9ccb0",kind:"stone",dirt:.3,skip:"t"});for(const v of [4.6,5.1,5.6,6.1])W.box(u-.05,u+.95,v,v+.34,1.84,2.86,{colour:"c69a46",kind:"metal",dirt:.2,skip:""});}
    // 梳士巴利道一面：一列食肆，門前有傘；麼地道一面：停車場入口、綠色的薄餅店（2022-05）、米色石門。
    const door=(F,a,b,stone="a8906c",ink="#2f3a4a")=>{for(const u of [a,b-.9])F.box(u,u+.9,.02,4.5,-.1,.35,{colour:stone,kind:"stone",dirt:.3,skip:"b"});F.box(a,b,3.5,4.9,-.1,.4,{colour:stone,kind:"stone",dirt:.3,skip:"b"});F.sign(a+.95,b-.95,3.55,4.4,{ground:null,w:.4,deep:.05,lines:[["EMPIRE CENTRE",.5,.3,.36,ink,{latin:true,fit:1}],["帝國中心",.5,.74,.36,ink]]});};
    row(S,O,[[.6,5.4,"eat",{lit:1}],[5.8,11,"eat",{lit:1}],[15.4,20.6,"eat",{}],[23.4,25.7,"lobby",{sign:null}],[28.6,35,"eat",{lit:.9}],[35.4,41,"eat",{lit:.9}],[41.4,47,"eat",{}]]);courses(S,[[11.1,15.3],[20.7,22.2],[26.9,28.5]]);door(S,22.5,26.6);above(S,[[3.4,11.2,.2],[12.8,20.6,.15],[28.7,34.2,.2],[35.6,46,.15]]);crown(S);name(S,.3,16.4,25.4);for(const u of [3,8.4,17,31,37.4,43.6])PARASOL(S,u,2.4,u%2>1?"d9d4c4":"3f5148");
    row(N,O,[[1.9,6.7,"dark",{c:"0e1011",sign:null}],[7.6,12.9,"eat",{frame:"3f6a52",lit:1,sign:[3.3,4.15,"2f5a44",[["PIZZAEXPRESS",.5,.5,.62,white,{latin:true,fit:.9}]]]}],[13.2,18.6,"eat",{frame:"3f6a52",lit:1,sign:[3.3,4.15,"2f5a44",[]]}],[20.2,23.5,"lobby",{sign:null}],[25,28.7,"shop",{sells:"drinks",tone:"6a5a4a"}],[36.6,46.8,"shop",{full:.2,tone:"d9d4c6",lit:1}]]);door(N,19.2,24.5,"594a46","#b89a5a");for(const u of [19.2,23.6])for(const v of [.5,1.4,2.3])N.box(u-.03,u+.93,v,v+.45,.3,.39,{...PALE,skip:"b"});N.box(29,35.6,.05,3.05,-.1,0,BLANK("c9c8c4"));above(N,[[2,4.6,.1],[5.4,11.2,.9],[11.4,18.6,.1],[25.2,28.9,.3],[29.2,34,.1]]);N.box(36.6,46,4.35,6.45,-.1,.06,BLANK("e1e2e0"));crown(N);name(N,.6,17.4,26.2);}

  // ==== 唯港薈的街面（2026-10-28）：灰色石牆，門前一塊長簷篷，玻璃大堂和暗紅木門；樓的南端架空，車道在下面，白色天花有燈；轉角石柱上是店名。推斷：大堂的深度、天花的燈數。 ====
  {const GRAN={colour:"8b867f",kind:"stone",dirt:.35},H=at([-25.8,-245.6],[.6,-216.3]),L=H.L,WOOD={colour:"4d231c",kind:"panel",dirt:.2};
    room(H,.6,14.6,5,-.15,2.9,{full:0,tone:"b89c76",floor:"8a7c6a",lit:1});glass(H,.6,14.6,.05,5,-.15,{frame:"59605f",pitch:2,tint:"26332f",bar:2.75});for(const [a,b] of [[3,4.4],[9,10.4]])H.box(a,b,.05,4.95,-1.7,-1.5,near(WOOD));
    H.box(14.6,24,.02,5.05,-3.2,.02,{...WOOD,skip:"b"});for(let u=15.2;u<23.6;u+=1.45){H.box(u,u+1.38,.08,4.2,.02,.08,{...WOOD,colour:"5b2a21",skip:"b"});H.pipe([[u+(Math.round(u/1.45)%2?.15:1.23),.9,.16],[u+(Math.round(u/1.45)%2?.15:1.23),2.6,.16]],.025,near({colour:"b08a58",kind:"metal"}));}
    H.box(24,L-.05,.02,5.15,-3.2,0,{...GRAN,skip:"b"});for(const v of [.62,1.24,1.86,2.48,3.1,3.72,4.34])H.box(24,L-.05,v-.012,v+.012,0,.006,near({colour:"5f5b56",kind:"stone",skip:"blr"}));H.box(28,37.6,.05,3.9,0,.05,{colour:"73777a",kind:"shutter",dirt:.3,skip:"b"});
    // 簷篷：白邊，底下一條條白板。
    H.box(.2,18.5,5.1,5.5,0,5.6,{colour:"d3d7d6",kind:"panel",dirt:.2,skip:"b"});for(let w=.4;w<5.4;w+=.34)H.box(.5,18.2,5.02,5.07,w,w+.2,near({colour:"e3e6e4",kind:"room",light:.55,skip:"t"}));for(let u=2;u<18;u+=3)H.box(u-.1,u+.1,4.98,5.01,2.7,2.9,near({colour:"fff3dc",kind:"lamp",skip:"t"}));
    // 架空車道的天花。
    for(const [a,b,w0,w1] of [[18.6,L,.05,19.05],[L,46.2,15.5,19.05]]){put(H,[[a,5.13,w0],[b,5.13,w0],[b,5.13,w1],[a,5.13,w1]],{colour:"c9cccb",kind:"room",light:.75},[0,-1,0]);for(let u=a+.6;u<b;u+=1.25)H.box(u,u+.03,5.1,5.125,w0,w1,near({colour:"8d9192",kind:"room",light:.6,skip:"t"}));for(let u=a+1.5;u<b;u+=3.75)for(let w=w0+1.6;w<w1-.5;w+=3.6)H.box(u,u+.24,5.07,5.1,w,w+.24,{colour:"fff3dc",kind:"lamp",skip:"t"});}
    // 石柱和牌。
    const A=at([-27.6,-219],[-9.1,-198.4]);A.box(.2,1.3,0,5.1,-1.3,-.04,{...GRAN,skip:""});A.box(20.7,23.3,0,5.1,-1.6,0,{...GRAN,skip:""});A.sign(21,23,1.9,4.6,{w:.01,deep:.05,ground:"8f8b84",lines:[["Hotel ICON",.5,.64,.17,"#f0dc92",{latin:true,weight:600,fit:.88}],["唯港薈",.5,.84,.13,"#f0dc92"]]});
    A.box(23.6,27.3,.02,.45,.15,.95,{...GRAN,skip:"b"});for(let u=23.7;u<27;u+=.9)A.leaves(u,u+.9,.42,.5,{high:.9,wide:.7,n:22,size:2.2});
    const B=at([-13.4,-231.8],[-27.6,-219]);B.sign(15,18,15.4,16.1,{ground:null,w:.02,deep:.08,lines:[["Hotel ICON",.5,.5,.8,"#8f8258",{latin:true,weight:600,fit:1}]]});B.box(-.05,B.L+.05,5.1,5.6,0,.12,{colour:"c5cbca",kind:"panel",dirt:.2,skip:"b"});}
}};
