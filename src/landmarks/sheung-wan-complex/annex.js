// What stands against the towers at street level: the building's own substation and the covered stair beside it on
// the square, the newspaper stall before the gate and the kiosk with the red awnings on Queen's Road Central.
// Measured in photographs of 2022-08-22, 2024-01-13, 2024-01-26 and 2025-10-18 (square) and 2022-04-17 (kiosk).
(window.SHEUNG_WAN_COMPLEX??={}).annex=ctx=>{
  const {map,M,NE,R,quad,box,fbox,plate,beam,tube,skin,cap,face,picture,board,lit,handrail,awning}=ctx,F=face.ne,D=37.3;

  // ---- Substation: grey render, a picture board over the doors, open at the top.
  {
    const g="substation",top=NE(10.3),p=R(15.1,25.2,-D,-29.2,.01,"sw"),grey=()=>M.grey;
    skin(g,p,[0,3.2,6.4,top],grey,[
      {f:"ne",u0:-24.85,u1:-18.1,y0:NE(8.2),y1:NE(9.25),depth:1.7,side:M.greyDark,back:M.dark},
      {f:"ne",u0:-25,u1:-24,y0:.1,y1:2.7,depth:.45,side:M.greyDark,back:M.greyDark},
      {f:"ne",u0:-23.1,u1:-20.9,y0:0,y1:2.7,depth:.14,side:M.greyDark,back:M.doorSteel},
      {f:"ne",u0:-20.6,u1:-19.3,y0:1.53,y1:2.7,depth:.16,side:M.greyDark,back:M.dark},{f:"ne",u0:-20.6,u1:-19.3,y0:.34,y1:1.3,depth:.16,side:M.greyDark,back:M.dark},
      {f:"ne",u0:-18.6,u1:-17.8,y0:0,y1:2.16,depth:.12,side:M.greyDark,back:M.doorSteel},
      {f:"ne",u0:-17.4,u1:-15.3,y0:0,y1:2.35,depth:2.4,side:M.beige,back:M.lit,sill:M.step}]);
    box(g,M.deck,15.3,25,top-.5,top-.45,-D+.2,-29.4,"nsewd");
    for(const [a,b,c,d] of [[15.1,25.2,-D,-D+.2],[15.1,15.3,-D+.2,-29.2],[25,25.2,-D+.2,-29.2]])box(g,M.grey,a,b,top-.5,top,c,d,"d");
    fbox("ne",g,M.grey,-25.3,-24.95,0,top+.05,D,D+.1);
    for(const u of [-22.6,-19.9,-17.2])fbox("ne",g,M.greyDark,u-.012,u+.012,NE(9.3),top,D,D+.012);
    // Pipes and a wall box behind the upper opening.
    for(const [u,r] of [[-24.2,.09],[-23.5,.06],[-20.2,.1]])tube(g,M.steel,F.at(u,NE(8.2),D-.7),F.at(u,NE(9.25),D-.7),r,6);
    beam(g,M.steel,F.at(-24.8,NE(8.85),D-.9),F.at(-18.2,NE(8.85),D-.9),.08);fbox("ne",g,M.panel,-22.4,-21.6,NE(8.4),NE(9.05),D-1.2,D-.9);
    // Board on a steel frame, laced to the ledge below.
    const b0=NE(3.9),b1=NE(8.35);fbox("ne",g,M.steel,-24.95,-15.05,b0-.06,b1+.06,D+.02,D+.14);picture("ne",g,"bill",-24.88,-15.12,b0,b1,D+.17);
    fbox("ne",g,M.kerb,-25.1,-17.7,2.86,2.98,D,D+.42);if(!map)for(let i=0;i<11;i++)beam(g,M.white,F.at(-24.6+i*.67,b0-.05,D+.1),F.at(-24.6+i*.67+(i%2?.2:-.15),2.98,D+.2),.014);
    // Doors: four louvred panels in the pair, handles, a plain steel door beside them.
    for(const u of [-22.55,-21.45])for(const [y0,y1] of [[.35,1.05],[1.65,2.35]]){fbox("ne",g,M.greyDark,u-.38,u+.38,y0,y1,D-.14,D-.125);if(!map)for(let y=y0+.05;y<y1;y+=.085)fbox("ne",g,M.doorSteel,u-.36,u+.36,y,y+.035,D-.125,D-.1);}
    fbox("ne",g,M.greyDark,-22.012,-21.988,0,2.7,D-.14,D-.12);for(const u of [-22.12,-21.88])fbox("ne",g,M.steel,u-.02,u+.02,1.05,1.4,D-.13,D-.07);fbox("ne",g,M.steel,-18.52,-18.48,.95,1.2,D-.12,D-.07);
    for(const [y0,y1] of [[1.53,2.7],[.34,1.3]])for(let y=y0+.04;y<y1-.03;y+=map?.22:.11)fbox("ne",g,M.greyDark,-20.6,-19.3,y,y+(map?.1:.045),D-.1,D-.02);
    fbox("ne",g,M.panel,-24.75,-24.3,1.3,1.95,D-.45,D-.25);for(const u of [-24.85,-24.15])tube(g,M.steel,F.at(u,.1,D-.35),F.at(u,2.7,D-.35),.035,6);
    // Lift lobby: steel shutter box over a tiled passage, the lift at its end.
    fbox("ne",g,M.steel,-17.5,-15.2,2.35,3.05,D,D+.24);fbox("ne",g,M.steel,-16.9,-15.8,0,2.05,D-2.4,D-2.34);fbox("ne",g,M.greyDark,-16.36,-16.34,0,2.05,D-2.34,D-2.33);fbox("ne",g,M.salmon,-17.39,-17.37,1.1,1.3,D-2.3,D-.05);
    fbox("ne",g,M.lamp,-16.9,-15.8,2.29,2.33,D-1.4,D-1.25);
  }

  // ---- Public stair between the substation and the gate, straight in from the square, under a glass roof.
  {
    const g="square_stair",top=NE(3),n=17,z0=-37,z1=-32.1,step=(z1-z0)/n;
    for(let i=0;i<n;i++)box(g,M.step,11.6,13.7,i*top/n,(i+1)*top/n,z0+i*step,-29.3,"dsew");
    if(!map)for(let i=0;i<n;i++)box(g,M.grille,11.62,13.68,(i+1)*top/n-.004,(i+1)*top/n+.006,z0+i*step-.004,z0+i*step+.05,"dsew");
    box(g,M.step,10.55,11.6,0,top,z1,-29.3,"de");
    for(const x of [11.58,13.72]){const n=[x<12?-1:1,0,0];quad(g,M.beige,[x,0,z0],[x,0,z1],[x,top+.12,z1],[x,.12,z0],n);}
    box(g,M.beige,13.72,15.08,0,1.3,-D,-34.6,"d");box(g,M.beige,13.72,15.08,0,NE(3.4),-34.6,-29.4,"d");box(g,M.coping,13.7,15.1,1.3,1.37,-D-.03,-34.6,"d");
    box(g,M.steel,13.8,15,1.45,2.95,-D+.02,-D+.1);picture("ne",g,"poster",-14.94,-13.86,1.52,2.88,D+.02);
    // The notch between tower and gate: a lit passage into the market.
    box(g,M.beige,10.56,11.78,top+2.35,top+2.5,-29.4,-26.7);box(g,M.step,10.56,11.78,top-.1,top,-29.4,-26.7);picture("ne",g,"stalls",-11.78,-10.56,top,top+2.35,26.75,lit,[.02,.25]);
    handrail(g,[[11.66,.15,z0],[11.66,top,z1],[10.75,top,z1]],1,[.12,.3,.48,.66,.84,1],M.grille);handrail(g,[[13.62,.15,z0],[13.62,top,z1]],.92,[1],M.steel);
    const y=NE(5.95);box(g,M.canopyGlass,10.9,15.05,y,y+.03,-D-.05,-29.6);
    for(const x of [11,12.35,13.7,14.95])box(g,M.steel,x-.05,x+.05,y-.16,y-.01,-D,-29.6);for(const z of [-D,-34.7,-32.2,-29.7])box(g,M.steel,10.9,15.05,y-.34,y-.17,z-.05,z+.05);
    for(const [x,z,q] of [[14,-D+.12,1.37],[11.48,-D+.12,0],[11.48,-32.2,0],[14.4,-32.2,NE(3.4)]])tube(g,M.steel,[x,q,z],[x,y-.3,z],.06,8);
  }

  // ---- Newspaper stall before the gate's low wall: a green awning, faded, over racks of papers.
  {
    const g="stalls",a=-10.1,b=-7.2;
    fbox("ne",g,M.panel,a,b,0,.75,33.85,35.1);fbox("ne",g,M.greyDark,a,b,.75,2.45,33.85,33.95);for(const u of [a,b-.06])fbox("ne",g,M.panel,u,u+.06,.75,2.5,33.85,34.7);
    picture("ne",g,"goods",a+.08,b-.08,.95,2.3,34.0,lit);
    quad(g,ctx.print,F.at(a,.77,35.2),F.at(b,.77,35.2),F.at(b,1.05,34.05),F.at(a,1.05,34.05),[0,1,-.3],ctx.uvOf("front"));
    fbox("ne",g,M.lamp,a+.4,a+1.6,2.36,2.41,34.6,34.66);fbox("ne",g,M.lamp,b-1.2,b-.2,2.36,2.41,34.6,34.66);
    fbox("ne",g,M.panel,a-.1,b+.1,2.5,2.6,33.85,34.4);awning(g,"ne",M.greenCloth,-10.5,-5.6,2.95,2.4,34.0,36.0);
    for(const u of [-10.4,-5.7])beam(g,M.steel,F.at(u,2.42,35.95),F.at(u,2.7,33.7),.03);
    for(const [u,d,w,h,m] of [[-9.8,35.35,.55,.42,M.salmon],[-9.1,35.4,.6,.3,M.red],[-8.3,35.35,.5,.5,M.panel],[-7.6,35.4,.55,.36,M.yellow]])fbox("ne",g,m,u-w/2,u+w/2,0,h,d-.22,d+.22);
  }

  // ---- Kiosk on Queen's Road Central, brown tile under a flat ribbed roof, awnings to the street and the stair.
  {
    const g="stalls",x0=-10.3,x1=-7.2,z0=27.7,z1=30.5,h=3.3,S=face.sw,E=face.se;
    box(g,M.brown,x0,x1,0,1.02,z0,z1,"d");box(g,M.brown,x0,x0+.35,1.02,h,z0,z1,"d");box(g,M.brown,x0+.35,x1,1.02,h,z0,z0+.3,"d");box(g,M.brown,x1-.3,x1,2.45,h,z0+.3,z1);box(g,M.brown,x0+.35,x1-.3,2.45,h,z1-.3,z1);
    for(const [x,z] of [[x1-.3,z1-.3]])box(g,M.brown,x,x1,1.02,2.45,z,z1,"du");
    box(g,M.soffit,x0+.35,x1-.3,2.4,2.46,z0+.3,z1-.3);
    picture("sw",g,"papers",x0+.35,x1-.3,1.02,2.42,z1-.55,lit);picture("se",g,"papers",-(z1-.3),-(z0+.3),1.02,2.42,x1-.5,lit);
    box(g,M.panel,x0+.3,x1+.05,1.0,1.06,z1-.6,z1+.22);box(g,M.panel,x1-.5,x1+.2,1.0,1.06,z0+.3,z1);
    picture("sw",g,"papers",x0+.12,x1-.1,.12,.94,z1+.06);picture("se",g,"papers",-z1+.12,-z0-.12,.12,.94,x1+.06);
    box(g,M.white,x0-.25,x1+.25,h,h+.3,z0-.1,z1+.35);if(!map)for(let x=x0-.2;x<x1+.25;x+=.21)box(g,M.trim,x,x+.05,h+.03,h+.27,z1+.35,z1+.385);if(!map)for(let z=z0;z<z1+.3;z+=.21)box(g,M.trim,x1+.25,x1+.285,h+.03,h+.27,z,z+.05);
    awning(g,"sw",M.redCloth,x0+.1,x1+.1,2.95,2.4,z1+.02,z1+1.35);awning(g,"se",M.redCloth,-z1,-z0+.1,2.95,2.45,x1+.02,x1+1.15);
    box(g,M.lamp,x0+.9,x0+2.1,2.34,2.39,z1-.45,z1-.4);
  }
};
