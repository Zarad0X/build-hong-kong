// Long lists of whole numbers (the vertices and triangles of sculpted parts) in a shorter form for the published
// site. src/ keeps the plain numbers, which people and diffs can read. The page gets back exactly the same list.
//
// Neighbouring vertices lie close together, so each number is written as its difference from the one `stride` places
// before (3 for x,y,z), in 5-bit pieces of the base-64 alphabet, as source maps do. The text stays text: the server
// compresses it further, better than it does base-64 of bytes.
import {deflateRawSync} from "node:zlib";

const alphabet="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const list=/\[(?:-?\d{1,8},){300,}-?\d{1,8}\]/g;

function encode(values,stride){
  let text="";
  for(let i=0;i<values.length;i++){
    const step=values[i]-(i<stride?0:values[i-stride]);
    let rest=step<0?-2*step-1:2*step;
    do{const piece=rest%32;rest=Math.floor(rest/32);text+=alphabet[piece+(rest?32:0)];}while(rest);
  }
  return text;
}

// Runs in the page, so it is written out in full in the bundle.
export function hkNums(text,stride){
  const out=[];
  for(let i=0,value=0,scale=1;i<text.length;i++){
    const c=text.charCodeAt(i),piece=c>96?c-71:c>64?c-65:c>47?c+4:c===43?62:63;
    value+=(piece&31)*scale;
    if(piece&32){scale*=32;continue;}
    const n=out.length;
    out.push((value%2?-(value+1)/2:value/2)+(n<stride?0:out[n-stride]));
    value=0;scale=1;
  }
  return out;
}
export const unpacker=`window.hkNums=${hkNums};`;

export function pack(code){
  return code.replace(list,plain=>{
    const values=JSON.parse(plain);
    const [text,stride]=[1,2,3].map(n=>[encode(values,n),n]).map(t=>[...t,deflateRawSync(t[0]).length]).sort((a,b)=>a[2]-b[2])[0];
    const back=hkNums(text,stride);
    // JSON.parse reads "-0" as -0, which no exporter writes; everything else must come back as it was.
    if(back.length!==values.length||back.some((v,i)=>v!==values[i]))throw new Error("A packed list of numbers does not read back the same.");
    return `hkNums("${text}",${stride})`;
  });
}
