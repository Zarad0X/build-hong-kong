// Metres east and south of Exchange Square. The parent supplies the transform
// to The Landmark's map frame. Keep one owner for each span and street detail.
window.buildPedderStreet=(kit,local,{stone,white,trim,iron,grey})=>{
  const {hk,far,ground:g,mat,beam,tube,oval}=kit;
  const green=mat(0x275548),navy=mat(0x284660),yellow=mat(0xe2b746),red=mat(0xa33633);
  const edge=(a,b)=>kit.edge(local(a),local(b));
  const pair=[-1,1];
  function label(e,x,y,d,w,h,text,s=1){
    if(!far)hk.lettering(g,text,w,h,...e.pt(x,y,d),e.r+(s===1?0:Math.PI),"#fffbe6","Arial");
  }
  // World-Wide Plaza to Chater House and the covered portion around the bend.
  const A=[-15.13,191.98],B=[7.91,156.69],C=[14.24,147.11],D=[8.76,141.43];
  const routes=[[[1.37,207.48],[-4.68,207.44],A,[-17.08,190.33]],[A,B,C,D,[7.11,139.38],[-.01,130.58]],
    [B,[4.86,154.76]],[D,[6.72,143.93]]];
  for(const [index,path] of routes.entries()){
    const width=index===0?4.03:3.69;
    for(let i=1;i<path.length;i++){
      const e=edge(path[i-1],path[i]),{w,panel:p}=e,n=Math.ceil(w/1.69);
      p(g,stone,0,6.46,0,w+.69,.669,width);
      p(g,white,0,10.011,0,w+.71,.291,width+.277);
      for(const s of pair){
        const d=width*.5*s;
        p(g,iron,0,6.38,d,w+.46,.198,.142);
        // A railing across a T junction would seal off the shop entrance.
        // Short door connectors share the open landing with the main run.
        if(index>=2||(index===0&&i===3))continue;
        const left=index===1&&(i===1||(i===2&&s<0)||i===4)?1.96:0;
        const right=(index===1&&((i===1&&s<0)||i===3))||(index===0&&i===2&&s>0)?1.96:0;
        const span=w-left-right,u=(left-right)*.5;
        p(g,white,u,7.29,d,span+.18,1.09,.19);
        p(g,white,0,9.839,d,w+.72,.657,.245);
        if(!index)p(g,grey,u,8.66,d,span+.127,1.767,.07);
        p(g,trim,u,7.932,d,span+.119,.105,.279);
        if(far)continue;
        for(let j=0;j<=n;j++)p(g,j%3?trim:white,u+(j/n-.5)*span,8.67,d,j%3?.056:.189,1.947,.197);
        for(let j=0;j<n;j++)p(g,trim,((j+.5)/n-.5)*w,6.101,d*.731,1.23,.073,.272);
        p(g,iron,0,10.245,d,w+.68,.208,.086);
        p(g,trim,u,9.36,d,span+.16,.068,.169);
      }
      if(!far)for(let j=0;j<n;j++){
        p(g,trim,((j+.5)/n-.5)*w,10.182,0,.065,.063,width);
        p(g,white,((j+.5)/n-.5)*w,9.831,0,.837,.093,.26);
      }
    }
  }
  // Cover mitres without leaving a triangular gap at the tight bends.
  for(const point of [[-4.68,207.44],A,[-3.28,173.83],B,C,D]){
    const [x,z]=local(point);
    tube(g,stone,x,3.041,z,.537,6.291,.537,16);
    tube(g,trim,x,.438,z,.729,1.12,.729,16);
    tube(g,white,x,5.889,z,.985,.576,.985,16);
    tube(g,white,x,9.976,z,2.089,.282,2.089,20);
    tube(g,stone,x,6.43,z,1.962,.649,1.962,20);
  }
  // Station E and F. Recess behind the sign, individual approach treads,
  // a bevelled handrail and a partly glazed street screen.
  for(const [a,b,letter] of [[[40.39,225.55],[20.07,219.78],"E"],[[72.16,234.55],[56.88,230.36],"F"]]){
    const e=edge(a,b),{w,panel:p,pt}=e,l=w/2;
    p(g,iron,.885,1.472,0,w-1.77,3.28,4.09);
    p(g,grey,l+.063,1.471,0,.16,3.061,4.203);
    p(g,white,0,3.201,0,w+.77,.406,4.677);
    p(g,trim,0,3.456,0,w+.84,.121,4.784);
    p(g,navy,0,2.815,0,w+.41,.59,4.699);
    for(const s of pair){
      p(g,grey,0,1.712,s*2.087,w,1.92,.155);
      p(g,stone,0,.412,s*2.111,w,1.052,.313);
      p(g,navy,0,2.887,s*2.359,w+.39,.734,.104);
      label(e,-l+4.09,2.884,s*2.43,6.774,.687,letter+"    中環   CENTRAL",s);
      if(far)continue;
      for(let j=0;j<=w/1.32;j++)p(g,trim,j*1.32-l,1.512,s*2.219,.079,2.943,.139);
      p(g,red,-l+.615,2.885,s*2.436,.624,.593,.098);
      p(g,white,-l+.615,2.883,s*2.494,.412,.053,.045);
      p(g,white,-l+.615,2.883,s*2.494,.047,.46,.043);
      beam(g,trim,pt(-l-.27,.912,s*1.67),pt(-l+2.83,.142,s*1.67),.076);
    }
    // The raised approach remains visible above the road plane.
    for(let j=0;j<3;j++)p(g,stone,-l-.81+j*.327,.049+.079*j,0,.335,.201,4.044);
    const end=e;
    p(g,iron,-l+.91,.188,0,1.84,.275,4.06);
    p(g,white,-l+.257,2.479,0,.174,.063,3.83);
    const signEdge=kit.edge([pt(-l,0,-2)[0],pt(-l,0,-2)[2]],[pt(-l,0,2)[0],pt(-l,0,2)[2]]);
    label(signEdge,0,2.815,.219,4.11,.523,letter+"  中環  Central");
    for(let i=0;i<5;i++)end.panel(g,trim,-l+1.511,1.277,i*.78-1.56,.154,2.522,.059);
    p(g,grey,-l+1.584,1.29,0,.057,2.44,4.073);
  }
  // Platforms sit beside the two tracks. Approach fences stop at the crossing.
  for(const [a,b,stop] of [[[-7.2,241.17],[7.98,261.17],"70W"],[[-50.58,175.76],[-33.89,198.18],"27E"]]){
    const e=edge(a,b),{w,panel:p}=e,n=Math.round(w/2.9);
    p(g,stone,0,.018,0,w,.322,1.31);
    p(g,green,0,3.163,0,w-1.86,.239,1.668);
    p(g,white,0,3.013,0,w-1.85,.087,1.65);
    for(const s of pair){
      p(g,yellow,0,.189,.504*s,w-.16,.021,.101);
      p(g,green,0,2.817,.692*s,8.047,.59,.124);
      label(e,0,2.807,.773*s,7.43,.529,stop+"  畢打街  PEDDER ST",s);
    }
    for(let j=0;j<=n;j++){
      const u=(j/n-.5)*(w-2.16);
      p(g,green,u,1.64,.539,.101,3.017,.148);
      if(!far){
        p(g,trim,u,2.971,0,.076,.119,1.562);
        if(j<n)p(g,grey,u+(w-2.16)/n*.5,1.642,.528,(w-2.16)/n-.13,2.141,.066);
      }
    }
    for(const y of [.44,1.061,2.643])p(g,green,0,y,.585,w-2.13,.102,.151);
  }
  window.buildPedderWest(kit,local,{stone,white,trim,iron,grey,green,navy,yellow,red});
  if(far)return;
  pedderLife(kit,edge,label,{stone,white,trim,iron,grey,green,navy,yellow,red});
  const poles=[[-61.68,166.55],[-49.71,182.64],[-36.95,200.3],[-25.23,215.4],[-12.67,228.57],[-.31,245.78],[7.49,255.16]];
  for(let i=1;i<poles.length;i++){
    const {panel:p,pt,w}=edge(poles[i-1],poles[i]);
    tube(g,iron,...pt(-w/2,2.913,0),.079,6.24,.052,10);
    p(g,iron,-w/2,5.837,0,.085,.091,4.57);
    for(const t of pair)p(g,iron,0,5.72,t*1.49,w+.32,.044,.041);
  }
  for(const [a,b] of [[[-47.06,207.94],[-28.54,194.37]],[[-34.68,215.91],[-23.62,230.83]],
    [[-21.82,244.97],[-3.28,231.89]],[[59.63,342.17],[72.66,328.72]],[[79.08,353.74],[84.69,333.59]]]){
    const e=edge(a,b),{w,panel:p,pt}=e,n=Math.floor(w/1.22);
    for(let i=0;i<n;i++)p(g,yellow,((i+.5)/n-.5)*w,.029,0,.348,.038,4.11);
    for(const s of pair){
      const u=s*(w/2+.29),d=s*2.579;
      tube(g,iron,...pt(u,1.96,d),.084,4.293,.076,12);
      p(g,iron,u,3.282,d,.346,1.131,.457);
      p(g,yellow,u,1.18,d,.25,.341,.193);
      for(let i=0;i<3;i++)oval(g,[green,yellow,red][i],...pt(u-.181*s,2.976+i*.327,d),.081,.113,.113);
      for(let i=0;i<5;i++)p(g,trim,u,.51,d+s*i*.729,.065,1.11,.066);
      for(const y of [.19,.864,1.041])p(g,trim,u,y,d+s*1.46,.052,.045,2.92);
    }
  }
};

// Stationary vehicles supply scale. No live timetable or advertising.
function pedderLife(kit,edge,label,materials){
  const {ground:g,tube,oval,beam,tree,mat}=kit;
  const {stone,white,trim,iron,grey,green,navy,yellow,red}=materials;
  const tyre=mat(0x252c30),paint=mat(0x006047),scarlet=mat(0xaa2c25),silver=mat(0xc4c5bf);
  const pair=[-1,1];
  const tram=edge([-47.839,183.516],[-41.577,191.979]);
  const {panel:p,pt}=tram;
  p(g,tyre,0,.345,0,8.716,.49,1.803);
  p(g,paint,0,2.629,0,8.612,4.343,2.132);
  for(const t of pair){
    p(g,grey,0,1.813,t*1.066,8.619,1.097,.057);
    p(g,grey,0,3.986,t*1.069,8.619,1.17,.063);
    for(let j=-5;j<=5;j++){
      const u=.847*j;
      for(const h of [1.827,3.979])p(g,paint,u,h,t*1.117,.093,1.262,.081);
    }
    for(const h of [.586,1.261,2.44,3.36,4.573])p(g,white,0,h,t*1.112,8.677,.044,.045);
    for(const h of [2.124,4.17])p(g,trim,0,h,t*1.114,8.615,.053,.057);
    p(g,grey,3.395*t,1.461,t*1.141,1.471,1.943,.046);
    for(let j=-2;j<=2;j++)p(g,iron,3.395*t+j*.365,1.499,t*1.187,.057,1.948,.054);
    label(tram,0,2.91,t*1.109,5.31,.584,"香 港 電 車    HONG KONG TRAMWAYS",t);
    for(const u of [-2.149,2.149])oval(g,tyre,...pt(u,.296,t*.817),.363,.363,.163,tram.r);
    for(const h of [1.841,3.975]){
      p(g,grey,t*4.332,h,0,.082,1.146,2.09);
      for(let j=-2;j<=2;j++)p(g,paint,t*4.389,h,j*.509,.078,1.181,.059);
      p(g,trim,t*4.417,h+.202,0,.071,.064,2.085);
    }
    p(g,paint,t*4.412,.914,0,.193,.765,2.12);
    p(g,tyre,t*4.571,.524,0,.229,.188,2.219);
    p(g,tyre,t*4.373,2.89,0,.161,.559,1.928);
    p(g,white,t*4.341,4.756,0,.126,.394,.883);
    oval(g,trim,...pt(t*4.51,.957,0),.127,.189,.189,tram.r);
    oval(g,white,...pt(t*4.595,.957,0),.079,.146,.146,tram.r);
    for(const s of pair)oval(g,yellow,...pt(t*4.52,.913,s*.853),.059,.077,.077,tram.r);
    const across=s=>{const [x,,z]=pt(t*4.485,0,s*t);return [x,z]};
    const end=kit.edge(across(1),across(-1));
    label(end,0,2.899,.019,2.136,.442,"筲箕灣  SHAU KEI WAN");
    label(end,0,4.777,.017,1.746,.419,"120");
  }
  p(g,white,0,4.866,0,8.966,.156,2.332);
  p(g,iron,.257,4.991,0,.871,.207,.835);
  beam(g,iron,pt(.31,5.11,0),pt(-3.812,5.694,0),.084);
  p(g,iron,-3.81,5.682,0,.289,.069,.269);

  // Ice House Street, Chater Road and Pedder Street. Local street sections
  // follow road centrelines and leave the kerbs free at the junctions.
  const ice=edge([75.47,333.23],[101.11,251.88]);
  const road=edge([8.55,223.56],[101.11,251.88]);
  const pedder=edge([-17.52,214.94],[30.4,148.21]);
  const east=edge([110.78,252.97],[155.44,266.6]);
  for(const [e,m,side,lamps,name] of [[road,3.64,1,[-39,-12,24,39],"遮打道   Chater Road"],
    [ice,3.21,-1,[-34,-21,3,28],"雪廠街   Ice House Street"],
    [pedder,6.21,1,[-29,-11,17,33],"畢打街   Pedder Street"],[east,4.19,-1,[-18,6,18],"遮打道   Chater Road"]]){
    const {panel:p,w,pt}=e;
    for(const s of pair){
      for(const v of [0,.231])p(g,yellow,0,-.193,s*(m-.48-v),w-3.74,.026,.121);
      p(g,trim,0,-.113,s*m,w-3,.312,.187);
      p(g,stone,0,-.156,s*(m+.672),w-3,.358,1.21);
    }
    for(const u of lamps){
      const d=side*(m+.493);
      tube(g,iron,...pt(u,3.72,d),.093,7.655,.063,12);
      tube(g,iron,...pt(u,.473,d),.162,1.183,.129,12);
      beam(g,iron,pt(u,7.28,d),pt(u,7.839,d-1.12*side),.104);
      p(g,iron,u,7.817,d-1.59*side,.317,.147,1.04);
      p(g,white,u,7.716,d-1.61*side,.278,.075,.92);
      if(u===lamps[0]||u===lamps.at(-1)){
        p(g,navy,u,3.351,d,2.597,.613,.129);
        for(const t of pair)label(e,u,3.339,d+t*.077,2.63,.348,name,t);
      }
      for(const v of [.27,1.13])p(g,iron,u,v,-d,6.594,.061,.064);
      for(let j=-10;j<=10;j++)p(g,trim,u+j*.327,.61,-d,j%5?.039:.089,1.076,.055);
      for(let j=-4;j<=4;j++)p(g,tyre,u+j*.073,-.168,d-side*.698,.043,.038,.29);
    }
  }
  for(const [e,u,d] of [[road,-3.47,1.561],[road,14.74,-1.531],[ice,-4.47,1.221],[pedder,-9.32,-3.16],[east,-4.49,1.59]]){
    const {pt,panel:p}=e;
    p(g,scarlet,u,.469,d,4.635,.629,1.747);
    p(g,grey,u,.979,d,2.703,.642,1.627);
    p(g,silver,u,1.329,d,2.443,.132,1.701);
    p(g,white,u,1.496,d,.266,.203,.647);
    for(const s of pair){
      for(const t of pair){
        oval(g,tyre,...pt(u+1.542*s,.128,d+t*.841),.352,.354,.109,e.r);
        oval(g,trim,...pt(u+1.542*s,.128,d+t*.932),.167,.173,.045,e.r);
        p(g,t===1?red:white,u+2.339*t,.579,d+s*.586,.073,.173,.386);
        beam(g,silver,pt(u+t*1.751,.783,d+s*.804),pt(u+t*1.194,1.322,d+s*.801),.083);
      }
      p(g,silver,u,.988,d+s*.831,.079,.617,.057);
      p(g,white,u,.745,d+s*.886,2.66,.052,.046);
      p(g,tyre,u+2.323*s,.238,d,.115,.149,1.796);
      p(g,yellow,u+2.39*s,.377,d,.067,.158,.433);
    }
  }
  for(const [e,x,d] of [[ice,24,-4.67],[road,20,6.14],[road,-4.1,5.67],[east,6.8,6.84],[pedder,11.9,7.43]]){
    const {pt,panel:p}=e;
    p(g,stone,x,.325,d,3.425,.628,1.319);
    p(g,iron,x,.642,d,3.5,.112,1.413);
    for(let i=-3;i<=3;i++)oval(g,green,...pt(x+.404*i,.791,d),.451,.331,.628,e.r);
    tree(g,...pt(x,.611,d),4.873);
  }
}
