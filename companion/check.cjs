// Check the exact deployed HTML and catalog using Node's browser-compatible ZIP streams.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const path = require('node:path')
async function check(){
  const read = file => fs.readFileSync(path.join(process.argv[2],file))
  const script = read('index.html').toString().split('<script>')[1].split('</script>')[0]
  new Function(script)
  const api = new Function(script.split('const $=id=>')[0]+';return {archive,catalog,working,finish,zip,selectTables}')()
  const source = await api.catalog(new Blob([read('catalog.zip')]))
  assert.equal(source.version,JSON.parse(read('version.json')).version)
  const meta = JSON.parse(read('version.json'))
  const hash = data => require('node:crypto').createHash('sha256').update(data).digest('hex')
  const pkg = read('Mod-Maker-Companion.zip')
  assert.equal(hash(pkg), meta.offline)
  assert.equal(hash(read('catalog.zip')), meta.catalog)
  assert.deepEqual(read('catalog-'+meta.catalog+'.zip'),read('catalog.zip'))
  const zipped = await api.archive(new Blob([pkg]))
  const offline = new TextDecoder().decode(await zipped.read('Mod-Maker-Companion.html')).split('<script>')[1].split('</script>')[0]
  new Function(offline)
  const cache = new Map()
  const storage = {getItem:k=>cache.get(k),setItem:(k,v)=>cache.set(k,v)}
  const online = async url => url.includes('version.json?') ? Response.json(meta) : new Response(read(url.split('/').pop()))
  const disconnected = async()=>{throw Error('offline')}
  const load = (code,fetch) => new Function('fetch','localStorage','document',
    code.split('let base,link')[0]+code.slice(code.indexOf('const bundled ='),code.indexOf('function latest()'))+';return current()'
  )(fetch,storage,{getElementById:()=>({})})
  assert.equal((await load(script,online)).version,meta.version)
  assert.equal((await load(offline,disconnected)).version,meta.version)
  const oldZip = await api.archive(new Blob([read('catalog.zip')]))
  const rows = new Map()
  for(const key of oldZip.entries.keys())rows.set(key,await oldZip.read(key))
  rows.set('mod.json',{id:'rd-complete-collection',version:'0.0.1'})
  const bytes = Buffer.from(await (await api.zip(rows)).arrayBuffer())
  const older = offline.replace(/const bundled = .*/,()=> 'const bundled = '+JSON.stringify({
    version:'0.0.1',hash:hash(bytes),data:bytes.toString('base64')
  }))
  assert.equal((await load(older,disconnected)).version,'0.0.1')
  assert.equal((await load(older,online)).version,meta.version)
  assert.equal((await load(older,disconnected)).version,meta.version)
  console.log('Online, embedded, automatic update and offline cache checks passed')
  const filter=term=>api.selectTables(source,term)
  const synchros=filter('5D + Synchro').get('cards/cards.json')
  assert(synchros.size>0)
  for(const card of synchros.values())assert((source.modules.get(card)&2)&&(card.data.type&8192))
  assert.equal(synchros.size,filter("5D's + Synchro").get('cards/cards.json').size)
  assert.equal(filter('GX + Relics').get('cards/cards.json').size,0)
  assert(filter('GX + Relics').get('relics.json').size>0)
  const mixed=filter('GX,5D,Synchro,Duelists,Relics')
  for(const path of ['characters.json','relics.json'])assert.equal(mixed.get(path).size,source.tables.get(path).size)
  assert(filter('Yusei Fudo').get('characters.json').size>0)
  const project = await api.working(source,{id:'catalog-check',name:'Catalog check'})
  const result = await api.finish(source,await api.zip(project))
  assert.deepEqual([...result.files.keys()],['mod.json'])
  assert.deepEqual(result.m.requires,['rd-complete-collection'])
  const existing = await api.zip(new Map([
    ['mod.json',{id:'example-addon',name:'Existing project',version:'2.0.0'}],
    ['weights.json',{card_categories:{}}]
  ]))
  const review = await api.finish(source,existing,{filter:'Dragon'})
  assert.equal(review.standalone,true)
  assert.equal(review.files.size,2)
  const continued = await api.working(source,{},existing,'',{name:'New name',id:'new-id'})
  assert.equal(continued.get('mod.json').name,'New name')
  assert.equal(continued.get('mod.json').id,'new-id')
  assert.equal(continued.get('mod.json').version,'2.0.0')
  continued.get('cards/cards.json').add.pop()
  await assert.rejects(api.finish(source,await api.zip(continued)),/Missing 1 reference/)
  const partial=await api.working(source,{id:'partial-test',name:'Partial',version:'1.0.0'},null,'Rail Switch')
  const cards='cards/cards.json', grass=source.tables.get(cards).get('11110587')
  assert(grass)
  partial.set(cards,{add:[{...grass,level:99}]})
  partial.delete('relics.json')
  const exported=await api.zip(partial)
  const recovered=await api.finish(source,exported,{include:false})
  assert(!recovered.files.has(cards))
  assert(recovered.warnings.some(line=>line.includes('11110587')))
  assert(recovered.warnings.some(line=>line.includes('omitted')))
  await assert.rejects(api.finish(source,exported,{include:true}),/Unexpected reference/)
  partial.get(cards).add[0].name='Different card'
  await assert.rejects(api.finish(source,await api.zip(partial),{include:false}),/two names/)
  const m={id:'assignment-test',name:'Assignments',version:'1.0.0'}
  const filtered=await api.working(source,m,null,'=That Grass Looks Greener')
  const pack={id:'TEST-PACK',name:'Test pack',common:[],rare:[]}
  const deck='decks/Shared.ydk'
  const assigned={...grass,packs:[{pack:pack.id,rarity:'Ultra Rare'}],decks:[{deck:'Shared',copies:2}]}
  filtered.set(cards,{add:[assigned]})
  filtered.set('packs.json',{add:[pack]})
  filtered.set(deck,new TextEncoder().encode('#extra\n!side'))
  const input=await api.zip(filtered)
  const verify=async (file,include)=>{
   const {files}=await api.finish(source,file,{include})
   assert(!files.has(cards))
   const booster=files.get('packs.json').add[0]
   assert.deepEqual(booster.rare,[grass.id])
   assert.deepEqual(booster.rarities[grass.id],['Ultra Rare'])
   assert.equal(new TextDecoder().decode(files.get(deck)),'#main\n11110587\n11110587\n#extra\n!side')
  }
  await verify(input,false)
  await verify(input,true)
  filtered.get(cards).add[0]={...assigned,name:'Unrelated card'}
  await assert.rejects(api.finish(source,await api.zip(filtered),{include:false}),/two names/)
  filtered.get(cards).add[0]={...assigned,decks:[{deck:'Shared',section:'extra'}]}
  await assert.rejects(api.finish(source,await api.zip(filtered),{include:false}),/Extra Deck/)
  const standalone=new Map([['mod.json',m],[cards,{add:[assigned]}],['packs.json',{add:[pack]}],[deck,filtered.get(deck)]])
  await verify(await api.zip(standalone),false)
  await verify(await api.zip(await api.working(source,m,await api.zip(standalone),'Rail Switch')),false)
  standalone.get(cards).add.push(assigned)
  await assert.rejects(api.finish(source,await api.zip(standalone),{include:false}),/duplicate id/)
  for(const path of ['packs.json','relics.json','characters.json']){
   const row=source.tables.get(path).values().next().value
   const sample=new Map([['mod.json',m],[path,{add:[row]}]])
   const identical=await api.zip(sample)
   assert(!(await api.finish(source,identical,{include:false})).files.has(path))
   await api.working(source,m,identical,'Rail Switch')
   sample.get(path).add[0]={...row,name:'Unrelated entry'}
   const collision=await api.zip(sample)
   await assert.rejects(api.finish(source,collision,{include:false}),/Conflicting/)
   await assert.rejects(api.working(source,m,collision,'Rail Switch'),/Conflicting/)
  }
  const edits=await api.working(source,m,null,'=That Grass Looks Greener')
  edits.set(cards,{add:[{...grass,desc:'Changed'}],change:{[grass.id]:{name:'New name'}}})
  const patched=await api.finish(source,await api.zip(edits))
  assert.deepEqual(patched.files.get(cards).change[grass.id],{name:'New name',desc:'Changed'})
  edits.get(cards).change[grass.id].desc='Different'
  await assert.rejects(api.finish(source,await api.zip(edits)),/Conflicting edits/)
  console.log('Reference, collision, assignment and patch checks passed')
  console.log(result.report)
}
check().catch(error=>{console.error(error);process.exitCode=1})
