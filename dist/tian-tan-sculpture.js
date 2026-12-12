// Bronze figures, expressed in metres from the top of the main lotus.
window.sculptTianTanBuddha = (h, parent, ground) => {
  const {T,map,v,tau,material,mesh,inst,pipe,loft,sweep,texture} = h;
  const bronze = material("#746053",.51,{metalness:.29});
  const darker = material("#54463d",.62,{metalness:.24});
  const ridge = material("#796657",.55,{metalness:.25});
  const seam = material("#675443",.58,{metalness:.22});
  const upper = new T.Group();
  upper.name="tian_bronze_figure";
  upper.position.y=ground;
  parent.add(upper);
  const gauss = (x,c,s) => Math.exp(-(((x-c)/s)**2));
  const front = t => Math.max(0,Math.cos(t));
  const back = t => Math.max(0,-Math.cos(t));
  const textureColor = new T.Color(), stoneColor = new T.Color("#80765a");
  const bronzeGrain=map?null:texture(256,256,(c,w,h)=>{
    const noise=c.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=(y*w+x)*4;
      const m=124+11*Math.sin(x*.77+y*.96)*Math.sin(x*.73-y*.89)+5*Math.sin(x*1.74+y*2.27);
      noise.data.set([m,m,m,255],i);
    }
    c.putImageData(noise,0,0);
  });
  if(bronzeGrain){bronzeGrain.colorSpace=T.NoColorSpace;bronzeGrain.repeat.set(4,5);}
  function patina(geometry, color, weight = 1) {
    if (map) return color;
    const pos=geometry.attributes.position;
    const out=new Float32Array(pos.count*3);
    for(let i=0;i<pos.count;i++){
      const [x,y,z]=[pos.getX(i),pos.getY(i),pos.getZ(i)];
      const cloud = .5 + .19*Math.sin(x*.78+y*1.37+z*.82) + .18*Math.sin(-x*1.81+y*.65+z*.46) +
        .13*Math.sin(x*3.08-y*.59+z*1.99)*Math.sin(y*1.17-z*.82);
      const stains = Math.max(0,cloud-.43)*.42*weight;
      const highlight = .86+.24*cloud+.021*Math.sin(x*13.4+y*18.1+z*21.6);
      textureColor.copy(color.color).lerp(stoneColor,stains).multiplyScalar(highlight);
      out.set([textureColor.r,textureColor.g,textureColor.b],i*3);
    }
    geometry.setAttribute("color",new T.BufferAttribute(out,3));
    return material("#ffffff",color.roughness,{metalness:color.metalness,vertexColors:true,bumpMap:bronzeGrain,bumpScale:.013});
  }
  function modeled(geometry,m=bronze,weight=1,group=upper){
    return mesh(group,geometry,patina(geometry,m,weight));
  }

  // The raised right arm is on the left when viewed from the stair.
  const garmentProfile=[
    [-.08,6.70,-.59,4.80,5.12],[.74,7.13,-.71,4.88,5.08],[2.25,6.84,-.97,4.34,4.99],
    [4.1,6.24,-1.13,3.63,4.84],[6.4,5.92,-1.31,3.73,4.63],[9.25,6.02,-1.46,3.82,4.20],
    [11.75,6.10,-1.65,3.83,3.92],[14.15,6.14,-1.63,3.79,3.72],[16.05,6.19,-1.43,3.64,3.34],
    [17.15,5.98,-1.20,3.29,2.98],[17.87,4.72,-.93,2.82,2.58],[18.29,3.03,-.64,2.28,2.08],[18.55,1.84,-.40,1.92,1.82]
  ];
  function drapery(x,y,z,angle){
    const facing=front(angle), leather=back(angle);
    const crossover=-1.83+.66*(y-9)+.18*Math.sin(y*.57);
    const cover=T.MathUtils.smoothstep(x-crossover,-.077,.56);
    const neckline=.24*gauss(x,crossover+.17,.36)*gauss(y,13.1,6.3)*facing;
    let folds=0;
    for(let i=0;i<8;i++){
      const coord=y-(2.30+i*.53+4.26*(x*.105)**2+.149*x+.14*Math.sin(x*.93+i*.44));
      folds+=(.225-.018*i)*Math.exp(-((coord/.23)**2));
      folds-=.105*Math.exp(-(((coord-.246)/.21)**2));
    }
    const diagonal=.16*Math.sin(x*3.48+.25*y+.47*Math.sin(y*.72)) * gauss(y,12.3,7.7)*cover;
    const vertical=(.19*Math.sin(angle*25+.10*y+.18*Math.sin(y))+.092*Math.sin(angle*41-y*.39))
      *Math.pow(leather,.38)*gauss(y,9,8.1);
    return neckline+facing*(folds*gauss(y,7.5,5.9)+diagonal)+vertical;
  }
  const torsoGeo=loft(garmentProfile,map?36:116,map?39:120,drapery);
  modeled(torsoGeo);
  // The heavy folds of the crossed legs make a broad and slightly asymmetric seat.
  const lap=[
    [-.12,8.24,1.56,5.58,6.33],[.13,9.06,1.29,6.02,6.82],[.70,9.25,1.34,6.22,6.75],
    [1.65,8.83,1.54,6.32,6.57],[2.31,7.42,1.76,5.96,6.07],[2.65,6.17,1.69,5.66,5.33],
    [3.05,4.87,1.39,5.01,4.36],[3.52,2.66,1.44,3.88,3.26],[3.67,.10,1.45,.13,.11]
  ];
  modeled(loft(lap,map?40:132,map?25:70,(x,y,z,a) => {
    const folds=(.17*Math.cos(9*a+.94*y+.32*Math.sin(2*a))+.075*Math.cos(21*a-1.75*y));
    return folds*(.50+.50*front(a))*gauss(y,1.45,2.05);
  }));
  const oppositeLegs = [
    [[-8.89,1.38,2.71,.436,.721],[-8.01,2.15,3.52,1.26,1.75],[-6.6,2.17,4.66,1.31,1.79],
      [-4.69,2.12,5.57,1.14,1.71],[-2.28,2.43,6.12,.99,1.38],[.35,3.14,5.56,.75,1.03],[3.71,3.73,4.42,.209,.493]],
    [[8.84,1.28,2.45,.461,.69],[8.03,1.91,3.42,1.14,1.58],[6.26,2.23,4.44,1.27,1.73],
      [4.61,2.53,5.22,1.39,1.68],[2.46,2.83,5.57,1.23,1.50],[.27,3.40,5.22,.78,1.20],[-3.110,3.67,4.15,.28,.47]]
  ];
  for(const path of oppositeLegs){
    modeled(sweep(path,map?19:62,map?21:102,(s,a)=>{
      const decay=Math.sin(Math.PI*s)**.67;
      return decay*(.162*Math.cos(a*6.5+s*6.7)+.101*Math.sin(a*10.1+s*10.4)+.053*Math.cos(a*17.3-s*22.8));
    },v(0,1,0)),bronze,.72);
  }
  const foot=[[2.64,3.81,4.05,.35,.47],[2.01,3.72,4.48,.47,.67],[1.03,3.62,4.81,.462,.71],
    [.05,3.71,4.94,.40,.66],[-.82,3.83,5.20,.44,.62],[-1.30,3.81,5.39,.32,.53],[-1.64,3.75,5.37,.050,.095]];
  modeled(sweep(foot,map?16:41,map?17:63,()=>0,v(0,1,0)),bronze,.40);
  if(!map){
    for(let i=0;i<5;i++){
      const z=4.96+i*.187,extension=[.44,.41,.33,.26,.21][i];
      modeled(sweep([[-1.07,3.82,z,.149-i*.013,.151-i*.012],[-1.32,3.80,z+.028,.159-i*.014,.145-i*.012],
        [-1.37-extension,3.78,z+.07,.032,.044]],23,39,()=>0,v(0,1,0)),bronze,.35);
    }
  }

  const rightArm = [
    [-3.41,17.48,-.94,.43,.53],[-4.50,17.22,-.72,1.14,1.30],[-5.24,16.25,-.66,1.43,1.51],[-5.63,15.14,-.59,1.41,1.60],
    [-6.08,12.53,-.09,1.48,1.65],[-6.20,8.88,1.24,1.73,1.75],
    [-6.03,5.13,3.22,1.86,1.49],[-5.58,3.67,4.12,1.87,1.41],[-4.96,5.17,4.48,1.60,1.29],
    [-4.95,7.57,4.59,1.37,1.13],[-4.91,9.32,4.95,1.22,1.01],[-4.86,10.76,5.53,.94,.69],[-4.83,11.45,5.65,.63,.51]
  ];
  const leftArm = [
    [3.14,17.58,-.93,.40,.51],[4.65,17.04,-.76,1.19,1.37],[5.60,15.77,-.59,1.41,1.56],[6.13,12.21,.05,1.45,1.60],
    [6.75,8.90,1.09,1.29,1.42],[6.67,6.78,2.67,1.23,1.40],[6.37,5.24,4.11,1.17,1.30],
    [6.14,4.79,5.1,.84,.74],[5.98,4.65,5.72,.66,.47]
  ];
  for(const path of [rightArm,leftArm]){
    modeled(sweep(path,map?21:76,map?31:126,(s,a)=> {
      const wrinkling=.15*Math.cos(a*7+.35*Math.sin(s*9))+.085*Math.cos(a*12+s*6);
      const wrinkles=.105*Math.cos(s*68-2.1*a)*Math.pow(s,1.7);
      return (wrinkling*Math.sin(Math.PI*s)+wrinkles)*(1+.38*Math.cos(a+1));
    }),bronze,.9);
  }
  // Cloth aprons at the wrists have a rolled cast edge and a recessed, spiralling hem.
  if(!map){
    const collarPaths=[
      [[-6.10,10.39,5.31],[-5.91,10.76,5.92],[-5.08,10.94,6.27],[-4.20,10.66,6.03],[-3.94,10.13,5.56]],
      [[5.05,4.92,5.23],[5.30,5.32,5.35],[5.91,5.56,5.49],[6.77,5.16,5.52],[7.03,4.68,5.51]]
    ];
    for(const path of collarPaths) pipe(upper,ridge,path,.081,12);
  }

  const neck=[
    [17.37,1.99,-.24,1.67,1.70],[17.80,1.91,-.28,1.69,1.71],[18.11,1.84,-.24,1.71,1.67],
    [18.40,1.89,-.16,1.75,1.64],[18.61,1.77,-.08,1.70,1.61],[18.82,1.86,-.06,1.71,1.57],
    [19.02,1.78,.05,1.72,1.52],[19.34,1.84,.04,1.84,1.58],[19.69,1.94,-.11,1.86,1.56]
  ];
  modeled(loft(neck,map?24:88,map?19:64,(x,y,z,a)=>{
    return front(a)*(.11*gauss(y,18.36+.13*x*x,.11)+.095*gauss(y,18.82+.111*x*x,.12));
  }));

  const skull=[
    [19.05,.08,.39,.21,.41],[19.17,.73,.23,1.42,1.05],[19.37,1.21,.08,1.80,1.37],
    [19.67,1.63,-.11,2.10,1.57],[20.10,1.86,-.215,2.19,1.71],[20.60,2.05,-.26,2.23,1.83],
    [21.15,2.21,-.315,2.31,1.88],[21.78,2.30,-.37,2.30,1.95],[22.35,2.29,-.40,2.31,1.97],
    [22.90,2.26,-.44,2.33,2.02],[23.53,2.22,-.49,2.30,2.08],[24.18,2.13,-.55,2.20,2.09],
    [24.62,1.99,-.52,2.04,1.99],[25.04,1.72,-.56,1.77,1.76],[25.42,1.27,-.58,1.27,1.24],
    [25.74,.64,-.58,.64,.62],[25.92,.14,-.58,.14,.14]
  ];
  function faceRelief(x,y,z,a){
    const s=Math.abs(x);
    const bridge=.49*gauss(x,0,.303)*gauss(y,21.85,.834);
    const nose=.59*gauss(x,0,.388)*gauss(y,21.21,.32)+.24*gauss(s,.365,.157)*gauss(y,21.11,.15);
    const orbit=-.12*gauss(s,1.02,.69)*gauss(y,22.23,.43);
    const projection=.143*gauss(s,1.04,.73)*gauss(y,22.54-.17*(s-.98)**2,.191)
      +.13*gauss(s,.96,.615)*gauss(y,22.11+.21*(1-(s-1.0)**2),.199);
    const cheek=.233*gauss(s,1.34,.641)*gauss(y,21.04,.99);
    const lips=.102*gauss(x,0,.59)*gauss(y,20.39,.17)+.108*gauss(x,0,.60)*gauss(y,20.25,.14);
    const muzzle=.097*gauss(x,0,.57)*gauss(y,20.60,.25);
    const underLip=-.10*gauss(x,0,.40)*gauss(y,20.14,.085);
    const chin=.134*gauss(x,0,.81)*gauss(y,19.77,.29);
    return Math.pow(front(a),.90)*(bridge+nose+orbit+projection+cheek+lips+muzzle+underLip+chin);
  }
  const headGeo=loft(skull,map?43:180,map?49:161,faceRelief);
  modeled(headGeo,bronze,.48);
  function headSurface(x,y){
    const row=h.sample(skull,y);
    const angle=Math.asin(T.MathUtils.clamp(x/row[1],-.999,.999));
    return row[2]+Math.cos(angle)*(row[3]+faceRelief(x,y,0,angle));
  }
  function faceStroke(path,radius,m=bronze,push=.006){
    pipe(upper,m,path.map(([x,y])=>[x,y,headSurface(x,y)+push]),radius,map?6:12);
  }
  for(const sign of [-1,1]){
    const reflected=path=>path.map(([x,y])=>[sign*x,y]);
    const brow=[[.37,22.51],[.57,22.69],[.85,22.82],[1.12,22.85],[1.40,22.76],[1.63,22.60],[1.77,22.44]];
    const eye=[[.42,22.097],[.65,22.073],[.92,22.051],[1.19,22.078],[1.43,22.127],[1.60,22.203],[1.69,22.218]];
    faceStroke(reflected(brow),.036,ridge,-.016);
    faceStroke(reflected(eye),.020,darker,.004);
    faceStroke(reflected(eye.map(([x,y],i)=>[x,y+(.029+.012*Math.sin(i*Math.PI/6))])),.028,ridge,.005);
    faceStroke(reflected(eye.map(([x,y])=>[x,y-.043])),.020,ridge,.003);
    faceStroke(reflected([[.21,21.082],[.31,21.039],[.395,21.052],[.462,21.086]]),.022,darker,.012);
    const ear=[
      [sign*2.09,19.33,-.18,.13,.24],[sign*2.25,19.47,.016,.30,.36],
      [sign*2.30,20.27,.17,.255,.30],[sign*2.32,21.04,.09,.221,.31],
      [sign*2.47,21.61,.032,.265,.347],[sign*2.56,22.14,-.11,.312,.404],
      [sign*2.54,22.59,-.16,.225,.31],[sign*2.42,22.72,-.18,.048,.082]
    ];
    modeled(sweep(ear,map?12:27,map?14:54),bronze,.56);
    if(!map){
      pipe(upper,ridge,[[sign*2.21,19.58,.332],[sign*2.40,20.21,.465],[sign*2.42,21.16,.482],[sign*2.65,21.91,.383],
        [sign*2.67,22.22,.315],[sign*2.50,22.43,.275]],.068,12);
      pipe(upper,darker,[[sign*2.34,20.34,.468],[sign*2.31,20.94,.435],[sign*2.44,21.67,.402],[sign*2.52,22.12,.325]],.037,10);
    }
  }
  const peace=[[-.635,20.417],[-.45,20.365],[-.247,20.397],[0,20.367],[.258,20.391],[.451,20.368],[.631,20.421]];
  faceStroke(peace,.035,darker,.006);
  faceStroke([[-.577,20.337],[-.329,20.241],[-.018,20.22],[.302,20.251],[.57,20.337]],.031,ridge,.021);
  if(!map){
    const whiteCurl=[];
    for(let j=0;j<=64;j++){
      const r=.021+.108*j/64,a=j/64*tau*1.66;
      whiteCurl.push([r*Math.sin(a),22.96+r*Math.cos(a)]);
    }
    faceStroke(whiteCurl,.020,ridge,.024);
  }

  // Rounded tapering conch curls are placed row by row along the asymmetric hairline.
  // The original has small spiral faces on each curl instead of a dotted texture.
  const hairMat=material("#615347",.62,{metalness:.23});
  const hairBright=material("#7b6853",.57,{metalness:.24});
  const hairCap=[
    [21.95,.24,-.63,.29,.53],[22.25,1.86,-.58,1.32,1.81],[22.85,2.27,-.62,1.72,1.99],[23.53,2.31,-.60,2.10,2.15],
    [24.19,2.25,-.62,2.28,2.20],[24.73,2.07,-.61,2.15,2.07],[25.19,1.76,-.60,1.79,1.78],
    [25.64,1.42,-.58,1.43,1.42],[26.04,1.11,-.57,1.15,1.11],[26.26,.75,-.57,.73,.74],[26.40,.02,-.57,.02,.02]
  ];
  const hairline = a=>21.64+1.86*front(a)**.68+.15*back(a);
  const capGeo=h.skin(map?46:112,map?19:56,(a,t)=>{
    const start=hairline(a), y=start+(26.4-start)*t;
    const q=h.sample(hairCap,y), depth=Math.cos(a)>0?q[3]:q[4];
    let x=Math.sin(a)*q[1], z=q[2]+Math.cos(a)*depth;
    if(front(a)>0){
      const [rx]=[h.sample(skull,Math.min(y,25.90))[1]];
      if(Math.abs(x)<rx&&y<25.28)z=Math.max(z,headSurface(x,y)+.016);
    }
    return v(x,y,z);
  },true);
  modeled(capGeo,hairMat,.45);
  const curlHead = h.skin(map?9:17,map?6:13,(a,t)=>{
    const r=Math.sin(Math.PI*t)*(.99-.26*t), y=-.20+1.13*t;
    return v(r*Math.sin(a),y,r*Math.cos(a));
  },true);
  const shellN=v(0,1,0);
  const curlCurve=map?null:new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:25},(_,i)=>{
    const t=i/24,n=t*tau*1.37,r=.09+.61*t;
    return v(Math.sin(n)*r,.838-.37*t,Math.cos(n)*r);
  })),24,.091,5,false);
  const rowCount=map?7:13;
  for(let row=0;row<rowCount;row++){
    const fraction=row/(rowCount-.68);
    const count=Math.round(T.MathUtils.lerp(map?22:41,map?6:13,fraction**2.5));
    for(let i=0;i<count;i++){
      const a=tau*(i+.5*(row%2))/count;
      const y=hairline(a)+(26.31-hairline(a))*fraction+.045;
      const q=h.sample(hairCap,y), x=q[1]*Math.sin(a);
      const rx=h.sample(skull,Math.min(y,25.91))[1];
      const capZ=q[2]+Math.cos(a)*(front(a)>0?q[3]:q[4]);
      const z=front(a)>0&&Math.abs(x)<rx&&y<25.27?Math.max(capZ,headSurface(x,y)+.010):capZ;
      const radius=(map?.225:.191)*(.96+.15*Math.sin(a*6+row*.731));
      const n=v(Math.sin(a)*(.9-fraction*.68),.08+.8*fraction**2- .17*(1-fraction)*back(a),Math.cos(a)*(.9-fraction*.68)).normalize();
      const rot=new T.Quaternion().setFromUnitVectors(shellN,n);
      const c=v(x,y,z);
      inst(upper,curlHead,i%7===0?hairBright:hairMat,c,v(radius,radius*.71,radius),rot);
      if(curlCurve)inst(upper,curlCurve,hairBright,c,v(radius,radius*.71,radius),rot);
    }
  }

  // Palm geometry keeps the fingers in their photographed order and posture.
  const rightPalm=[
    [10.62,.454,5.57,.37,.50,-4.91],[11.00,.651,5.71,.47,.46,-4.89],
    [11.46,.874,5.84,.56,.47,-4.96],[11.93,1.067,5.91,.57,.43,-5.00],
    [12.36,1.03,5.84,.53,.38,-5.07],[12.72,.96,5.75,.414,.29,-5.13],[12.99,.739,5.685,.365,.241,-5.23],
    [13.20,.542,5.651,.255,.192,-5.26],[13.39,.253,5.667,.157,.134,-5.29],[13.49,.070,5.688,.062,.077,-5.30]
  ];
  modeled(loft(rightPalm,map?25:68,map?22:61,(x,y,z,a)=>.14*front(a)*gauss(x,-4.29,.589)*gauss(y,11.79,.73)),bronze,.55);
  modeled(sweep([[-4.59,10.90,5.74,.26,.28],[-4.27,11.28,5.94,.37,.35],[-4.20,11.74,6.09,.34,.30],
    [-4.13,12.12,6.13,.27,.257],[-4.12,12.31,6.12,.12,.147]],map?12:30,map?12:41),bronze,.47);
  const fingers=[
    [[-5.81,12.49,5.78,.247,.275],[-6.10,13.12,5.78,.236,.229],[-6.17,13.72,5.83,.195,.197],[-6.15,13.98,5.83,.026,.027]],
    [[-5.58,12.56,5.75,.249,.280],[-5.68,13.54,5.74,.253,.222],[-5.71,14.391,5.79,.211,.209],[-5.67,14.61,5.82,.031,.029]],
    [[-5.16,12.66,5.76,.268,.287],[-5.23,13.62,5.77,.273,.244],[-5.25,14.73,5.88,.223,.204],[-5.20,14.98,5.93,.024,.031]],
    [[-4.81,12.56,5.76,.269,.274],[-4.72,13.51,5.77,.247,.226],[-4.69,14.32,5.90,.203,.190],[-4.66,14.52,5.96,.027,.026]],
    [[-4.27,11.41,5.99,.38,.33],[-4.01,11.99,6.12,.299,.269],[-3.83,12.68,6.15,.25,.22],[-3.92,13.29,6.22,.208,.175],[-4.00,13.49,6.25,.026,.030]]
  ];
  for(const path of fingers) modeled(sweep(path,map?12:32,map?16:62,(s,a)=>.020*Math.cos(s*19.0)*Math.sin(Math.PI*s)),bronze,.48);

  const leftPalm=[
    [5.98,4.66,5.24,.65,.45],[5.93,4.60,5.73,.882,.40],[5.85,4.58,6.14,1.01,.347],
    [5.76,4.48,6.56,.951,.286],[5.67,4.35,6.89,.78,.242]
  ];
  modeled(sweep(leftPalm,map?21:52,map?22:60),bronze,.50);
  for(let j=0;j<4;j++){
    const x=4.95+j*.413, z=6.42+j*.048;
    const reach=[.94,1.19,1.31,1.08][j];
    modeled(sweep([[x,4.405,z,.222,.235],[x-.04,4.306,z+.34,.225,.193],
      [x-.087,4.115,z+reach*.78,.18,.153],[x-.13,4.047,z+reach,.043,.046]],map?10:29,map?11:47),bronze,.52);
  }
  modeled(sweep([[6.49,4.58,5.65,.29,.254],[6.79,4.50,6.12,.252,.223],[6.91,4.36,6.58,.208,.197],[6.78,4.29,6.81,.037,.040]],map?12:30,map?13:52),bronze,.53);
  if(!map){
    function wheel(cx,cy,cz,r,vertical){
      const at=(a,d)=>vertical?[cx+Math.cos(a)*d,cy+Math.sin(a)*d,cz]:[cx+Math.cos(a)*d,cy,cz+Math.sin(a)*d];
      for(const radius of [r,r*.865,r*.22]){
        pipe(upper,seam,Array.from({length:63},(_,i)=>at(i*tau/62,radius)),.0105,5);
      }
      for(let i=0;i<12;i++) pipe(upper,seam,[at(i*tau/12,r*.22),at(i*tau/12,r*.87)],.008,4);
    }
    wheel(-5.16,11.97,6.466,.348,true);
    wheel(5.73,4.934,6.26,.303,false);
    for(const i of [0,1,2,3]){
      const path=fingers[i];
      for(const t of [.39,.66]){
        const base=h.interpolate(path,t);
        const [x,y,z]=base;
        pipe(upper,seam,[[x-.11,y+.016,z+.206],[x,y+.002,z+.235],[x+.105,y+.011,z+.209]],.0085,6);
      }
    }
    // Two parallel rolled edges frame the chest panel seen in the monastery close-ups.
    const drape=[];
    function outerRobe(x,y){
      const col=h.sample(garmentProfile,y);
      const phase=Math.asin(T.MathUtils.clamp(x/col[1],-.98,.98));
      return col[2]+(col[3]+drapery(x,y,0,phase))*Math.cos(phase);
    }
    for(let i=0;i<=60;i++){
      const y=9+i*.151;
      const x=-1.79+(y-9)*.66+.18*Math.sin(y*.57);
      drape.push([x,y,outerRobe(x,y)+.04]);
    }
    pipe(upper,ridge,drape,.046,9);
    pipe(upper,seam,drape.map(([x,y,z])=>[x+.14,y,z-.041]),.028,7);
    // Low-relief Buddhist emblem cast on the chest panel.
    for(const points of [[[-.35,.34],[-.35,0],[.35,0],[.35,-.34]],
      [[-.34,-.34],[0,-.34],[0,.34],[.34,.34]]]){
      const marked=points.map(([u,b])=>{
        const x=.05+u,y=14.37+b;
        return [x,y,outerRobe(x,y)+.019];
      });
      for(let i=0;i<marked.length-1;i++)pipe(upper,ridge,[marked[i],marked[i+1]],.033,6);
    }
    for(let j=0;j<9;j++){
      const y0=10.1+j*.763, x0=-1.44+(y0-9)*.66+.18*Math.sin(y0*.57);
      const border=[];
      for(let i=0;i<=39;i++){
        const a=1.49*tau*i/39, r=.040+.156*i/39;
        const x=x0+r*Math.sin(a)+.020*i/39, y=y0+r*Math.cos(a);
        border.push([x,y,outerRobe(x,y)+.009]);
      }
      pipe(upper,seam,border,.012,6);
    }
  }
  return upper;
};
