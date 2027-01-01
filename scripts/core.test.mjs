import assert from 'node:assert/strict'
import test from 'node:test'
import fs from 'node:fs'
import {csv,cents,reconcile,evaluate,rank,trace,classify} from '../tools/core.js'
import catalog from '../tools/catalog.js'

test('all workspaces have a direct link and documented scope',()=>{
 const page=fs.readFileSync('index.html','utf8')
 const docs=fs.readFileSync('docs/DEPLOYMENT_STATUS.md','utf8')
 for(const id of Object.keys(catalog)){
  assert.ok(page.includes('tools/?app='+id+'#overview"'))
  for(const page of ['overview','guide','report','workspace'])assert.ok(docs.includes('tools/?app='+id+'#'+page+')'))
 }
})
test('quoted delimiters, escaped quotes, BOM, line endings',()=>{
 assert.deepEqual(csv('\ufeffb,a\r\n"say ""hi""","one,\ntwo"',['a','b']),[['one,\ntwo','say "hi"']])
 for(const s of ['a,a\n1,2','a\n"abc','a\n1,2','a\n"a"b'])assert.throws(()=>csv(s,['a']))
})
test('exact decimal arithmetic and malformed input',()=>{
 assert.equal(cents('-0.07'),-7)
 for(const s of ['-','2e2','1.003','NaN','9999999999'])assert.throws(()=>cents(s))
})
test('currency isolation and duplicate groups with equal totals',()=>{
 const h='reference,currency,amount\n'
 const rows=reconcile(h+'a,INR,0.1\na,INR,0.2\nb,USD,0',h+'a,INR,0.30\nb,EUR,0')
 assert.deepEqual(rows.map(r=>r[5]),['Duplicate','Missing payout','Missing ledger'])
 assert.equal(rows[0][4],'0.00')
})
test('positive threshold includes ties',()=>{
 const {matrix}=evaluate('label,probability\n1,0.5\n0,.49')
 assert.deepEqual(matrix[50],[1,0,0,1])
 assert.deepEqual(matrix[51],[1,0,1,0])
})
test('ranking preserves Unicode text and citations',()=>{
 assert.deepEqual(rank([['file',2,'मराठी भाषा'],['file',3,'other']],'मराठी')[0].slice(0,3),['file',2,'मराठी भाषा'])
})
test('unknown vocabulary goes to manual review',()=>{
 assert.equal(classify('constructor',{})[1],'Review')
})
test('sort trace handles negatives and ties',()=>{
 const last=trace([0,3,-1,3]).at(-1)
 assert.deepEqual(last.a,[-1,0,3,3])
 assert.equal(last.shifts,2)
})
