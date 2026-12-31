// Thumbnails for the packed site. They are 160 pixels wide and shown at 52, and as full-colour PNG they were a third of
// a first visit. Here each gets a palette of its own of at most 256 colours, still as PNG, so nothing else changes.
import {deflateSync,inflateSync,crc32} from "node:zlib";

const SIGNATURE=Buffer.from([137,80,78,71,13,10,26,10]);
// 8-bit RGB or RGBA without interlacing, which is what browsers write. Anything else gives null.
export function decode(file){
  if(!file.subarray(0,8).equals(SIGNATURE))return null;
  let at=8,head;const data=[];
  while(at<file.length){const n=file.readUInt32BE(at),type=file.toString("latin1",at+4,at+8),body=file.subarray(at+8,at+8+n);at+=n+12;if(type==="IHDR")head=body;if(type==="IDAT")data.push(body);}
  const width=head.readUInt32BE(0),height=head.readUInt32BE(4),size={2:3,6:4}[head[9]];
  if(head[8]!==8||!size||head[12])return null;
  const raw=inflateSync(Buffer.concat(data)),row=width*size,lines=Buffer.alloc(row*height),rgba=new Uint8Array(width*height*4);
  for(let y=0;y<height;y++){
    const filter=raw[y*(row+1)],o=y*row;
    for(let x=0;x<row;x++){
      const a=x>=size?lines[o+x-size]:0,b=y?lines[o+x-row]:0,c=x>=size&&y?lines[o+x-row-size]:0,p=a+b-c,pa=Math.abs(p-a),pb=Math.abs(p-b),pc=Math.abs(p-c);
      lines[o+x]=raw[y*(row+1)+1+x]+[0,a,b,a+b>>1,pa<=pb&&pa<=pc?a:pb<=pc?b:c][filter];
    }
  }
  for(let i=0;i<width*height;i++){for(let k=0;k<size;k++)rgba[i*4+k]=lines[i*size+k];if(size===3)rgba[i*4+3]=255;}
  return {width,height,rgba};
}
// Boxes of colours are cut in two where they differ most, then every colour settles with its nearest.
export function palette({rgba},most=256){
  const found=new Map();
  for(let i=0;i<rgba.length;i+=4){const a=rgba[i+3],key=a?(rgba[i]<<24|rgba[i+1]<<16|rgba[i+2]<<8|a)>>>0:0;found.set(key,(found.get(key)??0)+1);}
  const colours=[...found].map(([key,n])=>({n,v:[key>>>24,key>>>16&255,key>>>8&255,key&255]}));
  const measure=list=>{
    const sum=[0,0,0,0],square=[0,0,0,0];let n=0;
    for(const c of list){n+=c.n;for(let k=0;k<4;k++){sum[k]+=c.v[k]*c.n;square[k]+=c.v[k]**2*c.n;}}
    const spread=sum.map((s,k)=>square[k]-s*s/n),axis=spread.indexOf(Math.max(...spread));
    return {list,mean:sum.map(s=>s/n),axis,worth:list.length>1?spread[axis]:0};
  };
  const boxes=[measure(colours)];
  while(boxes.length<most){
    const box=boxes.reduce((a,b)=>b.worth>a.worth?b:a);if(!box.worth)break;
    const cut=box.mean[box.axis];
    boxes.splice(boxes.indexOf(box),1,measure(box.list.filter(c=>c.v[box.axis]<=cut)),measure(box.list.filter(c=>c.v[box.axis]>cut)));
  }
  let means=boxes.map(box=>box.mean);
  for(let round=0;round<6;round++){
    const groups=means.map(()=>[]);
    for(const c of colours){let best=0,least=Infinity;for(let i=0;i<means.length;i++){const m=means[i],d=(c.v[0]-m[0])**2+(c.v[1]-m[1])**2+(c.v[2]-m[2])**2+(c.v[3]-m[3])**2;if(d<least){least=d;best=i;}}c.at=best;groups[best].push(c);}
    if(round<5)means=means.map((m,i)=>groups[i].length?measure(groups[i]).mean:m);
  }
  const index=new Map(colours.map(c=>[(c.v[0]<<24|c.v[1]<<16|c.v[2]<<8|c.v[3])>>>0,c.at]));
  const pixels=new Uint8Array(rgba.length/4);
  for(let i=0;i<pixels.length;i++){const j=i*4,a=rgba[j+3];pixels[i]=index.get(a?(rgba[j]<<24|rgba[j+1]<<16|rgba[j+2]<<8|a)>>>0:0);}
  return {colours:means.map(m=>m.map(Math.round)),pixels};
}
export function encode({width,height},{colours,pixels}){
  const chunk=(type,body)=>{const out=Buffer.alloc(body.length+12);out.writeUInt32BE(body.length,0);out.write(type,4,"latin1");body.copy(out,8);out.writeUInt32BE(crc32(out.subarray(4,body.length+8)),body.length+8);return out;};
  // Those one can see through first: what follows them needs no entry in tRNS.
  const order=colours.map((c,i)=>i).sort((a,b)=>colours[a][3]-colours[b][3]),place=[];order.forEach((from,to)=>{place[from]=to;});
  const head=Buffer.alloc(13);head.writeUInt32BE(width,0);head.writeUInt32BE(height,4);head[8]=8;head[9]=3;
  const raw=Buffer.alloc((width+1)*height);for(let y=0;y<height;y++)for(let x=0;x<width;x++)raw[y*(width+1)+1+x]=place[pixels[y*width+x]];
  return Buffer.concat([SIGNATURE,chunk("IHDR",head),chunk("PLTE",Buffer.from(order.flatMap(i=>colours[i].slice(0,3)))),
    chunk("tRNS",Buffer.from(order.map(i=>colours[i][3]).filter(a=>a<255))),chunk("IDAT",deflateSync(raw,{level:9})),chunk("IEND",Buffer.alloc(0))]);
}
export function lighter(file){
  const picture=decode(file);if(!picture)return file;
  const small=encode(picture,palette(picture));
  return small.length<file.length?small:file;
}
