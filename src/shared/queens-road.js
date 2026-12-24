// Specific variations of the office bays and shop access on the west
// section of Pedder Street. All panel positions use an outward edge frame.
window.queensRoadParts=(id,detail,seed)=>{
  const k=window.makeCentralParts(id,detail,seed);
  const {far,body,base,roof,coal,steel,iron,concrete,shadow,brass,shop,warm,windowPane,
    granite,limestone,rng,emit,beam,ring,box,letters,sides}=k;
  function wall(e,b,pitch,n,cols,palette,metal,profile,band,blue=false){
    const {w,panel:p}=e,dx=w/cols,h=pitch*n;
    p(body,palette[0],0,b+h/2,-.102,w,h,.182);
    for(let j=0;j<n;j++){
      const y=b+j*pitch;
      p(body,metal,0,y+band/2,.04,w+.02,band,.135);
      if(far)continue;
      p(body,iron,0,y+band+.05,.058,w,.063,.104);
      if(!blue)p(body,metal,0,y+pitch*.816,.071,w,.081,.092);
      for(let i=0;i<cols;i++){
        const u=dx*(i+.5-cols/2),r=rng();
        p(body,palette[r<.61?0:r<.83?1:2],u,y+(pitch+band)/2,.009,dx-.016,pitch-band-.011,.034);
        if(r>.874){
          const drop=pitch*(.061+rng()*.181);
          p(body,blue?palette[2]:steel,u,y+pitch-drop/2-.054,.031,dx-.125,drop,.017);
        }
        if(!blue&&r<.093)p(body,warm,u,y+pitch*.742,.036,dx*.72,.037,.032);
      }
    }
    for(let i=0;i<=cols;i++){
      const x=dx*(i-cols*.5);
      if(far||!profile)p(body,metal,x,b+h*.5,.068,blue?.048:.097,h,.17);
      else emit(body,metal,profile,...e.pt(x,b,.058),1,h,1,e.r);
      if(!far)p(body,coal,x,b+h/2,.023,blue?.067:.173,h,.062);
    }
    p(roof,metal,0,b+h-.024,.075,w+.12,.208,.28);
  }
  function crown(poly,y,h,m,spacing){
    ring(poly,({panel:p,w})=>{
      p(roof,iron,0,y+h/2,-.196,w,h,.223);
      p(roof,m,0,y+h,0,w+.22,.186,.38);
      if(far)return;
      const n=Math.ceil(w/spacing);
      for(let i=0;i<=n;i++)p(roof,m,w*(i/n-.5),y+h/2,-.026,.084,h,.33);
      for(let i=0;i<Math.floor(h/.219);i++)p(roof,steel,0,y+i*.219,-.089,w,.042,.062);
    });
  }
  // The stair and moving walks end together at a real upper landing.
  function rise(e,u,width,y,length,walks,m){
    const {panel:p,pt}=e;
    const n=Math.ceil(y/.175),dx=length/n,dy=y/n;
    p(base,shadow,u,y*.5+2,-length-.65,width,y+4,.16);
    p(base,limestone,u,y-.01,-length,width,.205,1.46);
    p(base,shop,u,y+1.824,-length-.574,width,3.48,.088);
    const spans=walks===2?[-.5,-.258,.258,.5]:[-.5,.5];
    for(let i=1;i<spans.length;i++){
      const a=u+width*spans[i-1],b=u+width*spans[i],x=(a+b)/2,w=b-a,stairs=walks===2&&i===2;
      for(let j=0;j<n;j++){
        const h=.148+dy*(j+.5),d=-(j+.5)*dx;
        p(base,stairs?limestone:iron,x,h,d,w-.066,dy+.011,dx+.013);
        if(!far)p(base,stairs?steel:brass,x,h+dy*.5,d+dx*.5-.014,w-.089,.026,.038);
      }
      if(!stairs)for(const s of sides){
        const v=x+s*(w/2-.105);
        beam(base,m,pt(v,.384,.03),pt(v,y+.384,-length),.184,.524);
        beam(base,windowPane,pt(v,.828,.03),pt(v,y+.828,-length),.087,.505);
        beam(base,coal,pt(v,1.082,.03),pt(v,y+1.082,-length),.121,.093);
        p(base,steel,v,.678,.033,.13,.845,.39);
      }
    }
    for(const s of sides){
      p(base,m,u+s*(width/2+.148),y*.837,-length/2,.352,y*1.682,length+.271);
      beam(base,steel,pt(u+s*(width/2-.151),.975,.103),pt(u+s*(width/2-.151),y+.989,-length),.068);
    }
  }
  function metro(e,x,l,letter){
    const {panel:p}=e;
    p(base,granite,x,2.734,-.541,l,5.358,1.052);
    p(base,shop,x,2.204,.024,l-.71,3.973,.072);
    p(base,iron,x,4.635,.173,l,1.045,.501);
    letters(e,letter+"   中環  CENTRAL",x,4.659,.453,l*.847,.731,"#f9f9f4");
    for(const s of sides){
      p(base,steel,x+s*(l*.5-.183),2.196,.041,.358,4.488,.417);
      p(base,steel,x+s*l*.374,.674,.472,.067,1.026,.065);
      p(base,steel,x+s*l*.374,1.193,.303,.072,.069,.757);
    }
    for(let i=0;i<5;i++)p(base,iron,x+(i-2)*l*.174,2.21,.082,.058,3.71,.073);
  }
  return {...k,wall,crown,rise,metro};
};
