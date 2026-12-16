import {createClient} from '@supabase/supabase-js';
const hits=new Map<string,{count:number;reset:number}>();let dailySpend=0;let spendDay=new Date().toISOString().slice(0,10);
function db(){const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;return url&&key?createClient(url,key,{auth:{persistSession:false}}):null;}
export async function rateLimit(key:string,limit=12,windowMs=60_000){const client=db();if(client){const {data,error}=await client.rpc('meterline_rate_limit',{p_key:key,p_limit:limit,p_window_seconds:Math.ceil(windowMs/1000)});if(error)throw new Error(`Rate-limit service unavailable: ${error.message}`);if(typeof data==='boolean')return data;}
 const now=Date.now(),item=hits.get(key);if(!item||item.reset<now){hits.set(key,{count:1,reset:now+windowMs});return true;}if(item.count>=limit)return false;item.count++;return true;}
export async function reserveAiBudget(estimatedUsd:number){const client=db();if(client){const {data,error}=await client.rpc('meterline_reserve_ai_budget',{p_amount:estimatedUsd,p_daily_cap:Number(process.env.DAILY_LLM_BUDGET_USD??5)});if(error)throw new Error(`AI budget service unavailable: ${error.message}`);if(typeof data==='boolean')return data;}
 const today=new Date().toISOString().slice(0,10);if(today!==spendDay){spendDay=today;dailySpend=0;}const cap=Number(process.env.DAILY_LLM_BUDGET_USD??5);if(dailySpend+estimatedUsd>cap)return false;dailySpend+=estimatedUsd;return true;}
export function clientIp(req:Request){return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()??'unknown';}
