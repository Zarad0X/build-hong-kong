// The atrium link of 2009 between the old wing and the new wing. The model of the new wing (hkcec) ends at z −127, so the
// part from there to this wall stands here. It carries nothing at street level: the roads run through underneath.
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
window.CONVENTION_PLAZA.link=K=>{
  const{m,wall,flat,quad,link:g,far}=K,end=-127,foot=8.6,west=z=>-37.6-(z<-47.2?(-47.2-z)*.0742:0),east=z=>z>-102?78.7:78.7+(-102-z)*.2;
  // Tiers from the west edge inwards: offset, top; south end.
  const tiers=[[0,37.3,-47.6],[4.9,40.4,-50],[10.5,47.9,-50],[20.5,52,-65]];
  const low=[[foot,11.4,m.concrete],[11.4,16.2,m.green],[16.2,18.3,m.stone],[18.3,37.3,m.green]];
  tiers.forEach(([d,top,south],i)=>{
    const from=i?tiers[i-1][1]:foot,rows=i?[[from,top,m.green]]:low,xe=i===3?()=>75:east;
    const pts=[[west(south)+d,south],[xe(south),south],[xe(-102),-102],[xe(end),end],[west(end)+d,end]];
    wall([west(end)+d,end],[west(south)+d,south],rows,{g});
    wall([xe(south),south],[xe(-102),-102],rows,{g});wall([xe(-102),-102],[xe(end),end],rows,{g});
    wall([xe(end),end],[west(end)+d,end],[[from,top,m.stone]],{g});
    if(i)wall([west(south)+d,south],[xe(south),south],[[from,top,m.stone]],{g});
    flat(i<3?m.concrete:m.plant,pts,top,{g});if(!i)flat(m.gap,pts,foot,{g,down:true});
    // White louvres, one above the other.
    const mid=(south+end)/2,len=south-end-.4;
    for(let y=i?from+.7:24.4;y<top+.2;y+=1.1)K.beam(g,m.white,[west(south-.2)+d-.3,y,south-.2-(i?0:4)],[west(end+.2)+d-.3,y,end+.2],.42,.09);
  });
  // Two long wing canopies over the terraces.
  for(const[y,z0,z1,d]of[[38.4,-88,-124,1],[45,-96,-124,7]])quad(m.white,[west(z1)+d-4.2,y+1.3,z1],[west(z0)+d-2.6,y+.5,z0],[west(z0)+d+1.5,y,z0],[west(z1)+d+1.5,y,z1],undefined,g),quad(m.white,[west(z1)+d+1.5,y-.2,z1],[west(z0)+d+1.5,y-.2,z0],[west(z0)+d-2.6,y+.3,z0],[west(z1)+d-4.2,y+1.1,z1],undefined,g);
};
