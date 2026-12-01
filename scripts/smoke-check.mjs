import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=process.cwd();
const read=(p)=>fs.readFileSync(path.join(root,p),'utf8');
const exists=(p)=>fs.existsSync(path.join(root,p));

const index=read('index.html');
const refRe=/appx\d+\.js/g;
const queue=[...new Set(index.match(refRe)||[])];
const seen=new Set();

while(queue.length){
  const file=queue.shift();
  if(seen.has(file))continue;
  if(!exists(file))throw new Error(`Missing referenced module: ${file}`);
  seen.add(file);
  const code=read(file);
  new vm.Script(code,{filename:file});
  for(const ref of new Set(code.match(refRe)||[])){
    if(!seen.has(ref))queue.push(ref);
  }
}

const direct=[...index.matchAll(/<script\s+src="(appx\d+\.js)(?:\?[^"]*)?"/g)].map(m=>m[1]);
const dupes=direct.filter((x,i,a)=>a.indexOf(x)!==i);
if(dupes.length)throw new Error(`Duplicate direct script tags: ${[...new Set(dupes)].join(', ')}`);

const critical={
  'appx59.js':['data-firm-id'],
  'appx38.js':['firmForCard(card,i)','firmCompletionColorsStyleV168'],
  'appx65.js':["is('archived_at',null)",'data-ops-archive-old'],
  'appx78.js':['data-att-month-lock-v236','attendance_lock_month','attendance_unlock_month'],
  'appx93.js':['Hak Tanımsız','Önce bu personelin yıllık izin hakkını tanımlamalısın.']
};
for(const [file,markers] of Object.entries(critical)){
  const code=read(file);
  for(const marker of markers){
    if(!code.includes(marker))throw new Error(`${file} missing critical marker: ${marker}`);
  }
}

console.log(`Smoke check OK: ${seen.size} reachable app modules parsed; ${direct.length} direct modules verified.`);
