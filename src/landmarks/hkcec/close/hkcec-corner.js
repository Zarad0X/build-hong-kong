// The south end close by: the stone corner block beside the link to the old wing with its two ways in for cars, the recess
// above it under the east eave, and the foot of the west lobby under the link. Heights, bands and plans: official 3D model.
// Columns, fascia and panel in the recess: rays from the photograph of June 2016. Openings: also March 2021.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).corner=K=>{
  const{T,mat,m,body,box,tube,wall,bands,flat,strip,lights,plan:p}=K;
  // A piece of a path between two distances along it, with the distance itself.
  const part=(path,a,b)=>{const q=K.along(path,99),o=[],at=s=>{let i=1;while(i<q.length-1&&q[i][2]<s)i++;const[c,d]=[q[i-1],q[i]],f=(s-c[2])/(d[2]-c[2]);return[c[0]+(d[0]-c[0])*f,c[1]+(d[1]-c[1])*f];};o.push(at(a));for(const r of q)if(r[2]>a+.01&&r[2]<b-.01)o.push([r[0],r[1]]);o.push(at(b));return o;};
  const length=path=>K.along(path,99).at(-1)[2];

  // ---- the block. Courses from the foot up: two thin dark ones below the pale band, three grey ones above it, 7.5 m apart.
  const south=[[-73.2,-79.95],[-73.9,-79.9],[-77.5,-79.5],[-85.1,-77.7]],east=[[-85.1,-77.7],[-86,-73],[-87.6,-64.7],[-89.24,-56.3]];
  const rows=[[2.35,0],[2.6,1],[4.9,0],[5.2,1],[6.25,0],[8.2,2],[12.65,0],[13.25,3],[20.2,0],[20.8,3],[27.75,0],[28.35,3],[31,0]],skin=[m.stone,m.course,m.paleStone,m.course];
  const stack=(path,y0,y1,grey=Infinity)=>{let y=0;const L=length(path);for(const[top,k]of rows){const a=Math.max(y,y0),b=Math.min(top,y1);y=top;if(b-a<.02)continue;
    if(k===3&&grey<L){wall(skin[3],part(path,0,grey),a,b);wall(m.stone,part(path,grey,L),a,b);}else wall(skin[k],path,a,b);}};
  const door=3.3,low=7.8;
  stack(south,0,low);stack(south.slice(1),low,31);
  stack(part(east,0,.9),0,door);stack(part(east,5.75,length(east)),0,door);stack(east,door,low);
  stack([east[3],[-93.2,-56.7]],0,low);const upper=[...east.slice(0,3),[-90.4,-50.4]];stack(upper,low,11.3);
  stack(east.slice(0,3),11.3,27.6,10.72);stack([...east.slice(0,3),[-89.8,-54]],27.6,31,10.72);
  // Where the link passes over, its opening towards the car park is as wide as the bay beneath it.
  const under=[[-65.2,-79.64],[-70.9,-80],[-73.2,-79.95]];stack(under,door,low);wall(m.paleStone,[[-61.8,-79.3],[-73.9,-79.9]],low,8.7);

  // ---- the two ways in: bare dark walls, a ceiling with strip lamps, a striped column. Boards stay blank.
  const bare=mat("#55524d",.88,.02),roof=mat("#3c3b38",.9,.02),lamp=mat("#ffe6bd",.7,0,{emissive:"#ffe6bd",emissiveIntensity:1.7}),yellow=mat("#c9a63a",.7,.05);lights.push([lamp,1.7,2.8]);
  const way=(path,tiles)=>{wall(bare,path,0,door-.02);flat(roof,path,door-.03,{down:true});flat(bare,path,.02);for(const[x,z,a]of tiles)box(body,lamp,x,door-.1,z,1.3,.07,.16,a);};
  const e0=part(east,.9,5.75);way([e0[0],[-78.4,-75.6],[-79.3,-70.7],e0.at(-1)],[[-83.6,-74.6,-.21],[-80.7,-74,-.21]]);
  way([under[0],[-65.2,-73.9],[-73.2,-74.2],under[2]],[[-70.9,-77.6,0],[-67.4,-77.6,0],[-69.2,-75.4,0]]);
  box(body,bare,-69.4,door/2,-78.6,.5,door,.5);for(const y of[.25,.75,1.25])box(body,yellow,-69.4,y,-78.6,.54,.25,.54);
  box(body,mat("#24508c",.5,.05),-79.05,1.7,-72.2,.08,1.5,.9,-.2);

  // ---- the recess: the glass stands back in the shade, with a pale fascia across it, and round columns along it.
  const upE=p.upE,fascia=mat("#85878a",.8,.05),shaft=mat("#8c8d8f",.6,.05),at=z=>{let i=1;while(i<upE.length-1&&upE[i][1]<z)i++;const[a,b]=[upE[i-1],upE[i]];return[a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]),z];};
  const along=(a,b)=>[at(a),...upE.slice(0,9).filter(q=>q[1]>a&&q[1]<b),at(b)];
  strip(fascia,along(-45,24),33,3.9,.05,.4,{step:3,lid:(x,z)=>p.lidE(x,z)+.4});
  strip(fascia,along(-72.7,-67.1),36.2,2.2,.05,.5);strip(fascia,along(1,13),29.4,.3,.05,.3);
  // One row, 13 m apart: here it stands at the glass, further north (hkcec-walls.js) in front of it. Two thinner posts.
  for(const[z,r]of[[-64.2,.5],[-50.4,.5],[-38.6,.5],[-25.5,.5],[-66.6,.3],[-51.8,.3]]){const x=at(z)[0]-.35,h=p.lidE(x,z);tube(body,shaft,x,(25.4+h)/2,z,r,h-25.4);}
  // Two short rails on the edge of the block (March 2021).
  for(const[a,b]of[[[-87.45,-65.6],[-87.75,-64.1]],[[-88.33,-61.2],[-88.62,-59.75]]]){const w=Math.hypot(b[0]-a[0],b[1]-a[1]);for(const q of[a,b])tube(body,shaft,q[0]+.25,31.2,q[1],.03,.4);box(body,shaft,(a[0]+b[0])/2+.25,31.4,(a[1]+b[1])/2,.06,.06,w,Math.atan2(b[0]-a[0],b[1]-a[1]));}
  // The round plant room on the deck behind the parapet.
  const drum=[[-64.3,-66.6],[-66.8,-67.2],[-68.7,-67.6],[-70.3,-67.6],[-71.9,-67.3],[-73.3,-66.6],[-74.5,-65.6],[-75.4,-64.3],[-76.2,-62.8],[-76.9,-60.5],[-77.3,-57],[-77,-55.3],[-76.5,-53.9],[-75.6,-52.7],[-74.5,-51.8],[-73,-51]];
  wall(m.plant,drum,25.4,32.7);flat(m.roof,drum,32.7);

  // ---- the foot of the west lobby: a pier clad in long pale slabs below the link, and the same slabs across the end of the hall.
  const slab=K.clad.tile(mat("#a9aaa7",.7,.03),{color:"#a9aaa7",grout:"#6b6c69",size:[2400,950],joint:18,vary:.05,gloss:.05,uv:true});
  const end=[[73.7,-85.3],[61.8,-86.05],[60.5,-86.05],[60.5,-84.9]];wall(slab,end,0,low);wall(slab,K.out(end,-.25).reverse(),.12,8.4);
  const pier=[[78.7,-83.6],[78.9,-86.2],[73.3,-86.7],[73.1,-84.1]];wall(slab,[pier[3],pier[0],pier[1],pier[2],pier[3]].reverse(),0,7.9);flat(m.roof,pier,7.9);
};
