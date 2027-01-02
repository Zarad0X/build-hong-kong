// The forecourt of Hung Hom Station on its podium, 9.5 m over the street: taxi lanes and long ribbed canopies, the high covered walk to the
// glass wall, kerbs, railings, yellow lines, the island with soil, and the footbridge to the shops of the Metropolis.
// Lines: OpenStreetMap and the satellite picture of 2025-02-17, corrected for its lean; looks: 2021-02-23, 2022-05-20, 2022-11-12, 2026-10-28.
// Heights of the low canopies (3.1 m), of the roof over the footbridge (19 m) and the places of columns are inferred.
(()=>{
const Y=9.5,shrubs=[];
// Kerb of the station's pavement from the north to the turn at its south end.
// Corners cut twice: a smooth curve through the middles of the sides.
const soft=(l,shut,n=2)=>{for(;n--;){const r=[];l.forEach((p,i)=>{if(!shut&&i===l.length-1)return;const q=l[(i+1)%l.length];r.push([p[0]*.75+q[0]*.25,p[1]*.75+q[1]*.25],[p[0]*.25+q[0]*.75,p[1]*.25+q[1]*.75]);});if(!shut){r[0]=l[0];r[r.length-1]=l.at(-1);}l=r;}return l;};
const KERB=soft([[290.4,-541],[284.5,-487],[281.8,-477],[282.6,-468],[286,-461],[292.6,-455.2],[295.6,-449.5],[294.6,-443],[291.4,-432],[290,-425],[287.8,-402],[286.6,-396],[282,-393.4]]);
const SOIL=soft([[289.3,-475.6],[300,-475.6],[300,-457],[296.4,-459.4],[291.2,-466],[289,-471]],true);
for(const [x,z] of [[291.4,-473.6],[293.4,-471.4],[296.6,-473.8],[298.4,-470.2],[295.2,-467.6],[298.2,-464.2],[296.8,-462],[292.4,-468.8]])shrubs.push([x,Y+.15,z,1.2,.45,0]);
for(let z=-417;z<-411;z+=1.05)shrubs.push([280.6,Y+.1,z,1.2,1.1,0]);
// The corner before the mall: a hedge on the mound, palms on the small island, trees in the long bed (2026-07-01; places from 2025-02-17).
for(let i=0;i<22;i++){const a=i*Math.PI/11;shrubs.push([334+5.6*Math.cos(a),Y+.75,-390.4+10.4*Math.sin(a),1.5,.9+.2*(i%3),0]);}
for(const [x,z,r,k] of [[312.4,-386.6,2.6,62],[315.2,-384,2.7,70],[316.4,-387.4,2.5,58],[336,-396,2.6,0],[333.4,-386.4,2.4,0],[314.6,-364,3.2,0],[320.4,-360.4,3.5,0],[327.6,-365,2.9,0],[316.6,-353,3.3,0],[324.4,-350.6,3.6,0],[330,-343.4,3.3,0],[321.4,-340.4,3.5,0],[327.4,-334,3.1,0]])shrubs.push([x,Y+.45,z,r,k,3]);
for(let i=0;i<14;i++)shrubs.push([313.6+(i%7)*2.9,Y+.45,-366.4+(i>6?6.2:0),1.4,.7+.2*(i%3),0]);
(window.HK_EAST_SIDES??={}).podium={shrubs,make(kit){
  const {at,level,kerb,far,mid,mix,solid,street,pipe}=window.HK_EAST_KIT(kit);void mix;void solid;
  const BRICK={colour:"9a6e62",kind:"pavers",dirt:.5},GREY={colour:"aaa698",kind:"stone",dirt:.65},STONE={colour:"b3afa4",kind:"stone",dirt:.5},STEEL={colour:"a4a9ac",kind:"metal",dirt:.3},RAIL={colour:"8f9598",kind:"metal",dirt:.3,small:true};
  // A line moved sideways by d, to the right of its direction for d > 0.
  const beside=(pts,d)=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=far(a,b);return [p[0]-(b[1]-a[1])/l*d,p[1]+(b[0]-a[0])/l*d];});
  const band=(pts,w,y,o)=>{const a=beside(pts,-w/2),b=beside(pts,w/2);for(let i=1;i<pts.length;i++)level([a[i-1],a[i],b[i],b[i-1]],y,o);};
  const rail=(pts,y=Y+.13)=>pts.slice(1).forEach((q,i)=>{const F=at(pts[i],q),L=F.L;for(const v of [.12,.98])F.box(0,L,y+v,y+v+.05,-.025,.025,{...RAIL,skip:"b"});for(let u=0;u<L;u+=.42)F.box(u,u+.03,y,y+1,-.015,.015,{...RAIL,skip:"utb"});});
  const isle=(ring,o)=>{level(ring,Y+.14,o);kerb(ring,.16,Y-.02,Y+.15,STONE,true);};
  // ---- Ground: concrete lanes from the kerb to the edge of Cheong Wan Road.
  const ROAD={colour:"83817a",kind:"paint",dirt:.35},EAST=[[326,-541],[326.2,-500],[325.8,-452],[323.2,-432],[318,-414],[313,-400.5],[310,-393.4]];
  for(const r of [[[272,-551],[284,-560],[327.6,-560],[326,-541],[290.4,-541]],[[290.4,-541],[326,-541],[326.2,-500],[325.9,-477],[281.8,-477],[284.5,-487]],[[281.8,-477],[325.9,-477],[325.8,-452],[294.3,-452],[286,-461],[282.6,-468]],[[294.3,-452],[325.8,-452],[323.2,-432],[291.4,-432],[295.6,-449.5]],[[291.4,-432],[323.2,-432],[318,-414],[313,-400.5],[287.8,-402],[290,-425]],[[287.8,-402],[313,-400.5],[310,-393.4],[282,-393.4],[286.6,-396]]])level(r,Y+.03,ROAD);
  // The pavement along the glass wall, red brick, kerb and railing with openings at the crossing and at the taxis.
  const WALL=[[268.9,-393.4],[275.2,-461],[281.6,-526.8],[283,-541]];
  level([...WALL,...KERB.slice(0,-1),[282,-393.4]].reverse(),Y+.13,BRICK);kerb(KERB,.16,Y-.02,Y+.15,STONE);level([[262,-545],[283,-541],[290.4,-541],[289.8,-545.6],[272,-551],[262,-551]],Y+.135,BRICK);kerb([[290.4,-541],[289.8,-545.6],[272,-551],[262,-551]],.16,Y-.02,Y+.155,STONE);rail([[289.4,-545.2],[272,-550.6],[262.2,-550.6]]);
  const IN=beside(KERB,.4);rail(IN.filter(p=>p[1]<-486));rail(IN.filter(p=>p[1]>-478&&p[1]<-434));
  // ---- Islands.
  const line=(pts,w)=>[...beside(pts,-w/2),...beside(pts,w/2).reverse()];
  // Each island is one curve: the long one swells to a round end in the north, the one beside it likewise (2021-02-05, 2022-05-20).
  const N1=soft([[292.4,-487],[297.3,-533],[296.4,-539],[294.4,-545],[293.6,-548.8],[295,-551.6],[298,-552.2],[301.4,-550.6],[304,-547.4],[304.7,-543.6],[303.8,-540],[301.8,-534],[296.8,-487]],true),
    LONG=soft([[296.4,-404],[296.7,-413],[298.1,-441],[300.7,-470],[302.7,-487],[305.1,-517],[307.8,-531],[309.2,-539],[308.9,-545],[307.3,-550],[306,-553.2],[307.6,-555],[310.6,-553.8],[313,-550.8],[314.4,-546],[314.3,-540],[312.4,-531],[309,-517],[305.7,-487],[303.7,-470],[301.1,-441],[299.7,-413],[299.4,-404]],true),
    BUSL=[[312.6,-408],[316.2,-420],[317.6,-434],[319.4,-447],[322,-474],[323.4,-503]],BUS=soft(line(BUSL,3.4),true);
  // The rounded end of the long island in the north, railed all round (2022-05-20).
  const wrap=(r,d)=>{const s=Math.sign(r.reduce((v,[x,z],i)=>{const [p,q]=r[(i+1)%r.length];return v+x*q-p*z;},0));const o=r.map((p,i)=>{const a=r[(i+r.length-1)%r.length],b=r[(i+1)%r.length],l=far(a,b)||1;return [p[0]+(b[1]-a[1])/l*d*s,p[1]-(b[0]-a[0])/l*d*s];});return [...o,o[0]];};
  isle(N1,GREY);isle(LONG,GREY);isle(BUS,GREY);isle(SOIL,{colour:"514a3c",kind:"pebble",dirt:.6});
  rail([...SOIL,SOIL[0]].map(([x,z])=>[295+(x-295)*.95,-467.5+(z+467.5)*.96]));
  // Railings follow the kerbs, open where people cross and under the canopies of the taxis.
  {const part=(r,ok)=>{let run=[];for(const p of [...r,[NaN,0]]){if(ok(...p))run.push(p);else{if(run.length>1)rail(run);run=[];}}},thin=r=>{const o=[r[0]];for(const p of r)if(far(o.at(-1),p)>1.1)o.push(p);return o;};part(thin(wrap(LONG,-.45)),(x,z)=>z<-500||(z>-470&&z<-408));part(thin(wrap(N1,-.45)),(x,z)=>z<-489&&!(x<297.5&&z<-540&&z>-549));rail(beside(BUSL,1.3).slice(0,4));}
  // ---- Lines: double yellow at the kerbs, broken white between the lanes, yellow bars where people cross.
  const YEL={colour:"d2ae3e",kind:"paint",dirt:.3},WHITE={colour:"dddcd4",kind:"paint",dirt:.3},T=Y+.06;
  const twin=(pts,side)=>{for(const d of [.35,.6])band(beside(pts,d*side),.1,T,YEL);};
  // The yellow lines run on round every island without a break.
  const all=r=>{for(const d of [.35,.6])band(wrap(r,d),.1,T,YEL);};all(LONG);all(N1);all(BUS);all(SOIL);twin(KERB.filter(p=>p[1]<-486),-1);twin(KERB.filter(p=>p[1]>-479),-1);
  for(const l of [[[326.4,-505],[323.4,-538],[322.2,-552]],[[322.6,-505],[318.8,-541]],[[318.8,-541],[315.6,-541.6]]])twin(l,1);
  // Concrete laid in bays: a joint every 5 m and along each lane, darker where the tyres run; a channel with a grating across the lane of the taxis (2022-05-20).
  {const JOINT={colour:"615f59",kind:"paint",dirt:.3},TYRE={colour:"7b7972",kind:"paint",dirt:.5},G=Y+.045,edge=z=>z<-500?326.1:z<-452?326.1-(z+500)/120:z<-432?325.7-(z+452)*.13:z<-414?323.1-(z+432)*.29:317.9-(z+414)*.37,west=z=>z<-541?(z<-551?284-(z+560)*1.33:290.4):z<-487?290.4-(z+541)*.109:z<-470?283.4:z<-455?284+(z+470)*.57:z<-432?295-(z+455)*.1:290-(z+432)*.07;
    for(let z=-557;z<-394;z+=5)band([[west(z)+.3,z],[edge(z)-.2,z]],.06,G,JOINT);
    for(const l of [[[288,-489],[293.6,-540],[292,-552]],[[300.6,-489],[304.4,-535],[306.2,-541],[304.6,-549],[300,-554.5],[290,-555.5]],[[308.6,-489],[312,-517],[317,-541],[316.6,-550],[312,-556.8],[303,-558]],[[312.4,-489],[316,-517],[320.4,-545],[321,-558]],[[302.6,-410],[303.8,-441],[306.6,-470]],[[307,-410],[308.6,-441],[311.4,-470]],[[293.4,-405],[295.6,-432],[297.4,-447]]])for(const d of [-.85,.85])band(beside(soft(l),d),.42,G-.007,TYRE);
    const c=soft([[306.6,-534],[307,-541],[306,-546.6],[303.6,-551.8],[299,-554.4],[290,-554.6]]);band(c,.62,G+.006,{colour:"b4b1a5",kind:"stone",dirt:.5});band(c,.2,G+.018,{colour:"3d3d3b",kind:"grille",dirt:.4});}
  // Yellow strips for the blind on the brick along the glass wall and at the crossing (2026-10-28).
  for(const l of [[[263,-546.6],[286.4,-543.6]],[[283.6,-541.5],[277.6,-480]],[[277.6,-483],[283.4,-483]]])band(l,.6,Y+.142,{colour:"b9973f",kind:"tile",dirt:.4});
  const dash=(p,q,on=1,off=2)=>{const L=far(p,q);for(let u=.5;u+on<L;u+=on+off)band([mid(p,q,u/L),mid(p,q,(u+on)/L)],.12,T,WHITE);};
  dash([288.4,-488],[293.8,-538]);dash([292.8,-405],[294.4,-430]);for(const x of [0,4.2]){dash([305.6+x,-412],[308.4+x,-446]);dash([308.4+x,-446],[311+x,-470]);}dash([311.4,-489],[317,-540]);dash([316.4,-489],[320.8,-548]);
  for(const [x0,x1,z0,z1] of [[285,292,-485,-480.6],[298,302,-485,-480.6],[306,320,-477,-472.6]])for(let x=x0;x<x1;x+=1.15)band([[x,z0],[x+.4,z1]],.45,T,YEL);
  // Arrows in the lanes of the buses (2022-05-20).
  for(const [x,z] of [[309.4,-498],[313.9,-500],[309,-426],[299.6,-499],[291.4,-510]]){band([[x,z],[x+.25,z+3]],.18,T,WHITE);level([[x-.5,z],[x+.5,z],[x-.1,z-1.5]],T,WHITE);}
  // The large arrows at the north end point away from the corner; one bends into the lane of the taxis (2022-05-20).
  for(const [x,z,a] of [[318.8,-549.6,.1],[315.4,-553.4,-.1],[303.4,-556.6,-1.35]]){const c=Math.cos(a),n=Math.sin(a),P=(u,v)=>[x+u*c+v*n,z-u*n+v*c];level([P(-.12,0),P(.12,0),P(.12,2.6),P(-.12,2.6)],T,WHITE);level([P(-.5,2.6),P(.5,2.6),P(0,4.6)],T,WHITE);}
  // ---- The corner before the Harbour Plaza Metropolis and its mall (2026-07-01, 2025-02-17): red brick with a grey band behind a black railing, the road round it, a mound behind a hedge, palms and trees before the mall.
  {const H=Y+.03,walk=(r,o=BRICK)=>{level(r,Y+.13,o);kerb(r,.16,Y-.02,Y+.15,STONE,true);},CORNER=soft([[255,-381.7],[266.8,-381.5],[274,-382.3],[282,-384.4],[290,-387.6],[292.6,-390],[290,-392.6],[282,-393.2]]),BLACK={colour:"232527",kind:"metal",dirt:.2};
    level([[255,-381.5],[255,-373.4],[293,-372.4],[293,-346],[308,-346],[309.4,-370.6],[330,-371.4],[330,-393.4],[282,-393.4],[294,-390],[290,-387.4],[274,-382]],H,ROAD);street.tilt([[330,379.4,H],[341.5,378.6,Y+.7],[341.5,371,Y+.7],[330,371.6,H]],ROAD,[0,1,0]);
    walk([...CORNER,[255,-393.2]]);level([[255,-388.6],[284,-388.6],[284,-387.4],[255,-387.4]],Y+.137,{colour:"8f8c85",kind:"pavers",dirt:.5});
    const l=beside(CORNER.slice(0,-6),-.35);l.slice(1).forEach((q,i)=>{const F=at(l[i],q),L=F.L;for(const v of [.1,1])F.box(0,L,Y+.13+v,Y+.17+v,-.02,.02,{...BLACK,skip:"b"});for(let u=0;u<L;u+=.16)F.box(u,u+.022,Y+.13,Y+1.15,-.011,.011,{...BLACK,skip:"utb",small:true});});
    twin(CORNER.slice(0,-3),1);for(let x=261.6;x<271;x+=1.25)band([[x,-380.6],[x,-374.4]],.5,T,YEL);dash([272,-378],[293,-379]);dash([296,-384],[298,-350]);dash([301,-350],[303,-384]);dash([300,-388],[327,-377]);
    for(const [x,z,a] of [[288,-376.4,1.57],[305.4,-362,0],[297,-392,.5]]){const c=Math.cos(a),n=Math.sin(a),P=(u,v)=>[x+u*c+v*n,z-u*n+v*c];level([P(-.1,0),P(.1,0),P(.1,2.2),P(-.1,2.2)],T,WHITE);level([P(-.42,2.2),P(.42,2.2),P(0,3.8)],T,WHITE);}
    const MOUND=soft([[330.5,-401],[336,-402.6],[340.6,-399],[341,-382],[337,-378.6],[331.4,-380],[327.6,-385],[326.8,-392]],true),TRI=soft([[311.4,-389.6],[314.6,-391.4],[319.4,-382.6],[317.8,-380.2],[309.4,-382.6],[308.6,-384.6]],true),BED=soft([[310.6,-368.6],[326,-369.6],[332.4,-364],[334,-331],[318.4,-328],[311.4,-344]],true);
    const ROUND=soft([[327,-403.6],[336,-405],[341.6,-403],[341.6,-379.6],[337,-376.6],[330.6,-378],[325.2,-384],[324,-392]],true);walk(ROUND);walk([[309.8,-370],[341,-370.6],[341,-351],[336,-347],[309.8,-347]]);
    for(const [r,y,o] of [[MOUND,.75,{colour:"55683a",kind:"pebble",dirt:.6}],[TRI,.45,{colour:"4a4030",kind:"pebble",dirt:.6}],[BED,.45,{colour:"4a4030",kind:"pebble",dirt:.6}]]){level(r,Y+y,o);kerb(r,.26,Y,Y+y+.12,{colour:"a9a59a",kind:"tile",dirt:.45},true);}}
  // ---- Canopies: a grey metal roof of long ribs with a bar across every 6 m, on square posts.
  const canopy=(pts,w,top,{posts=[0],shift=0,step=6,fat=.15}={})=>pts.slice(1).forEach((q,i)=>{const p=pts[i],F=at(p,q),L=F.L,n=Math.max(3,Math.round(w/.55));
    F.box(0,L,top-.24,top-.1,-w/2,w/2,{colour:"85898b",kind:"metal",dirt:.4,skip:""});for(let k=0;k<n;k++){const v=-w/2+(k+.5)*w/n;F.box(0,L,top-.1,top,v-.16,v+.16,{colour:"b0b4b5",kind:"metal",dirt:.45,skip:"u"});}
    const m=Math.max(1,Math.round(L/step));for(let k=0;k<=m;k++){const u=Math.min(L-.2,Math.max(0,k*L/m-.1));F.box(u,u+.2,top-.1,top+.03,-w/2,w/2,{...STEEL,skip:"u"});}
    for(let k=0;k<m;k++)for(const v of posts){const u=(k+.5)*L/m;F.box(u-fat,u+fat,Y+.1,top-.24,v*w/2-fat+shift,v*w/2+fat+shift,{colour:"b9bdbd",kind:"metal",dirt:.35,skip:"ut"});}});
  canopy([[294.8,-489],[299.3,-532]],3.6,Y+3.15);canopy([[304.4,-489],[306.4,-514]],2,Y+3.15);
  canopy([[297.9,-406],[298.2,-413],[299.6,-441],[301.8,-466]],2,Y+3.15);canopy([[287.5,-426],[286,-408.6]],3.8,Y+3.15,{posts:[-.75]});canopy([[273.4,-404.5],[287.9,-404.5]],7.4,Y+3.15,{posts:[-.8,.8]});canopy([[316.6,-424],[319.6,-450]],3,Y+3.15);
  // The covered walk from the glass wall over the taxi lanes, its top 15.5 m, and its lower step towards the shops.
  canopy([[280.6,-482.4],[305.4,-482.4]],7.2,15.5,{posts:[],step:4});canopy([[300.2,-474.4],[313,-474.4]],6,15.1,{posts:[],step:4});
  for(const [x,z,t] of [[282.6,-479.6,15.2],[282.6,-485.2,15.2],[294.2,-479.6,15.2],[295.2,-485.4,15.2],[303,-479.6,15.2],[303.8,-485.2,15.2],[302.1,-472.6,14.8],[302.6,-476.2,14.8]])pipe([[x,Y+.1,z],[x,t,z]],.2,{colour:"c3c6c5",kind:"metal",dirt:.3,sides:10});
  // ---- Footbridge, 15.4 m: from the landing beside the roof of the station, over the lanes, to the roofed square in front of the shops.
  const D=15.4,UP=19,WHITE2={colour:"c9c8c0",kind:"panel",dirt:.4},deck=(r,y0,y1,top,under)=>{level(r,y1,top);level(r,y0,under);r.forEach((p,i)=>{const F=at(r[(i+1)%r.length],p);F.box(0,F.L,y0,y1-.04,-.06,.06,{...WHITE2,skip:"b"});});};
  const LAND=[[276.6,-434.4],[286.6,-434.4],[286.6,-422],[276.6,-422]],SPAN=[[281.5,-430.5],[287.2,-422.6],[319.4,-454.6],[313.9,-460.6]],SQUARE=[[311.9,-473],[337.5,-505],[350.2,-492],[350.2,-452],[345.6,-449.4],[338.6,-446.8]];
  const TILE={colour:"9da09a",kind:"tile",dirt:.35},CEIL={colour:"d3d3cd",kind:"panel",dirt:.2},TOP={colour:"d6d4cc",kind:"panel",dirt:.5};
  deck([[276.6,-454.6],[286.6,-454.6],[286.6,-422],[276.6,-422]],UP-.5,UP,TOP,CEIL);deck(SPAN,UP-.55,UP+.05,TOP,CEIL);deck(SQUARE,UP-.6,UP+.1,TOP,CEIL);
  deck(LAND,D-.7,D,TILE,CEIL);deck(SPAN,D-.75,D+.04,TILE,CEIL);deck(SQUARE,D-.8,D+.08,TILE,CEIL);
  level([[321.5,-473],[337.8,-493],[346,-484],[346,-459.5],[338,-457.5]],UP+.16,{colour:"4b5257",kind:"glass",dirt:.2});
  // Glass parapets under a steel rail, white piers up to the roof (2022-11-12).
  const guard=(p,q)=>{const F=at(p,q),L=F.L,n=Math.max(1,Math.round(L/8));F.box(0,L,D+.1,D+1.02,-.02,.02,{colour:"8fa9a4",kind:"glass",skip:"b"});F.pipe([[0,D+1.1,0],[L,D+1.1,0]],.035,{...STEEL,sides:6});for(let k=0;k<=n;k++){const u=Math.min(L-.25,Math.max(.25,k*L/n));F.box(u-.25,u+.25,D,UP-.5,-.5,-.05,{...WHITE2,skip:"ut"});}};
  for(const [p,q] of [[[276.8,-434.2],[282.6,-434.2]],[[276.8,-422.2],[276.8,-434.2]],[[286.4,-422.2],[276.8,-422.2]],[SPAN[2],SPAN[1]],[[286.7,-435.2],[313.9,-460.6]],[[312.1,-473],[337.4,-504.6]],[[314.4,-460.9],[312.1,-473]],[[338.5,-447],[319.4,-454.6]]])guard(p,q);
  // Stairs from the landing down to the pavement.
  {const F=at([284.6,-434.4],[284.6,-447.9]),n=36,L=F.L;for(let k=0;k<n;k++)F.box(k*L/n,(k+1)*L/n,D-(k+1)*(D-Y)/n-.3,D-(k+1)*(D-Y)/n,-1.5,1.5,{colour:"a6a59f",kind:"stone",dirt:.5,skip:""});for(const w of [-1.55,1.55])F.pipe([[0,D+1,w],[L,Y+1,w]],.04,{...STEEL,sides:6});}
  for(const [x,z] of [[278,-424],[285.4,-424.4],[278,-453],[285.6,-452.6],[299.6,-441],[319.8,-452.5],[321,-464],[322.6,-480],[337.6,-452],[338.6,-470],[338.6,-490]])pipe([[x,Y,z],[x,x>290?D-.7:UP-.5,z]],x>290?.5:.3,{colour:"c2c0b7",kind:"stone",dirt:.4,sides:12});
  // The outer edge of the podium towards the road.
  {for(let i=1;i<EAST.length-1;i++){const F=at(EAST[i],EAST[i-1]);F.box(0,F.L,Y-1.5,Y-.02,-.1,.1,{...STONE,skip:"b"});}rail([[325.9,-540],[326,-500],[325.5,-454]],Y+.03);void street;}
}};
})();
