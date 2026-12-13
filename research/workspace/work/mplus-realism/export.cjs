const {chromium}=require('/Users/zhanghan/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('node:fs/promises');
const path=require('node:path');
const assert=require('node:assert/strict');
const site=path.resolve(__dirname,'../build-hong-kong/dist');
(async()=>{
  const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    await page.addScriptTag({path:path.join(site,'vendor/three.min.js')});
    await page.addScriptTag({path:path.join(site,'mplus.js')});
    const result=await page.evaluate(()=>{
      const T=window.THREE;
      const root=window.buildMPlusMuseum();
      root.updateMatrixWorld(true);
      const geometries={},materials={},textures={},batches=[];
      root.traverseVisible(object=>{
        if(!object.isMesh)return;
        const g=object.geometry, m=object.material;
        if(!geometries[g.id]) {
          const data=name=>g.attributes[name]?Array.from(g.attributes[name].array):null;
          geometries[g.id]={vertices:data('position'),normals:data('normal'),uvs:data('uv'),indices:g.index?Array.from(g.index.array):null};
        }
        if(!materials[m.id]){
          materials[m.id]={id:m.id,sRGB:m.color.getHexString(),color:m.color.toArray(),roughness:m.roughness??1,metalness:m.metalness??0,
            transparent:m.transparent,opacity:m.opacity,alpha:m.alphaTest,unlit:m.isMeshBasicMaterial??false,emissive:m.emissive?.toArray(),intensity:m.emissiveIntensity??0,
            map:m.map?.id,repeat:m.map?.repeat.toArray()};
          if(m.map&&!textures[m.map.id]) textures[m.map.id]=m.map.image.toDataURL('image/png').split(',')[1];
        }
        const local=new T.Matrix4();
        const matrices=object.isInstancedMesh?Array.from({length:object.count},(_,i)=>{
          object.getMatrixAt(i,local);
          return local.premultiply(object.matrixWorld).toArray();
        }):[object.matrixWorld.toArray()];
        const ancestry=[];
        for(let p=object;p&&p!==root;p=p.parent) if(p.name)ancestry.unshift(p.name);
        batches.push({geometry:g.id,material:m.id,name:ancestry.join(' / '),matrices});
      });
      const bounds=new T.Box3().setFromObject(root);
      return {batches,geometries,materials,textures,bounds:[bounds.min.toArray(),bounds.max.toArray()]};
    });
    assert(Math.abs(result.bounds[1][1]-94)<.01);
    for(const [id,image] of Object.entries(result.textures)) await fs.writeFile(path.join(__dirname,`texture-${id}.png`),Buffer.from(image,'base64'));
    delete result.textures;
    await fs.writeFile(path.join(__dirname,'geometry.json'),JSON.stringify(result));
    console.log(result.batches.length, 'batches', result.batches.reduce((n,b)=>n+b.matrices.length,0),'instances',JSON.stringify(result.bounds));
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
