// Close-up architectural fittings, Route 3 motorway markings/parapets/lighting/verified 2026 gantries,
// interlocking smooth-shaded granite riprap & tall dense 2026 coastal forests on OSM-aligned islands/headlands,
// vast horizon-blended Rambler Channel water & serene nighttime reflections for Ting Kau Bridge.
// Loaded on demand for mapExterior and viewer only (never downloaded for distant map).
window.buildTingKauDetails=kit=>{
  const {
    T,hk,detail,onMap,spec,deckY,stayRecords,longClampRecords,surfApi,
    tkEndEx,tyEndEx,
    deck,cables,piers,shores,water,lights,traffic,
    m,v,pi,tau,mix,clamp,cylGeo,box,beam,face,inst,addMesh
  }=kit;

  const rng=hk.rng(19980505);
  const mD=surfApi.makeDetailMaterials();

  // ---- Verified HK Route 3 Directional Gantry & VMS Sign Builder (STRICT ZERO UNVERIFIED TEXT!) ----
  // Every string rendered here is transcribed verbatim from 2026-11-23 photographs of Ting Kau Bridge
  // (File:HK TWD ... Ting Kau Bridge ... November 2026 N13P 04.jpg, N13P 07.jpg & N13P 12.jpg).
  function makeSignMat(kind,w,h){
    const W=1024,H=Math.max(192,Math.round(1024*h/w));
    const tex=hk.canvas(W,H,(g,cw,ch)=>{
      if(kind==="vms"){
        // Ref: 2026-11-23 N13P 04.jpg — matte black LED matrix board with subtle pixel mesh,
        // left & right glowing red-ring 80 speed signs (numeric, verified 02.jpg) & dark center panel (no temporary text!)
        g.fillStyle="#121619";g.fillRect(0,0,cw,ch);
        g.strokeStyle="#394248";g.lineWidth=10;g.strokeRect(8,8,cw-16,ch-16);
        // Subtle LED dot-matrix texture & glazed reflection sheen
        g.fillStyle="rgba(255,255,255,0.025)";
        for(let y=22;y<ch-22;y+=10) for(let x=24;x<cw-24;x+=12) g.fillRect(x,y,3,3);
        const grad=g.createLinearGradient(0,0,cw*.6,ch);
        grad.addColorStop(0,"rgba(180,210,230,0.08)");grad.addColorStop(.45,"rgba(180,210,230,0.01)");grad.addColorStop(1,"rgba(0,0,0,0)");
        g.fillStyle=grad;g.fillRect(14,14,cw-28,ch-28);
        // Left & right illuminated red-ring 80 speed-limit signals (drawn as crisp geometric strokes matching 02.jpg!)
        const drawSpeed80=(cx,cy,r)=>{
          g.save();g.translate(cx,cy);
          g.fillStyle="#0b0d0e";g.beginPath();g.arc(0,0,r*1.08,0,tau);g.fill();
          g.strokeStyle="#e53425";g.lineWidth=r*.24;g.beginPath();g.arc(0,0,r*.84,0,tau);g.stroke();
          // Crisp 7-segment amber LED "80" (pure geometry, verified verbatim from 02.jpg!)
          const drawSeg=(ox,oy,sw,sh)=>{g.fillStyle="#ffbb38";g.fillRect(ox-sw*.5,oy-sh*.5,sw,sh);};
          const dW=r*.42,dH=r*.78,tk=r*.13;
          // Digit '8' at left (-r*.28)
          const lx=-r*.28;
          drawSeg(lx,-dH*.44,dW*.86,tk);drawSeg(lx,0,dW*.86,tk);drawSeg(lx,dH*.44,dW*.86,tk);
          drawSeg(lx-dW*.42,-dH*.22,tk,dH*.42);drawSeg(lx+dW*.42,-dH*.22,tk,dH*.42);
          drawSeg(lx-dW*.42,dH*.22,tk,dH*.42);drawSeg(lx+dW*.42,dH*.22,tk,dH*.42);
          // Digit '0' at right (+r*.28)
          const rx=r*.28;
          drawSeg(rx,-dH*.44,dW*.86,tk);drawSeg(rx,dH*.44,dW*.86,tk);
          drawSeg(rx-dW*.42,0,tk,dH*.86);drawSeg(rx+dW*.42,0,tk,dH*.86);
          g.restore();
        };
        const r80=ch*.34;
        drawSpeed80(cw*.095,ch*.50,r80);
        drawSpeed80(cw*.905,ch*.50,r80);
        // Subtle inner divider frame separating central LED matrix bay from the two speed displays
        g.strokeStyle="#2a3136";g.lineWidth=4;
        g.strokeRect(cw*.18,18,cw*.64,ch-36);
        return;
      }

      // Highway green enamel panel with crisp white border
      g.fillStyle="#115c45";g.fillRect(0,0,cw,ch);
      const sr=hk.rng(kind==="single"?41:83);
      for(let i=0;i<600;i++){
        g.fillStyle=sr()<.5?"rgba(255,255,255,0.025)":"rgba(0,0,0,0.04)";
        g.fillRect(sr()*cw,sr()*ch,4+sr()*28,2+sr()*8);
      }
      g.strokeStyle="#e7ece8";g.lineWidth=10;
      g.strokeRect(10,10,cw-20,ch-20);

      const shield=(cx,cy,r,num)=>{
        g.save();g.translate(cx,cy);
        g.fillStyle="#e2b426";
        g.beginPath();
        g.moveTo(-r*.82,-r*.78);g.lineTo(r*.82,-r*.78);g.lineTo(r*.88,r*.05);
        g.quadraticCurveTo(r*.55,r*.78,0,r*.92);
        g.quadraticCurveTo(-r*.55,r*.78,-r*.88,r*.05);
        g.closePath();g.fill();
        g.fillStyle="#161b18";g.textAlign="center";g.textBaseline="middle";
        g.font=`700 ${Math.round(r*1.15)}px Arial, sans-serif`;
        g.fillText(num,0,r*.02);
        g.restore();
      };
      const exitBox=(x,y,bw,bh)=>{
        g.fillStyle="#181c1a";g.fillRect(x,y,bw,bh);
        g.strokeStyle="#e7ece8";g.lineWidth=5;g.strokeRect(x,y,bw,bh);
        g.fillStyle="#edf2ee";g.textAlign="center";g.textBaseline="middle";
        g.font=`700 ${Math.round(bh*.28)}px Arial, sans-serif`;
        g.fillText("EXIT",x+bw*.34,y+bh*.30);
        g.font=`700 ${Math.round(bh*.38)}px "PingFang TC", "Noto Sans TC", sans-serif`;
        g.fillText("出",x+bw*.34,y+bh*.70);
        g.font=`700 ${Math.round(bh*.68)}px Arial, sans-serif`;
        g.fillText("6",x+bw*.74,y+bh*.52);
      };
      const diagArrow=(cx,cy,s)=>{
        g.save();g.translate(cx,cy);g.rotate(-pi*.25);
        g.fillStyle="#edf2ee";
        g.beginPath();
        g.moveTo(0,-s*.58);g.lineTo(s*.40,-s*.08);g.lineTo(s*.16,-s*.08);
        g.lineTo(s*.16,s*.55);g.lineTo(-s*.16,s*.55);g.lineTo(-s*.16,-s*.08);
        g.lineTo(-s*.40,-s*.08);g.closePath();g.fill();
        g.restore();
      };
      const downArrow=(cx,cy,s)=>{
        g.save();g.translate(cx,cy);
        g.fillStyle="#edf2ee";
        g.beginPath();
        g.moveTo(-s*.18,-s*.45);g.lineTo(s*.18,-s*.45);g.lineTo(s*.18,s*.02);
        g.lineTo(s*.46,s*.02);g.lineTo(0,s*.52);g.lineTo(-s*.46,s*.02);
        g.lineTo(-s*.18,s*.02);g.closePath();g.fill();
        g.restore();
      };

      if(kind==="single"){
        // Verbatim from 2026-11-23 N13P 07.jpg (03.jpg — mid-bridge northbound gantry):
        // [EXIT 出 6]  ↖  Sham Tseng & Tuen Mun [9]  /  ½km 深井及屯門
        exitBox(28,ch*.34,cw*.115,ch*.48);
        diagArrow(cw*.225,ch*.34,ch*.34);
        g.fillStyle="#edf2ee";g.textAlign="left";g.textBaseline="middle";
        g.font=`600 ${Math.round(ch*.22)}px Arial, sans-serif`;
        g.fillText("Sham Tseng & Tuen Mun",cw*.31,ch*.30);
        shield(cw*.885,ch*.30,ch*.16,"9");
        g.font=`700 ${Math.round(ch*.26)}px Arial, sans-serif`;
        g.fillText("½km",cw*.185,ch*.72);
        g.font=`650 ${Math.round(ch*.32)}px "PingFang TC", "Noto Sans TC", sans-serif`;
        g.fillText("深井及屯門",cw*.32,ch*.70);
      }else{
        // Verbatim from 2026-11-23 N13P 12.jpg (05.jpg — Ting Kau approach northbound dual-panel gantry):
        const split=ch*.42;
        g.fillStyle="#e7ece8";g.fillRect(10,split-5,cw-20,10);
        exitBox(28,split*.34,cw*.115,split*.56);
        diagArrow(cw*.255,split*.46,split*.50);
        g.fillStyle="#edf2ee";g.textAlign="left";g.textBaseline="middle";
        g.font=`600 ${Math.round(split*.23)}px Arial, sans-serif`;
        g.fillText("Sham Tseng & Tuen Mun",cw*.32,split*.30);
        shield(cw*.86,split*.30,split*.17,"9");
        g.font=`650 ${Math.round(split*.33)}px "PingFang TC", "Noto Sans TC", sans-serif`;
        g.fillText("深井及屯門",cw*.32,split*.69);

        const loH=ch-split;
        g.textAlign="center";
        g.font=`600 ${Math.round(loH*.17)}px Arial, sans-serif`;
        g.fillText("Yuen Long & Lok Ma Chau",cw*.42,split+loH*.22);
        g.font=`650 ${Math.round(loH*.25)}px "PingFang TC", "Noto Sans TC", sans-serif`;
        g.fillText("元朗及落馬洲",cw*.42,split+loH*.50);
        // White tunnel portal symbol right of text (visible in 05.jpg!)
        const tx=cw*.77,ty=split+loH*.36,ts=loH*.20;
        g.fillStyle="#edf2ee";g.fillRect(tx-ts,ty-ts*.85,ts*2,ts*1.7);
        g.fillStyle="#115c45";
        g.beginPath();g.arc(tx,ty-ts*.08,ts*.62,pi,0);g.lineTo(tx+ts*.62,ty+ts*.72);g.lineTo(tx-ts*.62,ty+ts*.72);g.closePath();g.fill();
        for(const [ax,sx] of [[.19,.28],[.49,.58],[.79,.88]]){
          downArrow(cw*ax,split+loH*.80,loH*.22);
          shield(cw*sx,split+loH*.80,loH*.11,"3");
        }
      }
    });
    tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
    return new T.MeshStandardMaterial({
      map:tex,
      roughness:kind==="vms"?.28:.55,
      metalness:kind==="vms"?.18:.06,
      emissive:kind==="vms"?"#ffffff":"#000000",
      emissiveMap:kind==="vms"?tex:null,
      emissiveIntensity:kind==="vms"?.45:0,
      polygonOffset:true,polygonOffsetFactor:-2
    });
  }

  // ---- 1. Stay-Cable White Hydraulic Damper Sleeves, Collars & Longitudinal Catenary Spacer Clamps ----
  const damperGeo=new T.CylinderGeometry(1,1,1,8);
  for(const st of stayRecords){
    const dirVec=st.p0.clone().sub(st.p1).normalize();
    const bootTop=st.p1.clone().addScaledVector(dirVec,st.isLong?5.2:3.3);
    const collarTop=st.p1.clone().addScaledVector(dirVec,1.1);
    beam(cables,mD.damperWhite,st.p1,bootTop,st.isLong?.24:.175,st.isLong?.24:.175,damperGeo);
    beam(cables,mD.collarGrey,st.p1,collarTop,st.isLong?.32:.24,st.isLong?.32:.24,damperGeo);
  }
  // Periodic galvanized steel damper spacer clamps (~32 m spacing) uniting each tight twin longitudinal cable pair (ref: 13.jpg!)
  for(const [pa,pb] of longClampRecords){
    beam(cables,mD.collarGrey,pa,pb,.065,.065,cylGeo);
    box(cables,mD.collarGrey,pa.x,pa.y,pa.z,.24,.24,.24);
    box(cables,mD.collarGrey,pb.x,pb.y,pb.z,.24,.24,.24);
  }

  // ---- 2. Bridge Deck Markings, Parapets, Girder Stiffeners, White Rainwater Pipes & Tower Fittings ----
  // Ref: 2026-11-23 N13P 01/04/07/10/12, 201811.jpg & 2007 Ting Kau Bridge 3.jpg (16.jpg)!
  const stepRail=18.0;
  for(let x=tkEndEx;x<tyEndEx-.5;x+=stepRail){
    const xb=Math.min(x+stepRail,tyEndEx),ya=deckY(x),yb=deckY(xb);
    const onMain=x>=spec.tkEnd-.1&&xb<=spec.tyEnd+.1;
    const isApproachZone=x<-430||x>430;
    for(const s of [-1,1]){
      // 2a. Route 3 Road Markings (matching 04.jpg, 13.jpg & 02.jpg!):
      // Single continuous solid white edge lines along inner verge (3.62), hard-shoulder divider (16.30) & outer verge (19.30)
      for(const lz of [3.62,16.30,19.30]){
        face(deck,mD.stripe,[
          v(x,ya+.034,s*(lz-.085)),v(xb,yb+.034,s*(lz-.085)),
          v(xb,yb+.034,s*(lz+.085)),v(x,ya+.034,s*(lz+.085))
        ],null,s>0);
      }
      // Two 3-lane dashed white lane dividers (7.85 & 12.08 m): 2.2 m dash / 6.8 m gap
      for(const lz of [7.85,12.08]){
        for(const off of [0.5,9.5]){
          const x0=x+off,x1=Math.min(x0+2.2,xb);
          if(x1<=x0+.2) continue;
          face(deck,mD.stripe,[
            v(x0,deckY(x0)+.034,s*(lz-.08)),v(x1,deckY(x1)+.034,s*(lz-.08)),
            v(x1,deckY(x1)+.034,s*(lz+.08)),v(x0,deckY(x0)+.034,s*(lz+.08))
          ],null,s>0);
        }
      }
      // Short square rumble-shoulder dashes ONLY at approach/exit merge zones (x < -430 or x > +430),
      // keeping the entire main-span left hard shoulder a crisp single continuous white solid line (ref: 04.jpg & 13.jpg!)
      if(isApproachZone){
        for(let rx=x+0.4;rx<xb-.6;rx+=2.25){
          const rx1=Math.min(rx+0.68,xb);
          face(deck,mD.stripe,[
            v(rx,deckY(rx)+.034,s*16.48),v(rx1,deckY(rx1)+.034,s*16.48),
            v(rx1,deckY(rx1)+.034,s*16.72),v(rx,deckY(rx)+.034,s*16.72)
          ],null,s>0);
        }
      }

      if(!onMain) continue;

      // 2b. Raised concrete verge kerbs (0.16 m tall) along both inner & outer deck edges
      for(const kz of [3.26,19.64]){
        beam(deck,m.verge,v(x,ya+.09,s*kz),v(xb,yb+.09,s*kz),.18,.20);
      }

      // 2c. Teal-green perforated steel central air-gap maintenance walkway grating (ref: 04.jpg & 13.jpg!)
      face(deck,mD.tealTrim,[
        v(x,ya-.22,s*2.02),v(xb,yb-.22,s*2.02),
        v(xb,yb-.22,s*2.62),v(x,ya-.22,s*2.62)
      ],null,s>0);
      beam(deck,mD.tealTrim,v(x,ya-.26,s*2.04),v(xb,yb-.26,s*2.04),.14,.10);

      // 2d. Signature Ting Kau White Stanchion Posts & 4-Wire Galvanized Tension Crash Barriers (ref: 04.jpg!)
      for(const rz of [2.76,20.14]){
        for(const h of [.32,.56,.80,1.04]){
          beam(deck,mD.cableWire,v(x,ya+h,s*rz),v(xb,yb+h,s*rz),.036,.036);
        }
        for(let px=x;px<xb-.1;px+=3.6){
          const py=deckY(px);
          box(deck,mD.postWhite,px,py+.62,s*rz,.36,1.18,.24);
          box(deck,mD.collarGrey,px,py+.05,s*rz,.44,.08,.34);
          if(px+1.8<xb-.1){
            const my=deckY(px+1.8);
            box(deck,mD.collarGrey,px+1.8,my+.58,s*rz,.05,1.08,.07);
          }
        }
      }

      // 2e. Under-deck transverse steel floor-beam ribs every 4.5 m + rhythmic 3D outer yellow girder vertical stiffeners (ref: 16.jpg!)
      for(let bx=x+2.25;bx<xb;bx+=4.5){
        const by=deckY(bx);
        box(deck,m.tealSoffit,bx,by-1.48,s*11.45,.26,.68,17.2);
        box(deck,m.yellowSteel,bx,by-.92,s*20.46,.14,1.46,.14);
      }
    }
  }

  // Transverse steel finger expansion joints at bridge ends & tower crossings
  for(const ex of [spec.tkEnd+1.2,spec.tkTower-7.2,spec.tkTower+7.2,spec.mainTower-7.5,spec.mainTower+7.5,spec.tyTower-7.2,spec.tyTower+7.2,spec.tyEnd-1.2]){
    const ey=deckY(ex)+.036;
    for(const s of [-1,1]) box(deck,mD.expJoint,ex,ey,s*11.45,.42,.025,16.4);
  }

  // Tower-zone tall white anti-climb vertical-picket security barriers, prominent WHITE elbow rainwater downpipes
  // & hoppers beneath cross-struts, 4-sided +42 mPD inspection railings & recessed steel tower access doors (ref: 02.jpg & 16.jpg!)
  const hopperGeo=new T.CylinderGeometry(.42,.22,1.15,8);
  for(const t of spec.towers){
    // Tall 2.25 m dense white anti-climb fence flanking central barrier beside each tower (ref: 02.jpg right foreground!)
    for(let dx=-46;dx<=46;dx+=3.6){
      const x=t.x+dx,y=deckY(x);
      for(const s of [-1,1]){
        box(deck,mD.postWhite,x,y+1.16,s*2.82,3.5,.09,.07);
        box(deck,mD.postWhite,x,y+2.22,s*2.82,3.5,.09,.07);
        box(deck,mD.postWhite,x,y+1.28,s*2.82,.13,2.08,.13);
        for(const px of [-1.2,-0.4,0.4,1.2]) box(deck,mD.postWhite,x+px,y+1.68,s*2.82,.042,1.06,.042);
      }
    }

    // Prominent WHITE horizontal collector pipes (with pipe hangers), 90° elbows, conical catch hoppers & vertical downpipes
    // hugging both +/-X flanks of every tower immediately below the 49 m white cross-strut (ref: 16.jpg!)
    const ySoffit=deckY(t.x)-spec.deckDepth;
    const txPipe=t.isMain?5.95:5.45;
    for(const sz of [-1,1]){
      // Horizontal white collector header running along underside of white cross-strut (z = 2.6..14.8 m)
      beam(deck,mD.pipeWhite,v(t.x,ySoffit-2.72,sz*2.6),v(t.x,ySoffit-2.72,sz*15.2),.24,.24,cylGeo);
      // Pipe hanger brackets clamping collector pipe to underside of cross-strut
      for(const hz of [4.8,8.2,11.6,14.6]){
        box(deck,mD.pipeWhite,t.x,ySoffit-2.38,sz*hz,.14,.62,.14);
      }
      // Elbow pipes curving inward onto +/-X tower flanks, conical catch hoppers & vertical downpipes to +42 mPD ledge!
      for(const sx of [-1,1]){
        const zWall=sz*(t.isMain?2.62:2.48);
        beam(deck,mD.pipeWhite,v(t.x+sx*.9,ySoffit-2.72,sz*2.9),v(t.x+sx*txPipe,ySoffit-2.72,zWall),.22,.22,cylGeo);
        // Elbow bend knuckle & conical white funnel hopper right below cross-strut (distinctive in 16.jpg!)
        box(deck,mD.pipeWhite,t.x+sx*txPipe,ySoffit-2.95,zWall,.52,.65,.52);
        inst(deck,mD.pipeWhite,hopperGeo,v(t.x+sx*txPipe,ySoffit-4.4,zWall),v(1,1,1));
        beam(deck,mD.pipeWhite,v(t.x+sx*txPipe,ySoffit-4.8,zWall),v(t.x+sx*(txPipe+.25),t.anchorY+.8,zWall),.20,.20,cylGeo);
      }
    }

    // 4-sided slender metal inspection safety handrail around the +42 mPD diagonal-strut landing ledge (ref: 16.jpg bottom!)
    const lx=t.isMain?6.62:6.06,lz=t.isMain?3.18:3.00;
    for(const sz of [-1,1]){
      beam(deck,m.rail,v(t.x-lx,t.anchorY+1.06,sz*lz),v(t.x+lx,t.anchorY+1.06,sz*lz),.045,.045);
      beam(deck,m.rail,v(t.x-lx,t.anchorY+.56,sz*lz),v(t.x+lx,t.anchorY+.56,sz*lz),.032,.032);
      for(let sx=-lx+.4;sx<=lx-.2;sx+=2.2) box(deck,m.rail,t.x+sx,t.anchorY+.54,sz*lz,.048,1.06,.048);
    }
    for(const sx of [-1,1]){
      beam(deck,m.rail,v(t.x+sx*lx,t.anchorY+1.06,-lz),v(t.x+sx*lx,t.anchorY+1.06,lz),.045,.045);
      beam(deck,m.rail,v(t.x+sx*lx,t.anchorY+.56,-lz),v(t.x+sx*lx,t.anchorY+.56,lz),.032,.032);
      for(const sz of [-lz,0,lz]) box(deck,m.rail,t.x+sx*lx,t.anchorY+.54,sz,.048,1.06,.048);
      // Recessed dark-grey steel maintenance access doors on tower +/-X base plinth & +42 mPD ledge (ref: 16.jpg!)
      const bxD=t.isMain?7.20:6.60,lxD=t.isMain?6.16:5.60;
      box(deck,mD.doorSteel,t.x+sx*bxD,6.25,0,.18,2.45,1.28);
      box(deck,mD.doorSteel,t.x+sx*lxD,43.85,0,.18,2.25,1.15);
    }
  }

  // ---- 3. Inner-Edge Slender Tapered Upward-Tilted Lighting Columns (Ref: 03.jpg, 04.jpg, 13.jpg!) ----
  // Shorter 2.3 m cantilever arm tilted upward ~7° with slender tapered light-grey galvanized column & compact flat LED head!
  const taperedPoleGeo=new T.CylinderGeometry(.055,.10,1,8);
  const lampXs=[];
  for(let x=spec.tkEnd+24;x<=spec.tyEnd-24;x+=36){
    if(spec.towers.some(t=>Math.abs(x-t.x)<15)) continue;
    lampXs.push(x);
    const y=deckY(x);
    for(const s of [-1,1]){
      const z0=s*2.94,zOut=s*5.25;
      box(deck,mD.collarGrey,x,y+.14,z0,.36,.26,.36);
      beam(deck,mD.lampPole,v(x,y+.24,z0),v(x,y+10.68,z0),1,1,taperedPoleGeo);
      // Shorter upward-tilted (+7°) galvanized bracket arm & compact flat LED head
      beam(deck,mD.lampPole,v(x,y+10.58,z0),v(x,y+10.92,zOut),.046,.046,cylGeo);
      box(deck,mD.lampPole,x,y+10.96,zOut,.28,.08,.64);
      box(deck,mD.lampHead,x,y+10.90,zOut,.22,.035,.52);
    }
  }
  // Double-arm central median highway lamps on open Tsing Yi approach (+602, +636 m, matching 12.jpg!)
  for(const ax of [spec.tyEnd+14,spec.tyEnd+46]){
    if(ax>tyEndEx-4) continue;
    const ay=deckY(ax);
    beam(deck,mD.lampPole,v(ax,ay+1.0,0),v(ax,ay+11.2,0),1,1,taperedPoleGeo);
    for(const s of [-1,1]){
      beam(deck,mD.lampPole,v(ax,ay+11.08,0),v(ax,ay+11.38,s*2.35),.045,.045,cylGeo);
      box(deck,mD.lampPole,ax,ay+11.42,s*2.35,.28,.08,.62);
      box(deck,mD.lampHead,ax,ay+11.36,s*2.35,.22,.035,.50);
    }
  }

  // ---- 4. Verified 2026 Route 3 Overhead Portal Gantries, Southbound Back Trusses & Lane Signals ----
  // Ref: 02.jpg (Tsing Yi VMS + 80 rings), 03.jpg (single green Exit 6 + ½km + lightbox + SB back truss),
  // 05.jpg (dual green + 4 bottom floodlights + strobe box + green arrows + SB back truss).
  const singleSignMat=makeSignMat("single",9.4,2.05);
  const dualSignMat=makeSignMat("dual",9.8,4.05);
  const vmsSignMat=makeSignMat("vms",10.4,2.15);
  const gantrySpecs=[
    {x:-362, nbSign:"dual",   sbSign:"backTrussDual"}, // 05.jpg location approaching Ting Kau exit
    {x:42,   nbSign:"single", sbSign:"backTrussTall"}, // 03.jpg location between Central & Tsing Yi towers
    {x:428,  nbSign:"vms",    sbSign:"backTrussMed"}   // 02.jpg location near Tsing Yi Tower
  ];
  for(const gt of gantrySpecs){
    const y=deckY(gt.x);
    for(const s of [-1,1]){
      // Galvanized grey steel portal legs & deep horizontal box beam
      beam(deck,mD.gantry,v(gt.x,y,s*2.94),v(gt.x,y+7.6,s*2.94),.34,.34);
      beam(deck,mD.gantry,v(gt.x,y,s*19.96),v(gt.x,y+7.6,s*19.96),.34,.34);
      box(deck,mD.gantry,gt.x,y+6.85,s*11.45,.72,1.05,17.5);
      // Top maintenance walkway handrails on portal beam
      for(const hx of [-.34,.34]){
        beam(deck,m.rail,v(gt.x+hx,y+8.15,s*3.2),v(gt.x+hx,y+8.15,s*19.7),.04,.04);
        for(let gz=4.0;gz<=19.0;gz+=2.5) box(deck,m.rail,gt.x+hx,y+7.75,s*gz,.04,.82,.04);
      }
      // 3 dark rectangular overhead lane-control signal housings with crisp green downward arrow (↓) LEDs!
      const faceDir=s>0?1:-1;
      for(const lz of [6.0,10.2,14.4]){
        box(deck,mD.matrixBox,gt.x+faceDir*.38,y+6.85,s*lz,.18,.82,1.35);
        // Clean green downward arrow (vertical shaft + tapered arrowhead pointing down, ref: 02/03/05.jpg!)
        box(deck,mD.matrixGreen,gt.x+faceDir*.48,y+6.95,s*lz,.03,.24,.08);
        box(deck,mD.matrixGreen,gt.x+faceDir*.48,y+6.78,s*lz,.03,.08,.30);
        box(deck,mD.matrixGreen,gt.x+faceDir*.48,y+6.71,s*lz,.03,.07,.18);
        box(deck,mD.matrixGreen,gt.x+faceDir*.48,y+6.65,s*lz,.03,.06,.08);
      }
      const mode=s>0?gt.nbSign:gt.sbSign;
      if(mode==="single"){
        const bw=9.4,bh=2.05,cy=y+8.48;
        box(deck,mD.gantry,gt.x,cy,s*11.95,.26,bh+.12,bw+.12);
        const board=new T.Mesh(new T.PlaneGeometry(bw,bh),singleSignMat);
        board.position.set(gt.x+faceDir*.15,cy,s*11.95);
        board.rotation.y=faceDir>0?pi/2:-pi/2;
        deck.add(board);
        // Right-side square grey signal lightbox beside green board (on +Z heading -X, right = smaller Z -> s*6.35! ref: 03.jpg!)
        box(deck,mD.gantry,gt.x+faceDir*.05,cy,s*6.35,.36,1.72,1.25);
        box(deck,mD.matrixBox,gt.x+faceDir*.24,cy,s*6.35,.06,1.35,.92);
      }else if(mode==="dual"){
        const bw=9.8,bh=4.05,cy=y+9.50;
        box(deck,mD.gantry,gt.x,cy,s*11.45,.26,bh+.12,bw+.12);
        const board=new T.Mesh(new T.PlaneGeometry(bw,bh),dualSignMat);
        board.position.set(gt.x+faceDir*.15,cy,s*11.45);
        board.rotation.y=faceDir>0?pi/2:-pi/2;
        deck.add(board);
        // 4 bottom sign floodlights on short forward brackets along bottom lip of lower green board (ref: 05.jpg!)
        for(const fz of [7.6,10.2,12.7,15.3]){
          box(deck,mD.gantry,gt.x+faceDir*.55,y+7.45,s*fz,.82,.06,.08);
          box(deck,mD.matrixBox,gt.x+faceDir*.92,y+7.55,s*fz,.28,.24,.44);
        }
        // Black twin-lamp amber strobe box on the RIGHT between upper & lower boards (smaller Z = s*8.65! ref: 05.jpg!)
        box(deck,mD.matrixBox,gt.x+faceDir*.24,y+9.88,s*8.65,.22,.62,1.32);
      }else if(mode==="vms"){
        // Tsing Yi VMS cabinet with red-ring 80 speed signs on left & right (ref: 02.jpg!)
        const bw=10.4,bh=2.15,cy=y+8.48;
        box(deck,mD.matrixBox,gt.x+faceDir*.05,cy,s*11.45,.52,bh+.16,bw+.16);
        const board=new T.Mesh(new T.PlaneGeometry(bw,bh),vmsSignMat);
        board.position.set(gt.x+faceDir*.33,cy,s*11.45);
        board.rotation.y=faceDir>0?pi/2:-pi/2;
        deck.add(board);
      }else{
        // Southbound (-Z) blank structural back-face sign panels & steel lattice truss bracing (ref: 03.jpg & 05.jpg!)
        // Facing away from northbound camera -> realistic intricate grey aluminum backs & vertical steel channels (ZERO invented text!)
        const bh=mode==="backTrussTall"?3.6:(mode==="backTrussDual"?3.8:2.2);
        const bw=9.8,cy=y+7.4+bh*.5;
        box(deck,mD.gantry,gt.x-faceDir*.12,cy,s*11.45,.14,bh,bw);
        // Horizontal back purlins & vertical steel support posts visible from northbound lanes (03.jpg!)
        for(const hy of [-bh*.36,0,bh*.36]){
          box(deck,mD.collarGrey,gt.x+faceDir*.12,cy+hy,s*11.45,.16,.14,bw+.2);
        }
        for(let vz=7.2;vz<=15.8;vz+=2.15){
          box(deck,mD.collarGrey,gt.x+faceDir*.16,cy-.2,s*vz,.18,bh+.5,.14);
        }
      }
    }
  }

  // ---- 5. Welded Smooth-Shaded Interlocking Granite Riprap, OSM-Aligned Central Island & Tall 2026 Coastal Forests ----
  // TRUE welded indexed geometry (SphereGeometry(1, 10, 7) welded across poles/seam -> 120 tris, 100% shared vertex normals!)
  // displaced by smooth multi-harmonic 3D rock noise so boulders have ZERO flat-shaded hard polygon facets at 3 m!
  function makeBoulderGeo(seed){
    const r=hk.rng(seed);
    const p1=r()*tau,p2=r()*tau,p3=r()*tau,p4=r()*tau;
    const raw=new T.SphereGeometry(1,10,7);
    const rawPos=raw.attributes.position,rawIdx=raw.index;
    const uniq=[],vertMap=new Map(),newIdx=[];
    const lookup=i=>{
      const x=rawPos.getX(i),y=rawPos.getY(i),z=rawPos.getZ(i);
      const key=`${Math.round(x*1000)},${Math.round(y*1000)},${Math.round(z*1000)}`;
      if(!vertMap.has(key)){
        // Continuous 3D spherical-harmonic organic granite displacement (identical across UV seam -> 100% smooth normals!)
        const h1=0.14*Math.sin(x*2.6+p1)*Math.cos(z*2.4+p2);
        const h2=0.10*Math.cos(y*3.2+x*2.1+p3);
        const h3=0.07*Math.sin((x-z)*4.1+y*2.8+p4);
        const s=0.92+h1+h2+h3;
        const yScale=y<0?(0.48+0.10*Math.cos(x*2+p2)):(0.72+0.14*Math.sin(z*2.5+p3));
        vertMap.set(key,uniq.length/3);
        uniq.push(x*s,y*yScale,z*s);
      }
      return vertMap.get(key);
    };
    for(let i=0;i<rawIdx.count;i+=3){
      const a=lookup(rawIdx.getX(i)),b=lookup(rawIdx.getX(i+1)),c=lookup(rawIdx.getX(i+2));
      if(a!==b&&b!==c&&c!==a) newIdx.push(a,b,c);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(uniq,3));
    g.setIndex(newIdx);
    g.computeVertexNormals();
    raw.dispose();
    return g;
  }
  const boulderGeos=[makeBoulderGeo(101),makeBoulderGeo(202),makeBoulderGeo(303)];
  function placeBoulder(x,y,z,sx,sy,sz){
    const bg=boulderGeos[Math.floor(rng()*boulderGeos.length)];
    const q=new T.Quaternion().setFromEuler(new T.Euler((rng()-.5)*.22,rng()*tau,(rng()-.5)*.22));
    // Seat boulder solidly INTO the granite cobble bed so zero floating gaps ever show at 1.6 m eye height!
    const safeSy=Math.min(sy,1.35);
    const safeY=Math.max(y-safeSy*.26,safeSy*.48-.54);
    inst(shores,mD.riprap,bg,v(x,safeY,z),v(sx,safeSy,sz),q);
  }

  // Official HK_PROPS.garden & HK_PROPS.tree coastal Hong Kong broadleaf woodland builder (ZERO stiff grass spikes!)
  const flora=window.HK_PROPS.garden({group:shores,seed:"ting-kau-shores"});
  const P=window.HK_PROPS;
  function plantCoastalTree(x,y,z,h,idx,allowPine=false){
    const roll=rng();
    // On mapExterior, strictly cap crown tops below 18.0 m so terrain stays 0 / 0!
    const th=onMap?Math.min(h,Math.max(4.8,17.6-y)):h;
    if(allowPine&&roll<.10){
      flora.hoopPine(x,y,z,th*1.00,{spread:th*.45,seed:idx+11});
    }else if(roll<.64){
      // Deep dark-green glossy Hong Kong subtropical broadleaf ("big": 0.95 m leaves, per: 6 -> dense & lean!)
      flora.broadleaf(x,y,z,th,{kind:"big",spread:th*1.16,base:.20,stems:1,seed:idx+37});
    }else if(roll<.88){
      // Feathery subtropical hillside canopy ("feather": pinnate compound leaves, per: 5 -> lush & lean!)
      flora.broadleaf(x,y,z,th,{kind:"feather",spread:th*1.16,base:.22,stems:1,seed:idx+23});
    }else{
      flora.broadleaf(x,y,z,th,{kind:"slim",spread:th*1.04,base:.22,stems:1,seed:idx+53});
    }
  }
  function plantCoastalShrub(x,y,z,h,idx){
    const th=onMap?Math.min(h,Math.max(2.0,17.4-y)):h;
    // Dense broad-leaved dark coastal scrub undergrowth (zero spiky grass blades, super lean triangle count!)
    flora.clump(x,y,z,idx%3===0?"box":"big",th,{count:6,wide:1.38,tint:[.62,.74,.60],seed:idx+401});
  }

  // ---- 5a. Central Tower Reclaimed Ship-Impact Protection Island (x = -13.5 m, EXACT OSM way 157175881 stadium footprint!) ----
  // Elongated, flattened rounded-stadium superellipse (p=3.8, rx=46.0, rz=59.5, crest y=3.55 m) covering 100.0% of OSM
  // way 157175881 with +3 m riprap margin at every corner (ZERO #182f3a square corners on map-close.png!).
  {
    const cx=spec.mainTower;
    const seRad=(a,rx,rz)=>{
      const p=3.8;
      const ca=Math.abs(Math.cos(a)),sa=Math.abs(Math.sin(a));
      const r=Math.pow(Math.pow(ca,p)+Math.pow(sa,p),-1/p);
      const lobe=1.0+0.02*Math.sin(a*3+0.4);
      return [Math.cos(a)*rx*r*lobe,Math.sin(a)*rz*r*lobe];
    };
    const islandY=t=>t<=.72?3.55:mix(3.52,-0.48,Math.pow(clamp((t-.72)/.28,0,1),1.08));
    const rings=7,segs=44,grid=[];
    for(let ir=0;ir<=rings;ir++){
      const t=ir/rings;
      const row=[];
      for(let is=0;is<segs;is++){
        const a=is/segs*tau;
        const [dx,dz]=seRad(a,46.0,59.5);
        const x=cx+dx*t,z=dz*t;
        let y;
        if(t<=.72){
          const rFlat=clamp((t-.26)/.46,0,1);
          y=3.68-rFlat*.18+Math.sin(x*.12+z*.09)*.14*rFlat;
        }else{
          y=islandY(t)+Math.sin(a*11+ir*2)*.10*(1-clamp((t-.72)/.28,0,1));
        }
        row.push(v(x,y,z));
      }
      grid.push(row);
    }
    for(let ir=0;ir<rings;ir++){
      for(let is=0;is<segs;is++){
        const j=(is+1)%segs;
        const a=grid[ir][is],b=grid[ir][j],c=grid[ir+1][j],d=grid[ir+1][is];
        const paint=ir>=4?mD.rockSlope:mD.hillEarth;
        face(shores,paint,[a,b,c,d],null,false);
      }
    }

    // Concrete tower apron + pump/control room + detailed NE (-Z) concrete landing jetty matching OSM [-18.3..-3.3, -60.9]!
    box(shores,mD.jettyConc,cx,3.78,0,22.8,.28,19.2);
    box(shores,m.concretePier,cx+12.2,5.0,13.5,5.4,2.3,3.8);
    box(shores,m.concreteDark,cx+12.2,6.22,13.5,5.7,.22,4.1);
    // Detailed NE concrete landing jetty (x = -18.5 .. -3.2, z = -49 .. -61.8) with coping, stairs, rubber fenders & bollards!
    const jx=cx+2.6;
    box(shores,mD.jettyConc,jx,1.50,-55.8,14.8,3.2,12.2);
    box(shores,mD.jettyConc,jx,3.22,-55.5,15.2,.30,12.6);
    // Stepped landing stairs descending on outer west side of jetty
    for(let st=0;st<5;st++){
      box(shores,mD.jettyConc,jx-8.0,2.85-st*.52,-54.0-st*.95,1.4,.50,1.25);
    }
    // Black rubber dock fenders & galvanized mooring bollards along jetty face (ref: 08.jpg & 15.jpg!)
    for(let fx=-5.5;fx<=5.5;fx+=2.75){
      box(shores,mD.rubberBlack,jx+fx,1.75,-62.0,.42,1.65,.36);
    }
    for(const bxJ of [-5.8,0,5.8]){
      beam(shores,mD.collarGrey,v(jx+bxJ,3.35,-61.0),v(jx+bxJ,3.88,-61.0),.18,.18,cylGeo);
      beam(shores,mD.collarGrey,v(jx+bxJ,3.86,-61.0),v(jx+bxJ,3.96,-61.0),.24,.24,cylGeo);
    }
    // Galvanized marine safety railing & roadside inspection covers on concrete apron via official HK_PROPS.roadside
    const islandRoad=P.roadside({hk,group:shores,seed:"tk-island"});
    islandRoad.rail([[cx-10.5,-8.8],[cx+10.5,-8.8]],{y:3.92});
    islandRoad.rail([[cx-10.5,8.8],[cx+10.5,8.8]],{y:3.92});
    islandRoad.cover(cx-8.2,4.5,{y:3.92});
    islandRoad.cover(cx+8.2,-4.5,{y:3.92});
    islandRoad.grate(cx+7.6,6.2,{y:3.92});
    islandRoad.finish("tk_island_fittings");

    // 370+ tightly staggered interlocking smooth-shaded granite boulders blanketing ALL 5 slope tiers (ZERO bare soil gaps!)
    for(const [ringIdx,count,radScale,szMin,szSpan] of [
      [0,104,0.975,2.20,1.15],
      [1, 90,0.905,2.10,1.05],
      [2, 78,0.835,1.95,1.00],
      [3, 66,0.765,1.80,0.90],
      [4, 52,0.695,1.60,0.80]
    ]){
      for(let i=0;i<count;i++){
        const a=(i+(ringIdx%2)*.5+rng()*.35)/count*tau;
        const tB=clamp(radScale+(rng()-.5)*.032,0.67,0.99);
        const [dx,dz]=seRad(a,46.0*tB,59.5*tB);
        const bx=cx+dx,bz=dz;
        if(bz<-49.5&&Math.abs(bx-jx)<8.2) continue; // Keep concrete landing jetty clear
        const sz=szMin+rng()*szSpan;
        placeBoulder(bx,islandY(tB),bz,sz*(1.05+rng()*.32),sz*(.50+rng()*.20),sz*(1.00+rng()*.32));
      }
    }

    // Tall dense 7-12.5 m dark-green 2026 coastal forest & undergrowth hugging Central Tower (matching 07.jpg & 08.jpg!)
    const banyanIsl=P.tree({species:"banyan",height:10.6,spread:13.8,aerialRoots:.45,seed:1998},detail);
    banyanIsl.position.set(cx-12.5,3.52,23.5);
    shores.add(banyanIsl);

    const islandTrees=[
      [-18,16,9.2],[15,19,10.8],[5,27,11.4],[-6,31,10.2],[20,10,8.8],[19,28,8.6],
      [-21,28,8.4],[0,38,8.2],[-12,38,7.4],[11,36,7.8],
      [-18,-18,9.8],[15,-19,11.2],[-5,-28,10.8],[10,-32,9.6],[-19,-30,8.8],
      [21,-12,8.6],[-22,2,8.2],[22,-2,8.4],[2,-39,7.6],[-10,-38,7.4]
    ];
    islandTrees.forEach(([tx,tz,h],i)=>plantCoastalTree(cx+tx,3.48,tz,h,i+1,i===1||i===11));
    // Dense low rounded coastal broadleaf scrub filling right out to the inner granite boulder crest (ZERO bare mud ring!)
    for(let i=0;i<24;i++){
      const a=i/24*tau+rng()*.18;
      const [dx,dz]=seRad(a,46.0*.63,59.5*.63);
      if(dz<-44&&Math.abs(cx+dx-jx)<9) continue;
      plantCoastalShrub(cx+dx,3.46,dz,3.2+rng()*1.6,i+100);
    }
    const islandInnerShrubs=[[0,20,4.2],[-14,12,4.0],[14,8,3.8],[-14,-11,3.8],[14,-10,3.8],[0,-20,4.0]];
    islandInnerShrubs.forEach(([sx,sz,sh],i)=>plantCoastalShrub(cx+sx,3.46,sz,sh,i+160));
    hk.contact(shores,cx,3.94,0,20,14,.36);
  }

  // Helper: sculpted organic rocky coastal headland mesh (viewer full forested hillside; mapExterior low < 7.5 m -> terrain 0/0!)
  function buildHeadland(cx,zHalf,rxInland,rxSea,seaDir,maxH,towerFlat,cutting=null){
    const rings=onMap?4:11,segs=34,grid=[];
    const capH=onMap?Math.min(maxH,7.2):maxH;
    const evalY=(x,z)=>{
      const dx=x-cx,rx=(dx*seaDir>0)?rxSea:rxInland;
      const a=Math.atan2(z/zHalf,dx/rx),ca=Math.cos(a);
      const lobe=1.0+0.08*Math.sin(a*3+cx*.02)+0.05*Math.cos(a*2-cx*.01);
      const t=Math.hypot(dx/rx,z/zHalf)/lobe;
      if(t>=.98) return -0.48;
      const inlandBias=clamp(0.5-0.5*ca*seaDir,0,1);
      const ridgeNoise=1.8*Math.sin(x*.045+z*.052)+1.0*Math.cos(x*.09-z*.08);
      let y=Math.pow(1-t*t,onMap?.55:.74)*(mix(capH*.32,capH,inlandBias)+ridgeNoise*(onMap?.22:1.0));
      if(t>.78&&!onMap) y*=mix(1.,.55,clamp((t-.78)/.22,0,1));
      if(towerFlat){
        const d=Math.hypot((x-towerFlat.x)/24,z/18);
        if(d<1.18) y=mix(towerFlat.y,y,clamp((d-.58)/.60,0,1));
      }
      // Tsing Yi hillside highway cutting in viewer (!onMap): flank slopes rise gently beside the open road (|z| > 22 m)
      // while keeping the +X rear coastal rim (x > 664, |z| < 36) a graded rocky coastal bank (never a blank wall at 154°!)
      if(cutting&&!onMap&&x>=cutting.xMin){
        const uX=clamp((x-cutting.xMin)/cutting.rampLen,0,1);
        const roadY=deckY(x);
        const sideT=clamp((Math.abs(z)-21.5)/20.0,0,1);
        const backFade=1-clamp((x-658)/28,0,1);
        const sideRidge=mix(roadY-2.6,roadY+7.5,sideT)*uX*backFade;
        const cutFade=1-clamp((t-.66)/.28,0,1);
        y=Math.max(y,sideRidge*cutFade);
        if(Math.abs(z)<20.5) y=Math.min(y,roadY-2.15);
        // Smoothly grade the rear +X outer shore bank (x > 662) so 154° standing views see boulders, rock & forest!
        if(x>662&&Math.abs(z)<42){
          const bankT=clamp((x-662)/48,0,1);
          y=Math.min(y,mix(16.0,-0.4,bankT));
        }
      }
      return y;
    };
    for(let ir=0;ir<=rings;ir++){
      const t=ir/rings;
      const row=[];
      for(let is=0;is<segs;is++){
        const a=is/segs*tau,ca=Math.cos(a),sa=Math.sin(a);
        const rx=(ca*seaDir>0)?rxSea:rxInland;
        const lobe=1.0+0.08*Math.sin(a*3+cx*.02)+0.05*Math.cos(a*2-cx*.01);
        const x=cx+ca*rx*t*lobe,z=sa*zHalf*t*lobe;
        row.push(v(x,t===1?-0.48:evalY(x,z),z));
      }
      grid.push(row);
    }
    for(let ir=0;ir<rings;ir++){
      for(let is=0;is<segs;is++){
        const j=(is+1)%segs;
        const a=grid[ir][is],b=grid[ir][j],c=grid[ir+1][j],d=grid[ir+1][is];
        const yAvg=(a.y+b.y+c.y+d.y)*.25;
        const paint=yAvg<5.5?mD.rockSlope:mD.hillEarth;
        face(shores,paint,[a,b,c,d],null,false);
      }
    }
    return evalY;
  }

  // ---- 5b. Ting Kau Forested Rocky Headland & Seawall (x = -418 .. -705 m, extending smoothly under grey approach viaduct!) ----
  {
    const tkSurf=buildHeadland(-562,88,142,148,+1,36.0,{x:spec.tkTower,y:6.0});
    box(shores,mD.jettyConc,spec.tkTower,6.05,0,22.5,.28,18.0);
    // Smooth continuous curved Ting Kau seawall along seaward shore
    const swSegs=24;
    for(let i=0;i<swSegs;i++){
      const a0=-pi*.36+(i/swSegs)*pi*.72,a1=-pi*.36+((i+1)/swSegs)*pi*.72;
      const p=(a,rOff,y)=>v(-562+(140+rOff)*Math.cos(a),y,(78+rOff*.55)*Math.sin(a));
      face(shores,m.seawall,[p(a0,1.4,-0.25),p(a1,1.4,-0.25),p(a1,0.4,3.3),p(a0,0.4,3.3)],null,false);
      face(shores,m.seawall,[p(a0,0.4,3.3),p(a1,0.4,3.3),p(a1,-2.2,3.3),p(a0,-2.2,3.3)],null,false);
    }
    // Dense 2-tier smooth-shaded interlocking granite riprap boulders along Ting Kau waterline
    for(const [ringIdx,count,radS] of [[0,76,0.95],[1,54,0.87]]){
      for(let i=0;i<count;i++){
        const a=(i+(ringIdx%2)*.5+rng()*.35)/count*tau;
        const ca=Math.cos(a),sa=Math.sin(a);
        const lobe=1.0+0.08*Math.sin(a*3+(-562)*.02)+0.05*Math.cos(a*2-(-562)*.01);
        const rx=(ca>0?148:142)*radS*lobe+(rng()-.5)*2.0,rz=88*radS*lobe+(rng()-.5)*1.8;
        const bx=-562+ca*rx,bz=sa*rz;
        const by=Math.max(0.25,tkSurf(bx,bz));
        const sz=2.05+rng()*1.35;
        placeBoulder(bx,by,bz,sz*(1.02+rng()*.30),sz*(.50+rng()*.22),sz*(1.00+rng()*.30));
      }
    }
    // Thick continuous Hong Kong subtropical woodland canopy blanketing Ting Kau headland (ref: 11.jpg & 17.jpg!)
    const tkBanyan1=P.tree({species:"banyan",height:11.5,spread:15.5,aerialRoots:.45,seed:1011},detail);
    const yB1=onMap?Math.min(6.2,Math.max(3.2,tkSurf(-536,26))):Math.max(5.5,tkSurf(-536,26));
    tkBanyan1.position.set(-536,yB1-.35,26);shores.add(tkBanyan1);

    for(let i=0;i<24;i++){
      const tx=-682+rng()*244,tz=(rng()-.5)*144;
      if(Math.abs(tx-spec.tkTower)<16&&Math.abs(tz)<14) continue;
      if(Math.abs(tx-spec.tkEnd)<11&&Math.abs(tz)<20) continue;
      const ty=tkSurf(tx,tz);
      if(ty<2.6) continue;
      plantCoastalTree(tx,ty-.35,tz,10.6+rng()*5.8,300+i,false);
    }
    for(let i=0;i<56;i++){
      const tx=-682+rng()*248,tz=(rng()-.5)*148;
      if(Math.abs(tx-spec.tkTower)<15&&Math.abs(tz)<13) continue;
      const ty=tkSurf(tx,tz);
      if(ty<2.2) continue;
      plantCoastalShrub(tx,ty-.25,tz,5.2+rng()*3.6,500+i);
    }
    hk.contact(shores,spec.tkTower,6.22,0,18,12,.36);
  }

  // ---- 5c. Tsing Yi Tower Marine Caisson Collar & Forested Tsing Yi Hillside Cutting (x = +486 .. +695 m) ----
  // Tsing Yi Tower (+461.5) stands PROUD on its wide circular marine caisson right at the water's edge (07.jpg, 11.jpg),
  // separated from the forested steep Tsing Yi hillside cutting flanking the open Tsing Yi roadway approach (12.jpg)!
  {
    const tySurf=buildHeadland(594,108,118,108,-1,46.0,null,{xMin:560,rampLen:56});
    // Dense 2-tier smooth-shaded interlocking granite boulders along Tsing Yi shoreline + 154° rear coastal bank
    for(const [ringIdx,count,radS] of [[0,76,0.95],[1,52,0.87]]){
      for(let i=0;i<count;i++){
        const a=(i+(ringIdx%2)*.5+rng()*.35)/count*tau;
        const ca=Math.cos(a),sa=Math.sin(a);
        const lobe=1.0+0.08*Math.sin(a*3+594*.02)+0.05*Math.cos(a*2-594*.01);
        const rx=(ca<0?108:118)*radS*lobe+(rng()-.5)*2.0,rz=108*radS*lobe+(rng()-.5)*1.8;
        const bx=594+ca*rx,bz=sa*rz;
        const by=Math.max(0.25,tySurf(bx,bz));
        if(by>7.5) continue;
        const sz=2.05+rng()*1.35;
        placeBoulder(bx,by,bz,sz*(1.02+rng()*.30),sz*(.50+rng()*.22),sz*(1.00+rng()*.30));
      }
    }
    // Dress the graded +X (154°) Tsing Yi rear coastal rock bank with interlocking boulders & lush broadleaf shrubs!
    if(!onMap){
      for(let k=0;k<18;k++){
        const bx=676+rng()*30,bz=(rng()-.5)*54;
        const by=tySurf(bx,bz);
        if(by>0.3&&by<10.5){
          const sz=1.85+rng()*1.15;
          placeBoulder(bx,by,bz,sz*1.1,sz*.52,sz*1.05);
        }
      }
      for(let k=0;k<16;k++){
        const sx=666+rng()*34,sz=(rng()-.5)*56;
        const sy=tySurf(sx,sz);
        if(sy>1.5&&sy<14.5) plantCoastalShrub(sx,sy-.2,sz,3.8+rng()*2.2,960+k);
      }
    }
    // Tightly packed interlocking riprap armour collar ringing Tsing Yi Tower's wide circular marine caisson (x = +461.5)
    for(let i=0;i<32;i++){
      const a=i/32*tau;
      const bx=spec.tyTower+Math.cos(a)*(17.8+rng()*1.4);
      const bz=Math.sin(a)*(16.2+rng()*1.4);
      const sz=2.0+rng()*1.15;
      placeBoulder(bx,.55,bz,sz*1.06,sz*.50,sz*1.02);
    }
    // Marine safety handrail around Tsing Yi circular caisson coping cap (y = +9.2 m)
    const capR=14.1;
    for(let i=0;i<24;i++){
      const a0=i/24*tau,a1=(i+1)/24*tau;
      beam(piers,m.rail,v(spec.tyTower+Math.cos(a0)*capR*1.10,10.05,Math.sin(a0)*capR*1.00),v(spec.tyTower+Math.cos(a1)*capR*1.10,10.05,Math.sin(a1)*capR*1.00),.045,.045);
      box(piers,m.rail,spec.tyTower+Math.cos(a0)*capR*1.10,9.62,Math.sin(a0)*capR*1.00,.05,.92,.05);
    }

    // Thick continuous subtropical forest canopy across Tsing Yi headland & flanking the open highway cutting (12.jpg, 11.jpg!)
    for(let i=0;i<22;i++){
      const tx=502+rng()*182,tz=(rng()-.5)*176;
      if(tx>572&&Math.abs(tz)<24.5) continue; // Keep open Tsing Yi 6-lane carriageway cutting clear!
      const ty=tySurf(tx,tz);
      if(ty<2.6) continue;
      plantCoastalTree(tx,ty-.35,tz,10.6+rng()*5.8,700+i,false);
    }
    // Dedicated dense green roadside forest screen right beside both shoulders of Tsing Yi cutting (+578..+664 m, ref: 12.jpg!)
    if(!onMap){
      for(const sz of [-1,1]){
        for(let k=0;k<5;k++){
          const tx=578+k*19+(rng()-.5)*5,tz=sz*(28.0+rng()*14);
          const ty=tySurf(tx,tz);
          if(ty>14) plantCoastalTree(tx,ty-.4,tz,10.8+rng()*4.4,820+k+(sz>0?20:0),false);
        }
      }
    }
    for(let i=0;i<52;i++){
      const tx=504+rng()*176,tz=(rng()-.5)*168;
      if(tx>572&&Math.abs(tz)<24.5) continue;
      const ty=tySurf(tx,tz);
      if(ty<2.2) continue;
      plantCoastalShrub(tx,ty-.25,tz,5.2+rng()*3.6,900+i);
    }
  }
  flora.plant("ting-kau-woodland");

  // ---- 6. Crisp Upgraded Multi-Part Route 3 Traffic (Viewer only -> mapExterior terrain stays 0 / 0!) ----
  // Proper underbody chassis clearance, 4/6 visible cylindrical rubber tires + silver alloy rims, sloped windshields,
  // headlights/taillights & container hardware — placed cleanly away from close camera noses; ZERO unverified text!
  if(!onMap){
    const wheelGeo=new T.CylinderGeometry(1,1,1,10).rotateX(pi/2);
    const vehiclePlan=[
      // Northbound (+Z deck, travel = -1) — kept clear of 02/04/05 foreground camera positions!
      {x:-490,s:1,lane:1,kind:"truck"},
      {x:-245,s:1,lane:0,kind:"taxi"},
      {x:-195,s:1,lane:2,kind:"truck"},
      {x:-58, s:1,lane:1,kind:"van"},
      {x:165, s:1,lane:2,kind:"truck"},
      {x:295, s:1,lane:0,kind:"taxi"},
      {x:525, s:1,lane:1,kind:"van"},
      // Southbound (-Z deck, travel = +1)
      {x:-460,s:-1,lane:1,kind:"van"},
      {x:-310,s:-1,lane:2,kind:"truck"},
      {x:-185,s:-1,lane:0,kind:"taxi"},
      {x:65,  s:-1,lane:2,kind:"truck"},
      {x:215, s:-1,lane:1,kind:"van"},
      {x:365, s:-1,lane:0,kind:"taxi"},
      {x:515, s:-1,lane:2,kind:"truck"}
    ];
    for(const vp of vehiclePlan){
      const {x,s,lane,kind}=vp;
      const travel=-s;
      const z=s*(5.75+lane*4.22);
      const y=deckY(x)+.03;
      if(kind==="truck"){
        // Articulated 40-ft container truck: raised dark chassis rail, 6 wheels + alloy hubs, detailed cab + windshield + bumper + container corner posts!
        const cCol=mD.container[Math.floor(rng()*mD.container.length)];
        // Underbody chassis frame with clear ground gap (y+0.52..0.92) & rear bumper/mudflaps
        box(traffic,mD.matrixBox,x-travel*.5,y+.72,z,11.8,.34,1.92);
        box(traffic,mD.collarGrey,x-travel*6.65,y+.54,z,.14,.22,2.24);
        // Forward cab with lower front bumper, grille, sloped windshield, side windows & roof fairing
        box(traffic,mD.cars[0],x+travel*4.45,y+1.65,z,2.35,2.05,2.32);
        box(traffic,mD.matrixBox,x+travel*5.60,y+.76,z,.18,.48,2.36);
        box(traffic,mD.carGlass,x+travel*5.64,y+2.02,z,.08,.76,2.06);
        for(const wz of [-1.17,1.17]) box(traffic,mD.carGlass,x+travel*4.68,y+2.02,z+wz,.92,.64,.05);
        // 40-ft corrugated steel shipping container + 4 corner frame posts + rear door latch bars
        box(traffic,cCol,x-travel*1.85,y+2.26,z,9.65,2.62,2.44);
        for(const cz of [-1.20,1.20]){
          box(traffic,mD.collarGrey,x-travel*6.68,y+2.26,z+cz,.09,2.64,.10);
          box(traffic,mD.collarGrey,x-travel*6.69,y+2.26,z+cz*.38,.05,2.42,.05);
        }
        // 6 cylindrical tires + silver alloy rims
        for(const wx of [-5.2,-3.7,4.2]) for(const wz of [-1.10,1.10]){
          inst(traffic,mD.tyre,wheelGeo,v(x+travel*wx,y+.48,z+wz),v(.48,.28,.48));
          inst(traffic,mD.alloyRim,wheelGeo,v(x+travel*wx,y+.48,z+wz*(1.05)),v(.25,.24,.25));
        }
        for(const lz of [-.86,.86]){
          box(traffic,mD.headlight,x+travel*5.68,y+.84,z+lz,.06,.18,.34);
          box(traffic,mD.taillight,x-travel*6.70,y+.78,z+lz,.06,.18,.38);
        }
      }else if(kind==="taxi"){
        // Detailed Hong Kong urban red taxi (proper ground clearance, 4 wheels + rims, stepped hood/trunk, silver roof, blank taxi roof sign!)
        box(traffic,mD.matrixBox,x,y+.38,z,4.25,.22,1.58);
        box(traffic,mD.taxiRed,x,y+.74,z,4.58,.58,1.76);
        box(traffic,mD.taxiRoof,x-travel*.16,y+1.26,z,2.22,.46,1.50);
        box(traffic,mD.carGlass,x+travel*.96,y+1.22,z,.09,.40,1.40);
        box(traffic,mD.carGlass,x-travel*1.28,y+1.22,z,.09,.40,1.40);
        for(const wz of [-.76,.76]) box(traffic,mD.carGlass,x-travel*.16,y+1.22,z+wz,1.88,.36,.04);
        // Blank glowing white taxi roof light box (ZERO unverified text!)
        box(traffic,mD.headlight,x+travel*.08,y+1.56,z,.24,.14,.56);
        for(const wx of [-1.38,1.38]) for(const wz of [-.82,.82]){
          inst(traffic,mD.tyre,wheelGeo,v(x+wx,y+.32,z+wz),v(.32,.20,.32));
          inst(traffic,mD.alloyRim,wheelGeo,v(x+wx,y+.32,z+wz*1.04),v(.17,.18,.17));
        }
        for(const lz of [-.64,.64]){
          box(traffic,mD.headlight,x+travel*2.30,y+.74,z+lz,.06,.15,.30);
          box(traffic,mD.taillight,x-travel*2.30,y+.76,z+lz,.06,.16,.34);
        }
      }else{
        // Commercial white/silver HK HiAce-style light goods van (ref: 04.jpg & 05.jpg!)
        const col=mD.cars[Math.floor(rng()*3)];
        box(traffic,mD.matrixBox,x,y+.40,z,4.45,.24,1.62);
        box(traffic,col,x,y+1.16,z,4.68,1.34,1.82);
        box(traffic,mD.carGlass,x+travel*2.34,y+1.40,z,.08,.58,1.62);
        box(traffic,mD.carGlass,x-travel*2.34,y+1.44,z,.08,.52,1.54);
        for(const wz of [-.92,.92]) box(traffic,mD.carGlass,x+travel*.25,y+1.42,z+wz,3.2,.48,.04);
        for(const wx of [-1.42,1.42]) for(const wz of [-.86,.86]){
          inst(traffic,mD.tyre,wheelGeo,v(x+wx,y+.34,z+wz),v(.34,.21,.34));
          inst(traffic,mD.alloyRim,wheelGeo,v(x+wx,y+.34,z+wz*1.04),v(.18,.18,.18));
        }
        for(const lz of [-.68,.68]){
          box(traffic,mD.headlight,x+travel*2.36,y+.78,z+lz,.06,.16,.30);
          box(traffic,mD.taillight,x-travel*2.36,y+.82,z+lz,.06,.24,.24);
        }
      }
    }
  }

  // ---- 7. Vast Horizon-Blended Rambler Channel Water Shader (Viewer only — basemap draws water on the map!) ----
  // Enlarged 14,000 x 14,000 m plane blending softly into the horizon sky haze so far shots (06.jpg, 10.jpg) NEVER
  // show a cut-off sea disk over pale fog, AND delicate localized night shimmer reflections (09.jpg, view-night.png)!
  let seaMat=null;
  if(!onMap){
    seaMat=new T.ShaderMaterial({
      uniforms:{night:{value:0}},transparent:true,depthWrite:false,
      vertexShader:`
        varying vec3 wp;
        void main(){
          vec4 a=modelMatrix*vec4(position,1.0);
          wp=a.xyz;
          gl_Position=projectionMatrix*viewMatrix*a;
        }
      `,
      fragmentShader:`
        varying vec3 wp;
        uniform float night;
        float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
        vec3 nd(vec2 p){
          vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
          float a=h1(i),b=h1(i+vec2(1.,0.)),c=h1(i+vec2(0.,1.)),d=h1(i+1.);
          return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));
        }
        vec2 waves(vec2 p,float px,out float lost){
          vec2 g=vec2(0.);lost=0.;
          vec2 bend=vec2(nd(p*.018).x,nd(p*.018+7.1).x)*3.5;
          vec4 W[4];
          W[0]=vec4(.065,.14,.32,.055);
          W[1]=vec4(.19,.42,-.28,.085);
          W[2]=vec4(.58,1.25,.48,.080);
          W[3]=vec4(1.6,3.4,-.15,.055);
          for(int i=0;i<4;i++){
            float c=cos(W[i].z),s=sin(W[i].z);mat2 m=mat2(c,-s,s,c);
            vec2 q=m*(p+bend*(i<2?1.:.35))*W[i].xy;
            float keep=1.-smoothstep(.20,.65,px*W[i].y);
            vec3 w=nd(q+float(i)*19.3);
            g+=keep*W[i].w*((w.yz*vec2(W[i].x/W[i].y,1.))*m);
            lost+=(1.-keep)*W[i].w*W[i].w;
          }
          float gust=.72+.55*nd(p*vec2(.006,.009)+2.7).x;
          lost=sqrt(lost)*gust;
          return g*gust;
        }
        void main(){
          vec2 p=wp.xz;
          vec3 dEye=cameraPosition-wp;
          float dist=length(dEye);
          vec3 toEye=dEye/max(dist,1e-3);
          float px=max(length(fwidth(p))*.7,1e-3);
          float lost;vec2 g=waves(p,px,lost);
          vec3 n=normalize(vec3(-g.x,1.,-g.y));
          float cosV=max(dot(n,toEye),.04);
          float fres=.025+.76*pow(1.-min(cosV+lost*1.2,1.),4.0);
          float swell=nd(p*vec2(.0038,.0052)+3.1).x;
          // Deep harbour slate-blue matching basemap ocean (#0b202e) near bridge, softening into misty sea-sky horizon afar!
          vec3 deepDay=mix(vec3(.0075,.026,.036),vec3(.018,.048,.058),swell);
          vec3 skyDay=mix(vec3(.055,.090,.108),vec3(.024,.044,.058),smoothstep(.04,.62,abs(toEye.y)));
          vec3 day=mix(deepDay,skyDay,clamp(fres*.74,0.,.66));
          // Subtle bridge corridor shadow & tower reflections
          float deckShadow=exp(-pow(p.y/26.,2.))*(1.-smoothstep(540.,640.,abs(p.x)));
          day*=1.-.26*deckShadow;
          float tRefl=(exp(-abs(p.x+461.5)/16.)+exp(-abs(p.x+13.5)/20.)+exp(-abs(p.x-461.5)/16.))*exp(-abs(p.y)/140.);
          day=mix(day,day*vec3(.78,.82,.84)+vec3(.012,.014,.014),tRefl*.26);
          // Gentle wave lap along Central Island superellipse perimeter
          float dIsl=length(vec2((p.x+13.5)/45.,p.y/59.));
          float lap=smoothstep(1.18,1.02,dIsl)*smoothstep(.92,1.02,dIsl)*(.5+.5*nd(p*.38).x);
          day+=vec3(.015,.022,.024)*lap*.60;
          // Atmospheric horizon haze for far distant views (06.jpg, 10.jpg) — seamlessly merges water into sky!
          float haze=smoothstep(1400.,5800.,dist);
          day=mix(day,vec3(.032,.054,.068),haze*.55);

          // Delicate, realistic nighttime harbour water with fine localized shimmering bridge reflections (ref: 09.jpg!)
          vec3 late=mix(vec3(.0030,.0085,.0175),vec3(.0065,.0145,.0265),swell);
          // Fine broken specular ripple glints (NOT giant sweeping glare stripes!)
          float microRip=nd(p*vec2(.32,1.15)+g*6.5).x*nd(p*vec2(.85,2.40)-g*4.0).x;
          float glint=smoothstep(.28,.72,microRip);
          float ntRefl=(exp(-pow((p.x+461.5)/9.5,2.))+exp(-pow((p.x+13.5)/12.5,2.))+exp(-pow((p.x-461.5)/9.5,2.)))*exp(-abs(p.y)/62.);
          float ndRefl=exp(-pow(p.y/15.,2.))*(1.-smoothstep(540.,620.,abs(p.x)));
          late+=ntRefl*(.04+.26*glint)*vec3(.65,.54,.30);
          late+=ndRefl*(.03+.18*glint)*vec3(.55,.39,.18);

          vec3 col=mix(day,late,night);
          // Huge 14 km sea plane with smooth radial edge fade ONLY far out near horizon (6.2..6.9 km)
          float er=length(p)/6800.;
          float fade=1.-smoothstep(.76,.98,er);
          gl_FragColor=vec4(col,fade*fade*(3.-2.*fade)*.98);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `
    });
    const waterMesh=addMesh(water,seaMat,new T.PlaneGeometry(14000,14000),false);
    waterMesh.rotation.x=-pi/2;
    waterMesh.position.y=.04;
    waterMesh.renderOrder=-1;
  }

  // ---- 8. Dramatic Architectural Night Illumination (Viewer only) ----
  if(!onMap){
    const glowPos=[],glowCol=[],glowSize=[];
    function glow(x,y,z,hex,size){
      const c=new T.Color(hex);
      glowPos.push(x,y,z);glowCol.push(c.r,c.g,c.b);glowSize.push(size);
    }
    const addLight=(x,y,z,col,power,dist)=>{
      const pl=new T.PointLight(col,power,dist,1.88);
      pl.position.set(x,y,z);lights.add(pl);
    };

    for(const t of spec.towers){
      const yDeck=deckY(t.x),ySoffit=yDeck-spec.deckDepth;
      box(lights,mD.nightBeacon,t.x,t.topY+t.mastH+.22,0,.48,.28,.48);
      glow(t.x,t.topY+t.mastH+.26,0,"#ff3b28",9.5);
      for(const sz of [-1,1]){
        addLight(t.x,yDeck-20,sz*18,"#ffd688",1900,94);
        addLight(t.x,mix(yDeck,t.headBot,.52),sz*16,"#ffe9be",2600,112);
        addLight(t.x,mix(t.headBot,t.topY,.52),sz*12,"#ffcb5e",3000,100);
        addLight(t.x,ySoffit-6.5,sz*19,"#e6f0ff",1500,58);
        glow(t.x,ySoffit-0.8,sz*24.8,"#fff0cc",6.5);
      }
      for(const sx of [-1,1]){
        addLight(t.x+sx*13,mix(yDeck,t.headBot,.45),0,"#ffeac2",2200,104);
        addLight(t.x+sx*10,mix(t.headBot,t.topY,.55),0,"#ffc852",2600,94);
        const pBot=v(t.x+sx*3.45,t.headBot+1.5,0),pTop=v(t.x+sx*3.15,t.topY-1.5,0);
        beam(lights,mD.nightWarm,pBot,pTop,.18,.18);
      }
      glow(t.x,t.topY-8,0,"#ffd268",17.0);
      glow(t.x,t.topY-17,0,"#ffe6aa",12.0);
    }

    for(const x of lampXs){
      const y=deckY(x);
      for(const s of [-1,1]){
        box(lights,mD.nightGold,x,y+10.88,s*5.25,.32,.10,.56);
        glow(x,y+10.86,s*5.25,"#ffd482",5.8);
      }
    }
    for(let x=spec.tkEnd+14;x<=spec.tyEnd-14;x+=18){
      const y=deckY(x);
      for(const s of [-1,1]){
        box(lights,mD.nightGold,x,y-.92,s*20.48,1.5,.24,.14);
        glow(x,y-.90,s*20.52,"#ffc862",4.2);
      }
    }

    // Official Marine Department Rambler Channel navigation markers beneath both main spans (OSM seamark:light)
    for(const [cx,spanHalf] of [[-237.5,110],[224.0,120]]){
      const yC=deckY(cx)-spec.deckDepth-.45;
      for(const s of [-1,1]){
        box(lights,mD.nightWhite,cx,yC,s*20.3,.7,.7,.5);
        glow(cx,yC,s*20.5,"#ffffff",6.8);
        box(lights,mD.nightNavGreen,cx-spanHalf,deckY(cx-spanHalf)-spec.deckDepth-.45,s*20.3,.6,.6,.45);
        glow(cx-spanHalf,deckY(cx-spanHalf)-spec.deckDepth-.45,s*20.5,"#36f082",5.8);
        box(lights,mD.nightBeacon,cx+spanHalf,deckY(cx+spanHalf)-spec.deckDepth-.45,s*20.3,.6,.6,.45);
        glow(cx+spanHalf,deckY(cx+spanHalf)-spec.deckDepth-.45,s*20.5,"#ff3424",5.8);
      }
    }

    const glowGeo=new T.BufferGeometry();
    glowGeo.setAttribute("position",new T.Float32BufferAttribute(glowPos,3));
    glowGeo.setAttribute("color",new T.Float32BufferAttribute(glowCol,3));
    glowGeo.setAttribute("aSize",new T.Float32BufferAttribute(glowSize,1));
    const glowMat=new T.ShaderMaterial({
      vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`
        attribute float aSize;
        varying vec3 tint;
        void main(){
          tint=color;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
          gl_PointSize=aSize;
        }
      `,
      fragmentShader:`
        varying vec3 tint;
        void main(){
          float d=length((gl_PointCoord-0.5)*2.0);
          float a=(exp(-d*d*9.5)*0.95+(1.0-smoothstep(0.05,0.92,d))*0.28)*0.85;
          gl_FragColor=vec4(tint,a);
          #include <colorspace_fragment>
        }
      `
    });
    lights.add(new T.Points(glowGeo,glowMat));
  }

  return {
    setNight(dark){
      if(seaMat) seaMat.uniforms.night.value=dark?1:0;
      surfApi.night.value=dark?1:0;
      m.beaconRed.emissiveIntensity=dark?2.8:1.1;
    }
  };
};
