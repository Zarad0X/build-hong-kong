// The same material on a photograph and on the model, in numbers. Used by
// `npm run match -- <id> --look cams.json`, where a camera may name boxes to measure:
//   "swatches":{"灰泥牆":{"photo":[x,y,w,h],"model":[x,y,w,h]}}   fractions of each picture
// Two photographs of one wall differ too (weather, white balance), so small gaps mean nothing, and
// brightness counts for less than hue and saturation. See studio/QUALITY.md「量色」.

// Mean colour in CIELAB, and how uneven the surface is: `blotch` between patches a tenth of the
// box wide (stains, repairs, weathering), `grain` within them (joints, texture). Runs in the page.
export function swatch({data,width,height}){
  const lin=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;},f=t=>t>.008856?Math.cbrt(t):7.787*t+16/116;
  const cells=10,sum=new Float64Array(cells*cells),sq=new Float64Array(cells*cells),n=new Float64Array(cells*cells);
  let L=0,A=0,B=0,count=0;const rgb=[0,0,0];
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const i=(y*width+x)*4;if(data[i+3]<250)continue;
    const r=lin(data[i]),g=lin(data[i+1]),b=lin(data[i+2]);
    const X=f((.4124*r+.3576*g+.1805*b)/.9505),Y=f(.2126*r+.7152*g+.0722*b),Z=f((.0193*r+.1192*g+.9505*b)/1.089),l=116*Y-16;
    L+=l;A+=500*(X-Y);B+=200*(Y-Z);count++;for(let k=0;k<3;k++)rgb[k]+=data[i+k];
    const c=Math.min(cells-1,Math.floor(y/height*cells))*cells+Math.min(cells-1,Math.floor(x/width*cells));
    sum[c]+=l;sq[c]+=l*l;n[c]++;
  }
  if(!count)return null;
  L/=count;A/=count;B/=count;
  let between=0,within=0,used=0;
  for(let c=0;c<n.length;c++)if(n[c]){const m=sum[c]/n[c];between+=(m-L)**2;within+=Math.max(0,sq[c]/n[c]-m*m);used++;}
  return {rgb:rgb.map(v=>Math.round(v/count)),L,a:A,b:B,chroma:Math.hypot(A,B),hue:(Math.atan2(B,A)*180/Math.PI+360)%360,
    blotch:Math.sqrt(between/used),grain:Math.sqrt(within/used)};
}

// A box that takes in the sky, a window or a second material measures nothing useful.
export function misplaced(photo,model,empty=0){
  if(!photo||!model||empty>.02)return "模型那一框落到了模型以外的空白處";
  if(photo.blotch>14)return "照片那一框似乎不只一種材料，或一半受光一半陰影";
  if(model.blotch>14)return "模型那一框似乎不只一種材料，或一半受光一半陰影";
  return "";
}

// What to change on the model. `large` gaps are fixed, or explained in the camera's `why`.
export function compareSwatch(photo,model){
  const notes=[];let large=false;
  const say=(text,big)=>{notes.push(text);large||=big;};
  const c=model.chroma-photo.chroma,l=model.L-photo.L,turn=((model.hue-photo.hue+540)%360)-180;
  // The hue of a near-grey means nothing: measure it as a distance in the a–b plane.
  const shift=2*Math.sqrt(model.chroma*photo.chroma)*Math.abs(Math.sin(turn*Math.PI/360));
  if(Math.abs(c)>6)say(`${c>0?"太鮮豔":"太灰"}：飽和度 ${model.chroma.toFixed(0)}，照片 ${photo.chroma.toFixed(0)}`,Math.abs(c)>12);
  if(shift>5){
    const names=[[20,"紅"],[50,"橙紅"],[75,"橙"],[105,"黃"],[140,"黃綠"],[190,"綠"],[250,"青藍"],[310,"藍紫"],[345,"粉紅"],[361,"紅"]],name=h=>names.find(([to])=>h<to)[1];
    const [m,p]=[name(model.hue),name(photo.hue)];
    say(m===p?`色相差 ${Math.abs(turn).toFixed(0)}°，同屬偏${m}`:`色相偏${m}，照片偏${p}`,shift>10);
  }
  if(Math.abs(l)>10)say(`${l>0?"太亮":"太暗"}：亮度 ${model.L.toFixed(0)}，照片 ${photo.L.toFixed(0)}（先確認兩邊同是受光面或同是陰影）`,Math.abs(l)>20);
  if(photo.blotch>2.5&&model.blotch<photo.blotch*.5)say(`太乾淨：大片深淺起伏 ${model.blotch.toFixed(1)}，照片 ${photo.blotch.toFixed(1)}，缺污漬、水痕或修補的色差`,photo.blotch>5&&model.blotch<photo.blotch*.35);
  if(photo.grain>3&&model.grain<photo.grain*.4)say(`太平滑：細紋理 ${model.grain.toFixed(1)}，照片 ${photo.grain.toFixed(1)}`,false);
  if(model.blotch>4&&model.blotch>photo.blotch*2.2)say(`太花：大片深淺起伏 ${model.blotch.toFixed(1)}，照片 ${photo.blotch.toFixed(1)}`,false);
  return {notes,large};
}

export const box=b=>Array.isArray(b)&&b.length===4&&b.every(Number.isFinite)&&b[0]>=0&&b[1]>=0&&b[2]>0&&b[3]>0&&b[0]+b[2]<=1.0001&&b[1]+b[3]<=1.0001;
