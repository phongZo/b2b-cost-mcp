#!/usr/bin/env node
// Node 22+. Discovers one paid MCP tool, or runs it with explicitly supplied JSON.
import {readFile} from 'node:fs/promises';
const names={llm:'live-llm-cloud-pricing-mcp',payments:'b2b-payment-fee-intelligence',tax:'us-llc-tax-mcp',ecommerce:'ecommerce-seller-margin-mcp'};
const [key,option,input]=process.argv.slice(2);
if(!Object.hasOwn(names,key) || (option && (option!=='--run' || !input))) {
  console.error('Usage: node bin/cli.mjs llm|payments|tax|ecommerce [--run JSON]');
  process.exit(2);
}
const cfg=JSON.parse(await readFile(new URL('../servers/'+names[key]+'.json',import.meta.url)));
const endpoint=cfg.remotes[0].url;
if(endpoint !== 'https://requisite-epaulet--'+names[key]+'.apify.actor/mcp') throw Error('Unexpected endpoint');
const token=process.env.APIFY_TOKEN;
if (!token) throw Error('Set APIFY_TOKEN locally. Your Apify account pays for usage.');
const args=option?JSON.parse(input):null;
if(option && (!args || typeof args!=='object'||Array.isArray(args))) throw Error('Supply a JSON object');
let next=0;
async function call(method,params={},notification=false) {
  const body={jsonrpc:'2.0',method,params};
  if (!notification) body.id=++next;
  const res=await fetch(endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(60000),
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json',Accept:'application/json, text/event-stream','MCP-Protocol-Version':'2025-03-26'},
    body:JSON.stringify(body)});
  if(!res.ok)throw Error('Apify HTTP '+res.status+' during '+method);
  if(notification)return;
  const data=await res.json();
  if(data.id!==next||data.error||data.result?.isError)throw Error('MCP failed during '+method);
  return data.result;
}
await call('initialize',{protocolVersion:'2025-03-26',capabilities:{},clientInfo:{name:'b2b-cost-mcp',version:'1.0.4'}});
await call('notifications/initialized',{},true);
const {tools}=await call('tools/list');
if(tools.length!==1)throw Error('Expected one tool');
if (!option) console.log(JSON.stringify(tools,null,2));
else {
  const result=await call('tools/call',{name:tools[0].name,arguments:args});
  console.log(result.content[0].text);
}
