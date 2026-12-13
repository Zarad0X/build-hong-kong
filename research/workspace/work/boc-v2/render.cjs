const {chromium}=require('playwright');
const path=require('path'),fs=require('fs'),root=path.resolve(__dirname,'../../../../dist');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-gpu','--use-angle=metal']});
 try{
 const p=await b.newPage({viewport:{width:1050,height:750}});
 p.on('pageerror',e=>console.log(e));p.on('console',msg=>{if(msg.type()==='error')console.log(msg.text().slice(0,1300))});
 await p.setContent('<style>*{margin:0}body{background:radial-gradient(ellipse at 52% 32%,#35515d,#192b36 64%,#102029)}</style>');
 for (const f of ['vendor/three.min.js','boc-materials.js','boc-podium.js','bank-of-china.js'])await p.addScriptTag({path:root+'/'+f});
 await p.evaluate(()=>{window.newFn=buildBankOfChina});
 await p.addScriptTag({content:require('node:child_process').execFileSync('git',['show','333925e:dist/bank-of-china.js'],{cwd:root,encoding:'utf8'})});
 const ids=await p.evaluate(()=>{
 const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
 r.toneMapping=T.ACESFilmicToneMapping;r.shadowMap.type=T.PCFSoftShadowMap;document.body.appendChild(r.domElement);
 const s=new T.Scene(),key=new T.DirectionalLight(0xffead0,2.3),rim=new T.DirectionalLight(0xb5e1ff,1.5),hem=new T.HemisphereLight(0xd8edff,0x717f86,2.45);
 key.position.set(-100,230,170);rim.position.set(135,190,-100);s.add(key,rim,hem);
 key.shadow.mapSize.set(3072,3072);key.shadow.bias=-.00014;key.shadow.normalBias=.016;
 Object.assign(key.shadow.camera,{left:-59,right:59,top:55,bottom:-55,near:100,far:420});key.shadow.camera.updateProjectionMatrix();
 const current=newFn(),old=buildBankOfChina(),map=newFn('map');
 const views=current.userData.detailViews;
 let model;
 window.snap=({view,w,h,version,sep=0})=>{
 if(model)s.remove(model);model=version==='old'?old:version==='map'?map:current;s.add(model);
 const spec=views[view];const {theta,phi,distance=950,target,span,frameWidth,fieldOfView,lightScale=[1,1,1]}=spec;
 r.setSize(w,h);r.toneMappingExposure=spec.exposure??1.15;
 hem.intensity=lightScale[0]*2.45;key.intensity=lightScale[1]*2.3;rim.intensity=lightScale[2]*1.5;
 const height=Math.max(span,frameWidth*h/w);
 const c=fieldOfView?new T.PerspectiveCamera(fieldOfView,w/h,.15,650):new T.OrthographicCamera(-height*w/h/2,height*w/h/2,height/2,-height/2,.05,4200);
 const point=new T.Vector3(...target);c.position.copy(point).add(new T.Vector3().setFromSphericalCoords(distance,phi,theta));c.lookAt(point);
 key.castShadow=r.shadowMap.enabled=version==='new'&&['street','arch','pool','south'].includes(view);
 model.userData.setSeparation(sep);model.userData.setPreviewView?.(view);
 r.render(s,c);return {url:r.domElement.toDataURL(),info:r.info.render};
 };
 return Object.keys(views)
 });
 let args=process.argv.slice(2);
 if (!args.length) for(const ver of ["old","new"]){
   args.push("orbit,"+ver+",540,1440");
   for(const view of ["upward","arch","street","facet","joint","crown","south"])args.push(view+","+ver+",1140,720");
   args.push("orbit,"+ver+",1120,980,1,separate");
 }for(const id of (args.length?args:ids)){
 const [view,version='new',w='980',h='660',sep='0',name=view]=id.split(',');
 const out=await p.evaluate(params=>snap(params),{view,version,w:+w,h:+h,sep:+sep});console.log(id,out.info.calls,out.info.triangles);
 fs.writeFileSync(version+'-'+name+'.png',Buffer.from(out.url.split(',')[1],'base64'));
 }
 }finally{await b.close()}
})();
