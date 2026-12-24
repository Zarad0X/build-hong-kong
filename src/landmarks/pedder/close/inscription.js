// Rod strokes follow the metal letters on the street cornice.
window.pedderInscription=(k,e,metal)=>{
  const {base,beam,hk,box}=k;
  const half=(x,y,w,h,start=-Math.PI/2,stop=Math.PI/2)=>
    Array.from({length:19},(_,j)=>[x+w*Math.cos(start+(stop-start)*j/18),y+h*Math.sin(start+(stop-start)*j/18)]);
  const stem=[[0,0],[0,1]],bowl=[[0,1],...half(.42,.749,.404,.251,Math.PI/2,-Math.PI/2),[0,.498]];
  const font={
    P:[stem,bowl],E:[stem,[[0,1],[.78,1]],[[0,.51],[.65,.51]],[[0,0],[.78,0]]],
    D:[stem,[[0,0],...half(.256,.5,.631,.5),[0,1]]],R:[stem,bowl,[[.39,.5],[.91,0]]],
    B:[stem,bowl,[[0,0],...half(.425,.249,.438,.249),[0,.498]]],
    U:[[[0,1],...half(.432,.265,.432,.265,Math.PI,2*Math.PI),[.864,1]]],
    I:[[[.375,1],[.375,0]]],L:[stem,[[0,0],[.813,0]]],
    N:[[[0,0],[0,1],[.841,0],[.841,1]]],
    G:[[...half(.428,.497,.44,.51,.739,5.62),[.776,.437],[.455,.437]]]
  };
  const text="PEDDER BUILDING";
  for(let i=0;i<text.length;i++){
    const x=(i-7)*.432-.157;
    const pos=([u,v])=>e.pt(x+.365*u,7.532+.487*v,.147);
    for(const line of font[text[i]]??[]){
      for(let j=1;j<line.length;j++)beam(base,metal,pos(line[j-1]),pos(line[j]),.041,.067);
      const [a,b]=line;
      if(a[0]===b[0])for(const h of [0,1])box(base,metal,...pos([a[0],h]),.136,.026,.072);
    }
  }
  // Traditional right-to-left inscription over the arch.
  for(const [i,c] of [..."行打畢"].entries()){
    const a=(i-1)*.535;
    const m=hk.lettering(base,c,4.28,.554,...e.pt(Math.sin(a)*1.946,5.45+1.946*Math.cos(a),.169),0,"#42382f","serif");
    m.rotation.z=-a;
  }
};
