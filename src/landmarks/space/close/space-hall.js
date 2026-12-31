// The entrance hall as photographed on 2020-01-15 and 2019-08 (nothing later was found). Left and right follow photograph 45,
// taken from the tiled balcony in the west: the dark blue arch of the Hall of the Cosmos, its sign to the left of the round
// way in, then the round way to the Space Theatre on the upper level with the bridge, the stair behind the bridge, windows in
// the south. Depths and the size of the upper floor are read off by eye.
{
  const WAY=[[6.45,1.55,.30,1.75],[7.85,1.55,.30,1.75],[8.85,5.35,.56,2.3]];   // q, y, half width in q, half height
  // Warm lamps, two metres apart in the ceiling: a halo round each, a pool under each, daylight only by the south windows.
  const AIR=`if(hkPos.x>-21.4&&hkPos.x<6.&&hkPos.z>-4.88&&hkPos.z<18.3&&hkPos.y>.7&&hkPos.y<9.15){vec2 c=abs(fract((hkPos.xz-vec2(-14.4,-3.6))/vec2(1.9,2.1)+.5)-.5)*vec2(1.9,2.1);float l=length(c),ny=inverseTransformDirection(normal,viewMatrix).y,pool=ny>.5?1.-smoothstep(.15,1.3,l):ny<-.5?.25+1.5*exp(-l*l*11.):.35;
    outgoingLight*=ny>.5?vec3(.98,.86,.80)*(.66+.24*pool):vec3(1.03,.81,.56)*(.60+.50*pool);if(ny>.5)outgoingLight+=diffuseColor.rgb*vec3(.80,.86,.92)*aDay*.75*exp((hkPos.z-18.)/2.2);}`;
  window.SpaceMuseumHall={
    WAY,
    light:"if(hkPos.x>-21.2&&hkPos.x<6.&&hkPos.z>-4.85&&hkPos.z<18.3&&hkPos.y>.7&&hkPos.y<9.15)outgoingLight=outgoingLight*vec3(.92,.77,.57)+diffuseColor.rgb*vec3(1.,.78,.49)*(.36+.14*smoothstep(2.,7.,hkPos.y));",
    // the dome inside the hall: its ways are open, and the glazed tiles give back the lamps of the ceiling
    shell:`if(hkPos.x>-7.&&hkPos.x<6.&&hkPos.z>-4.85&&hkPos.z<18.3&&hkPos.y<9.15){${WAY.map(([q,y,a,b])=>`if(length((vec2(g.x,hkPos.y)-vec2(${q.toFixed(2)},${y.toFixed(2)}))/vec2(${a.toFixed(2)},${b.toFixed(2)}))<1.)discard;`).join("")}
      if(r.y>.03){vec2 h=hkPos.xz+r.xz*(8.1-hkPos.y)/r.y,c=abs(fract((h-vec2(-14.4,-3.6))/vec2(1.9,2.1)+.5)-.5)*vec2(1.9,2.1);outgoingLight+=vec3(1.,.80,.46)*smoothstep(.42,.06,length(c))*(1.-joint)*(.35+.9*gloss*4.)*smoothstep(20.,8.,length(h-hkPos.xz));}
      outgoingLight+=vec3(.10,.085,.05)*(1.-joint)*(1.-facing);}`,
    build({mirror,T,hk,M,D,std,face,wall,flat,box,prism,offset,rod,dome,word,lerp,H,Y,HALL,group,hall,many,glow,lights,sky,picture,HS}){
      const g=hall,X0=-15.4,Z0=HALL.z,W=-21,S=18.1,UP=4.42,own=(m,k)=>{m.emissive=m.color.clone().multiply(new T.Color(1,.86,.66));m.emissiveIntensity=k;lights.push([m,k,k*1.2]);return m;};
      const tex=(w,h,f)=>{const t=hk.canvas(w,h,f);t.wrapS=t.wrapT=T.RepeatWrapping;return t;};
      const both=(m,a,b,y0,y1)=>{wall(g,m,a,b,y0,y1);wall(g,m,b,a,y0,y1);};
      const frame=q=>{const p=dome(q,4),e=dome(q,4,1),l=Math.hypot(e[0]-p[0],e[2]-p[2]),n=[(e[0]-p[0])/l,(e[2]-p[2])/l];return {n,t:[n[1],-n[0]],angle:Math.atan2(n[0],n[1])};};   // t: to the right for somebody who faces the dome
      // ---- floor, ceiling and walls
      Object.assign(M,{carpet:own(std("#ffffff",.95),.20),steelIn:std("#c4c0b8",.22,.1),brass:std("#b89a68",.2,.6),panel:own(std("#48648a",.55),.26),grey:own(std("#a3a5a6",.5),.22),blackIn:std("#121317",.35,.1),stairTop:own(std("#4b5056",.9),.16),soffitIn:own(std("#8d8c8a",.9),.22),glassIn:std("#a9b8b2",.06,.1,{transparent:true,opacity:.22,side:T.DoubleSide}),tint:std("#2c2622",.08,.1,{transparent:true,opacity:.56}),glassEdge:own(std("#6fa08e",.2),.35),daylight:std("#000000",.9,0,{emissive:"#f3f1ea",emissiveIntensity:.95,transparent:true,opacity:.74}),rope:own(std("#a01418",.8),.3)});
      M.carpet.map=tex(512,512,(k,w,h)=>{k.fillStyle="#5e5a56";k.fillRect(0,0,w,h);const r=hk.rng("space-carpet"),s=w/8;for(let x=0;x<8;x++)for(let y=0;y<8;y++)if(r()<.22){k.fillStyle=r()<.6?"#5c5854":"#605c58";k.fillRect(x*s,y*s,s*(r()<.4?2:1),s);}for(let i=0;i<9000;i++){k.fillStyle=r()<.5?"rgba(255,255,255,.05)":"rgba(0,0,0,.07)";k.fillRect(r()*w,r()*h,2,2);}});M.carpet.map.repeat.set(.2,.2);M.carpet.emissiveMap=M.carpet.map;M.carpet.emissive.set("#fff0d8");lights.push([M.daylight,.95,.03]);mirror(M.steelIn,"hall",{low:"#7d6a58",mid:"#352d27",high:"#f3e6cf",base:.62,out:0});for(const [i,m] of [M.carpet,M.white,M.cream,M.soffitIn,M.grey,M.panel,M.counter,M.counterTop,M.stairTop].entries())hk.shader(m,"space-air-"+(m.map?"m":"p"),AIR,{aDay:hk.strength},"uniform float aDay;");
      const edge=(y,q0,q1,n=16,o=0)=>Array.from({length:n+1},(_,i)=>{const p=dome(lerp(q0,q1,i/n),y,o);return [p[0]-.02,p[2]];}),foot=edge(1.2,4.75,10.6,24),lidE=edge(H.box,4.6,10.2,18,-.25);
      flat(g,M.carpet,[[W,-2.75],[X0,-2.75],[X0,Z0],...foot,[foot.at(-1)[0],17.8],[-6.4,17.8],[-6.4,S],[W,S]],Y);
      // the ceiling is open under the roof light
      flat(g,M.white,[[X0,-2.75],[X0,Z0],...lidE.filter(p=>p[1]<10.4),[-6.6,10.4],[X0,10.4]],H.box-.05,true);flat(g,M.white,[[-6.6,10.4],...lidE.filter(p=>p[1]>=10.4),[lidE.at(-1)[0],15.5],[-6.6,15.5]],H.box-.05,true);
      wall(g,M.cream,[X0,10.4],[-6.6,10.4],H.box-.05,H.roof-.04);wall(g,M.cream,[-6.6,10.4],[-6.6,S],H.box-.05,H.roof-.04);wall(g,M.cream,[X0,S],[X0,10.4],H.box-.05,H.roof-.04);
      wall(g,M.wall,[W,S],[W,-2.75],Y,UP-.27);wall(g,M.wall,[W,-2.75],[X0,-2.75],Y,H.box,2);wall(g,M.wall,[X0,-2.75],[X0,Z0],Y,H.box);
      // its outside over the covered walk, and the end of the walk's ceiling space
      wall(g,M.wall,[X0,-2.78],[W-.1,-2.78],H.foot,8.5);wall(g,M.wall,[X0-.1,-4.9],[-15.55,-7.3],H.foot,8.5);
      // the upper floor in the west: tiled balcony, a dark gallery behind it with lit panels
      flat(g,M.white,[[W,-2.75],[X0,-2.75],[X0,S],[W,S]],4.15,true);flat(g,M.carpet,[[W,-2.75],[X0,-2.75],[X0,S],[W,S]],UP);
      for(const [a,b] of [[-2.75,8.3],[10.35,S]]){wall(g,M.wall,[X0,b],[X0,a],4.15,5.45);wall(g,M.wall,[X0-.3,a],[X0-.3,b],UP,5.45);flat(g,M.edge,[[X0,b],[X0-.3,b],[X0-.3,a],[X0,a]],5.45);}
      // south of the bridge the same wall goes up to the ceiling, with a row of dark vents (photograph 48)
      wall(g,M.wall,[X0,S],[X0,10.35],5.45,H.box);for(let i=0;i<5;i++)box(g,M.blackIn,X0,X0+.03,6.35,6.5,11.2+i*1.35,11.75+i*1.35);
      wall(g,M.blackIn,[-19.6,S],[-19.6,-2.75],UP,H.box);flat(g,M.soffitIn,[[W,-2.75],[X0,-2.75],[X0,S],[W,S]],H.box-.05,true);
      const show=(seed,w,h,tone,k=.55)=>{const map=tex(w,h,(c,W_,H_)=>{const r=hk.rng("space-show"+seed),q=c.createLinearGradient(0,0,0,H_);q.addColorStop(0,tone[0]);q.addColorStop(1,tone[1]);c.fillStyle=q;c.fillRect(0,0,W_,H_);for(let i=0;i<14;i++){const x=r()*W_,y=r()*H_,s=(.1+.3*r())*W_,g_=c.createRadialGradient(x,y,0,x,y,s);g_.addColorStop(0,tone[2]);g_.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=g_;c.fillRect(0,0,W_,H_);}
        for(let j=0;j<4;j++){c.globalAlpha=.28+.14*j;c.fillStyle=j%2?tone[3]:tone[1];c.beginPath();c.moveTo(0,H_);const y0=H_*(.52+.12*j),a=H_*(.05+.09*r()),f=1.5+4*r(),o=r()*6;for(let x=0;x<=W_;x+=W_/40)c.lineTo(x,y0+a*Math.sin(x/W_*f*3+o)+a*.5*Math.sin(x/W_*f*9+o*2));c.lineTo(W_,H_);c.fill();}c.globalAlpha=.8;c.fillStyle="#e8e6da";for(let j=0;j<3;j++)c.fillRect(W_*.08,H_*(.07+.045*j),W_*(.5-.13*j),Math.max(2,H_*.014));c.globalAlpha=1;});return std("#ffffff",.35,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:k});},slab=(m,x,y,z,w,h,angle)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h),m);q.position.set(x,y,z);q.rotation.y=angle;g.add(q);return q;};
      for(let i=0;i<4;i++)slab(show(61+i,256,256,[["#1d4d66","#14283c"],["#8a6a1e","#3a2a10"],["#1f5a70","#101c2c"],["#3a4a5a","#0c1118"]][i].concat(["rgba(180,200,200,.2)","#5a6a70"]),.45),-19.55,5.7,-1.2+i*2,1.7,1.5,Math.PI/2);
      // beam with a black slot over the doors, the tiled pillar beside them
      box(g,M.cream,X0,-10.6,4.05,5.15,-3.4,-2.75);box(g,M.blackIn,X0+.01,-10.61,4.62,4.86,-2.76,-2.735);box(g,M.wall,-10.9,-10.1,Y,H.box-.06,-3.5,-2.7);
      // conduits, a clock's grey boxes
      for(const [y,o] of [[3.98,0],[4.03,.03],[4.08,.06]]){rod(g,M.cream,[X0+.04+o,y,-2.7],[X0+.04+o,y,8.2],.014,5);}for(const z of [1.2,2.1])box(g,M.cream,X0,X0+.1,4.5,4.85,z,z+.34);
      // ---- windows in the south, tall, with polished bars; the bright wall outside shows through them
      const window_=(x0,x1,z,y0,y1,step=1.45)=>{const m=new T.Mesh(new T.PlaneGeometry(x1-x0,y1-y0),z>17?M.tint:M.glassIn);m.position.set((x0+x1)/2,(y0+y1)/2,z);m.renderOrder=2;m.name="space_museum_hall_window";g.add(m);for(let x=x0;x<=x1+.01;x+=step)box(g,M.steelIn,x-.05,x+.05,y0,y1,z-.09,z+.05);for(const y of [y0+.04,...[3.25,5.7].filter(v=>v>y0+.3&&v<y1),y1-.04])rod(g,M.steelIn,[x0,y,z],[x1,y,z],.045,6);};
      window_(W,-6.4,S+.05,Y,H.box);window_(-6.4,2,17.85,Y,3.25);window_(-6.4,2.6,15.55,3.3,H.box);
      // the high windows are far brighter than the hall (photographs 45 and 46)
      {const pane=(x0,x1,y0,y1,z,turn)=>{const m=new T.Mesh(new T.PlaneGeometry(x1-x0,y1-y0),M.daylight);m.position.set((x0+x1)/2,(y0+y1)/2,z);m.rotation.y=turn;m.renderOrder=1;m.name="space_museum_hall_daylight";g.add(m);};pane(-6.4,2.4,4.5,H.box-.05,15.6,Math.PI);pane(-15.3,-10.95,5.2,H.box-.06,Z0+.09,0);}
     flat(g,M.soffitIn,[[-6.4,15.5],[2.4,15.5],[2.4,17.9],[-6.4,17.9]],3.27,true);
      wall(g,M.dim,[W,S+.1],[-6.4,S+.1],-.05,Y+.03);
      // ---- information counter: blue panels under a pale canopy, a curved grey counter
      {
        const A=[-18.6,4.6],B=[-16.1,-1.9],L=6.96,t=[(B[0]-A[0])/L,(B[1]-A[1])/L],n=[-t[1],t[0]],at=(s,o)=>[A[0]+t[0]*s+n[0]*o,A[1]+t[1]*s+n[1]*o],angle=Math.atan2(n[0],n[1]);
        wall(g,M.panel,A,at(5.7,0),Y,3.55);wall(g,M.grey,at(5.7,0),B,Y,3.55);for(let s=1.14;s<5.8;s+=1.14)rod(g,M.blackIn,[at(s,.004)[0],Y,at(s,.004)[1]],[at(s,.004)[0],3.55,at(s,.004)[1]],.007,3);rod(g,M.blackIn,[at(0,.004)[0],2.2,at(0,.004)[1]],[at(5.7,.004)[0],2.2,at(5.7,.004)[1]],.006,3);
        prism(g,M.grey,[at(-.1,-.1),at(-.1,1.5),at(7,1.1),at(7,-.1)],3.55,3.82);prism(g,M.grey,[at(5.95,.01),at(5.95,.05),at(6.75,.05),at(6.75,.01)],Y,2.85);
        for(let s=.6;s<5.6;s+=1){const p=at(s,1);const q=new T.Mesh(new T.CircleGeometry(.07,12),M.down);q.position.set(p[0],3.54,p[1]);q.rotation.x=Math.PI/2;g.add(q);}
        const arc=Array.from({length:25},(_,i)=>{const f=Math.PI*i/24;return at(3.35-3.15*Math.cos(f),.45+2.05*Math.pow(Math.sin(f),.75));}),into=arc.map((p,i)=>{const c=at(3.35,.6),l=Math.hypot(p[0]-c[0],p[1]-c[1]);return [lerp(p[0],c[0],.45/l),lerp(p[1],c[1],.45/l)];});
        for(let i=1;i<arc.length;i++){const quad=[arc[i-1],arc[i],into[i],into[i-1]];both(M.counter,arc[i],arc[i-1],Y+.1,Y+.98);both(M.counter,into[i-1],into[i],Y,Y+.98);flat(g,M.counterTop,quad,Y+1.04);flat(g,M.counterTop,quad,Y+.98,true);both(M.counterTop,arc[i],arc[i-1],Y+.98,Y+1.04);const c=at(3.35,.6),k=p=>[lerp(p[0],c[0],.05),lerp(p[1],c[1],.05)];both(M.blackIn,k(arc[i]),k(arc[i-1]),Y,Y+.1);}
        for(let i=3;i<24;i+=3)rod(g,M.blackIn,[arc[i][0],Y+.1,arc[i][1]],[arc[i][0],Y+.98,arc[i][1]],.006,3);const plate=new T.Mesh(new T.BoxGeometry(2.75,.42,.05),M.brass),s0=at(3.1,.05);M.brass.color.set("#7d6553");plate.position.set(s0[0],2.72,s0[1]);plate.rotation.y=angle;g.add(plate);word(g,"詢問處 Information Counter",2.5,.27,[s0[0]+n[0]*.03,2.72,s0[1]+n[1]*.03],angle,"bold",1,"#efe6d2",.02);
        // on the counter: screens, a printer, leaflets, notices; five queue posts and a notice stand before it
        const put=(s,o,w,h,d,m,y=Y+1.04)=>{const p=at(s,o),q=new T.Mesh(new T.BoxGeometry(w,h,d),m);q.position.set(p[0],y+h/2,p[1]);q.rotation.y=angle+(s-3.3)*.2;g.add(q);};
        put(.75,1.05,.42,.3,.4,M.white);put(1.5,1.75,.3,.22,.12,M.panel);put(1.85,1.95,.24,.26,.1,M.navy);put(2.2,2.1,.24,.24,.1,M.rope);put(4.9,1.75,.36,.03,.5,M.white);put(5.6,1.35,.3,.24,.2,M.navy);put(2.4,1.3,.5,.34,.04,M.blackIn,Y+1.1);put(4.2,1.3,.5,.34,.04,M.blackIn,Y+1.1);put(.5,.06,.7,.95,.03,M.notice,1.75);
        const posts=[];for(let i=0;i<5;i++)posts.push(at(1.1+i*.42,3+.10*i));for(const [x,z] of posts){rod(g,M.steelIn,[x,Y,z],[x,Y+.02,z],.17,16);rod(g,M.steelIn,[x,Y,z],[x,Y+.95,z],.027,8);}
        const s1=at(3.6,2.95);rod(g,M.steelIn,[s1[0],Y,s1[1]],[s1[0],Y+1.15,s1[1]],.02,6);rod(g,M.steelIn,[s1[0],Y,s1[1]],[s1[0],Y+.02,s1[1]],.17,16);slab(M.notice,s1[0],Y+1.35,s1[1],.32,.44,angle);
        // straight ahead behind the counter's south end: the way to the lecture hall, lit warm
        wall(g,M.cream,[W+.05,9.4],[W+.05,5.2],Y,3.1);
      }
      // ---- ★ the arch of the Hall of the Cosmos: a starry dark blue disc cut off by the floor, two round ways through it
      const disc=(q0,y0,rq,ry,o,m,holes=[],scale=1)=>{const n=44,rows=14,P=(i,j)=>{const x=-1+2*i/n,yy=j/rows,h=ry*Math.sqrt(Math.max(0,1-x*x)),y=lerp(Y+.01,Math.max(Y+.01,y0+h),yy);return [q0+x*rq,y];};for(let i=0;i<n;i++)for(let j=0;j<rows;j++){const c=[P(i,j),P(i+1,j),P(i+1,j+1),P(i,j+1)],mid=[(c[0][0]+c[2][0])/2,(c[0][1]+c[2][1])/2];const inn=c.map(p=>holes.some(([q,y,a,b])=>((p[0]-q)/a)**2+((p[1]-y)/b)**2<1));if(inn.every(Boolean))continue;
        // corners inside a way are pulled to its rim
        const fit=c.map((p,k)=>{if(!inn[k])return p;const [q,y,a,b]=holes.find(([q,y,a,b])=>((p[0]-q)/a)**2+((p[1]-y)/b)**2<1),dx=(p[0]-q)/a,dy=(p[1]-y)/b,l=Math.hypot(dx,dy)||1e-3;return [q+dx/l*a,Math.max(Y+.01,y+dy/l*b)];});
        face(g,m,fit.map(p=>dome(p[0],p[1],o).slice(0,3)),fit.map(p=>[(p[0]-q0)*4,p[1]]));}};
      const stars=tex(1024,1024,(k,w,h)=>{k.fillStyle="#10204a";k.fillRect(0,0,w,h);const r=hk.rng("space-stars");for(let i=0;i<900;i++){k.globalAlpha=.25+.7*r();k.fillStyle=r()<.8?"#dfe8ff":"#ffe6b8";const s=.6+1.8*r()*r();k.fillRect(r()*w,r()*h,s,s);}k.globalAlpha=1;});stars.repeat.set(.25,.25);
      M.starry=std("#ffffff",.5,0,{map:stars,emissive:"#ffffff",emissiveMap:stars,emissiveIntensity:.30});disc(7.15,Y,1.12,4.3,.05,M.starry,[WAY[0],WAY[1]]);
      // a way through the shell: its rim, the depth of the wall, and what stands behind it
      const way=([q0,y0,a,b],depth,rim,m,low)=>{const n=48,P=(k,o,s=1)=>{const f=k/n*Math.PI*2;return dome(q0+Math.cos(f)*a*s,Math.max(low,y0+Math.sin(f)*b*s),o).slice(0,3);};for(let k=0;k<n;k++){face(g,m,[P(k+1,.06),P(k+1,-depth),P(k,-depth),P(k,.06)],[[0,0],[1,0],[1,1],[0,1]]);if(rim>1)for(const o of [[P(k,.06,rim),P(k,.06),P(k+1,.06),P(k+1,.06,rim)]])face(g,m,o,[[0,0],[1,0],[1,1],[0,1]]);if(rim>1)face(g,m,[P(k,-.05,rim),P(k,.06,rim),P(k+1,.06,rim),P(k+1,-.05,rim)],[[0,0],[1,0],[1,1],[0,1]]);}};
      const cosmos=(()=>{const map=tex(512,256,(k,w,h)=>{k.fillStyle="#07060d";k.fillRect(0,0,w,h);const r=hk.rng("space-cosmos");for(let i=0;i<9;i++){const x=r()*w,y=h*(.25+.5*r()),s=30+90*r(),q=k.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,["rgba(96,60,170,.55)","rgba(40,60,160,.5)","rgba(200,170,220,.35)"][i%3]);q.addColorStop(1,"rgba(0,0,0,0)");k.fillStyle=q;k.fillRect(0,0,w,h);}});return std("#ffffff",.6,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.8});})();
      for(const w of WAY.slice(0,2)){way(w,.9,1,M.blackIn,Y+.01);const c=dome(w[0],1.2,-1).slice(0,3),{n,t}=frame(w[0]),L=(s,o)=>[c[0]+t[0]*s-n[0]*o,c[2]+t[1]*s-n[1]*o];
        face(g,M.blackIn,[[L(-2.2,3.4),0],[L(2.2,3.4),0],[L(2.2,-1.1),0],[L(-2.2,-1.1),0]].map(([p])=>[p[0],Y+.004,p[1]]).reverse(),[[0,0],[4,0],[4,4],[0,4]]);wall(g,cosmos,L(-2.2,3.2),L(2.2,3.2),Y,4.2);wall(g,M.blackIn,L(-2.2,0),L(-2.2,3.2),Y,4.2);wall(g,M.blackIn,L(2.2,3.2),L(2.2,0),Y,4.2);flat(g,M.blackIn,[L(-2.2,0),L(-2.2,3.2),L(2.2,3.2),L(2.2,0)],3.6,true);box(g,M.navy,...[L(.7,2.2)].flatMap(p=>[p[0]-.4,p[0]+.4]),Y,2.4,...[L(.7,2.2)].flatMap(p=>[p[1]-.4,p[1]+.4]));}
      // the sign, lit white, to the left of the way in
      {const c=dome(7.42,3.6,.10),{n,t,angle}=frame(7.42),at=(s,y)=>[c[0]+t[0]*s-(y-3.6)*n[0]*.05,y,c[2]+t[1]*s-(y-3.6)*n[1]*.05],W1=2;
        for(const [s,y,w,h,text] of [[0,4.02,W1,.42,"宇宙展覽廳"],[-.62,3.58,.76,.25,"Hall of"],[-.17,3.22,1.66,.31,"The Cosmos"]]){const k=g.children.length;word(g,text,w,h,at(s,y),angle,"bold",2,"#ffffff",.02);for(const o of g.children.slice(k)){o.material.emissive=new T.Color("#f4f8ff");o.material.emissiveMap=o.material.map;o.material.emissiveIntensity=1.7;}}const halo=hk.canvas(256,192,(k,w,h)=>{k.clearRect(0,0,w,h);const q=k.createRadialGradient(w/2,h/2,0,w/2,h/2,h/2);q.addColorStop(0,"rgba(190,212,255,.34)");q.addColorStop(.55,"rgba(150,180,255,.13)");q.addColorStop(1,"rgba(120,150,255,0)");k.fillStyle=q;k.fillRect(0,0,w,h);}),hm=std("#ffffff",1,0,{map:halo,emissive:"#ffffff",emissiveMap:halo,emissiveIntensity:1,transparent:true,depthWrite:false}),hq=new T.Mesh(new T.PlaneGeometry(3.4,2.3),hm),hp=at(0,3.66);hq.position.set(hp[0],hp[1],hp[2]);hq.rotation.y=angle;g.add(hq);}
      // ---- ★ the way into the Space Theatre
      {
        const w=WAY[2];M.ring=own(std("#d8c9ad",.85),.36);way(w,1.15,1.14,M.ring,UP-.02);
        const c=dome(w[0],5,-1.1).slice(0,3),{n,t,angle}=frame(w[0]),L=(s,o)=>[c[0]+t[0]*s-n[0]*o,c[2]+t[1]*s-n[1]*o],bx=(m,s0,s1,y0,y1,o0,o1)=>prism(g,m,[L(s0,o0),L(s1,o0),L(s1,o1),L(s0,o1)],y0,y1);
        flat(g,M.carpet,[L(-3.6,-1.4),L(3.6,-1.4),L(3.6,4.4),L(-3.6,4.4)],UP+.002);flat(g,M.blackIn,[L(-3.6,0),L(3.6,0),L(3.6,4.4),L(-3.6,4.4)],8,true);
        M.deep=own(std("#1c3a5e",.7),.32);wall(g,M.deep,L(-3.6,4.2),L(3.6,4.2),UP,8);wall(g,M.deep,L(-3.6,0),L(-3.6,4.2),UP,8);M.shelf=own(std("#4a3524",.8),.35);wall(g,M.shelf,L(3.6,4.2),L(3.6,0),UP,8);
        bx(M.blackIn,-1.5,3.2,6.55,7.15,2.4,2.55);bx(M.blackIn,-1.5,-1.3,UP,6.55,2.4,4.2);const s=L(.2,2.39);
        for(const [text,y,ww,h] of [["何鴻燊天象廳",6.96,1.75,.29],["STANLEY HO SPACE THEATRE",6.70,2.3,.17]]){const k=g.children.length;word(g,text,ww,h,[s[0],y,s[1]],angle,"bold",1,"#ffffff",.01);for(const o of g.children.slice(k)){o.material.emissive=new T.Color("#ffffff");o.material.emissiveMap=o.material.map;o.material.emissiveIntensity=.8;}}
        // two leaves of the dark door, a clock, a notice, the screen on the left, the curved steel counter and lit shelves on the right
        for(const k of [0,1])bx(M.blackIn,-1.15+k*1.12,-.08+k*1.12,UP,6.5,3.9,3.95);bx(M.rust,-.1,0,UP,6.4,3.88,3.9);{const p=L(.45,3.86);const q=new T.Mesh(new T.CircleGeometry(.28,24),M.steelIn);q.position.set(L(-.35,3.88)[0],5.45,L(-.35,3.88)[1]);q.rotation.y=angle;g.add(q);const e=new T.Mesh(new T.CircleGeometry(.15,24),M.white);e.position.set(L(1.35,2.38)[0],6.38,L(1.35,2.38)[1]);e.rotation.y=angle;g.add(e);const m=L(1.35,3.8);slab(M.notice,m[0],5.5,m[1],.5,1.1,angle);}
        bx(M.blackIn,-2.2,-1.3,UP,6.75,.9,1.25);{const p=L(-1.75,.86);slab(show(71,256,448,["#10182c","#05070c","rgba(80,140,220,.4)","#9fd0ff"],.9),p[0],5.75,p[1],.8,1.5,angle);}
        const arc=Array.from({length:13},(_,i)=>{const f=lerp(Math.PI*.98,Math.PI*1.75,i/12);return L(2.35+1.15*Math.cos(f),2.5+1.05*Math.sin(f));});for(let i=1;i<arc.length;i++)wall(g,M.grey,arc[i-1],arc[i],UP+.08,UP+1.02);prism(g,M.counterTop,[...arc,L(3.3,2.6)],UP+1.02,UP+1.07);
        bx(M.shelf,1.5,3.5,UP,6.5,3.2,3.3);{const r=hk.rng("space-shelf"),mats=[M.cream,M.navy,M.rust,M.white,M.panel,M.notice];for(const y of [5.5,5.92,6.32]){bx(M.brass,1.55,3.45,y-.03,y,2.95,3.2);for(let x=1.6;x<3.4;x+=.10+.12*r())bx(mats[Math.floor(r()*6)],x,x+.07+.07*r(),y,y+.12+.2*r(),2.98,3.15);}const lp=[];for(let i=0;i<4;i++){const [x,z]=L(1.75+i*.5,2.93);lp.push([[x,6.52,z],0,Math.PI/2]);}many(g,new T.CircleGeometry(.05,10),M.down,lp,"shelf_lights");}
        const lamps=[];for(let i=0;i<4;i++)lamps.push([[...L(-1.6+i*1.1,1.2)].flatMap((v,k)=>k?[7.98,v]:[v]),0,Math.PI/2]);many(g,new T.CircleGeometry(.09,12),M.down,lamps,"theatre_lights");
      }
      // ---- the bridge: cream fascia with a dark slot, a polished strip, back-lit pictures of nebulae, grey underneath
      const d=dome(8.85,UP),nn=frame(8.85),tip=(s,o)=>[d[0]+nn.t[0]*s+nn.n[0]*o,d[2]+nn.t[1]*s+nn.n[1]*o],N1=[tip(-1.55,-.1),[-6.4,9.35],[-10.8,8.35],[X0,8.35]],N2=[[X0,10.3],[-10.6,10.3],[-8.5,11.2],[-8.5,16.1]];
      {
        const deck=[...N1,...N2,[-8.5,S-.05],[-6.4,S-.05],[-6.4,15.45],[1.4,15.45],tip(3.4,.05),tip(1.55,-.1)];flat(g,M.carpet,deck,UP+.004);flat(g,M.soffitIn,deck,3.62,true);
        const cloud=tex(2048,192,(k,w,h)=>{const r=hk.rng("space-nebula"),bg=k.createLinearGradient(0,0,w,0);bg.addColorStop(0,"#4a352c");bg.addColorStop(.2,"#5e4a46");bg.addColorStop(.45,"#4c4c60");bg.addColorStop(.7,"#566685");bg.addColorStop(1,"#444656");k.fillStyle=bg;k.fillRect(0,0,w,h);k.globalCompositeOperation="lighter";for(let i=0;i<260;i++){const x=r()*w,y=r()*h,s=10+90*r()*r(),q=k.createRadialGradient(x,y,0,x,y,s),c=x/w<.3?"150,95,70":x/w<.55?"112,100,135":"120,145,185";q.addColorStop(0,`rgba(${c},${.10+.18*r()})`);q.addColorStop(1,"rgba(0,0,0,0)");k.fillStyle=q;k.fillRect(x-s,y-s,2*s,2*s);}k.globalCompositeOperation="source-over";for(let i=0;i<70;i++){const x=r()*w,y=r()*h,s=20+60*r(),q=k.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,"rgba(20,12,24,.35)");q.addColorStop(1,"rgba(0,0,0,0)");k.fillStyle=q;k.fillRect(x-s,y-s,2*s,2*s);}for(let i=0;i<700;i++){k.globalAlpha=.3+.7*r();k.fillStyle="#fff";const s=.8+1.4*r()*r();k.fillRect(r()*w,r()*h,s,s);}});
        M.nebula=std("#ffffff",.25,0,{map:cloud,side:T.DoubleSide,emissive:"#ffffff",emissiveMap:cloud,emissiveIntensity:.50});
        const side=(path,u0=0)=>{let u=u0;const o1=offset(path,-.05),o2=offset(path,.03);for(let i=1;i<path.length;i++){const [p,q]=[path[i-1],path[i]],l=Math.hypot(q[0]-p[0],q[1]-p[1]);both(M.cream,p,q,3.62,4.62);both(M.blackIn,offset([p,q],.012)[0],offset([p,q],.012)[1],3.97,4.24);both(M.blackIn,offset([p,q],-.012)[0],offset([p,q],-.012)[1],3.97,4.24);both(M.brassLit,offset([p,q],-.015)[0],offset([p,q],-.015)[1],4.62,4.74);both(M.brassLit,offset([p,q],.015)[0],offset([p,q],.015)[1],4.62,4.74);
          face(g,M.nebula,[[p[0],4.74,p[1]],[q[0],4.74,q[1]],[q[0],5.46,q[1]],[p[0],5.46,p[1]]],[[u/16,.05],[(u+l)/16,.05],[(u+l)/16,.95],[u/16,.95]]);rod(g,M.blackIn,[p[0],5.50,p[1]],[q[0],5.50,q[1]],.042,8);const n=Math.max(1,Math.round(l/1.25));for(let k=0;k<=n;k++){const x=lerp(p[0],q[0],k/n),z=lerp(p[1],q[1],k/n);rod(g,M.blackIn,[x,4.72,z],[x,5.48,z],.012,4);}u+=l;}};
        M.brassLit=std("#c9a566",.18,.5,{emissive:"#7a5a2a",emissiveIntensity:.35});side(N1);side(N2,4);
        both(M.cream,[-6.4,15.45],[1.4,15.45],3.62,UP);
        // ropes and posts before the theatre
        const rp=[[1.1,1.3],[1.5,3.2],[-.3,1.6],[-.3,3.6]].map(([s,o])=>tip(s,o));for(const [x,z] of rp){rod(g,M.steelIn,[x,UP,z],[x,UP+.02,z],.17,16);rod(g,M.steelIn,[x,UP,z],[x,UP+.95,z],.026,8);}
        for(const [a,b] of [[rp[0],rp[1]],[rp[2],rp[3]]])for(let k=0;k<8;k++){const h=v=>UP+.86-1.1*v*(1-v),P=v=>[lerp(a[0],b[0],v),h(v),lerp(a[1],b[1],v)];rod(g,M.rope,P(k/8),P((k+1)/8),.022,6);}
      }
      // ---- the stair behind the bridge: up to a landing at the window, back along the glass to the bridge's level
      {
        const x0=-13.6,x1=-10.5,z0=11.75,run=.29,n1=15,r=(UP-Y)/22,yL=Y+n1*r,zL=z0+(n1-1)*run,z2=16.15,n2=7;
        for(let i=0;i<n1;i++){const z=z0+i*run,y=Y+(i+1)*r;wall(g,M.stairTop,[x1,z],[x0,z],y-r,y);if(i<n1-1)flat(g,M.stairTop,[[x0,z],[x1,z],[x1,z+run],[x0,z+run]],y);box(g,M.steelIn,x0+.03,x1-.03,y-.012,y+.006,z-.012,z+.058);}
        flat(g,M.stairTop,[[x0,zL],[x1,zL],[x1,S-.05],[x0,S-.05]],yL);flat(g,M.soffitIn,[[x0,zL+.1],[x1,zL+.1],[x1,S-.05],[x0,S-.05]],yL-.25,true);
        for(let i=0;i<n2;i++){const x=x1+i*run,y=yL+(i+1)*r;wall(g,M.stairTop,[x,S-.05],[x,z2],y-r,y);if(i<n2-1)flat(g,M.stairTop,[[x,z2],[x+run,z2],[x+run,S-.05],[x,S-.05]],y);box(g,M.steelIn,x-.012,x+.058,y-.012,y+.006,z2+.03,S-.08);}
        // cream strings and undersides
        const str=(x,flip)=>{const f=[[x,Y,z0-.06],[x,Y,z0+.45],[x,yL-.28,zL+.1],[x,yL+.02,zL+.1],[x,yL+.02,zL-.06]];face(g,M.cream,flip?[...f].reverse():f,f.map(p=>[p[2],p[1]]));};for(const x of [x0,x1]){str(x,false);str(x,true);}
        face(g,M.soffitIn,[[x0,Y,z0+.45],[x1,Y,z0+.45],[x1,yL-.28,zL+.1],[x0,yL-.28,zL+.1]],[[0,0],[3,0],[3,4],[0,4]]);const xe=x1+n2*run;face(g,M.cream,[[x1-.05,yL-.28,z2],[xe,UP-.35,z2],[xe,UP+.02,z2],[x1-.05,yL+.02,z2]].reverse(),[[0,0],[2,0],[2,1],[0,1]]);face(g,M.soffitIn,[[x1,yL-.28,z2],[x1,yL-.28,S],[xe,UP-.35,S],[xe,UP-.35,z2]].reverse(),[[0,0],[2,0],[2,2],[0,2]]);
        // clear glass, steel handrails on either side, a double one in the middle, bent round at its ends
        const glass=(a,b,y0,y1)=>{const m=[[a[0],y0,a[1]],[b[0],y1,b[1]],[b[0],y1+.86,b[1]],[a[0],y0+.86,a[1]]];face(g,M.glassIn,m,[[0,0],[1,0],[1,1],[0,1]]);rod(g,M.glassEdge,[a[0],y0+.865,a[1]],[b[0],y1+.865,b[1]],.009,4);const l=Math.hypot(a[0]-b[0],a[1]-b[1]),n=Math.max(1,Math.round(l/1.3));for(let k=0;k<=n;k++){const p=[lerp(a[0],b[0],k/n),lerp(y0,y1,k/n),lerp(a[1],b[1],k/n)];rod(g,M.steelIn,[p[0],p[1]-.03,p[2]],[p[0],p[1]+.95,p[2]],.02,6);}rod(g,M.steelIn,[a[0],y0+.95,a[1]],[b[0],y1+.95,b[1]],.038,10);rod(g,M.steelIn,[a[0],y0+.06,a[1]],[b[0],y1+.06,b[1]],.02,6);};
        glass([x0+.04,z0-.1],[x0+.04,zL],Y+.06,yL+.02);glass([x1-.04,z0-.1],[x1-.04,zL],Y+.06,yL+.02);glass([x0+.04,zL],[x0+.04,S-.1],yL,yL);glass([x1-.05,z2+.02],[xe,z2+.02],yL+.06,UP+.05);glass([x1-.05,zL],[x1-.05,z2],yL,yL);glass([-8.5,z2-.3],[-8.5,z2],UP,UP);
        const m=(x0+x1)/2;for(const o of [-.11,.11]){rod(g,M.steelIn,[m+o,Y+1,z0-.25],[m+o,yL+.95,zL],.042,10);rod(g,M.steelIn,[m+o,Y+1,z0-.25],[m+o,Y+.72,z0-.25],.03,8);}for(const y of [1,.72])rod(g,M.steelIn,[m-.11,Y+y,z0-.25],[m+.11,Y+y,z0-.25],y===1?.042:.03,8);for(const k of [0,.33,.66,1]){const z=lerp(z0-.1,zL,k),y=lerp(Y,yL,k);rod(g,M.steelIn,[m,y-.02,z],[m,y+.92,z],.035,8);}
        // the green sign over its head
        M.sign=glow("#1c7f86",.55,.8);const q=new T.Mesh(new T.BoxGeometry(1.5,.26,.08),M.sign);q.position.set(m-.3,3.45,z0+.9);g.add(q);
      }
      // ---- under the bridge: dark show boards before the window with a steel barrier, a dark exhibition wall in the west
      {
        const z=16.6,sea=k=>["#1a5a7a","#0c2a40","rgba(90,190,200,.25)",k?"#d08a50":"#c8b070"];
        box(g,M.blackIn,-10.1,-9.3,Y,3.0,z-.2,z+.05);slab(show(81,192,384,sea(0),.7),-9.7,2.1,z-.235,.62,1.3,Math.PI);
        box(g,M.blackIn,-9.1,-5.0,Y,2.75,z-.02,z+.05);for(let i=0;i<4;i++)slab(show(83+i,256,320,sea(i%2),1.0),-8.52+i*1.0,2.0,z-.055,.99,1.45,Math.PI);
        box(g,M.blackIn,-4.8,-.4,Y,3.0,z-.12,z+.06);for(let i=0;i<4;i++)for(let j=0;j<2;j++)slab(show(91+i*2+j,256,192,[["#1a5a7c","#0a2234"],["#1c6a78","#0a2a30"],["#24487e","#0c1a34"],["#7a4a24","#1c1a1c"]][(i+j)%4].concat(["rgba(240,200,140,.25)",["#d8a060","#90d0d0","#80b8e0","#e0b070"][(i+2*j)%4]]),.75),-4.2+i*1.05,1.62+j*.82,z-.155,1.0,.76,Math.PI);
        for(const y of [Y+.32,Y+.62])rod(g,M.steelIn,[-9.1,y,z-.55],[-.6,y,z-.55],.014,6);for(let x=-9.1;x<=-.5;x+=1.42)rod(g,M.steelIn,[x,Y,z-.55],[x,Y+.64,z-.55],.016,6);
        // the board of the history of the heavens: dark, small round pictures
        const board=hk.canvas(1024,512,(k,w,h)=>{k.fillStyle="#15171b";k.fillRect(0,0,w,h);const r=hk.rng("space-board");for(let i=0;i<34;i++){const x=40+r()*(w-80),y=60+r()*(h-110);k.fillStyle=["#8c7a58","#4a6a86","#7a4a3a","#9a9a94"][i%4];if(i%3)k.fillRect(x,y,26+30*r(),20+18*r());else{k.beginPath();k.arc(x,y,10+14*r(),0,7);k.fill();}k.fillStyle="#6d7074";for(let j=0;j<3;j++)k.fillRect(x,y+46+j*7,40+20*r(),2);}k.strokeStyle="#7d7f84";k.lineWidth=2;k.beginPath();k.moveTo(60,h*.8);k.bezierCurveTo(w*.3,h*.2,w*.6,h*.9,w-60,h*.25);k.stroke();}),bm=std("#ffffff",.5,0,{map:board,emissive:"#ffffff",emissiveMap:board,emissiveIntensity:.35});
        box(g,M.blackIn,-16.0,-15.8,Y,3.4,11.2,16);slab(bm,-15.755,2.05,13.6,4.7,2.5,Math.PI/2);
        // the black desk to the right of the arch, a blue partition behind it
        const p=frame(8.3),e=dome(8.32,1.2).slice(0,3),L=(s,o)=>[e[0]+p.t[0]*s+p.n[0]*o,e[2]+p.t[1]*s+p.n[1]*o];prism(g,M.blackIn,[L(-.5,1.1),L(1.4,1.1),L(1.4,1.75),L(-.5,1.75)],Y,Y+.86);prism(g,M.blackIn,[L(1.9,.1),L(2.0,.1),L(2.0,2.4),L(1.9,2.4)],Y,2.9);{const c=L(1.86,1.3);slab(show(99,384,320,["#1c3f86","#0a1838","rgba(90,160,230,.3)","#d8e4f0"],.5),c[0],1.95,c[1],2.1,1.7,Math.atan2(-p.t[0],-p.t[1]));}
        // queue barriers before the arch
        const rp=[[6.95,2.4],[7.35,2.2],[7.35,3.2]].map(([q,o])=>dome(q,1.2,o));for(const [x,,z] of rp){rod(g,M.steelIn,[x,Y,z],[x,Y+.02,z],.17,16);rod(g,M.steelIn,[x,Y,z],[x,Y+.95,z],.026,8);}rod(g,M.rope,[rp[0][0],Y+.9,rp[0][2]],[rp[1][0],Y+.9,rp[1][2]],.022,5);slab(M.notice,rp[1][0]-.05,Y+1.15,rp[1][2],.3,.42,-Math.PI/2);
      }
      // ---- lamps in the ceilings, tactile paths, the mat by the doors
      const lamps=[];for(let x=-14.4;x<2;x+=1.9)for(let z=-3.6;z<15;z+=2.1){const p=lidE.reduce((m,e)=>Math.abs(e[1]-z)<Math.abs(m[1]-z)?e:m);if(x<p[0]-.4&&(z<10.2||x>-6.4))lamps.push([[x,H.box-.062,z],0,Math.PI/2]);}for(let z=-1.6;z<17;z+=2.1)lamps.push([[-16.8,4.14,z],0,Math.PI/2],[[-19.4,4.14,z],0,Math.PI/2]);for(const [x,z] of [[-13.6,9.3],[-11.6,9.3],[-9.2,9.7],[-7,10.6],[-4.6,11],[-7.4,13.4],[-4.8,13.6],[-2.6,12.6]])lamps.push([[x,3.61,z],0,Math.PI/2]);
      many(g,new T.CircleGeometry(.1,12),M.down,lamps,"hall_lights");
      const bars=[],dots=[],go=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],turn=Math.atan2(t[0],t[1]);for(let s=0;s<l;s+=.32)for(const o of [-.21,-.07,.07,.21])bars.push([[a[0]+t[0]*s+t[1]*o,Y+.006,a[1]+t[1]*s-t[0]*o],turn]);},pad=(x,z,w=.6,d=.6)=>{for(let i=-w/2+.04;i<w/2;i+=.075)for(let j=-d/2+.04;j<d/2;j+=.075)dots.push([[x+i,Y+.004,z+j]]);};
      go([-13.2,-2.2],[-13.2,1.9]);pad(-13.2,2.3);go([-13.6,2.3],[-15.2,2.0]);go([-12.9,2.6],[-12.1,9.9]);pad(-12.05,10.6,2.6,.9);go([-12.8,2.3],[-5.6,6.6]);pad(-5.3,6.8);pad(-13.2,-2.5,2.4,.5);
      many(g,new T.BoxGeometry(.028,.008,.27),M.stud,bars,"hall_tactile");many(g,new T.CylinderGeometry(.014,.018,.008,6),M.stud,dots,"hall_tactile_dots");
      flat(g,M.mat,[[-14.6,-4.6],[-11.9,-4.6],[-11.9,-2.9],[-14.6,-2.9]],Y+.006);
    },
  };
}
