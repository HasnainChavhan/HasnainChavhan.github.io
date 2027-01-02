import fs from 'node:fs'
import catalog from '../tools/catalog.js'

const template=fs.readFileSync('scripts/product.html','utf8')
const escape=value=>value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function write(path,body){
  if(process.argv.includes('--check')){
    if(fs.readFileSync(path,'utf8').trimEnd()!==body.trimEnd())throw Error('Regenerate '+path)
  }else fs.writeFileSync(path,body)
}
const assets=['','index.html','manifest.webmanifest','mark.svg','icon-192.png','icon-512.png',
  'app.js','directory.js','storage.js','catalog.js','companions.js','core.js','guide.js',
  'directory.css','pages.css','workspace.css',
  ...['addresses','parking','churn','credit','retail','reviews'].map(key=>'data/'+key+'.json')]
for(const [id,[name,task,description]] of Object.entries(catalog)){
  const folder='tools/'+id+'/'
  fs.mkdirSync(folder,{recursive:true})
  write(folder+'index.html',template.replaceAll('APP_ID',id).replaceAll('APP_NAME',escape(name))
    .replaceAll('APP_DESC',escape(description)).replaceAll('APP_TASK',escape(task)))
  assets.push(id+'/')
}
write('tools/sw.js',fs.readFileSync('scripts/worker.template','utf8')
  .replace('PUBLIC_ASSETS', JSON.stringify(assets.map(path=>'/tools/'+path),null,2)))
