// Solid letters for Langham Place and the hotel, drawn as strokes and extruded, one unit = the height of a capital.
// sans: LANGHAM PLACE under the emblem (2019-07, 2025-11-07); serif: CORDIS on the hotel roof (2016).
window.langhamPlaceSigns=T=>{
  const PI=Math.PI,arc=(cx,cy,rx,ry,a,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*PI/180;return [cx+rx*Math.cos(t),cy+ry*Math.sin(t)];});
  // Each stroke: points, width at the start, width at the end (or a function of 0..1).
  const sansAt=w=>({
    L:[.62,[[[.09,1],[.09,0]],w],[[[.0,.08],[.60,.08]],w]],
    A:[.92,[[[.08,0],[.46,1]],w],[[[.84,0],[.46,1]],w],[[[.2,.28],[.72,.28]],w*.8]],
    N:[.86,[[[.09,0],[.09,1]],w],[[[.77,0],[.77,1]],w],[[[.12,1],[.74,0]],w]],
    H:[.84,[[[.09,0],[.09,1]],w],[[[.75,0],[.75,1]],w],[[[.1,.52],[.74,.52]],w*.9]],
    M:[1.04,[[[.09,0],[.13,1]],w],[[[.95,0],[.91,1]],w],[[[.15,1],[.52,.12]],w],[[[.89,1],[.52,.12]],w]],
    G:[.96,[arc(.5,.5,.42,.42,48,330,22),w],[[[.87,.46],[.87,.12]],w],[[[.56,.46],[.95,.46]],w*.85]],
    P:[.74,[[[.09,0],[.09,1]],w],[[[.1,.92],[.4,.92],...arc(.4,.68,.24,.24,90,-90,10),[.1,.44]],w*.92]],
    C:[.86,[arc(.5,.5,.42,.42,48,312,22),w]],
    E:[.68,[[[.09,0],[.09,1]],w],[[[.0,.08],[.62,.08]],w*.9],[[[.0,.52],[.56,.52]],w*.85],[[[.0,.92],[.62,.92]],w*.9]]});
  const thick=k=>t=>.055+.12*Math.pow(Math.abs(Math.cos(k(t))),1.4),serif={
    C:[.92,[arc(.52,.5,.43,.46,42,318,26),thick(t=>(42+276*t)*PI/180)],[[[.86,.98],[.86,.70]],.035],[[[.87,.03],[.87,.24]],.03]],
    O:[1.08,[arc(.54,.5,.45,.46,0,360,34),thick(t=>2*PI*t)]],
    R:[.90,[[[.2,0],[.2,1]],.15],[[[.05,.02],[.36,.02]],.045],[[[.05,.98],[.36,.98]],.045],[[[.2,.97],[.42,.97],...arc(.42,.75,.24,.22,90,-90,12),[.2,.53]],t=>.05+.10*Math.pow(Math.sin(PI*t),3)],[[[.42,.53],[.80,.02]],.13],[[[.70,.02],[.95,.02]],.045]],
    D:[1.0,[[[.2,0],[.2,1]],.15],[[[.05,.02],[.4,.02]],.045],[[[.05,.98],[.4,.98]],.045],[[[.2,.97],[.44,.97],...arc(.44,.5,.45,.47,90,-90,20),[.2,.03]],t=>.05+.12*Math.pow(Math.sin(PI*t),2)]],
    I:[.42,[[[.21,0],[.21,1]],.15],[[[.05,.02],[.37,.02]],.045],[[[.05,.98],[.37,.98]],.045]],
    S:[.70,[[...arc(.34,.74,.22,.22,35,250,14),...arc(.34,.27,.25,.24,68,-150,16)],t=>.055+.10*Math.pow(Math.sin(PI*t),2)],[[[.555,.98],[.555,.76]],.03],[[[.10,.02],[.10,.27]],.03]],
    T:[.8,[[[.4,0],[.4,1]],.15],[[[.05,.97],[.75,.97]],.05]],H:[1,[[[.2,0],[.2,1]],.15],[[[.8,0],[.8,1]],.15],[[[.2,.52],[.8,.52]],.05]],
    E:[.8,[[[.2,0],[.2,1]],.15],[[[.05,.03],[.72,.03]],.05],[[[.05,.97],[.68,.97]],.05],[[[.2,.52],[.56,.52]],.05]],
    L:[.76,[[[.2,0],[.2,1]],.15],[[[.05,.03],[.7,.03]],.05]]};
  const outline=(pts,wd)=>{const n=pts.length,L=[],R=[],f=typeof wd==="function"?wd:()=>wd;
    pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,h=f(i/(n-1))/2;L.push(new T.Vector2(p[0]-dy/l*h,p[1]+dx/l*h));R.unshift(new T.Vector2(p[0]+dy/l*h,p[1]-dx/l*h));});
    return new T.Shape([...L,...R]);};
  // Returns one geometry, set from x = 0 to the right; `width` is written on it.
  return (text,{face="sans",depth=.3,gap=.10,wide=1,bevel=0,stroke=.17}={})=>{
    const set=face==="serif"?serif:sansAt(stroke),pos=[],nor=[];let x=0;
    for(const ch of text){if(ch===" "){x+=.45;continue;}const g=set[ch];
      g.slice(1).forEach(([pts,wd],k)=>{const e=new T.ExtrudeGeometry(outline(pts.map(p=>[(p[0]+x)*wide,p[1]]),wd),{depth:depth-k*.004,bevelEnabled:!!bevel,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,curveSegments:1}).toNonIndexed();
        for(const v of e.attributes.position.array)pos.push(v);for(const v of e.attributes.normal.array)nor.push(v);});
      x+=g[0]+gap;}
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));geo.setAttribute("normal",new T.Float32BufferAttribute(nor,3));
    geo.width=(x-gap)*wide;return geo;};
};
