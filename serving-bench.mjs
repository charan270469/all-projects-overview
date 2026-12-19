/** Run from DailyEz root: node <file> tts 30 OR node <file> rules 1000.
 * Separate Node process, no HTTP or DB. tts may download pretrained weights.
 */
import {resolve} from "node:path";
import {pathToFileURL} from "node:url";
import {performance} from "node:perf_hooks";
const [mode,count] = process.argv.slice(2);
const n=Number(count);
if(!["tts","rules"].includes(mode)||!Number.isSafeInteger(n)||n<1)throw Error("Specify tts or rules and a positive iteration count");
const rss=()=>process.memoryUsage.rss()/1048576;
const startMiB=rss();
const src=mode==="tts"?"server/ttsKokoro.js":"server/agents/matchSourceIntent.js";
const api=await import(pathToFileURL(resolve(src)).href);
const predict= mode==="tts" ? async()=>{
 const {wav}=await api.synthesizeKokoro("Hello from DailyEz.");
 if(wav.subarray(0,4).toString()!=="RIFF")throw Error("Expected WAV");
}:async()=>{
 const r=api.matchSourceSignal({from:"Example Labs <team@examplelabs.com>"},{isSenderIntent:true,entityName:"Example Labs"});
 if(!r.matched)throw Error("Unexpected fixture verdict");
};
async function one(){
 const begin=performance.now();
 await predict();
 return performance.now()-begin;
}
const firstMs=await one();
const warmStartMiB=rss();
const times=new Float64Array(n);
const begin=performance.now();
for(let i=0;i<n;i++)times[i]=await one();
const seconds=(performance.now()-begin)/1000;
const endMiB=rss();
const peakMiB=process.resourceUsage().maxRSS/1024;
times.sort();
const quantile=p=>times[Math.ceil(n*p)-1];
console.log(JSON.stringify({mode,src,node:process.version,platform:process.platform,n,firstMs,
 p50Ms:quantile(.5),p95Ms:quantile(.95),serialCallsPerSec:n/seconds,startMiB,warmStartMiB,endMiB,
 processLifetimePeakRssMiB:peakMiB||"NOT FOUND"},null,2));
