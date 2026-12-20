// Check the exact deployed HTML and catalog using Node's browser-compatible ZIP streams.
const fs = require('node:fs')
const assert = require('node:assert/strict')
const path = require('node:path')
async function check(){
  const read = file => fs.readFileSync(path.join(process.argv[2],file))
  const script = read('index.html').toString().split('<script>')[1].split('</script>')[0]
  new Function(script)
  const api = new Function(script.split('const $=id=>')[0]+';return {catalog,working,finish,zip}')()
  const source = await api.catalog(new Blob([read('catalog.zip')]))
  assert.equal(source.version,JSON.parse(read('version.json')).version)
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
  console.log(result.report)
}
check().catch(error=>{console.error(error);process.exitCode=1})
