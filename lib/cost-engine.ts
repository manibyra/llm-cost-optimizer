import {MODELS,getModel,tierRank} from './models'; import type {LineResult,Workload,Report,Model} from './types';
const per=(tokens:number,price:number)=>tokens*price/1_000_000;
export function calculateLine(w:Workload):LineResult{
 const current=getModel(w.modelId); const requests=Math.max(0,w.requests); const input=requests*Math.max(0,w.inputTokens); const output=requests*Math.max(0,w.outputTokens);
 const currentCost=per(input,current.input)+per(output,current.output);
 const minTier=w.quality==='frontier'?2:w.quality==='good'?1:0; const options=MODELS.filter(m=>m.tasks.includes(w.task)&&tierRank[m.tier]>=minTier).sort((a,b)=>(per(input,a.input)+per(output,a.output))-(per(input,b.input)+per(output,b.output))).slice(0,3); const recommended=options[0]??current;
 const recommendedCost=per(input,recommended.input)+per(output,recommended.output);
 // Sequential levers: downgrade first; then cache only the repeated prefix on the selected model;
 // then batch only the still-unoptimized eligible share; then route 30% of easy traffic; commit discount last.
 const baseAfterDowngrade=recommendedCost;
 const cacheRate=recommended.cachedInput??recommended.input;
 const cacheSaving=per(input*w.repeatedPrefix,Math.max(0,recommended.input-cacheRate));
 const afterCache=Math.max(0,baseAfterDowngrade-cacheSaving);
 const batchSaving=recommended.batchDiscount?afterCache*w.batchShare*recommended.batchDiscount:0;
 const afterBatch=Math.max(0,afterCache-batchSaving);
 const routingSaving=w.task==='classification'||w.task==='summarisation'?afterBatch*.3*.25:0;
 const afterRouting=Math.max(0,afterBatch-routingSaving);
 const commitSaving=afterRouting*.2;
 const optimizedCost=Math.max(0,afterRouting-commitSaving);
 const savings=Math.max(0,currentCost-optimizedCost);
 const reason=recommended.id===current.id?'This is already the lowest-priced model in the selected quality tier.':`${recommended.name} is the lowest-priced candidate in the selected quality tier for ${w.task}.`;
 return {workload:w,currentCost,recommended,recommendedCost,cacheSaving,batchSaving,routingSaving,commitSaving,optimizedCost,savings,options,reason};
}
export function calculateReport(workloads:Workload[],id:string):Report{
 const results=workloads.map(calculateLine);const current=results.reduce((s,r)=>s+r.currentCost,0);const optimized=results.reduce((s,r)=>s+r.optimizedCost,0);
 return {id,createdAt:new Date().toISOString(),workloads,results,totals:{current,optimized,monthlySavings:Math.max(0,current-optimized),annualSavings:Math.max(0,current-optimized)*12}};
}
export function estimateModelCost(model:Model,input:number,output:number){return per(input,model.input)+per(output,model.output)}
