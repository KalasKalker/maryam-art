const main=document.querySelector('main'),nav=document.querySelector('nav')
function add(parent,tag,value=''){let el=document.createElement(tag);el.textContent=value;parent.append(el);return el}
function photo(parent,path,title){let img=add(parent,'img');img.alt=title;img.src='./'+path.replace(/^\//,'');return img}
function key(title,set){
 const base=encodeURIComponent(title.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,''))||'item'
 let id=base,i=2;while(set.has(id))id=base+'-'+i++;set.add(id);return id
}
fetch('gallery.json').then(r=>r.json()).then(({collections=[],email,portrait})=>{
const known=new Set(),titles=new Set(),pages=new Map(),art=new Map()
nav.replaceChildren()
for(const c of collections){
 const hash='#collection-'+key(c.title,known)
 c.link=add(nav,'a',c.title);c.link.href=hash;pages.set(hash,c)
 for(const w of c.works||[]){w.hash='#art-'+key(w.title,titles);if(w.image||w.cover)art.set(w.hash,{c,w})}
}
for(const title of ['Artist','Contact'])add(nav,'a',title).href='#'+title.toLowerCase()
const home=collections.find(c=>c.title==='A Study in Joy')||collections[0]
document.querySelector('header a').href=home?.link.hash||'#artist'
function render(){
let hash=location.hash,entry=art.get(hash),c=entry?.c||pages.get(hash)||home
let t=['#artist','#contact'].includes(hash)?document.getElementById(hash.slice(1)):null
if(!t&&!c)t=document.getElementById('artist')
for(const a of nav.children)a.classList.toggle('active',t?a.hash==='#'+t.id:a===c.link)
main.replaceChildren();scrollTo(0,0)
document.title=(entry?.w.title||t?.content.querySelector('h1').textContent||c.title)+' | Maryam Art'
if(t){main.append(t.content.cloneNode(true));if(t.id==='artist'){const row=main.querySelector('article');if(portrait)row.prepend(photo(row,portrait,'Maryam'));else row.style.cssText='display:block;max-width:900px;margin:auto'}if(t.id==='contact'&&email){
 const box=main.querySelector('.channels'),a=add(box,'a',email)
 a.href='mailto:'+email.trim();box.prepend(a)
}return}
if(entry){let {w}=entry;add(main,'h1',w.title);let row=add(main,'div');row.className='row detail';let a=add(row,'a');a.href=photo(a,w.image||w.cover,w.title).src;add(row,'div',w.description||w.title);return}
let grid=add(main,'div');grid.className='grid square'
for(let w of c.works||[]){
if(!w.image&&!w.cover)continue
let a=add(grid,'a');a.href=w.hash;photo(a,w.thumb||w.image||w.cover,w.title).loading='lazy';a.append(w.title);add(a,'small',w.year||'')}
if(!grid.children.length){grid.remove();add(main,'h1',c.title);add(main,'p','New work coming soon.');const ig=add(main,'a','@maryam_erd_art ↗');ig.href='https://www.instagram.com/maryam_erd_art/'}
}
onhashchange=render;render()
}).catch(()=>main.textContent='Gallery unavailable. Please reload.')
