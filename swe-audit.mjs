/** From a DailyEz checkout after npm ci: node <file> static | http | coverage */
import {createRequire} from 'node:module';
import {readFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
const req=createRequire(resolve('package.json'));
const mode=process.argv[2];
if(mode==='coverage'){
 const tests=['inboxPagination','matchedEvents','sourceIntent','orchestrator','verificationAgent','extractionAgent'].map(n=>'server/tests/'+n+'.test.js');
 const r=spawnSync(process.execPath,['--test','--experimental-test-coverage','--test-coverage-include=server/**/*.js','--test-coverage-exclude=**/*.test.js',...tests,'scripts/eval-triage.test.js'],{stdio:'inherit',env:{...process.env,GROQ_API_KEY:'offline-test-placeholder'}});
 process.exit(r.status??1);
}else if(mode==='http'){
 const app=req('express')();
 const api=await import(pathToFileURL(resolve('server/systemRoutes.js')).href);
 api.registerSystemRoutes(app);
 const server=app.listen(0,'127.0.0.1');
 await new Promise((ok,bad)=>server.once('listening',ok).once('error',bad));
 try {
 const url='http://127.0.0.1:'+server.address().port+'/api/system/groq-budget';
 const sample=async()=>{const start=performance.now(); const r=await fetch(url);if(r.status!==200)throw Error('HTTP '+r.status);await r.json();return performance.now()-start};
 for(let i=0;i<30;i++)await sample();
 const times=[],start=performance.now();
 await Promise.all(Array.from({length:5},async()=>{for(let i=0;i<200;i++)times.push(await sample())}));
 const seconds=(performance.now()-start)/1000;
 times.sort((a,b)=>a-b);
 console.log(JSON.stringify({route:'/api/system/groq-budget',node:process.version,platform:process.platform,concurrency:5,warmup:30,requests:times.length,seconds,rps:times.length/seconds,p50_ms:times[499],p95_ms:times[949]},null,2));
 }finally{server.close();server.closeAllConnections()}
}else if(mode==='static'){
 const ts=req('typescript'),K=ts.SyntaxKind,hot=[],modules={},files=[];
 function walk(dir){
 for(const x of readdirSync(dir,{withFileTypes:true})){
 const f=dir+'/'+x.name;
 if(x.isDirectory()){walk(f);continue}
 if(!/\.(js|ts|tsx|mjs|css)$/.test(f))continue;
 const s=readFileSync(f,'utf8'),lines=s.split(/\r?\n/);if(lines.at(-1)==='')lines.pop();
 const module=f.slice(0,f.lastIndexOf('/'));
 const rec=modules[module]??={files:0,physical:0,nonblank:0};
 rec.files++;rec.physical+=lines.length;rec.nonblank+=lines.filter(l=>l.trim()).length;
 files.push({file:f,physical:lines.length});
 if(f.endsWith('.css')||f.includes('/tests/')||f.endsWith('.test.js'))continue;
 const source=ts.createSourceFile(f,s,ts.ScriptTarget.Latest,true);
 function visit(n){
 if(ts.isFunctionLike(n)&&n.body){
 let complexity=1;
 function count(c){
 if(ts.isFunctionLike(c))return;
 if([K.IfStatement,K.ConditionalExpression,K.CaseClause,K.CatchClause,K.ForStatement,K.ForInStatement,K.ForOfStatement,K.WhileStatement,K.DoStatement].includes(c.kind)||
 (ts.isBinaryExpression(c)&&[K.AmpersandAmpersandToken,K.BarBarToken,K.QuestionQuestionToken].includes(c.operatorToken.kind)))complexity++;
 ts.forEachChild(c,count);
 }
 count(n.body);
 hot.push({file:f,line:source.getLineAndCharacterOfPosition(n.getStart()).line+1,name:n.name?.getText()??n.parent?.name?.getText()??'anonymous',complexity});
 }
 ts.forEachChild(n,visit);
 }
 visit(source);
 }}
 for(const f of ['src','server','scripts','lib'])walk(f);
 console.log(JSON.stringify({modules,hotspots:hot.sort((a,b)=>b.complexity-a.complexity).slice(0,30),files},null,2));
}else throw Error('Choose static, http or coverage');
