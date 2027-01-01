// Materials of the close model that the map replaces with a neighbour or an opaque pane, and the cameras of the viewer.
Object.assign((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{},{
skins({T,mat,pane,stone,clad}){
  const see=opacity=>({transparent:true,opacity,side:T.DoubleSide,depthWrite:false});
  return{
    hoodUnder:mat("#b3aea2",.7,.05,{emissive:"#6a675f",emissiveIntensity:.4}),
    hood:mat("#aaa69c",.5,.1,{emissive:"#55534d",emissiveIntensity:.3}),
    shade:pane("#1f282c","#39464b","#12181b",{pane:[2.64,1.875],line:"#4a5557",joint:60,mirror:.16},{emissive:"#39424a",emissiveIntensity:.55}),
    front:pane("#2b3f48","#5d717c","#1d272d",{pane:[1.5,2.7],line:"#8d9a9e",joint:30,mirror:.3},see(.5)),
    foot:stone("#a1a09c"),
    course:stone("#747577"),
    roof:mat("#8d8c86",.95,0),
    plant:clad.tile(mat("#a2a29d",.7,.05),{color:"#a2a29d",grout:"#77776f",size:[1200,2600],joint:20,vary:.06,gloss:.05,uv:true}),
    hall:pane("#335962","#7599a2","#26424a",{pane:[4.65,1.875],line:"#b3c9cc",joint:26,mirror:.2},see(.4)),
    lobby:pane("#263f49","#587480","#16262e",{pane:[4.2,1.875],line:"#a3b3b7",joint:22,mirror:.14},see(.5)),
    blue:pane("#164b5f","#31718f","#0c3549",{line:"#22607a",mirror:.42},see(.66)),
    west:pane("#12303f","#2f5a70","#0c202c",{pane:[2.8,1.875],line:"#a9bcc2",joint:25,mirror:.34},see(.62)),
    shop:pane("#26788e","#4a9fb2","#15505f",{pane:[1.5,2.9],line:"#9fb9bd",mirror:.4},see(.72)),
    green:pane("#27444c","#4f7078","#182e36",{pane:[1.5,1.25],line:"#435c62"},see(.6))
  };
},
views(){
  const from=([x,y,z],[a,b,c],fieldOfView,more)=>{const d=[x-a,y-b,z-c],distance=Math.hypot(...d);return{target:[a,b,c],theta:Math.atan2(d[0],d[2]),phi:Math.acos(d[1]/distance),distance,fieldOfView,...more};};
  return{
    harbour:from([-30,6,330],[2,32,60],29),
    roof:from([120,230,260],[0,45,10],40),
    eaves:from([-64,2.5,138],[-14,44,118],62),
    promenade:from([-112,2,122],[-62,18,84],58),
    flower:from([-98,1.7,101],[-91.3,3.6,90.5],52),
    east:from([-215,28,60],[-70,28,-6],46),
    west:from([250,22,120],[50,28,10],42),
    entrance:from([118,1.8,-62],[84,20,-18],66),
    night:from([-60,6,320],[0,33,70],30,{lightScale:[.2,.2,.3],exposure:1.5})
  };
}});
