const assert=require('node:assert/strict');
const {evidence,transformCSV,twoSum,imports}=require('./lab.js');
assert.equal(evidence("Refund within 30 days.\nPassword policy.","refund")[0].i,1);
assert.deepEqual(evidence("Refund within 30 days.","bananas"),[]);
const r=transformCSV("order_id,product,amount\n1,Keyboard,8.5\n1,Keyboard,8.5\n2,Mouse,-1\n3,Mouse,3.25");
assert.equal(r.accepted,2);assert.equal(r.rejected,2);assert.equal(r.revenue,1175);
assert.throws(()=>transformCSV("bad header\n1,2,3"));
assert.deepEqual(twoSum([2,7,11,15],9).indices,[0,1]);
assert.deepEqual(twoSum([3,3],6).indices,[0,1]);assert.equal(twoSum([1,2],5).indices,null);
assert.deepEqual(imports("import os\nfrom pathlib import Path\nimport React from 'react';\nconst x=require('fs')"),["os","pathlib","react","fs"]);
console.log("8 assertions passed: evidence, ETL validation, two sum, import inventory");

const html = require("node:fs").readFileSync("index.html", "utf8");
const cards = [...html.matchAll(/<article class="project"[^>]*>[\s\S]*?<\/article>/g)].map(m=>m[0]);
const repoLinks = new Set();
const statusDoc = require("node:fs").readFileSync("docs/DEPLOYMENT_STATUS.md","utf8");
assert.ok(cards.length > 0);
for (const card of cards) {
  const source = card.match(/href="(https:\/\/github.com\/HasnainChavhan\/[^"]+)"/)?.[1];
  assert.ok(source && !repoLinks.has(source), "Missing or duplicate repository");
  repoLinks.add(source);
  assert.ok(statusDoc.includes("("+source+")"), source);
  if (card.includes('data-live="true"')) {
    const url = card.match(/class="demo-link" href="([^"]+)"/)?.[1];
    assert.ok(url && !url.startsWith("lab.html"));
    assert.ok(statusDoc.includes(new URL(url,"https://hasnainchavhan.github.io/").href),url);
  }
}
const amounts = [...html.matchAll(/<b>([+−])\$([\d.]+)<\/b>/g)].map(m=>(m[1]==="+"?1:-1)*Number(m[2].replace(".","")));
assert.equal(amounts.length,5);
assert.equal(amounts.reduce((a,b)=>a+b,0),5288);
console.log("Directory, deployment links and sample settlement verified");
