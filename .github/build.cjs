const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process')
const data=require('../gallery.json')
fs.mkdirSync('public/thumbs',{recursive:true})
for(const file of ['index.html','app.js','admin','media'])fs.cpSync(file,'public/'+file,{recursive:true})
let i=0
for(const c of data.collections||[])for(const w of c.works||[]){
 if(!w.image&&!w.cover)continue
 const src=path.resolve((w.image||w.cover).replace(/^\//,''))
 if(!src.startsWith(path.resolve('media')+path.sep)||!fs.existsSync(src))throw Error('Missing image: '+w.title)
 w.thumb='thumbs/'+(++i)+'.webp'
 execFileSync('convert',[src+'[0]','-auto-orient','-thumbnail','800x800^','-gravity','center','-extent','800x800','-quality','87','public/'+w.thumb])
}
fs.writeFileSync('public/gallery.json',JSON.stringify(data))

