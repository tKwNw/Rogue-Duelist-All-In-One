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
  console.log(result.report)
}
check().catch(error=>{console.error(error);process.exitCode=1})
