// Flagstaff House Museum of Tea Ware — close-tier Hong Kong Park planting using HK_PROPS.grove + HK_PROPS.garden.
// ZERO polyhedral/blob trees, ZERO oversized leaf cards (100% natural-scale leaves), ZERO detached floating leaves!
// Matched to 2006–2026 dated Hong Kong Park photos (02.jpg, 11.jpg, 12.jpg, 13.jpg, 40.jpg, 44.jpg, 52.jpg, 53.jpg, 54.jpg, 56.jpg):
//   - Connected Hong Kong Park subtropical evergreen forest (HK_PROPS.grove) merging with 5 monumental HK_PROPS.tree banyans
//   - 5 dense straight-trunk evergreen park trees cleanly INSIDE the South lawn ~1.4 m behind wooden kerb & rope guardrail (54.jpg, 02.jpg)
//   - Sweeping feathery park tree beside '茶具文物館' boulder + tall slender HK Park feather palms (54.jpg)
//   - Lush flowering camellia shrub bed on South forecourt left (40.jpg, 46.jpg)
//   - Tightly packed concentric chartreuse-lime & deep plum-purple clipped floral collar around '茶具文物館' boulder (02.jpg, 54.jpg)
//   - Lush tropical understory behind Pavilion & green LCSD board + tight clipped hedges around K.S. Lo boulder (12.jpg, 53.jpg)
//   - Full arching multi-frond parlor palms in terracotta pots flanking Columns 6 & 7 cleanly clear of plinths (44.jpg, 46.jpg)
window.flagstaffHousePlanting=(kit,ctx)=>{
  const {T,hk,pi,mat,box,ground}=kit;
  const {Y,ksEdge}=ctx;
  const P=window.HK_PROPS;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const g=P.grove({group:ground,seed:"flagstaff-house"},"close");
  const k=P.garden({group:ground,seed:"flagstaff-house"});
  const r=hk.rng(1846);

  // Dark textured core tucked deep inside dense leaf-card shrub mounds & hedges (stops see-through gaps).
  const leafCore=mat(0x1f2e18,.96,.01);
  hk.shader(leafCore,"fh-leafcore",`outgoingLight*=.62+.50*hkNoise(floor(hkPos.xz*24.));`);

  // Helper: natural leafy mound (dense natural-scale leaf cards covering a small recessed dark core — ZERO exposed boxes!)
  function bushMound(cx,y0,cz,rx,ry,rz,tint,cell="big",cardSize=0.50,density=34){
    box(ground,leafCore,cx,y0+ry*.32,cz,rx*.54,ry*.48,rz*.54,r()*pi);
    const n=Math.max(16,Math.round(density*(rx*rz+.6*ry*(rx+rz))));
    for(let i=0;i<n;i++){
      const a=i*2.39996+r()*.45;
      const q=Math.sqrt((i+.5)/n);
      const up=Math.sqrt(Math.max(0,1-q*q));
      const o=V(Math.cos(a)*q/Math.max(rx,.2),up/Math.max(ry,.2)*.65,Math.sin(a)*q/Math.max(rz,.2)).normalize();
      const s=(.54+.56*up)*(.82+.36*r());
      const f=V(o.x+(r()-.5)*.7,o.y+(r()-.5)*.5,o.z+(r()-.5)*.7).normalize();
      const u=V((r()-.5)*.4,1,(r()-.5)*.4).normalize();
      const cs=cardSize*(.84+.42*r());
      k.card(
        V(cx+Math.cos(a)*q*rx,y0+ry*up*.92+.04,cz+Math.sin(a)*q*rz),
        f,u,cs,cs,cell,o,[tint[0]*s,tint[1]*s,tint[2]*s],r
      );
    }
  }

  // Helper: tight clipped box-hedge strip following a segment (12.jpg, 41.jpg, 56.jpg)
  function clippedHedge(ax,az,bx,bz,y0,h,w,tint=[.56,.74,.44],step=0.22){
    const len=Math.hypot(bx-ax,bz-az);
    const ang=Math.atan2(az-bz,bx-ax);
    const nx=(bz-az)/len,nz=-(bx-ax)/len;
    box(ground,leafCore,(ax+bx)/2,y0+h*.38,(az+bz)/2,len-.20,h*.64,w*.62,ang);
    const na=Math.max(4,Math.ceil(len/step));
    const nb=Math.max(2,Math.ceil(w/step));
    const nc=Math.max(2,Math.ceil(h/step));
    const lay=(p,nor,lit)=>{
      const f=nor.clone().add(V((r()-.5)*.8,(r()-.5)*.6,(r()-.5)*.8)).normalize();
      const u=V(r()-.5,1,r()-.5).cross(f).normalize();
      const q=lit*(.80+.36*r());
      k.card(p,f,u,.40,.40,"box",nor,[tint[0]*q,tint[1]*q,tint[2]*q],r);
    };
    for(let i=0;i<na;i++){
      const t=(i+r())/na;
      const px=ax+(bx-ax)*t,pz=az+(bz-az)*t;
      for(let j=0;j<nb;j++){
        const off=((j+r())/nb-.5)*w;
        lay(V(px+nx*off,y0+h,pz+nz*off),V(0,1,0),1.05);
      }
      for(let c=0;c<nc;c++){
        const yy=y0+(c+.5)/nc*h,l=.62+.34*(c/nc);
        for(const s of [-1,1]) lay(V(px+nx*s*w*.5,yy,pz+nz*s*w*.5),V(nx*s,.15,nz*s).normalize(),l);
      }
    }
  }

  function plantBatch(name,tint){
    k.plant(name);
    ground.traverse(o=>{
      if(!o.isMesh||!o.name.startsWith(`garden_${name}_`))return;
      if(o.name.endsWith("leaves")){
        const c=o.geometry.attributes.color;
        if(c&&tint){
          for(let i=0;i<c.count;i++) c.setXYZ(i,c.getX(i)*tint[0],c.getY(i)*tint[1],c.getZ(i)*tint[2]);
        }
      }
    });
  }

  // ============================================================================
  // 1. CONNECTED HONG KONG PARK SUBTROPICAL FOREST CANOPY via HK_PROPS.grove
  //    (100% natural-scale 6–11 cm leaves on multi-lobed canopies, ZERO oversized leaf cards, ZERO floating slivers!
  //     Paired with 5 monumental HK_PROPS.tree banyans at [12.8,35.6] (25.2 m tiered giant!),
  //     [17.2,20.5], [30.3,34.5], [-26.6,23.5], and [-27.6,-28.4] in flagstaff-house.js!)
  // ============================================================================
  const deepPark=[.70,.78,.68];
  const midPark=[.76,.84,.72];
  const warmPark=[.80,.88,.72];

  // (a) Continuous dense forest backdrop directly behind Red-Tile Pavilion & Corridor (53.jpg, 13.jpg, 52.jpg!)
  g.tree( -3.2,0, 27.6,15.8,{kind:"camphor",spread:12.6,lean:.03,tint:deepPark,seed:11});
  g.tree(  2.8,0, 28.2,18.2,{kind:"camphor",spread:14.5,lean:.03,tint:midPark,seed:13});
  g.tree(  9.8,0, 31.4,20.4,{kind:"camphor",spread:15.8,lean:.02,tint:deepPark,seed:17});
  g.tree( 17.6,0, 30.8,18.2,{kind:"acacia", spread:14.4,lean:.03,tint:midPark,seed:19});
  g.tree( 12.2,0, 23.5,16.5,{kind:"flame",  spread:13.8,lean:.03,tint:warmPark,seed:23});

  // (b) East park slope & NE corner continuous canopy behind East colonnade & corridor (52.jpg!)
  g.tree( 18.2,0,-27.4,16.2,{kind:"camphor",spread:15.4,lean:.03,tint:deepPark,seed:29});
  g.tree( 19.6,0,-17.5,16.5,{kind:"camphor",spread:14.4,lean:.03,tint:midPark,seed:31});
  g.tree( 20.8,0, -7.0,16.2,{kind:"acacia", spread:14.2,lean:.03,tint:midPark,seed:37});
  g.tree( 22.8,0,  4.5,17.0,{kind:"camphor",spread:15.8,lean:.03,tint:deepPark,seed:41});
  g.tree( 24.5,0, 14.0,16.8,{kind:"camphor",spread:14.4,lean:.03,tint:midPark,seed:43});
  g.tree( 23.5,0, 25.5,17.0,{kind:"flame",  spread:14.5,lean:.03,tint:warmPark,seed:47});

  // (c) Connected tall canopy framing back & South-East of K.S. Lo Gallery (53.jpg right, 13.jpg right, 12.jpg, 52.jpg!)
  g.tree( 26.5,0, 25.0,17.5,{kind:"camphor",spread:14.5,lean:.03,tint:deepPark,seed:53});
  g.tree( 33.8,0, 43.0,19.8,{kind:"camphor",spread:16.0,lean:.03,tint:deepPark,seed:59});
  g.tree( 33.2,0, 54.5,19.2,{kind:"acacia", spread:15.6,lean:.03,tint:deepPark,seed:61});
  g.tree( 24.5,0, 61.0,18.2,{kind:"camphor",spread:15.2,lean:.03,tint:midPark,seed:67});
  g.tree( 15.2,0, 60.2,15.4,{kind:"acacia", spread:12.6,lean:.03,tint:midPark,seed:71});

  // (d) SW Cotton Tree Drive hillside overhanging canopy framing outer walkway (54.jpg left — keeping West facade & 11.jpg camera clear!)
  g.tree(-26.8,0, 12.8,15.5,{kind:"camphor",spread:13.5,lean:.04,tint:deepPark,seed:73});
  g.tree(-22.8,0, 35.8,16.2,{kind:"acacia", spread:14.2,lean:.04,tint:deepPark,seed:79});
  g.tree(-17.8,0, 43.2,14.8,{kind:"camphor",spread:12.8,lean:.03,tint:midPark,seed:83});
  g.tree(-27.8,0, -1.5,14.2,{kind:"acacia", spread:11.8,lean:.03,tint:deepPark,seed:89});

  // (e) Connected curving row of 5 dense evergreen park trees along South lawn — ALL trunks planted ~1.4 m
  //     cleanly INSIDE the green lawn behind wooden kerb & rope guardrail (ZERO trunks on bricks/kerb/rope! 54.jpg, 02.jpg!)
  g.tree(-15.3,0, 8.6, 8.0,{kind:"camphor",spread:5.8,lean:.01,tint:deepPark,seed:101});
  g.tree(-14.5,0,12.8, 8.6,{kind:"camphor",spread:6.2,lean:.01,tint:midPark,seed:103});
  g.tree(-13.3,0,17.0, 9.0,{kind:"camphor",spread:6.4,lean:.01,tint:deepPark,seed:107});
  g.tree(-11.5,0,21.2, 9.4,{kind:"camphor",spread:6.6,lean:.01,tint:midPark,seed:109});
  g.tree( -9.2,0,25.2, 9.8,{kind:"camphor",spread:6.8,lean:.01,tint:midPark,seed:113});

  // (f) Sweeping feathery tree beside '茶具文物館' boulder + connected mid-lawn park canopy linking back to pavilion (54.jpg, 52.jpg!)
  g.tree( -8.8,0,21.8,13.6,{kind:"flame",  spread:11.2,lean:.08,tint:warmPark,seed:127});
  g.tree( -5.2,0,24.8,13.2,{kind:"camphor",spread:10.8,lean:.03,tint:deepPark,seed:131});
  g.tree( -1.4,0,22.6,12.6,{kind:"acacia", spread:10.2,lean:.03,tint:midPark,seed:137});

  // (g) Tall slender Hong Kong Park feather palms rising behind the South lawn garden (54.jpg, 11.jpg)
  g.palm( -4.2,0, 24.5,10.2,{kind:"royal",reach:3.2,lean:.03,tint:midPark,seed:149});
  g.palm( -1.5,0, 25.6, 9.2,{kind:"royal",reach:3.0,lean:.03,tint:midPark,seed:151});
  g.palm( 14.2,0, 18.0,10.0,{kind:"royal",reach:3.2,lean:.03,tint:midPark,seed:157});

  g.plant("hkpark");

  // ============================================================================
  // 2. FLOWERING SHRUB BEDS, TIGHT BOULDER COLLAR, CLIPPED HEDGES & POTTED PALMS (HK_PROPS.garden)
  // ============================================================================

  // (a) Lush fuller South forecourt flowering camellia & evergreen shrub bed (40.jpg, 46.jpg!)
  const camPts=[[-14.2,5.0],[-12.8,5.15],[-11.3,5.25],[-9.8,5.3],[-8.3,5.35],[-6.8,5.4]];
  camPts.forEach(([sx,sz],idx)=>{
    bushMound(sx,0,sz,1.25,.82+(idx%2)*.18,.98,[.42,.60,.34],"big",.48,30);
    for(let f=0;f<5;f++){
      const fa=idx*2.1+f*1.4;
      k.card(
        V(sx+Math.cos(fa)*.58,.68+(idx%2)*.14+r()*.18,sz+Math.sin(fa)*.46),
        V(Math.cos(fa),.4,Math.sin(fa)).normalize(),V(0,1,0),.22,.22,"foxglove",V(0,1,0),[1.18,.48,.62],r
      );
    }
  });
  clippedHedge(-15.0,4.35,-6.2,4.55,0,.38,.52,[.54,.74,.42],.24);

  // (b) East forecourt corner shrub cluster near wheelchair ramp / corridor (40.jpg)
  bushMound(1.8,0,6.6,1.15,.60,.90,[.46,.64,.36],"big",.44,24);
  bushMound(3.2,0,7.3,.96,.54,.82,[.54,.72,.38],"box",.40,24);

  // (c) Tightly packed clipped chartreuse-lime & deep-purple concentric floral collar around '茶具文物館' boulder (02.jpg, 54.jpg!)
  //     Lush pillowy multi-tier rings completely hugging the wide craggy boulder base with ZERO exposed grass gaps!
  const b1x=-11.4,b1z=10.8;
  const ringCards=(radX,radZ,yBase,yVar,count,size,tint)=>{
    for(let i=0;i<count;i++){
      const a=i*pi*2/count+(r()-.5)*.12;
      const rr=.90+.18*r();
      const px=b1x+Math.cos(a)*radX*rr,pz=b1z+Math.sin(a)*radZ*rr;
      const o=V(Math.cos(a)*.45,.90,Math.sin(a)*.45).normalize();
      const s=.82+.32*r();
      k.card(
        V(px,yBase+r()*yVar,pz),
        V(Math.cos(a+(r()-.5)*.8),.50+r()*.35,Math.sin(a+(r()-.5)*.8)).normalize(),
        V(0,1,0),size,size*.86,"box",o,[tint[0]*s,tint[1]*s,tint[2]*s],r
      );
    }
  };
  // Inner dense bright chartreuse-lime mound collar (3 concentric overlapping rings, keeping front gold inscription fully legible!)
  ringCards(1.00,0.76,0.20,0.12,28,0.48,[1.36,1.52,.44]);
  ringCards(1.38,1.04,0.17,0.10,38,0.50,[1.28,1.44,.40]);
  ringCards(1.70,1.28,0.15,0.09,44,0.50,[1.20,1.34,.38]);
  // Outer dense clipped deep plum-purple Loropetalum ring (3 concentric overlapping rings)
  ringCards(2.04,1.54,0.16,0.10,48,0.52,[.56,.24,.40]);
  ringCards(2.38,1.80,0.12,0.08,54,0.50,[.48,.20,.34]);
  ringCards(2.64,2.00,0.08,0.06,56,0.46,[.44,.18,.30]);

  // (d) Pavilion SE corner & green LCSD info board lush tropical shrub planter (13.jpg, 53.jpg!)
  const pavBeds=[[8.4,41.6],[10.2,41.8],[12.0,42.0],[13.8,42.5],[15.6,43.1],[17.2,43.6]];
  pavBeds.forEach(([sx,sz],idx)=>{
    bushMound(sx,0,sz,.92,.62+(idx%3)*.12,.76,[.44,.64,.36],"big",.42,22);
    if(idx%2===0) k.fern(sx+(r()-.5)*.3,.1,sz+.35,.82,{fronds:8,seed:200+idx});
  });
  // Lush broad-leaved park shrubs framing behind the enlarged LCSD board & heritage banyan trunk (53.jpg)
  bushMound(14.0,0,40.4,1.75,1.85,1.55,[.42,.62,.34],"big",.62,24);
  bushMound(16.6,0,41.4,1.85,2.10,1.65,[.46,.66,.38],"olive",.58,24);

  // (e) K.S. Lo Gallery entrance beds: crisp clipped low box hedges + lush packed shrubs hugging '羅桂祥茶藝館' boulder (12.jpg, 41.jpg, 56.jpg!)
  const ksL0=ksEdge.pt(-2.5,0,1.2),ksL1=ksEdge.pt(-3.2,0,7.2);
  clippedHedge(ksL0[0],ksL0[2],ksL1[0],ksL1[2],0,.46,.58,[.50,.72,.38],.22);
  const ksR0=ksEdge.pt(2.4,0,1.2),ksR1=ksEdge.pt(3.1,0,7.0),ksR2=ksEdge.pt(7.4,0,5.4);
  clippedHedge(ksR0[0],ksR0[2],ksR1[0],ksR1[2],0,.46,.58,[.50,.72,.38],.22);
  clippedHedge(ksR1[0],ksR1[2],ksR2[0],ksR2[2],0,.46,.58,[.50,.72,.38],.22);
  // Tight green collar packed snugly around K.S. Lo boulder base (12.jpg!)
  const kb=ksEdge.pt(4.6,0,4.2);
  for(let i=0;i<36;i++){
    const a=i*pi*2/36;
    const px=kb[0]+Math.cos(a)*(1.18+r()*.36),pz=kb[2]+Math.sin(a)*(0.98+r()*.32);
    k.card(V(px,.18+r()*.20,pz),V(Math.cos(a),.55,Math.sin(a)).normalize(),V(0,1,0),.48,.42,"box",V(Math.cos(a)*.4,.9,Math.sin(a)*.4).normalize(),[.46,.68,.36],r);
  }
  // Left flanking shrubs & conical accent greenery (12.jpg, 56.jpg)
  for(const [u,t,ry] of [[-4.8,2.2,1.6],[-6.4,2.8,2.0],[-5.4,4.8,1.3]]){
    const pt=ksEdge.pt(u,0,t);
    bushMound(pt[0],0,pt[2],1.05,ry,1.05,[.40,.58,.34],"olive",.46,24);
  }
  // Right lush shrubs behind the '羅桂祥茶藝館' boulder (12.jpg, 41.jpg)
  for(const [u,t] of [[3.8,2.2],[5.8,2.4],[6.6,3.8],[4.8,2.6]]){
    const pt=ksEdge.pt(u,0,t);
    bushMound(pt[0],0,pt[2],1.15,.82,1.02,[.44,.64,.36],"big",.46,24);
  }

  // (f) Lush arching multi-frond potted parlor palms flanking Columns 6 & 7 cleanly clear of plinths (40.jpg, 44.jpg, 46.jpg!)
  const entCX=ctx.MX;
  for(const sx of [-1,1]){
    const px=entCX+sx*2.38,pz=ctx.Z1-0.58;
    k.fern(px,Y.deck+.42,pz,.62,{fronds:14,seed:sx>0?301:307});
    k.fern(px,Y.deck+.50,pz,.44,{fronds:9,seed:sx>0?331:337});
    k.clump(px,Y.deck+.42,pz,"grass",.36,{count:6,tint:[.58,.84,.44],seed:sx>0?311:317});
  }

  plantBatch("shrubs",[.88,.94,.82]);
};
