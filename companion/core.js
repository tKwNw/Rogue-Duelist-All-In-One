'use strict';
// ZIP32, UTF-8, store/deflate. Read just the requested entries from the source.
const enc=new TextEncoder(), dec=new TextDecoder('utf-8',{fatal:true})
const need=(ok,msg)=>{if(!ok)throw Error(msg)}
const crcTable=Uint32Array.from({length:256},(_,v)=>{
 for(let i=0;i<8;i++)v=(v>>>1)^((v&1)?0xedb88320:0)
 return v
})
function crc(bytes){
 let n=-1
 for(const b of bytes)n=(n>>>8)^crcTable[(n^b)&255]
 return (~n)>>>0
}
const view=b=>new DataView(b.buffer,b.byteOffset,b.byteLength)
async function bytes(blob){return new Uint8Array(await blob.arrayBuffer())}
function safe(path){
 need(!/[\\:\x00-\x1f]/.test(path)&&!path.split('/').some(p=>!p||p==='.'||p==='..'),'Invalid ZIP path: '+path)
}
async function archive(file){
 need(file&&file.size>=22&&file.size<2147483648,'Choose a standard mod ZIP under 2 GB.')
 const tail=view(await bytes(file.slice(-65557)))
 let i=tail.byteLength-22
 while(i>=0&&(tail.getUint32(i,true)!==0x06054b50||i+22+tail.getUint16(i+20,true)!==tail.byteLength))i--
 need(i>=0,'Unable to read ZIP directory. Select the original .zip file.')
 const count=tail.getUint16(i+10,true),start=tail.getUint32(i+16,true),size=tail.getUint32(i+12,true)
 need(count<=60000&&size<16000000&&start+size<=file.size,'Unsupported ZIP directory or ZIP64.')
 const buf=await bytes(file.slice(start,start+size)),v=view(buf),entries=new Map()
 let total=0
 for(let j=0,p=0;j<count;j++){
  need(v.getUint32(p,true)===0x02014b50,'Invalid directory entry.')
  const u=k=>v.getUint16(p+k,true),w=k=>v.getUint32(p+k,true)
  const path=dec.decode(buf.subarray(p+46,p+46+u(28)))
  const item={offset:w(42),size:w(24),len:w(20),method:u(10),sum:w(16)}
  need(!(u(8)&1)&&[0,8].includes(item.method),'Encrypted or unsupported ZIP entry: '+path)
  p+=46+u(28)+u(30)+u(32)
  if(path.endsWith('/'))continue
  safe(path)
  need(!entries.has(path),'Repeated ZIP entry: '+path)
  total+=item.size
  need(item.size<=268435456&&total<2147483648,'ZIP exceeds unpacking limits.')
  entries.set(path,item)
 }
 async function read(path){
  const a=entries.get(path)
  need(a,'Missing '+path+' at the ZIP root. Choose the mod itself.')
  const h=view(await bytes(file.slice(a.offset,a.offset+30)))
  need(h.getUint32(0,true)===0x04034b50,'Bad ZIP header for '+path)
  const at=a.offset+30+h.getUint16(26,true)+h.getUint16(28,true)
  need(at+a.len<=start,'Invalid ZIP length.')
  let part=file.slice(at,at+a.len)
  if(a.method===8){
   const reader=part.stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
   const out=new Uint8Array(a.size)
   let n=0
   try{
    for(;;){
     const {value,done}=await reader.read()
     if(done)break
     out.set(value,n);n+=value.length
    }
   }finally{await reader.cancel()}
   need(n===a.size&&crc(out)===a.sum,'Damaged ZIP entry: '+path)
   return out
  }
  const out=await bytes(part)
  need(out.length===a.size&&crc(out)===a.sum,'Damaged ZIP entry: '+path)
  return out
 }
 async function json(path){
  const raw=await read(path)
  try{return JSON.parse(dec.decode(raw))}catch{throw Error('Invalid JSON in '+path)}
 }
 return {entries,read,json}
}
async function zip(files){
 const local=[],central=[]
 let offset=0,dirSize=0
 need(files.size<=60000,'Too many output files.')
 for(const [path,raw] of files){
  safe(path)
  const name=enc.encode(path),b=raw instanceof Uint8Array?raw:enc.encode(JSON.stringify(raw))
  need(name.length<65536,'File name too long.')
  const data=b.length<256?b:new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer())
  const h=new Uint8Array(30),v=view(h)
  v.setUint32(0,0x04034b50,true)
  for(const [k,x] of [[4,20],[6,2048],[8,data===b?0:8],[12,33],[26,name.length]])v.setUint16(k,x,true)
  v.setUint32(14,crc(b),true);v.setUint32(18,data.length,true);v.setUint32(22,b.length,true)
  const dir=new Uint8Array(46),d=view(dir)
  d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true)
  dir.set(h.subarray(4),6);d.setUint32(42,offset,true)
  central.push(dir,name);local.push(h,name,data)
  offset+=30+name.length+data.length;dirSize+=46+name.length
  need(offset+dirSize<2147483600,'Output is too large.')
 }
 const end=new Uint8Array(22),e=view(end)
 e.setUint32(0,0x06054b50,true);e.setUint16(8,files.size,true);e.setUint16(10,files.size,true)
 e.setUint32(12,dirSize,true);e.setUint32(16,offset,true)
 return new Blob([...local,...central,end],{type:'application/zip'})
}
const aio='rd-complete-collection'
// One neutral, editor-only avatar instead of shipping character portraits.
const portrait='characters/rd-companion-reference.png'
const avatar=Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAACVBMVEUAAAAWJjOA5MpaZYNrAAAAAXRSTlMAQObYZgAAARBJREFUeJztl0kOAyEMBGH+/+g5ZBaWdneDFSmH+IqrYmUwmFK+F0cTKXhDchH1iTXFAHcSE5/p15HAHYXAL0WKpwaLJwaTDw0u/lEkfj+oId470Yrm2z6QBsHD5SVeGeb1uZuZwCiAl+AUwEqwCmAlZAVqD8i9wPYgFdRfEeA2dPjrT8BtbAkqEeheUALVjVrAzwNHwE4kUyDjL3gE24bjbga4lOlGhCNFJIh4kAiPtJifE9GhyvgxE57KG4LOwPk+E91Miu9S0eXoC/DtrPkmFQ0IvmCaUI41QTAkOfydWAowuAI4aq4JZh4/c6JAfH7Yzo/7+QdH/smTf3TdisSzr7wfdIB33q7Gtzcly7AfJ9gUEItMXEgzAAAAAElFTkSuQmCC'),c=>c.charCodeAt(0))
const sections=[['cards/cards.json','id','cards'],['packs.json','id','packs'],['relics.json','key','relics'],['characters.json','key','duelists']]
function indexRows(rows,key,path){
 need(Array.isArray(rows),'Expected an add list in '+path)
 const map=new Map()
 for(const row of rows){
  const id=String(row[key])
  need(row[key]!=null&&id&&!map.has(id),'Missing or duplicate '+key+' in '+path+': '+id)
  map.set(id,row)
 }
 return map
}
function manifest(m){
 need(m.id!==aio&&/^[a-z0-9][a-z0-9_-]{1,39}$/.test(m.id||''),'Choose a unique add-on ID, 2–40 lowercase letters, numbers, - or _.')
 need(m.name?.trim(),'Enter a project name.')
 need(!m.requires||Array.isArray(m.requires),'Invalid required mods list.')
 return {...m,requires:[...new Set([...(m.requires||[]),aio])]}
}
async function catalog(file){
 const z=await archive(file),m=await z.json('mod.json')
 need(m.id===aio,'Select the Rogue Duelist Expanded ZIP (rd-complete-collection).')
 const tables=new Map(),modules=new WeakMap()
 const masks=z.entries.has('rd-modules/map.json')?(await z.json('rd-modules/map.json')).masks:{}
 for(const [path,key] of sections){
  if(path==='characters.json'&&!z.entries.has(path)){tables.set(path,new Map());continue}
  const rows=(await z.json(path)).add
  need(rows?.length,'Empty catalog in '+path)
  const flags=masks[path.replace(/\.json$/,'.add')]
  if(flags)rows.forEach((r,i)=>modules.set(r,flags[i]))
  if(path==='characters.json')for(const r of rows){
   // Use playable references without the original opponent decks, portraits or unlock rules.
   for(const field of ['opponent','sprite','unlock','rd_era_order','rd_unlock_order'])delete r[field]
   r.sprite=portrait
  }
  if(path==='relics.json')for(const r of rows){
   const match=/^rd-icon-(\d+)\./.exec(r.art)
   r.art=match?Number(match[1]):46986414
  }
  tables.set(path,indexRows(rows,key,path))
 }
 return {tables,version:m.version,z,modules}
}
const stub='-- All-in-One reference only.'
const marker='code/lua/rd_companion_catalog.lua'
const eras=new Map(Object.entries({gx:1,'5d':2,'5ds':2,zexal:4,arcv:8,vrains:16}))
const kinds=new Map(Object.entries({monster:1,spell:2,trap:4,normal:16,effect:32,fusion:64,ritual:128,
 spirit:512,union:1024,gemini:2048,tuner:4096,synchro:8192,token:16384,flip:2097152,
 toon:4194304,xyz:8388608,pendulum:16777216,link:67108864}))
function predicate(term,legacy){
 const literal=term.startsWith('=')&&!legacy
 const name=literal?term.slice(1).trim():term
 if(!literal&&!legacy){
  const t=name.replace(/[\s'’\-]/g,'')
  if(eras.has(t))return (path,r,mask)=>!(mask&256)&&!!(mask&eras.get(t))
  const singular=t.replace(/s$/,'')
  if(singular==='all')return ()=>true
  if(singular==='character'||singular==='duelist')return path=>path==='characters.json'
  if(singular==='relic')return path=>path==='relics.json'
  if(singular==='card')return path=>path==='cards/cards.json'
  if(singular==='pack'||singular==='booster')return path=>path==='packs.json'
  const type=singular.replace(/(monster|card)$/,'')||singular
  if(kinds.has(type))return (path,r)=>path==='cards/cards.json'&&!!(r.data.type&kinds.get(type))
 }
 return (path,r)=>r.name.toLowerCase().includes(name)
}
function selectTables(base,filter,legacy=false){
 const terms=filter.toLowerCase().split(',').map(x=>x.trim()).filter(Boolean)
 if(!terms.length&&!legacy)return base.tables
 const groups=terms.map(t=>(legacy||t.startsWith('=')?[t]:t.split('+')).map(x=>x.trim()).filter(Boolean).map(x=>predicate(x,legacy)))
 const tables=new Map()
 for(const [path,table] of base.tables){
  const selected=new Map()
  tables.set(path,selected)
  if(legacy&&path==='characters.json')continue
  for(const [id,r] of table){
   const mask=base.modules.get(r)||0
   if(!groups.length||groups.some(g=>g.length&&g.every(test=>test(path,r,mask))))selected.set(id,r)
  }
 }
 const cards=tables.get('cards/cards.json'),all=base.tables.get('cards/cards.json')
 const include=(path,id)=>{
  const row=base.tables.get(path).get(id)
  if(row)tables.get(path).set(id,row)
 }
 const names=new Set()
 for(const d of tables.get('characters.json').values()){
  include('packs.json',d.pack)
  for(const loadout of [d,...d.loadouts||[]]){
   for(const id of loadout.starting_packs||[])include('packs.json',id)
   include('relics.json',loadout.starting_relic)
   for(const name of loadout.cards||[])names.add(name)
   names.add(loadout.background_card)
  }
 }
 if(names.size)for(const [id,c] of all)if(names.has(c.name))cards.set(id,c)
 for(const pack of tables.get('packs.json').values()){
  for(const id of [...pack.common||[],...pack.rare||[],...pack.basic||[]].map(String))if(all.has(id))cards.set(id,all.get(id))
 }
 const relics=tables.get('relics.json'),allRelics=base.tables.get('relics.json')
 for(const r of relics.values())for(const id of r.fused_from||[])if(allRelics.has(id))relics.set(id,allRelics.get(id))
 return tables
}
const cardPath='cards/cards.json'
function includeShared(base,selected,ids){
 const cards=selected.get(cardPath),all=base.tables.get(cardPath)
 for(const id of ids){
  need(all.has(id),'Unknown shared card '+id)
  cards.set(id,all.get(id))
 }
}
function checkName(row,original,id,label){
 const name=s=>String(s||'').trim().toLowerCase()
 need(name(row.name)===name(original.name),label+' '+id+' has two names: '+row.name+' and '+original.name+'. Resolve this ID before importing.')
}
function reuseCards(base,files,report,review,keepScripts,rows){
 const patch=files.get(cardPath),all=base.tables.get(cardPath)
 const shared=[],fresh=[],packs=files.get('packs.json')||{}
 const notices=[]
 const byId=indexRows(packs.add||[],'id','packs.json')
 const assets=new Map()
 for(const path of files.keys()){
  const match=/^(?:cards\/scripts\/c(\d+)\.lua|(?:cards\/art|assets\/cards)\/(\d+)\.[^/]+)$/i.exec(path)
  if(!match)continue
  const id=match[1]||match[2]
  if(!assets.has(id))assets.set(id,[])
  assets.get(id).push({path,script:!!match[1]})
 }
 let placements=0,scripts=0
 for(const row of rows??patch?.add??[]){
  const id=String(row.id),original=all.get(id)
  if(!original){fresh.push(row);continue}
  checkName(row,original,id,'Card')
  need(original.type!=='Token'||!(row.packs?.length||row.decks?.length),'Token '+id+' cannot be placed in a pack or deck.')
  shared.push(id)
  const differences=['desc','blocks','effects','type','race','attribute','level','atk','defense'].filter(k=>!same(row[k]??'',original[k]??''))
  for(const [k,value] of Object.entries(row.data||{}))if(!same(value,original.data?.[k]))differences.push('data.'+k)
  if(!same((row.strings||[]).filter(Boolean),(original.strings||[]).filter(Boolean)))differences.push('prompts')
  for(const entry of row.packs||[]){
   const pack=typeof entry==='string'?entry:entry.pack,rarity=entry.rarity||'Common'
   const slot=/^common$/i.test(rarity)?'common':'rare'
   need(typeof pack==='string'&&pack.trim(),'Missing pack ID for card '+id)
   let target=byId.get(pack)
   if(target){
    const list=target[slot]??=[]
    if(!list.some(x=>String(x)===id))list.push(original.id)
   }else{
    packs.change=Object.assign(Object.create(null),packs.change)
    target=packs.change[pack]??={}
    const field=target[slot]??={'+':[]}
    const list=Array.isArray(field)?field:(field['+']??=[])
    const removed=field['-']?.some(x=>String(x)===id)
    const present=base.tables.get('packs.json').get(pack)?.[slot]?.some(x=>String(x)===id)
    if(!list.some(x=>String(x)===id)&&(Array.isArray(field)||removed||!present))list.push(original.id)
   }
   target.rarities??={}
   if(Object.hasOwn(target.rarities,id)&&!same(target.rarities[id],[rarity]))notices.push('Card '+id+' sets the rarity in '+pack+' to '+rarity+' over the pack setting.')
   target.rarities[id]=[rarity]
   files.set('packs.json',packs)
   placements++
  }
  for(const entry of row.decks||[]){
   const deck=typeof entry==='string'?entry:entry.deck
   const path=['decks/','data/decks/'].map(p=>p+deck+'.ydk').find(p=>files.has(p))
   need(path,'Card '+id+' targets external deck '+deck+'. Include its .ydk file to preserve this placement.')
   const lines=dec.decode(files.get(path)).split(/\r?\n/),section=entry.section==='extra'?'#extra':'#main'
   need(section!=='#extra'||(original.data?.type&(64|8192|8388608|67108864)),'Card '+id+' cannot go in the Extra Deck of '+deck+'.')
   if(!lines.some(l=>l.trim()===section)){
    const next=lines.findIndex(l=>l.trim()==='!side'||(section==='#main'&&l.trim()==='#extra'))
    lines.splice(next<0?lines.length:next,0,section)
   }
   let at=lines.findIndex(l=>l.trim()===section)+1
   while(/^\d+$/.test(lines[at]?.trim()))at++
   const room=3-lines.filter(l=>l.trim()===id).length
   const count=Math.max(1,Math.trunc(Number(entry.copies)||1))
   if(room<count)notices.push('Deck '+deck+' has room for '+room+' more copies of '+id+' out of '+count+' requested.')
   if(room>0)lines.splice(at,0,...Array(Math.min(room,count)).fill(id))
   files.set(path,enc.encode(lines.join('\n')))
  }
  for(const {path,script} of assets.get(id)||[]){
   if(script){
    scripts++
    differences.push((keepScripts?'kept override ':'excluded ')+path)
    if(keepScripts)continue
   }
   files.delete(path)
  }
  if(differences.length)review.push(original.name+' ('+id+') · '+differences.join(', '))
 }
 if(shared.length){
  if(!rows)patch.add=fresh
  report.push(shared.length+' shared cards use Rogue Duelist Expanded definitions and art.'+(fresh.length?' '+fresh.length+' new cards kept.':''),
   placements+' booster assignments preserved. '+scripts+' shared scripts '+(keepScripts?'kept as overrides.':'excluded.'),
   review.length?review.length+' shared cards have differences. Review below before saving.':'No differing card fields detected.')
 }
 review.push(...notices)
 return shared
}
async function working(base,m,existing,filter='',overrides={},report=[],review=[],keepScripts=false){
 const selected=selectTables(base,filter)
 need([...selected.values()].some(x=>x.size),'No names matched. Try fewer words or clear the filter.')
 const files=new Map()
 if(existing){
  const z=await archive(existing)
  const original=await z.json('mod.json')
  need(original.id!==aio,'Select your own add-on here. Rogue Duelist Expanded goes in step 1.')
  files.set('mod.json',manifest({...original,...overrides}))
  for(const path of z.entries.keys())if(path!=='mod.json'&&!base.tables.has(path))files.set(path,await z.read(path))
  for(const [path,key] of sections)if(z.entries.has(path)){
   const patch=await z.json(path)
   need(!('replace' in patch),'Cannot extend a whole-table replacement.')
   const rows=indexRows(patch.add||[],key,path)
   if(path!==cardPath&&patch.add){
    const fresh=[]
    for(const [id,row] of rows){
     const original=base.tables.get(path).get(id)
     if(!original){fresh.push(row);continue}
     need(same(original,row),'Conflicting '+path+' entry '+id+'. Compare the two definitions or choose a unique ID.')
    }
    if(fresh.length<rows.size)report.push('Reused '+(rows.size-fresh.length)+' identical references in '+path+'.')
    patch.add=fresh
   }
   files.set(path,patch)
  }
 }else files.set('mod.json',manifest(m))
 need(!files.has(marker),'Choose a finished add-on, not a working ZIP.')
 const shared=reuseCards(base,files,report,review,keepScripts)
 includeShared(base,selected,shared)
 if(selected.get('characters.json').size){
  need(!files.has('assets/'+portrait),'Reserved companion picture already exists in the project.')
  files.set('assets/'+portrait,avatar)
 }
 files.set(marker,enc.encode('-- '+JSON.stringify({version:base.version,filter,schema:3,shared})+'\n'))
 for(const [path,table] of selected){
  const patch=files.get(path)||{}
  if(table.size)files.set(path,{...patch,add:[...table.values(),...(patch.add||[])]})
 }
 for(const r of selected.get('relics.json').values()){
  const path='relics/'+r.key+'.lua'
  if(!r.blocks?.length&&!files.has(path))files.set(path,enc.encode(stub+'\n'))
 }
 return files
}
function same(a,b){
 if(a===b)return true
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false
 return Object.keys(a).length===Object.keys(b).length&&Object.keys(a).every(k=>Object.hasOwn(b,k)&&same(a[k],b[k]))
}
function delta(a,b){
 const out=Object.create(null)
 for(const [k,v] of Object.entries(b)){
  if(same(a[k],v))continue
  if(v&&a[k]&&typeof v==='object'&&typeof a[k]==='object'&&!Array.isArray(v)&&!Array.isArray(a[k])){
   const nested=delta(a[k],v)
   if(Object.keys(nested).length)out[k]=nested
  }else out[k]=v
 }
 return out
}
// The game applies "-" before "+". Preserve explicit reordering when a
// minimal list patch cannot produce the editor's exact order.
function packPatch(before,after){
 if(!Array.isArray(before)||!Array.isArray(after))return after
 const remove=before.slice(),add=[]
 for(const id of after){
  const i=remove.indexOf(id)
  if(i===-1)add.push(id)
  else remove.splice(i,1)
 }
 const result=before.slice()
 for(const id of remove)result.splice(result.indexOf(id),1)
 if(!same([...result,...add],after))return after
 return {...(remove.length?{'-':remove}:{}),...(add.length?{'+':add}:{})}
}
async function finish(base,file,{include=true,clean,filter=''}={}){
 const z=await archive(file),m=manifest(await z.json('mod.json'))
 const files=new Map([['mod.json',m]]),report=[],edits=[],warnings=[]
 const baseline=include&&clean?await archive(clean):null
 let legacy=false,shared=[]
 if(z.entries.has(marker)){
  const meta=JSON.parse(dec.decode(await z.read(marker)).trim().replace(/^--\s*/,''))
  need(meta.version===base.version,'Choose Rogue Duelist Expanded '+meta.version+' to match this project.')
  filter=meta.filter
  legacy=!meta.schema
  shared=meta.shared||[]
 }else{
  // Without a marker, never infer that a matching ID permits an overwrite.
  let matched=false
  for(const [path,key] of sections)if(z.entries.has(path)){
   const patch=await z.json(path)
   const ids=indexRows(patch.add||[],key,path)
   if([...ids.keys()].some(id=>base.tables.get(path).has(id)))matched=true
  }
  if(!matched){
   for(const path of z.entries.keys())if(path!=='mod.json')files.set(path,await z.read(path))
   report.push('Standalone mod detected. All original content files are preserved.')
   report.push('Saving this add-on makes Rogue Duelist Expanded a required mod.')
   return {files,report,edits,warnings,m,standalone:true}
  }
 }
 const standaloneRefs=!include&&!z.entries.has(marker)
 const selected=standaloneRefs?new Map(sections.map(([path])=>[path,new Map()])):selectTables(base,filter,legacy)
 const filteredCards=new Set(selected.get(cardPath).keys())
 includeShared(base,selected,shared)
 if(include)need([...selected.values()].some(t=>t.size),'No catalog entries match this filter.')
 if(standaloneRefs)report.push('No project marker. Matching cards use Expanded definitions. Check the differences and any retained scripts.')
 const extraCards=[]
 let art=0,ignored=0
 for(const [path,key,label] of sections){
  const source=selected.get(path),data=z.entries.has(path)?await z.json(path):{}
  const table=baseline&&source.size?indexRows(baseline.entries.has(path)?((await baseline.json(path)).add??[]):[],key,path):source
  // A clean export made without the imported mod lacks its extra references.
  if(baseline&&path===cardPath)for(const id of shared)if(!filteredCards.has(id)&&!table.has(id))table.set(id,source.get(id))
  need(table.size===source.size&&[...source.keys()].every(k=>table.has(k)),'The clean export must contain only this version’s original '+label+'.')
  need(!('replace' in data),'Whole-table replacement is unsupported: '+path)
  const rows=indexRows(data.add||[],key,path)
  const out={...data,add:[],change:Object.assign(Object.create(null),data.change||{})}
  let skipped=0,modified=0,borrowed=0
  for(const [id,entry] of rows){
   const original=table.get(id)
   if(!original){
    const existing=base.tables.get(path).get(id)
    if(!include&&existing){
     if(path===cardPath){extraCards.push(entry);continue}
     // The same pack, relic or duelist may accompany a card outside the filter.
     // A matching name alone doesn't establish identical content.
     need(same(existing,entry),'Conflicting '+label+' entry '+id+'. Compare the two definitions or choose a unique ID.')
     borrowed++;continue
    }
    need(!base.tables.get(path).has(id),'Unexpected reference '+id+' in '+label+'. Match the original project filter or choose a unique ID.')
    if(label==='duelists')need(entry.sprite!==portrait,'Choose your own portrait for '+entry.name+' before exporting.')
    out.add.push(entry);continue
   }
   if(!include)checkName(entry,original,id,label)
   if(path===cardPath){
    // Placements are not card fields. Convert them after all files are loaded,
    // including when the definition itself is unchanged or edits are disabled.
    if(entry.packs?.length||entry.decks?.length)extraCards.push({...base.tables.get(path).get(id),packs:entry.packs,decks:entry.decks})
    delete entry.packs
    delete entry.decks
   }
   if(label==='relics'&&String(entry.art)===String(original.art))entry.art=original.art
   // Mod Maker drops empty effect prompts, including indexed leading blanks.
   if(label==='cards'&&Array.isArray(original.strings)&&Array.isArray(entry.strings)){
    const trimmed=original.strings.slice()
    while(trimmed.at(-1)==='')trimmed.pop()
    if(same(trimmed,entry.strings)||same(trimmed.filter(Boolean),entry.strings))entry.strings=original.strings
   }
   const diff=delta(original,entry)
   if(!Object.keys(diff).length){skipped++;continue}
   if(!include){
    skipped++;ignored++
    edits.push('Skipped '+label+' · '+entry.name+' ('+id+') · '+Object.keys(diff).join(', '))
    continue
   }
   if(label==='relics')for(const field of Object.keys(diff))need(['name','description','price','art','amount','tag','filter','parameters','effect','blocks'].includes(field),'Unsupported relic change: '+id+' / '+field)
   if(label==='packs')for(const field of ['common','rare','basic'])if(field in diff)diff[field]=packPatch(original[field],entry[field])
   const prior=out.change[id]
   if(prior){
    for(const field of Object.keys(diff))need(!Object.hasOwn(prior,field)||same(prior[field],diff[field]),'Conflicting edits to '+id+' in '+path+' / '+field)
   }
   out.change[id]={...prior,...diff};modified++
   edits.push(label+' · '+entry.name+' ('+id+') · '+Object.keys(diff).join(', '))
  }
  const missing=table.size-skipped-modified
  if(borrowed)report.push('Reused identical references in '+label+' ('+borrowed+').')
  if(missing&&!include)warnings.push('Export omitted references in '+label+' ('+missing+'). They remain in Rogue Duelist Expanded.')
  else need(!missing,'Missing '+missing+' reference '+label+'. Restore the original rows and IDs, and check the Rogue Duelist Expanded version.')
  need(modified<=Math.max(50,table.size*.1),'Many changes to '+label+'. Try references only, or supply an untouched editor export for comparison.')
  if(!out.add.length)delete out.add
  if(!Object.keys(out.change).length)delete out.change
  if(!out.remove?.length)delete out.remove
  if(Object.keys(out).length)files.set(path,out)
  report.push(label+' · '+skipped.toLocaleString('en-US')+' unchanged or skipped, '+(out.add?.length||0)+' new, '+Object.keys(out.change||{}).length+' edited, '+(out.remove?.length||0)+' removals')
 }
 for(const [path,a] of z.entries){
  if(path==='mod.json'||base.tables.has(path)||path===marker)continue
  if(path==='assets/'+portrait){
   const data=await z.read(path)
   need(data.length===avatar.length&&data.every((v,i)=>v===avatar[i]),'The shared placeholder portrait was changed. Use a different filename for custom art.')
   continue
  }
  const picture=/^(?:cards\/art|assets\/cards)\/(\d+)\.[^/]+$/i.exec(path)
  if(picture&&base.tables.get('cards/cards.json').has(picture[1])){art++;continue}
  const cardScript=/^cards\/scripts\/c(\d+)\.lua$/i.exec(path)
  const script=/^relics\/([^/]+)\.lua$/.exec(path)
  if(script&&base.tables.get('relics.json').has(script[1])){
   const code=dec.decode(await z.read(path)).trim()
   if(!code||code===stub)continue
   const rel=files.get('relics.json')||{}
   rel.change??=Object.create(null)
   rel.change[script[1]]??={}
   files.set('relics.json',rel)
   warnings.push('Includes custom relic code: '+path)
  }
  const src=base.z.entries.get(path)
  if(src&&src.size===a.size&&src.sum===a.sum){
   const b=await z.read(path),orig=await base.z.read(path)
   if(b.every((v,i)=>v===orig[i]))continue
  }
  if(cardScript&&base.tables.get(cardPath).has(cardScript[1]))warnings.push('Includes an effect override for an Expanded card: '+path)
  else if(src)warnings.push('Overrides an existing file: '+path)
  files.set(path,await z.read(path))
 }
 if(extraCards.length){
  // Resolve placements after packs and decks are loaded. Reuse the import
  // name check and difference report without touching new card definitions.
  const review=[]
  reuseCards(base,files,report,review,true,extraCards)
  warnings.push(...review)
 }
 if(art)report.push('Skipped '+art+' reference card pictures.')
 if(ignored)warnings.push('Skipped differences in '+ignored+' reference rows. Enable edits to inspect them.')
 return {files,report,edits,warnings,m}
}
