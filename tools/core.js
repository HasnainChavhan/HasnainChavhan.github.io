export function requireValue(condition,message){
 if(!condition) throw Error(message)
}

export function csv(text,fields){
 const rows=[]
 let line=[], value='', quoted=false,closed=false
 text=text.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')+'\n'
 for(let i=0;i<text.length;i++){
  const c=text[i]
  if(quoted){
   if(c!=='"')value+=c
   else if(text[i+1]==='"'){value+='"';i++}
   else {quoted=false;closed=true}
  }else if(c===','||c==='\n'){
   line.push(value.trim());value='';closed=false
   requireValue(line.length<=100,'Maximum 100 columns.')
   if(c==='\n'){
    if(line.length>1||line[0])rows.push(line)
    line=[]
    requireValue(rows.length<=20001,'Maximum 20,000 records.')
   }
  }else{
   requireValue(!closed&&!(c==='"'&&value),'Check quotation marks near record '+(rows.length+1))
   if(c==='"')quoted=true
   else value+=c
  }
 }
 requireValue(!quoted&&rows.length>1,'Include a header and at least one complete row.')
 const header=rows.shift().map(x=>x.toLowerCase())
 requireValue(new Set(header).size===header.length&&fields.every(x=>header.includes(x)),'Use unique headers including '+fields.join(', '))
 const indexes=fields.map(x=>header.indexOf(x))
 return rows.map((row,i)=>{
  requireValue(row.length===header.length&&indexes.every(j=>row[j]),'Missing or extra fields in record '+(i+1))
  return indexes.map(j=>row[j])
 })
}

export function cents(s){
 requireValue(/^-?\d{1,9}(\.\d{1,2})?$/.test(s),'Enter signed decimal amounts with up to 9 digits and 2 decimal places.')
 const [a,b='']=s.replace('-','').split('.')
 return (Number(a)*100+Number(b.padEnd(2,'0')))*(s.startsWith('-')?-1:1)
}

export function reconcile(...files){
 const groups=new Map()
 files.forEach((file,i)=>{
  for(const [ref,code,amount] of csv(file,['reference','currency','amount'])){
   const currency=code.toUpperCase()
   requireValue(/^(INR|GBP|EUR|USD|CAD|AUD|SGD)$/.test(currency),'Unsupported currency for '+ref.slice(0,40))
   const key=currency+ref
   if(!groups.has(key))groups.set(key,{ref,currency,counts:[0,0],totals:[0,0]})
   const group=groups.get(key)
   group.counts[i]++
   group.totals[i]+=cents(amount)
  }
 })
 const money=n=>(n/100).toFixed(2)
 return [...groups.values()].map(({ref,currency,counts:[a,b],totals:[left,right]})=>
 [ref,currency,a?money(left):null,b?money(right):null,money(right-left),
 [a>1||b>1?'Duplicate':'',!a?'Missing ledger':!b?'Missing payout':left!==right?'Difference':''].filter(Boolean).join(' · ')||'Matched',a,b])
}

export function evaluate(text){
 const buckets=Array.from({length:101},()=>[0,0,0,0])
 for(const [label,p] of csv(text,['label','probability'])){
  requireValue(/^[01]$/.test(label)&&/^(0?(\.\d+)|0|1(\.0+)?)$/.test(p),'Use binary labels and probabilities from 0 to 1.')
  buckets.forEach((row,i)=>row[2*Number(label)+Number(Number(p)>=i/100)]++)
 }
 return {matrix:buckets}
}

export function rank(lines,query){
 const words=s=>s.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu)||[]
 const terms=new Set(words(query))
 requireValue(terms.size>0&&terms.size<=20,'Search for 1–20 words.')
 const frequency=new Map()
 const docs=lines.map(row=>{
  const tokens=words(row[2]),counts=new Map()
  for(const t of tokens)if(terms.has(t))counts.set(t,(counts.get(t)||0)+1)
  for(const t of counts.keys())frequency.set(t,(frequency.get(t)||0)+1)
  return {row,counts,n:tokens.length}
 })
 const avg=docs.reduce((sum,x)=>sum+x.n,0)/docs.length
 return docs.filter(x=>x.counts.size).map(({row,counts,n})=>{
  let score=0
  for(const [term,f] of counts){
   const idf=Math.log((docs.length+1)/(frequency.get(term)+.5))
   score+=idf*f*2.2/(f+1.2*(.25+.75*n/avg))
  }
  return [...row,Number(score.toFixed(4))]
 }).sort((a,b)=>b[3]-a[3])
}

export function classify(text,weights){
 const words=(text.toLowerCase().match(/[a-z]+/g)||[]).filter(w=>Object.hasOwn(weights,w))
 const score=words.reduce((sum,w)=>sum+weights[w],0)
 return [text,!words.length||Math.abs(score)<.3?'Review':score>0?'Positive':'Negative',score.toFixed(2),
 [...new Set(words)].sort((a,b)=>Math.abs(weights[b])-Math.abs(weights[a])).slice(0,4).join(', ')]
}

export function trace(numbers){
 const a=[...numbers],steps=[]
 let comparisons=0,shifts=0
 function record(prefix,active,message){steps.push({a:[...a],prefix,active,message,comparisons,shifts})}
 record(1,-1,'The first value forms the sorted prefix.')
 for(let i=1;i<a.length;i++){
  let j=i
  while(j>0){
   comparisons++
   record(i,j,'Compare '+a[j]+' with '+a[j-1]+'.')
   if(a[j]>=a[j-1])break
   ;[a[j],a[j-1]]=[a[j-1],a[j]]
   shifts++;j--
  }
  record(i+1,-1,'Inserted at position '+(j+1)+'.')
 }
 return steps
}
