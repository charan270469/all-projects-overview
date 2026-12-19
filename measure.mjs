/* Run from repository root with installed dependencies. Node with registerHooks.
   triage sends synthetic data to Groq. hits performs local database reads only. */
import {registerHooks} from 'node:module'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {readFileSync} from 'node:fs'
const agent=name=>import(pathToFileURL(resolve('server/agents/'+name+'.js')).href)
const [mode,file]=process.argv.slice(2)
if(mode==='hits'){
 const {findEmail}=await agent('findEmail')
 const cases=JSON.parse(readFileSync(file,'utf8'))
 if(!cases.length)throw Error('No test cases')
 let hits=0
 for(const {query,from,subject} of cases){
  if(!query||!from||!subject)throw Error('Supply query, from and subject')
  const r=await findEmail(query)
  if(r.found&&r.message.from===from&&r.message.subject===subject)hits++
 }
 console.log({hits,queries:cases.length,hitAt1:hits/cases.length})
 process.exit(0)
}
if(mode!=='triage')throw Error('Use hits cases.json or triage [prices.json]')
const prices=file?JSON.parse(readFileSync(file,'utf8')):{}
const db=pathToFileURL(resolve('server/db.js')).href
registerHooks({load(url,ctx,next){
 if(url!==db)return next(url,ctx)
 return {shortCircuit:true,format:'module',source:
 'export function getCollection(){return {findOne:async q=>globalThis.block && q.domain.$in.includes("example.com")?{domain:"example.com"}:null}}'}
}})
const original=globalThis.fetch
let calls=0, usage=[], errors=0
globalThis.fetch=async(...args)=>{
 calls++
 const res=await original(...args)
 if(!res.ok)errors++
 else{
 const data=await res.clone().json()
 if(data.usage)usage.push({model:data.model,input:data.usage.prompt_tokens,output:data.usage.completion_tokens,total:data.usage.total_tokens})
 }
 return res
}
const {runClassificationPipeline,CLASSIFICATION_PREFILTER_PATH}=await agent('orchestrator')
const message={source:'gmail',from:'jobs@example.com',subject:'Software Engineer opening',content:'Apply today for our open Software Engineer position.'}
const signal={context:'Alert me to job openings'}
async function run(block){
 globalThis.block=block
 calls=0;usage=[];errors=0
 const t=performance.now()
 const r=await runClassificationPipeline(message,signal)
 const ms=performance.now()-t
 if((r.path===CLASSIFICATION_PREFILTER_PATH)!==block || errors || calls!==usage.length || (!block&&!calls))throw Error('Incomplete measurement. Check SDK fetch, credentials, budget and fixture.')
 console.log({block,path:r.path,ms,calls,usage})
 return {calls,usage}
}
const filtered=await run(true), baseline=await run(false)
let cost=0
for(const u of baseline.usage){
 const p=prices[u.model]
 if(!p||![p.input,p.output,u.input,u.output].every(Number.isFinite)){cost=NaN;break}
 cost+=(p.input*u.input+p.output*u.output)/1e6
}
console.log({callsSaved:baseline.calls-filtered.calls,baselineUSDPerThousand:Number.isFinite(cost)?cost*1000:'NOT FOUND'})
