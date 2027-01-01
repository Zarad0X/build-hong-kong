// The atrium link of 2009 between the old wing and the new wing. The model of the new wing (hkcec) ends at z −127, so the
// part from there to this wall stands here. It carries nothing at street level: the roads run through underneath.
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
window.CONVENTION_PLAZA.link=K=>{
  const{m,wall,flat,quad,link:g,far}=K,end=-127,foot=8.6,west=z=>-37.6-(z<-47.2?(-47.2-z)*.0742:0),east=z=>z>-102?78.7:78.7+(-102-z)*.2;
  // Tiers from the west edge inwards: offset, top, south end, rows.
  const tiers=[
    [0,37.3,-47.6,[[foot,10.5,m.white],[10.5,35.9,m.green],[35.9,37.3,m.white]]],
    [4.9,40.4,-50,[[37.3,40.4,m.render]]],
    [10.5,47.9,-50,[[40.4,41.2,m.grey],[41.2,45.6,m.green],[45.6,47.9,m.grey]]],
    [20.5,52,-65,[[47.9,52,m.grey]]]
  ];
  tiers.forEach(([d,top,south,rows],i)=>{
    const from=rows[0][0],xe=i===3?()=>75:east,plain=[[from,top,i?m.grey:m.render]];
    const nw=[west(end)+d,end],sw=[west(south)+d,south],se=[xe(south),south],ne=[xe(end),end],bend=[xe(-102),-102];
    wall(nw,sw,rows,{g});wall(se,bend,rows,{g});wall(bend,ne,rows,{g});wall(ne,nw,plain,{g});if(i)wall(sw,se,plain,{g});
    flat(i===2?m.plant:m.render,[sw,se,bend,ne,nw],top,{g});if(!i)flat(m.gap,[sw,se,bend,ne,nw],foot,{g,down:true});
  });
  // White louvres in front of the glass, .83 m apart (29 counted on the photograph of 2015), west side only.
  for(let i=0;i<30;i++)K.beam(g,m.white,[west(-51.4)-.25,11.5+.83*i,-51.4],[west(end)-.25,11.5+.83*i,end],.12,.4);
};
