import catalog from './catalog.js'
import {listReports, removeReport, registerOffline} from './storage.js'

const $ = id => document.getElementById(id)
const requested = new URLSearchParams(location.search).get('app')
if (Object.hasOwn(catalog, requested)) {
  location.replace('/tools/'+requested+'/'+location.hash)
} else {
  start()
}

function element(tag, text, className) {
  const el = document.createElement(tag)
  if (text) el.textContent = text
  if (className) el.className = className
  return el
}
function start(){
  const entries = {...catalog, 'catalyst-ide':['Catalyst IDE','Edit a code project','Import public GitHub files, edit in Monaco and review proposed changes.','Developer workspace']}
  const groups = {
    'Data & finance':['ledgerbridge','codelens-bi','pulse-etl','aegisml','aegisrisk','leadforge'],
    'Documents & audio':['nexusrag','kira-document-evidence','kira-speech-studio','kira-local','distro-orchestra'],
    'Developer tools':['catalyst-ide','codeatlas','sentinel-audit','algolab'],
    'Everyday tools':['kira-routine','parksmart-pro','parksight','stockrelay']
  }
  const order=['catalyst-ide','ledgerbridge','codelens-bi','kira-speech-studio','parksmart-pro','nexusrag']
  const all=[...new Set([...order,...Object.values(groups).flat()])]
  const category = id => Object.keys(groups).find(key=>groups[key].includes(id))
  const url = id => id==='catalyst-ide'?'https://catalyst-ide.onrender.com/':'/tools/'+id+'/'
  let filter='All', favorites = new Set(), offlineReady=false, install
  try {favorites=new Set(JSON.parse(localStorage.getItem('mhc-favorites')||'[]').filter(id=>all.includes(id)))} catch {}
  function problem(message){$('alert').textContent=message}
  function draw(){
    const only=location.hash==='#favorites'
    const query=$('search').value.trim().toLowerCase()
    const current=all.filter(id=>(!only||favorites.has(id))&&(filter==='All'||category(id)===filter)&&
        [...entries[id],category(id)].join(' ').toLowerCase().includes(query))
    $('heading').textContent=only?'Your favorites':filter==='All'?'All apps':filter
    $('count').textContent=current.length+(current.length===1?' app':' apps')
    for(const b of $('filters').children)b.setAttribute('aria-pressed',String(b.textContent===filter))
    $('cards').replaceChildren()
    for(const id of current){
      const [name,task,description] = entries[id]
      const card=element('article')
      card.dataset.palette=Object.keys(groups).indexOf(category(id))
      const row=element('div',null,'line')
      const badge=element('span',name.match(/[A-Z]/g).slice(0,2).join(''),'badge')
      const title=element('h3',name)
      const star=element('button',favorites.has(id)?'Saved':'Save','star')
      star.setAttribute('aria-pressed',String(favorites.has(id)))
      star.setAttribute('aria-label',(favorites.has(id)?'Unsave ':'Save ')+name)
      star.onclick=()=>{
        const next=new Set(favorites)
        if(next.has(id))next.delete(id);else next.add(id)
        try{localStorage.setItem('mhc-favorites',JSON.stringify([...next]));favorites=next;draw()}
        catch{problem('Enable browser storage to save favorites.')}
      }
      row.append(badge,title,star)
      const open=element('a',task+' →')
      open.href=url(id)
      const bottom=element('div',null,'bottom')
      bottom.append(open)
      if(id!=='catalyst-ide'){
        const info=element('a','Guide')
        info.href=url(id)+'#guide'
        bottom.append(info)
      }
      card.append(row,element('p',description),bottom)
      $('cards').append(card)
    }
    if(!current.length)$('cards').append(element('p',only&&!favorites.size?'Select Save on an app to keep it here.':'Try another search or choose All.','empty'))
  }
  for(const label of ['All',...Object.keys(groups)]){
    const button=element('button',label)
    button.onclick=()=>{filter=label;draw()}
    $('filters').append(button)
  }
  async function reports(){
    $('reports').replaceChildren()
    try{
      const stored=await listReports()
      if(!stored.length)$('reports').append(element('p','Choose Save report on a report page to keep a copy here.','empty'))
      for(const item of stored){
        if(!Object.hasOwn(catalog,item.app))continue
        const row=element('article',null,'saved-row')
        const link=element('a',item.title)
        link.href=url(item.app)+'?saved='+encodeURIComponent(item.id)+'#report'
        const remove=element('button','Delete')
        remove.onclick=async()=>{
          if(!confirm('Delete this saved report from this device?'))return
          try{await removeReport(item.id);await reports()}catch{problem('Could not delete this report.')}
        }
        row.append(link,element('span',catalog[item.app][0]),element('time',new Date(item.time).toLocaleString()),remove)
        $('reports').append(row)
      }
    }catch{problem('Saved reports are unavailable. Check browser storage settings.')}
  }
  function render(){
    const saved=location.hash==='#saved'
    $('apps').hidden=saved
    $('saved').hidden=!saved
    $('search').value=''
    filter='All'
    for(const link of document.querySelectorAll('nav a')){
      if(link.hash===(location.hash||'#all'))link.setAttribute('aria-current','page')
      else link.removeAttribute('aria-current')
    }
    if(saved)reports()
    else draw()
    window.scrollTo(0,0)
  }
  $('search').oninput=draw
  addEventListener('keydown',e=>{
    if(e.key==='/'&&document.activeElement!==$('search')&&!$('apps').hidden&&!$('help').open){
      e.preventDefault();$('search').focus()
    }
  })
  addEventListener('hashchange',render)
  addEventListener('pageshow',e=>{if(e.persisted)render()})
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();install=e})
  $('install').onclick=async()=>{
    if(install){
      try{await install.prompt()}catch{$('help').showModal()}
      install=null
    }else $('help').showModal()
  }
  $('closeHelp').onclick=()=>$('help').close()
  function connection(){
    $('connection').textContent=!navigator.onLine?'Offline · live sources unavailable':offlineReady?'Offline access ready for local tools':'Online · offline access pending'
  }
  addEventListener('online',connection)
  addEventListener('offline',connection)
  registerOffline().then(ready=>{offlineReady=ready;connection()}).catch(()=>{$('connection').textContent='Offline access unavailable in this browser'})
  render()
}
