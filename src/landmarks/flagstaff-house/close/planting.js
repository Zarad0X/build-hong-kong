// Flagstaff House Museum of Tea Ware — close-tier Hong Kong Park planting using HK_PROPS.garden (Round 2).
// ZERO polyhedral/blob trees, ZERO sphere shrubs, ZERO detached floating canopy leaves!
// Matched to 2006–2026 dated Hong Kong Park photos (02.jpg, 11.jpg, 12.jpg, 13.jpg, 40.jpg, 44.jpg, 52.jpg, 53.jpg, 54.jpg, 56.jpg):
//   - 5 dense straight-trunk evergreen park trees curving along the South lawn walkway (54.jpg, 02.jpg)
//   - Iconic leaning feathery park tree beside the '茶具文物館' boulder (54.jpg)
//   - Lush flowering camellia shrub bed on South forecourt left (40.jpg, 46.jpg)
//   - Tightly packed concentric chartreuse-lime & deep plum-purple clipped floral collar around '茶具文物館' boulder (02.jpg, 54.jpg)
//   - Lush tropical understory behind Pavilion & green LCSD board + tight clipped hedges around K.S. Lo boulder (12.jpg, 53.jpg)
//   - Full arching multi-frond parlor palms in terracotta pots flanking the main entrance (44.jpg, 46.jpg)
window.flagstaffHousePlanting=(kit,ctx)=>{
  const {T,hk,pi,mat,box,ground}=kit;
  const {Y,ksEdge}=ctx;
  const P=window.HK_PROPS;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const k=P.garden({group:ground,seed:"flagstaff-house"});
  const r=hk.rng(1846);

  // Dark textured core tucked deep inside dense leaf-card shrub mounds & hedges (stops see-through gaps).
  const leafCore=mat(0x1f2e18,.96,.01);
  hk.shader(leafCore,"fh-leafcore",`outgoingLight*=.62+.50*hkNoise(floor(hkPos.xz*24.));`);

  // Helper: tightly bound organic broadleaf tree using stout k.limb branches + clustered k.card crowns
  //         hugging every branch end tightly (GUARANTEED ZERO floating detached canopy leaves!)
  function parkTree(cx,cz,height,spread,opts={}){
    const leanX=opts.leanX??0,leanZ=opts.leanZ??0;
    const baseFrac=opts.base??0.38;
    const cell=opts.cell??"olive";
    const cardSize=opts.cardSize??0.74;
    const tint=opts.tint??[.68,.80,.62];
    const branches=opts.branches??7;
    const tr0=Math.max(0.11,height*0.020),tr1=tr0*0.42;
    const yFork=height*baseFrac;
    const yTop=height*0.86;
    // Sturdy slightly curving trunk
    const trunkPts=[0,.28,.58,.82,1].map(t=>V(
      cx+leanX*t*t+(r()-.5)*.08*t,
      -0.12+yTop*t,
      cz+leanZ*t*t+(r()-.5)*.08*t
    ));
    k.limb(trunkPts,tr0,tr1,7,[.34,.30,.25]);
    const mid=V(cx+leanX*.72,yFork+(height-yFork)*.52,cz+leanZ*.72);
    const R=spread*0.5,Ry=(height-yFork)*0.52;
    const crownCenters=[trunkPts[4].clone()];
    // Visible primary limbs ascending strictly inside the leafy crown dome (ZERO protruding bare horizontal sticks!)
    for(let i=0;i<branches;i++){
      const t=0.56+0.36*(i/Math.max(branches-1,1));
      const a=i*2.39996+r()*.5;
      const start=V(cx+leanX*t*t,yTop*t,cz+leanZ*t*t);
      const reach=R*(0.34+0.28*Math.sin(t*pi))*(0.85+0.20*r());
      const rise=Ry*(0.38+0.36*r());
      const end=start.clone().add(V(Math.cos(a)*reach,rise,Math.sin(a)*reach));
      const midB=start.clone().lerp(end,.5).add(V(0,reach*.14,0));
      k.limb([start,midB,end],tr0*.44,tr0*.14,5,[.36,.32,.26]);
      // Clothe every branch end with a tight cluster of 4 leaf cards so zero bare wood pokes out
      for(let c=0;c<4;c++){
        const off=V((r()-.5)*cardSize*.7,(r()-.3)*cardSize*.6,(r()-.5)*cardSize*.7);
        const out=V(Math.cos(a),.45,Math.sin(a)).normalize();
        const lit=(0.56+0.42*r());
        k.card(end.clone().add(off),out.clone().add(V((r()-.5)*.8,(r()-.5)*.5,(r()-.5)*.8)).normalize(),V((r()-.5)*.4,1,(r()-.5)*.4).normalize(),cardSize*1.05,cardSize*1.05,cell,out,[tint[0]*lit,tint[1]*lit,tint[2]*lit],r);
      }
      crownCenters.push(midB,end);
    }
    // Dense layered foliage cards tightly packed inside the connected crown envelope (ZERO stray outer specks!)
    const nCards=Math.round((opts.density??26)*(R*R+R*Ry));
    for(let i=0;i<nCards;i++){
      const a=i*2.39996+r()*.4;
      const yy=1-2*(i+.5)/nCards;
      const rr=Math.sqrt(Math.max(0,1-yy*yy));
      // Organic lobing strictly clamped <= 1.02 so every leaf stays attached to the dense crown
      const lobe=0.72+0.28*Math.sin(a*3+yy*4+cx)+0.10*(r()-.5);
      const q=Math.min(1.0,lobe*(0.55+0.48*Math.sqrt(r())));
      const p=V(mid.x+Math.cos(a)*rr*R*q,mid.y+yy*Ry*q,mid.z+Math.sin(a)*rr*R*q);
      const out=V(Math.cos(a)*rr,yy,Math.sin(a)*rr).normalize();
      const lit=(0.48+0.58*(out.y*.5+.5))*(0.80+0.36*r());
      const f=out.clone().add(V((r()-.5)*.9,(r()-.5)*.6,(r()-.5)*.9)).normalize();
      const u=V((r()-.5)*.5,1,(r()-.5)*.5).normalize();
      const cs=cardSize*(0.80+0.42*r());
      k.card(p,f,u,cs,cs,cell,out,[tint[0]*lit,tint[1]*lit,tint[2]*lit],r);
    }
  }

  // Helper: natural leafy mound (dense leaf cards covering a small recessed dark core — ZERO exposed boxes!)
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

  // Helper: tall slender Hong Kong Park feather palm (54.jpg, 11.jpg)
  function parkPalm(x,y0,z,h,leanX=0.35,leanZ=0.25,seed=1){
    const pts=[0,.3,.65,1].map(t=>V(x+leanX*t*t,y0+h*t,z+leanZ*t*t));
    k.limb(pts,.125,.070,7,[.56,.52,.45]);
    const top=pts[3];
    k.limb([top.clone().add(V(0,-.35,0)),top.clone().add(V(0,.55,0))],.080,.064,6,[.36,.52,.26]);
    k.fern(top.x,top.y+.48,top.z,2.85,{fronds:14,seed});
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
  // 1. HONG KONG PARK MIXED SUBTROPICAL TREES (ZERO floating leaves!)
  //    (5 monumental HK_PROPS.tree banyans stand at [14.8,36.2] (20 m giant!),
  //     [-25.4,-27.2], [17.4,-27.4], [22.8,11.5], and [-23.8,27.0] in flagstaff-house.js!)
  // ============================================================================

  // (a) East park slope lush canopy behind East colonnade & corridor (52.jpg — dense attached crowns!)
  parkTree(18.8,-15.8,12.2,9.2,{cell:"big",cardSize:1.05,tint:[.66,.80,.56],density:16});
  parkTree(20.0, -4.2,11.4,8.6,{cell:"olive",cardSize:.82,tint:[.68,.82,.58],density:20});
  parkTree(22.2, 22.8,11.8,9.0,{cell:"pinnate",cardSize:1.02,tint:[.72,.84,.60],density:16});

  // (b) SW Cotton Tree Drive hillside canopy framing outer walkway (54.jpg left, keeping West facade clear!)
  parkTree(-24.4, 12.2,10.8,8.4,{cell:"big",cardSize:1.00,tint:[.62,.76,.54],density:16});
  parkTree(-22.2, 37.5,11.0,8.6,{cell:"olive",cardSize:.84,tint:[.64,.78,.56],density:18});

  // (c) Iconic curving row of 5 dense straight-trunk evergreen park trees along South lawn border (54.jpg, 02.jpg!)
  //     Closely spaced dark-green crowns hugging the curved timber-post walkway; South facade remains cleanly visible!
  parkTree(-15.8, 8.6, 6.8, 3.8,{base:.44,cell:"olive",cardSize:.58,tint:[.56,.72,.48],branches:6,density:32});
  parkTree(-15.4,12.8, 7.2, 4.0,{base:.43,cell:"olive",cardSize:.60,tint:[.58,.74,.50],branches:6,density:32});
  parkTree(-14.6,17.0, 7.6, 4.2,{base:.43,cell:"olive",cardSize:.60,tint:[.55,.71,.48],branches:6,density:32});
  parkTree(-13.4,21.2, 7.8, 4.3,{base:.42,cell:"olive",cardSize:.62,tint:[.58,.74,.50],branches:6,density:32});
  parkTree(-11.8,25.2, 8.2, 4.6,{base:.42,cell:"olive",cardSize:.62,tint:[.60,.76,.52],branches:6,density:32});

  // (d) Iconic leaning feathery subtropical tree arching beside the '茶具文物館' boulder (54.jpg right-foreground, clear of view-south!)
  parkTree( -8.8,21.8,10.6, 7.2,{leanX:-1.8,leanZ:1.2,base:.42,cell:"pinnate",cardSize:.92,tint:[.74,.86,.60],branches:7,density:20});
  parkTree( -1.6,23.2, 9.6, 6.8,{leanX: 0.8,leanZ:0.6,base:.40,cell:"olive",cardSize:.76,tint:[.66,.80,.56],branches:6,density:22});

  // (e) K.S. Lo Gallery surrounding dense Hong Kong Park canopy (12.jpg, 53.jpg, 52.jpg)
  parkTree( 29.8,31.0,12.0,9.4,{cell:"big",cardSize:1.05,tint:[.64,.78,.54],density:16});
  parkTree( 35.2,55.8,11.6,9.0,{cell:"big",cardSize:1.05,tint:[.62,.76,.52],density:16});
  parkTree( 24.2,60.6,11.0,8.6,{cell:"olive",cardSize:.86,tint:[.66,.80,.56],density:18});

  // (f) Tall slender Hong Kong Park feather palms rising behind the South lawn garden (54.jpg, 11.jpg)
  parkPalm( -4.2,0, 24.5, 9.6, 0.55,-0.20, 101);
  parkPalm( -1.5,0, 25.6, 8.6,-0.35, 0.30, 107);
  parkPalm( 14.2,0, 18.0, 9.2, 0.40, 0.25, 113);

  plantBatch("trees",[.84,.90,.78]);

  // ============================================================================
  // 2. FLOWERING SHRUB BEDS, TIGHT BOULDER COLLAR, CLIPPED HEDGES & POTTED PALMS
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
