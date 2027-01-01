import catalog from './catalog.js'
import {requireValue as check, csv, cents, reconcile, evaluate, rank, classify, trace} from './core.js'

const $=id=>document.getElementById(id)
const requested=new URLSearchParams(location.search).get('app')
const app=Object.hasOwn(catalog,requested)?requested:'codelens-bi'
const [name,title,description,tag]=catalog[app]
const controls=$('controls'), output=$('output'), note=$('note')
document.title=name+' · '+title
$('tag').textContent=name+' / '+tag
document.querySelector('h1').textContent=title
$('description').textContent=description
$('repo').href='https://github.com/HasnainChavhan/'+app
for(const [id,[label]] of Object.entries(catalog))$('switch').add(new Option(label,id,false,id===app))
$('switch').onchange=()=>location.search='?app='+$('switch').value

function el(type,...children){
 const e=document.createElement(type)
 e.append(...children)
 return e
}
function box(cls,...children){
 const e=el('div',...children)
 e.className=cls
 return e
}
function notice(text='',error=false){
 $('notice').textContent=text
 $('notice').className=error?'error':''
}
function safe(fn){
 return async function(){
  notice()
  try{await fn()}catch(err){notice(err.message||'Try again.',true)}
 }
}
function button(label,fn,primary=false){
 const b=el('button',label)
 b.onclick=safe(async()=>{b.disabled=true;try{await fn()}finally{b.disabled=false}})
 if(primary)b.className='primary'
 return b
}
function link(label,url){
 const a=el('a',label);a.href=url
 return a
}
function field(label,type='text',opts={}){
 const i=Object.assign(el(type==='textarea'?type:'input'),type==='textarea'?{}:{type},opts)
 controls.append(el('label',label,i))
 return i
}
function select(label,values){
 const s=el('select')
 values.forEach(v=>s.add(new Option(v,v)))
 controls.append(el('label',label,s))
 return s
}
function metrics(obj){
 return box('metrics',...Object.entries(obj).map(([k,v])=>box('metric',k,Object.assign(el('strong',typeof v==='number'?v.toLocaleString('en-US'):v),{className:String(v).length>10?'long':''}))))
}
function bar(v,max=100){return Object.assign(el('progress'),{max:max||1,value:v})}
function download(data,ext='json'){
 const url=URL.createObjectURL(new Blob([ext==='json'?JSON.stringify(data,null,2):data],{type:ext==='json'?'application/json':'text/calendar'}))
 const a=link('Save',url)
 a.download=app+'.'+ext
 a.click()
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function grid(headers,rows,render=r=>r){
 const table=el('table',el('thead',el('tr',...headers.map(h=>el('th',h)))))
 const body=el('tbody'),scroll=box('scroll',table)
 table.append(body)
 scroll.tabIndex=0
 const nav=box('row')
 let start=0
 function draw(){
  const page=rows.slice(start,start+40)
  body.replaceChildren(...page.map(r=>el('tr',...render(r).map((v,i)=>{const cell=el('td',v??'—');cell.dataset.label=headers[i];return cell}))))
  nav.replaceChildren(rows.length?(start+1)+'–'+(start+page.length)+' of '+rows.length:'No matching records')
  if(start)nav.append(button('Previous',()=>{start-=40;draw()}))
  if(start+40<rows.length)nav.append(button('Next',()=>{start+=40;draw()}))
  if(rows.length)nav.append(button('Export JSON',()=>download(rows.map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]]))))))
  scroll.scrollTop=0
 }
 draw()
 const wrap=box('results',nav,scroll)
 return wrap
}
async function remote(url){
 const res=await fetch(url,{credentials:'omit',signal:AbortSignal.timeout(14000)})
 check(res.ok,'Request failed ('+res.status+'). Check the source or try again later.')
 return res.json()
}
const data=k=>remote('./data/'+k+'.json')
async function read(input){
 const f=input.files[0]
 check(f,'Choose a file first.')
 check(f.size<=4000000,'Maximum file size is 4 MB.')
 return f.text()
}
function local(){
 controls.append(el('p','Processed in this tab. Files stay on your device. Maximum 4 MB per file.'))
}
function ledger(){
 local()
 controls.append(el('p','Each CSV needs reference,currency,amount. Use signed decimals and INR, USD, GBP, EUR, CAD, AUD or SGD.'))
 const a=field('Internal ledger','file',{accept:'.csv'}),b=field('Payout statement','file',{accept:'.csv'})
 const filter=select('Show',['Exceptions','All rows','Matched'])
 let rows=[]
 function draw(){
  const issues=rows.filter(r=>r[5]!=='Matched')
  output.replaceChildren(metrics({'References':rows.length,'Matched':rows.length-issues.length,'Review':issues.length}),
   grid(['Reference','Currency','Ledger','Payout','Payout − ledger','Status','Ledger rows','Payout rows'],filter.value==='Exceptions'?issues:filter.value==='Matched'?rows.filter(r=>r[5]==='Matched'):rows))
 }
 filter.onchange=()=>{if(rows.length)draw()}
 a.onchange=b.onchange=()=>{rows=[];output.replaceChildren()}
 controls.append(button('Reconcile',async()=>{
  rows=reconcile(await read(a),await read(b));draw()
 },true))
 note.append('Exact reference and currency pairs are grouped and summed in minor units. Repeated references always require review. No bank connection or fund movement.')
}

async function benchmark(){
 const churn=app==='aegisml'
 const baseline=await data(churn?'churn':'credit')
 let model=baseline
 local()
 const file=field('CSV · label,probability','file',{accept:'.csv'})
 const slider=field('Alert threshold','range',{value:50,min:0,max:100})
 const pct=(a,b)=>b?(100*a/b).toFixed(1)+'%':'—'
 function draw(){
  const [tn,fp,fn,tp]=model.matrix[+slider.value]
  output.replaceChildren(metrics({'Threshold':slider.value+'%','Flagged':tp+fp,Precision:pct(tp,tp+fp),Recall:pct(tp,tp+fn)}),
   grid(['Outcome','Records','Share of actual class'],[['True positives',tp,pct(tp,tp+fn)],['Missed positives',fn,pct(fn,tp+fn)],['False alarms',fp,pct(fp,tn+fp)],['True negatives',tn,pct(tn,tn+fp)]],r=>[...r.slice(0,2),box('row',bar(parseFloat(r[2])||0),r[2])]),
   el('p',model===baseline?'UCI '+(churn?'Iranian Churn':'Default of Credit Card Clients')+' · Random forest · '+model.train+' training records · '+(tn+fp+fn+tp)+' held out · ROC AUC '+model.auc:'Your CSV · '+(tn+fp+fn+tp)+' observations'))
 }
 file.onchange=safe(async()=>{model=baseline;draw();if(file.files.length){model=evaluate(await read(file));draw()}})
 slider.oninput=draw
 controls.append(button('Reset',()=>{file.value='';model=baseline;slider.value=50;draw()}))
 note.append('Use 0 or 1 for observed labels. A probability equal to the threshold counts as positive. Historical evaluation only. Never use for individual decisions. ',link(churn?'Iranian Churn':'I. C. Yeh · Credit default','https://doi.org/10.24432/'+(churn?'C5JW3Z':'C55S3H')),' · Derived aggregates under ',link('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'))
 draw()
}

async function sales(){
 const base=await data('retail')
 let rows=base
 local()
 controls.append(el('p','CSV headers: date,market,orders,units,revenue (GBP)'))
 const file=field('Import sales CSV','file',{accept:'.csv'})
 const market=select('Market',[]),from=field('From','date'),to=field('Through','date')
 function draw(month){
  output.replaceChildren()
  check(from.value&&to.value&&from.value<=to.value,'Choose a valid date range.')
  const buckets=new Map(),total=[0,0,0]
  for(const [d,k,...vals] of rows){
   if(d<from.value||d>to.value||(market.selectedIndex&&market.value!==k)||(month&&!d.startsWith(month)))continue
   const key=month?d:d.slice(0,7)
   if(!buckets.has(key))buckets.set(key,[0,0,0])
   vals.forEach((v,i)=>{total[i]+=v;buckets.get(key)[i]+=v;check(Number.isSafeInteger(total[i]),'Totals too large.')})
  }
  const fmt=p=>(p/100).toLocaleString('en-GB',{style:'currency',currency:'GBP'})
  const list=[...buckets].sort().map(([d,[o,u,p]])=>[d,o,u,p/100])
  const max=Math.max(0,...list.map(r=>r[3]))
  output.append(el('strong',rows===base?'UCI Online Retail · gross sales, excluding returns':'Your data · GBP'),
    metrics({'Sales':fmt(total[2]),'Orders':total[0],'Units':total[1],'Per order':total[0]?fmt(total[2]/total[0]):'—'}))
  if(month)output.append(box('row',button('All months',()=>draw()),month))
  output.append(grid([month?'Day':'Month','Orders','Units','Sales GBP'],list,([d,o,u,p])=>[month?d:button(d,()=>draw(d)),o,u,box('row',bar(p,max),fmt(p*100))]))
 }
 function reset(){
  const dates=rows.map(r=>r[0]).sort()
  from.value=dates[0];to.value=dates.at(-1)
  market.replaceChildren(...['All markets',...new Set(rows.map(r=>r[1]).sort())].map(v=>new Option(v,v)))
  draw()
 }
 market.onchange=from.onchange=to.onchange=safe(()=>draw())
 file.onchange=safe(async()=>{
  rows=base;reset()
  if(!file.files.length)return
  rows=csv(await read(file),['date','market','orders','units','revenue']).map(([d,k,o,u,p])=>{
   check(/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().startsWith(d)&&[o,u].every(v=>/^\d{1,9}$/.test(v))&&cents(p)>=0,'Use YYYY-MM-DD, nonnegative integer counts and positive or zero sales.')
   return [d,k,+o,+u,cents(p)]
  })
  reset()
 })
 controls.append(button('Restore UCI',()=>{file.value='';rows=base;reset()}))
 note.append('Use one row per market and date. Rows are added together. Historical daily aggregates from ',link('Daqing Chen · Online Retail','https://doi.org/10.24432/C5BW33'),' · ',link('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'))
 reset()
}

async function parking(){
 const watch=app==='parksight',addresses=await data('addresses')
 const query=field('Street or car park','search',{placeholder:'Ang Mo Kio or A1'})
 const threshold=field(watch?'Minimum occupancy (%)':'Minimum free lots','number',{min:0,max:watch?100:10000,value:watch?90:1})
 const view=select('View',['All locations','Saved only'])
 let saved=[],source,rows=[],stamp
 try{saved=JSON.parse(localStorage.getItem('favoriteLots')||'[]')}catch{}
 const toggle=code=>{
  const next=saved.includes(code)?saved.filter(x=>x!==code):[code,...saved]
  localStorage.setItem('favoriteLots',JSON.stringify(next))
  saved=next;draw()
 }
 function draw(){
  output.replaceChildren()
  check(threshold.value&&threshold.validity.valid,'Check your minimum filter.')
  const time=Date.parse(stamp),now=Date.now()
  const fresh=source&&time<=now+120000&&now-time<900000
  const list=[]
  for(const [code,updated,free,total] of rows){
   const address=addresses[code]||'Address unavailable'
   if(!(free>=0&&total>0&&free<=total)||!Number.isInteger(free)||!Number.isInteger(total))continue
   if(view.selectedIndex&&!saved.includes(code))continue
   if(!(code+' '+address).toLowerCase().includes(query.value.trim().toLowerCase()))continue
   const occupancy=(total-free)*100/total
   if((watch?occupancy:free)<+threshold.value)continue
   const age=now-Date.parse(updated+'+08:00')
   list.push([code,address,free,total,+occupancy.toFixed(1),updated,fresh&&age>=-120000&&age<=900000?'Recent':'Historical',saved.includes(code)])
  }
  list.sort((a,b)=>Number(b[6]==='Recent')-Number(a[6]==='Recent')||(watch?b[4]-a[4]:b[2]-a[2]))
  output.append(el('strong',(fresh?'Latest feed':source?'Stale feed · check before travelling':'Archived snapshot · feed unavailable')+' · '+stamp),
   metrics({'Locations':list.length,'Reported free':list.reduce((n,r)=>n+r[2],0),'Full':list.filter(r=>!r[2]).length,'Saved':saved.length}),
   grid(['Code','Address','Free','Total','Occupied %','Updated SGT','Reading','Saved'],list,r=>[r[0],r[1],r[2],r[3],box('row',bar(r[4]),r[4]+'%'),r[5].replace('T',' '),r[6],button(r[7]?'Remove':'Save',()=>toggle(r[0]))]))
 }
 async function refresh(){
  notice('Checking HDB availability…')
  try{
   const item=(await remote('https://api.data.gov.sg/v1/transport/carpark-availability')).items[0]
   const next=item.carpark_data.flatMap(c=>c.carpark_info.filter(i=>i.lot_type==='C').map(i=>[c.carpark_number,c.update_datetime,Number(i.lots_available),Number(i.total_lots)]))
   check(next.length&&Date.parse(item.timestamp),'No data')
   rows=next;stamp=item.timestamp;source=true
  }catch{
   ;[stamp,rows]=await data('parking');source=false
  }
  notice();draw()
 }
 query.oninput=threshold.oninput=view.onchange=safe(draw)
 controls.append(button('Refresh feed',refresh,true))
 note.append('Contains HDB Carpark Information and Carpark Availability from ',link('data.gov.sg','https://data.gov.sg/'),' · Address list and backup accessed 2 Jan 2027. ',link('Singapore Open Data Licence','https://data.gov.sg/open-data-licence'),'. Car lots only. Refresh before travel. Saved locations stay in this browser. No reservations.')
 await refresh()
 setInterval(()=>{if(!document.hidden&&rows.length&&source&&Date.now()-Date.parse(stamp)>900000&&output.firstChild?.textContent.startsWith('Latest'))safe(draw)()},30000)
}

async function reviews(){
 const model=await data('reviews')
 local()
 const input=field('One English review per line','textarea',{maxLength:200000,placeholder:'Paste reviews here or choose a text file below.'})
 input.parentElement.className='wide'
 input.oninput=()=>output.replaceChildren()
 const file=field('Load text','file',{accept:'.txt'})
 file.onchange=safe(async()=>{input.value=await read(file);output.replaceChildren()})
 controls.append(button('Analyze reviews',()=>{
  output.replaceChildren()
  const lines=input.value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean)
  check(lines.length&&lines.length<=2000&&input.value.length<=200000,'Enter 1–2,000 reviews, up to 200,000 characters.')
  const rows=lines.map(s=>classify(s,model.weights))
  const counts={Positive:0,Negative:0,Review:0}
  rows.forEach(r=>counts[r[1]]++)
  output.append(metrics(counts),grid(['Review','Prediction','Log odds','Key terms'],rows))
 },true))
 note.append('Local multinomial Naive Bayes · '+model.train+' training reviews · '+(model.accuracy*100).toFixed(1)+'% binary accuracy on '+model.test+' held-out reviews before abstention. Unseen or weak signals go to Review. Check sarcasm and negation manually. ',link('Kotzias · Sentiment Labelled Sentences','https://doi.org/10.24432/C57604'),' · ',link('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'))
}

function documents(){
 const reader=app==='kira-local'
 local()
 const files=field(reader?'Text or Markdown':'Select up to 20 documents','file',{multiple:!reader,accept:'.txt,.md,.log'})
 const query=field(reader?'Exact phrase (optional)':'Search words','search',{maxLength:200})
 const synth=window.speechSynthesis
 files.onchange=()=>{output.replaceChildren();if(reader)synth?.cancel()}
 controls.append(button(reader?'Open reader':'Retrieve passages',async()=>{
  output.replaceChildren()
  const list=[...files.files],q=query.value.trim()
  check(list.length&&list.length<=20&&list.reduce((n,f)=>n+f.size,0)<=4000000,'Choose up to 4 MB in total.')
  const lines=[]
  for(const [index,file] of list.entries()){
   const text=await file.text()
   check(!text.includes('\0'),'Use UTF-8 plain text.')
   text.split(/\r?\n/).forEach((s,i)=>{
    check(s.length<=20000&&lines.length<50000,'Split long documents into shorter lines or smaller files.')
    if(s.trim())lines.push([(index+1)+'. '+file.name,i+1,s.trim()])
   })
  }
  const results=reader?lines.filter(r=>r[2].toLowerCase().includes(q.toLowerCase())):rank(lines,q)
  check(results.length,'No matching lines. Try another search.')
  if(!reader){
   output.append(metrics({Documents:list.length,'Indexed lines':lines.length,'Matching lines':results.length}),grid(['Document','Line','Passage','BM25'],results))
   return
  }
  let i=0
  function show(){
   synth?.cancel()
   const [doc,num,s]=results[i]
   const row=box('row',button('Previous',()=>{i=(i+results.length-1)%results.length;show()}),(i+1)+' of '+results.length,button('Next',()=>{i=(i+1)%results.length;show()}))
   if(synth)row.append(button('Read aloud',()=>{
    const voice=synth.getVoices().find(v=>v.localService&&v.lang.slice(0,2)===navigator.language.slice(0,2))||synth.getVoices().find(v=>v.localService)
    check(voice,'No local voice available in this browser.')
    const utterance=new SpeechSynthesisUtterance(s)
    utterance.voice=voice;utterance.lang=voice.lang;synth.cancel();synth.speak(utterance)
   }),button('Stop',()=>synth.cancel()))
   output.replaceChildren(row,el('strong',doc+' · Line '+num),box('panel',s),grid(['File','Line','Text'],results))
  }
  show()
 },true))
 note.append(reader?'Speech requires an installed local voice. Matching ignores case.':'BM25 ranks individual lines by word overlap. Results are original passages. Verify context before quoting.')
}

function code(){
 const repo=field('Public GitHub repository','text',{placeholder:'owner/repository',maxLength:150})
 const filter=field('Filter by path','search')
 let files=[],label=''
 function draw(){
  const list=files.filter(r=>r[0].toLowerCase().includes(filter.value.toLowerCase()))
  const groups=new Map()
  for(const [,ext,size] of list){
   if(!groups.has(ext))groups.set(ext,[ext,0,0])
   const row=groups.get(ext);row[1]++;row[2]+=size
  }
  const total=list.reduce((n,r)=>n+r[2],0)
  output.replaceChildren(el('strong',label),metrics({Files:list.length,Extensions:groups.size,Bytes:total}),grid(['Extension','Files','Bytes'],[...groups.values()].sort((a,b)=>b[2]-a[2]),r=>[r[0],r[1],box('row',bar(r[2],total),r[2])]),grid(['Path','Extension','Bytes'],list))
 }
 filter.oninput=()=>{if(files.length)draw()}
 controls.append(button('Load tree',async()=>{
  output.replaceChildren();files=[]
  const slug=repo.value.trim()
  check(/^[\w-]+\/[\w.-]+$/.test(slug)&&!/(\/\.{1,2})$/.test(slug),'Enter owner/repository.')
  notice('Loading public tree…')
  const result=await remote('https://api.github.com/repos/'+slug+'/git/trees/HEAD?recursive=1')
  files=result.tree.filter(f=>f.type==='blob').map(f=>[f.path,f.path.split('/').at(-1).match(/\.([^.]+)$/)?.[1].toLowerCase()||'No extension',f.size||0]).sort((a,b)=>b[2]-a[2])
  label=slug+' · '+result.sha.slice(0,10)+(result.truncated?' · Partial tree (GitHub limit)':'')
  notice();draw()
 },true))
 note.append('Sends the repository name to GitHub. Public API rate limits apply. Sizes include assets and generated files.')
}

function audit(){
 local()
 const file=field('npm audit JSON (report version 2)','file',{accept:'.json'})
 const level=select('Severity',['All','critical','high','moderate','low','info'])
 let rows=[]
 function draw(){
  const view=rows.filter(r=>!level.selectedIndex||r[1]===level.value)
  output.replaceChildren(metrics({'Packages':view.length,'Direct':view.filter(r=>r[2]).length,'Fix listed':view.filter(r=>r[3]!=='None').length}),grid(['Package','Severity','Direct','Fix'],view))
 }
 level.onchange=draw
 file.onchange=safe(async()=>{
  rows=[];output.replaceChildren()
  const report=JSON.parse(await read(file))
  check(report.auditReportVersion===2&&report.vulnerabilities&&typeof report.vulnerabilities==='object'&&!Array.isArray(report.vulnerabilities),'Select an npm audit v2 report.')
  const levels=['critical','high','moderate','low','info']
  rows=Object.entries(report.vulnerabilities).map(([key,v])=>{
   check(levels.includes(v?.severity)&&typeof v.isDirect==='boolean','Incomplete report entry.')
   return [key,v.severity,v.isDirect,!v.fixAvailable?'None':v.fixAvailable.isSemVerMajor?'Major change':'Available']
  }).sort((a,b)=>levels.indexOf(a[1])-levels.indexOf(b[1]))
  draw()
 })
 note.append('Reads only a supplied dependency report. No packages or systems are scanned or modified.')
}

function routine(){
 const key='routine.v1'
 let tasks=JSON.parse(localStorage.getItem(key)||'[]')
 const title=field('Task','text',{maxLength:90,placeholder:'Morning walk'})
 const time=field('Time','time',{value:'09:00'})
 const day=()=>new Date().toLocaleDateString('sv-SE').replaceAll('-','')
 function save(next){
  localStorage.setItem(key,JSON.stringify(next));tasks=next;draw()
 }
 controls.append(button('Add daily task',()=>{
  check(title.value.trim()&&time.value&&tasks.length<200,'Add a task and time. Limit 200 entries.')
  save([...tasks,{text:title.value.trim(),time:time.value,id:crypto.randomUUID()}]);title.value=''
 },true),button('Export calendar',()=>{
  check(tasks.length,'Add a task first.')
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//MHC//Routine//EN']
  for(const t of tasks){
   lines.push('BEGIN:VEVENT','UID:'+t.id+'@hasnainchavhan.github.io','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+day()+'T'+t.time.replace(':','')+'00','DURATION:PT15M','RRULE:FREQ=DAILY','SUMMARY:'+t.text.replace(/[\\;,]/g,'\\$&').replace(/[\r\n]/g,' '),'END:VEVENT')
  }
  download([...lines,'END:VCALENDAR',''].join('\r\n'),'ics')
 }))
 function draw(){
  const today=day()
  output.replaceChildren(metrics({'Daily tasks':tasks.length,'Done today':tasks.filter(t=>t.done===today).length}))
  if(!tasks.length)output.append(box('panel','Your schedule is empty. Add a daily task above.'))
  for(const t of [...tasks].sort((a,b)=>a.time.localeCompare(b.time))){
   output.append(box('row','',el('strong',t.time),t.text,button(t.done===today?'Undo':'Complete',()=>save(tasks.map(x=>x===t?{...x,done:x.done===day()?'':day()}:x))),button('Remove',()=>{if(confirm('Remove this recurring task?'))save(tasks.filter(x=>x!==t))})))
  }
 }
 window.addEventListener('storage',e=>{if(e.key===key){tasks=JSON.parse(e.newValue||'[]');draw()}})
 document.addEventListener('visibilitychange',draw)
 function scheduleReset(){
  const midnight=new Date();midnight.setHours(24,0,0,0)
  setTimeout(()=>{draw();scheduleReset()},midnight-Date.now()+100)
 }
 scheduleReset()
 note.append('Saved in this browser only. Avoid sensitive details on shared devices. Import the calendar file for daily 15-minute events in local time. Calendar changes do not sync.')
 draw()
}

function sortLab(){
 const input=field('Numbers separated by commas','text',{placeholder:'8, 5, 2, 9',maxLength:600})
 controls.append(button('Start trace',()=>{
  output.replaceChildren()
  const a=input.value.split(',').map(s=>s.trim())
  check(a.length>=2&&a.length<=40&&a.every(s=>/^-?\d{1,9}$/.test(s)),'Enter 2–40 integers up to 9 digits each.')
  const steps=trace(a.map(Number))
  let index=0
  function show(){
   const {a,prefix,active,message,comparisons,shifts}=steps[index]
   const row=box('row')
   a.forEach((v,i)=>row.append(box('tile '+(active===i||active-1===i?'active':i<prefix?'sorted':''),v)))
   const prev=button('Previous',()=>{index--;show()}),next=button('Next step',()=>{index++;show()},true)
   prev.disabled=!index;next.disabled=index===steps.length-1
   output.replaceChildren(metrics({Comparisons:comparisons,Shifts:shifts,'Sorted prefix':prefix}),row,el('strong',message),box('row',prev,(index+1)+' / '+steps.length,next,button('Finish',()=>{index=steps.length-1;show()}),button('Export trace',()=>download(steps))))
  }
  show()
 },true))
 note.append('Green marks the sorted prefix. Amber shows the compared pair. Adjacent swaps move each new value left. Worst case O(n²) comparisons. The visualizer stores snapshots for replay.')
}

const routes={ledgerbridge:ledger,aegisml:benchmark,aegisrisk:benchmark,'codelens-bi':sales,parksight:parking,'parksmart-pro':parking,'distro-orchestra':reviews,'kira-local':documents,nexusrag:documents,codeatlas:code,'sentinel-audit':audit,'kira-routine':routine,algolab:sortLab}
notice('Opening workspace…')
Promise.resolve().then(()=>{notice();return routes[app]()}).
 catch(e=>notice('Unable to open workspace. Check browser storage and reload. '+e.message,true))
