import {createConnection,createServer} from 'node:net';
import {performance} from 'node:perf_hooks';
import {pathToFileURL} from 'node:url';
export function probe(port,service='Loopback'){
 if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid port');
 return new Promise(resolve=>{const start=performance.now();const socket=createConnection({host:'127.0.0.1',port});let done=false;const finish=ok=>{if(done)return;done=true;socket.destroy();resolve({service,ok,ms:ok?Math.round((performance.now()-start)*100)/100:null})};socket.setTimeout(1000);socket.once('connect',()=>finish(true));socket.once('error',()=>finish(false));socket.once('timeout',()=>finish(false))});
}
export async function selfLab(){const server=createServer(s=>s.end());await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});const port=server.address().port;const up=await probe(port);await new Promise(r=>server.close(r));const down=await probe(port);return {samples:[up,down]}}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){try{const args=process.argv.slice(2);let evidence;if(args[0]==='--self-test')evidence=await selfLab();else{let port=Number(args[0]),count=Number(args[1]||5);if(!Number.isInteger(count)||count<1||count>100)throw Error('Count 1–100');evidence={samples:[]};for(let i=0;i<count;i++)evidence.samples.push(await probe(port))}console.log(JSON.stringify(evidence,null,2))}catch(e){console.error(e.message);process.exitCode=2}}
