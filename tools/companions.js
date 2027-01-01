import {csv,requireValue as check} from './core.js'

export function mount({app,controls,output,note,field,button,grid,metrics,local,read,remote,safe,download,el,box,link,notice}){
 const render=(stats,labels,rows,...extras)=>output.replaceChildren(metrics(stats),...extras,grid(labels,rows))
 const reset=()=>{output.replaceChildren();notice()}
 if(app==='stockrelay'){
  const input=field('GBFS station_status.json','file',{accept:'.json'})
  const search=field('Station ID or name','search')
  let rows=[],source=''
  function ingest(data,names={},prefix='Your file'){
   const stations=data?.data?.stations
   check(Array.isArray(stations)&&stations.length&&stations.length<=10000,'Select GBFS station_status.json with 1–10,000 stations.')
   const next=stations.map(({station_id:id,num_bikes_available:bikes,num_vehicles_available:vehicles,num_docks_available:docks,is_renting,is_returning})=>{
    const n=bikes??vehicles
    check((typeof id==='string'||typeof id==='number')&&[n,docks].every(v=>Number.isSafeInteger(v)&&v>=0&&v<1000000),'Expected station IDs, bikes and available dock counts.')
    return [String(id),Object.hasOwn(names,id)?String(names[id]):'—',n,docks,[false,0].includes(is_renting)||[false,0].includes(is_returning)?'Restricted':!n?'Empty':!docks?'Full':'Open']
   })
   const date=new Date(typeof data.last_updated==='number'?data.last_updated*1000:data.last_updated)
   source=prefix+' · '+(isNaN(date)?'No feed timestamp':date.toISOString())
   rows=next;draw()
  }
  function draw(){
   const list=rows.filter(r=>r.slice(0,2).join(' ').toLowerCase().includes(search.value.toLowerCase()))
   render({Stations:list.length,Bikes:list.reduce((n,r)=>n+r[2],0),Docks:list.reduce((n,r)=>n+r[3],0),'Full or empty':list.filter(r=>['Empty','Full'].includes(r[4])).length},['ID','Station','Bikes','Docks','Status'],list,el('strong',source))
  }
  input.onchange=safe(async()=>{reset();rows=[];ingest(JSON.parse(await read(input)))})
  search.oninput=()=>{if(rows.length)draw()}
  controls.append(button('Load Oslo feed',async()=>{
   reset();rows=[];input.value=''
   const url='https://gbfs.urbansharing.com/oslobysykkel.no/'
   notice('Requesting station status…')
   try{
    const [data,info]=await Promise.all([remote(url+'station_status.json'),remote(url+'station_information.json').catch(()=>null)])
    ingest(data,Object.fromEntries((info?.data.stations||[]).map(s=>[s.station_id,s.name])),'Oslo City Bike')
    notice()
   }catch{throw Error('Oslo feed unavailable. Import a GBFS file or use Plan transfers for the hosted planner.')}
  },true))
  note.append('Availability changes over time. Check the timestamp. Data from ',link('Oslo City Bike','https://oslobysykkel.no/en/open-data'),' under ',link('NLOD 2.0','https://data.norge.no/nlod/en/2.0'),'.')
  return
 }
 local()
 if(app==='leadforge'){
  const file=field('Company CSV','file',{accept:'.csv'})
  const query=field('Sector or location','search')
  let rows=[]
  function draw(){
   const subset=rows.filter(r=>r.slice(1,3).some(v=>v.toLowerCase().includes(query.value.toLowerCase())))
   render({'Records':subset.length,'Sectors':new Set(subset.map(r=>r[1])).size,'Repeated names':subset.filter(r=>r[4]==='Repeat').length},['Company','Sector','Location','Need','Check'],subset)
  }
  controls.append(el('p','Headers · company,sector,location,need'))
  file.onchange=safe(async()=>{
   reset();rows=[]
   const seen=new Set()
   rows=csv(await read(file),['company','sector','location','need']).map(row=>{
    const key=row[0].trim().toLowerCase()
    const repeated=seen.has(key);seen.add(key)
    return [...row,repeated?'Repeat':'First']
   })
   draw()
  })
  query.oninput=()=>{if(rows.length)draw()}
  note.append('Repeated names may refer to different organizations. Check locations before merging.')
  return
 }
 const input=field(app==='pulse-etl'?'JSON array or records object':'Source text','textarea',{maxLength:250000})
 input.parentElement.className='wide'
 const file=field('Load file','file',{accept:app==='pulse-etl'?'.json':'.txt,.md'})
 input.oninput=reset
 file.onchange=safe(async()=>{reset();input.value='';const text=await read(file);check(text.length<=250000,'Maximum 250,000 characters.');input.value=text})
 if(app==='pulse-etl'){
  controls.append(button('Inspect batch',()=>{
   reset()
   let data
   try{data=JSON.parse(input.value)}catch{throw Error('Enter valid JSON.')}
   const events=Array.isArray(data)?data:data?.records
   check(Array.isArray(events)&&events.length>0&&events.length<=200,'Provide 1–200 records.')
   const seen=new Set(),unique=[]
   const results=events.map((e,i)=>{
    if(!e||typeof e!=='object'||Array.isArray(e)||!Object.keys(e).length)return [i+1,'—',0,'Invalid object']
    const key=JSON.stringify(Object.keys(e).sort().map(k=>[k,e[k]]))
    const repeated=seen.has(key)
    seen.add(key);if(!repeated)unique.push(e)
    return [i+1,String(e.record_type||'Unspecified'),Object.keys(e).length,repeated?'Identical record':'Ready for validation']
   })
   render({Received:results.length,Unique:unique.length,Invalid:results.filter(r=>r[3]==='Invalid object').length},['Row','Type','Fields','Status'],results,box('row',button('Export unique batch',()=>download({records:unique}))))
  },true))
  note.append('Local preflight compares exact values with sorted top-level keys. The Python service applies additional schema and event identity checks. Use fictional data on the hosted service.')
 }else if(app==='kira-document-evidence'){
  const term=field('Exact phrase','search',{maxLength:120})
  term.oninput=reset
  controls.append(button('Find evidence',()=>{
   reset()
   const q=term.value.trim().toLowerCase()
   check(q&&input.value.trim(),'Provide text and a phrase.')
   const lines=input.value.split(/\r?\n/)
   const rows=[]
   for(let i=0;i<lines.length;i++){
    if(lines[i].toLowerCase().includes(q)){
     check(rows.length<2000,'More than 2,000 hits. Narrow your search.')
     rows.push([i+1,(lines[i-1]||'').slice(-240),lines[i],(lines[i+1]||'').slice(0,240)])
    }
   }
   render({Lines:lines.length,Matches:rows.length},['Line','Before','Evidence','After'],rows)
  },true))
  note.append('Exact phrase matching ignores case. Adjacent lines show up to 240 characters. Use Search PDFs for ranked PDF retrieval.')
 }else{
  const pace=field('Words per minute','number',{min:60,max:300,value:145})
  pace.oninput=reset
  controls.append(button('Prepare script',()=>{
   reset()
   check(input.value.trim()&&pace.value&&pace.validity.valid,'Enter a script and a pace from 60 to 300.')
   const lines=input.value.trim().split(/\n+|(?<=[.!?।])\s+/u).filter(s=>s.trim())
   check(lines.length<=5000,'Split into fewer than 5,001 segments.')
   let words=0
   const rows=lines.map((s,i)=>{
    const count=s.trim().split(/\s+/).length;words+=count
    return [i+1,s,count,Math.ceil(count*60/+pace.value)]
   })
   render({Segments:rows.length,Words:words,'Est. seconds':Math.ceil(words*60/+pace.value)},['Part','Script','Words','Est. seconds'],rows)
  },true))
  if(window.speechSynthesis){
   const synth=window.speechSynthesis
   const voices=el('select')
   function load(){
    voices.replaceChildren(...synth.getVoices().filter(v=>v.localService).map(v=>new Option(v.name+' · '+v.lang,v.voiceURI)))
   }
   load();synth.onvoiceschanged=load
   controls.append(el('label','Installed voice',voices),button('Listen',()=>{
    const voice=synth.getVoices().find(v=>v.localService&&v.voiceURI===voices.value)
    check(voice&&input.value.trim(),'A local voice and script are required. Use Generate an MP3 for hosted synthesis.')
    const utterance=new SpeechSynthesisUtterance(input.value.slice(0,500))
    utterance.voice=voice;utterance.lang=voice.lang;synth.cancel();synth.speak(utterance)
   }),button('Stop',()=>synth.cancel()))
   window.addEventListener('hashchange',()=>synth.cancel())
  }
  note.append('Timing uses whitespace-separated words. Preview reads up to 500 characters with an installed voice. Use Generate an MP3 for Indian-language audio export.')
 }
}
