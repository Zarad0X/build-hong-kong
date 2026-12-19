// Cathedral precinct. Everything here belongs to the non-pickable ground group.
window.stJohnGarden=(kit,palette,{cross,granite,bronze,seed,signs})=>{
  const {T,hk,pi,mat,emit,box,tube,beam,face,slab,ring,ground:g}=kit;
  const {render,wood,iron,ivory,stone,ashlar,tiles,plinth,light,hedge,dark}=palette;
  const scarlet=mat(0xb52629),wine=mat(0x82302a),bark=mat(0x594838);
  const ball=new T.IcosahedronGeometry(1),spray=hk.spray(118,35);
  const foliage=hk.spray(613,27);
  const brown=new T.CylinderGeometry(.67,1,1,7);
  const up=new T.Vector3(0,1,0);
  function branch(from,to,r){
    const v=new T.Vector3(...from),u=new T.Vector3(...to).sub(v);
    const angle=new T.Quaternion().setFromUnitVectors(up,u.clone().normalize());
    emit(g,bark,brown,...v.addScaledVector(u,.5).toArray(),r,u.length(),r,angle);
  }
  const plants=[0x3e5930,0x5d762c,0x739342,0x48632d].map(c=>mat(c,.83,0,{side:T.DoubleSide,vertexColors:true}));
  function crown(x,y,z,r,h,d,i){
    const a=seed()*pi*2;
    emit(g,hedge,ball,x,y,z,r*.72,h*.58,d*.72,a);
    if(r<1.1){
      emit(g,plants[i],spray,x,y,z,r,h,d,a);
      return;
    }
    for(let j=0;j<5;j++){
      const u=a+j*2.399,v=.38+.36*seed(),l=.59-.049*seed();
      emit(g,plants[(j+i)%4],foliage,x+Math.cos(u)*r*v,y+(seed()-.4)*h*.912,
        z+Math.sin(u)*d*v,l*r,l*h,l*d,u);
    }
  }
  function canopy(x,z,h){
    tube(g,bark,x,h*.197,z,h*.027,h*.391,h*.018,9);
    for(let j=0;j<7;j++){
      const a=2.4*j,r=h*(.122+seed()*.122),v=h*(.51+seed()*.212);
      const joint=[x+r*.64*Math.sin(a),v*.772,z+r*.64*Math.cos(a)];
      branch([x,.27*h,z],joint,.016*h);
      branch([x,.083*h,z],[x+.071*h*Math.sin(a),.132,z+.071*h*Math.cos(a)],.012*h);
      for(let k=-1;k<2;k++){
        const t=a+k*.461,u=x+r*Math.sin(t),w=z+r*Math.cos(t),b=v+h*(.113+seed()*.15);
        const node=[u,(joint[1]+b)/2,w];
        branch(joint,node,.0097*h);branch(node,[u,b,w],.0069*h);
        branch(node,[u+.081*h,b+.059*h,w-.04*h],.0039*h);
        crown(u,b,w,.19*h,.17*h,.173*h,(j+k+5)%4);
        crown(u+.081*h,b+.059*h,w-.04*h,.152*h,.125*h,.146*h,(j+k+6)%4);
      }
    }
    hk.contact(g,x,.243,z,h*.86,h*.85,.62);
    hk.contact(g,x,.244,z,h*.38,h*.38,.76);
  }
  function shrubs(x,z){
    hk.contact(g,x,.235,z,4.81,4.72,.68);
    for(let k=0;k<28;k++){
      const a=k*2.4,r=Math.sqrt(k)*.302;
      crown(x+r*Math.sin(a),.683+seed()*.33,z+r*Math.cos(a),.69,.73,.64,k%4);
    }
  }
  function border(x,z,w){
    for(let j=0;j<w*2;j++)crown(x-w/2+.22+j*.5,.797,z,.58,.41,.518,j%4);
  }
  function palm(x,z){
    tube(g,bronze,x,.419,z,.284,.643,.427,12);
    for(const y of [.19,.621,.734])tube(g,bronze,x,y,z,y<.3?.339:.453,.076,undefined,12);
    tube(g,dark,x,.763,z,.401,.046,undefined,12);
    for(let j=0;j<22;j++){
      const a=j*2.4,r=.483+seed()*.41,h=1.26+seed()*.76;
      const pt=(t,v=0)=>[x+r*t*Math.cos(a)+v*Math.sin(a),.77+h*t*(1.78-t)-Math.abs(v)*1.18,z+r*t*Math.sin(a)-v*Math.cos(a)];
      for(let k=0;k<12;k++){
        const t=k/12;
        beam(g,hedge,pt(t),pt(t+.084),.018);
        if(k>2)for(const s of signs)face(g,plants[j%4],pt(t),pt(t+.053),pt(t+.19,s*.161*Math.sin(t*pi)));
      }
    }
  }
  function memorial(){
    for(let i=0;i<3;i++){
      const r=2.051-i*.45,y=.408+i*.461;
      tube(g,granite,-34,y,-9,r,.444,r,8);
      tube(g,stone,-34,y+.22,-9,r+.037,.063,r+.011,8);
      tube(g,plinth,-34,y-.172,-9,r+.018,.071,r+.018,8);
    }
    emit(g,granite,cross,-34,1.565,-9,1,1,1);
    for(let k=0;k<32;k++){
      const a=k*pi/16,x=-34.491+.29*Math.cos(a),y=.953+.304*Math.sin(a);
      emit(g,hedge,ball,x,y,-10.382-y*.078,.112,.098,.077,a);
      emit(g,k%3?scarlet:wine,ball,x,y,-10.454-y*.085,.081,.069,.036,a);
    }
    for(const s of signs){
      beam(g,wine,[-34.486,.719,-10.52],[-34.486+s*.074,.527,-10.642],.069,.015);
      box(g,hedge,-34+s*3.718,.514,-8.875,.686,.66,7.93);
      for(let i=0;i<16;i++)crown(-34+s*3.718,.788,-12.49+i*.49,.544,.421,.49,i%4);
    }
    hk.contact(g,-34,.247,-9,6,5,.56);
  }
  function annex(outline,h){
    const shop=h<8;
    slab(g,shop?render:ashlar,outline,.12,h);slab(g,tiles,outline,h+.13,.33);
    ring(outline,({w,panel:p,pt})=>{
      const n=Math.floor(w/2.48);
      for(const y of [.663,h-.346,h+.27])p(g,stone,0,y,.051,w,.209,.223);
      if(shop)for(let j=0;j<w/1.42;j++){
        const x=(j+.5)*w/Math.ceil(w/1.42)-w/2;
        p(g,render,x,h+.603,0,.633,.543,.349);
        p(g,ivory,x,h+.876,0,.731,.093,.465);
      }
      for(let j=0;j<n;j++){
        const x=w*((j+.5)/n-.5);
        for(let k=0;k<Math.round(h/3.6);k++){
          const y=k*3.31+2.069,door=shop&&k===0&&n>2&&j===Math.floor(n/2);
          p(g,door?dark:light,x,door?1.671:y,.061,1.461,door?3.111:2,.117);
          for(const u of [-1,0,1])p(g,shop?wood:stone,x+u*.705,y,.163,.082,2.049,.127);
          if(!door)p(g,ivory,x,y-1.017,.117,1.694,.18,.358);
          p(g,stone,x,y+1.069,.117,1.722,.133,.352);
          p(g,shop?wood:stone,x,y+.336,.151,1.449,.072,.071);
          if(door){
            face(g,wine,pt(x-.996,3.427,.083),pt(x+.996,3.427,.083),pt(x+.996,2.781,1.206),pt(x-.996,2.781,1.206));
            for(let i=0;i<13;i++)p(g,wine,x+(i-6)*.151,2.689,1.203,.143,.204,.058);
          }
        }
        if(shop)p(g,render,x-w/n/2,h*.504,.095,.254,h,.37);
      }
    });
  }
  return {annex,memorial,palm,canopy,border,shrubs};
};
