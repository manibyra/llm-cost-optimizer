import {describe,it,expect} from 'vitest';import {calculateLine,calculateReport} from '../lib/cost-engine';import type {Workload} from '../lib/types';
const base:Workload={id:'1',name:'Tickets',provider:'OpenAI',modelId:'gpt-6.3-astra',requests:100000,inputTokens:1000,outputTokens:200,task:'classification',quality:'cheapest',repeatedPrefix:.5,batchShare:.4};
describe('deterministic cost engine',()=>{
 it('calculates current token cost per million',()=>{const r=calculateLine({...base,repeatedPrefix:0,batchShare:0,quality:'frontier'});expect(r.currentCost).toBeCloseTo(1600);});
 it('recommends only models meeting the selected quality tier',()=>{const r=calculateLine(base);expect(r.recommended.tier).toBe('economy');});
 it('applies caching only to the repeated input prefix',()=>{const a=calculateLine({...base,repeatedPrefix:0,batchShare:0});const b=calculateLine({...base,repeatedPrefix:.5,batchShare:0});expect(b.cacheSaving).toBeGreaterThan(a.cacheSaving);});
 it('applies batch discount only to the eligible share',()=>{const batchWorkload={...base,task:'chat' as const,quality:'frontier' as const};const a=calculateLine({...batchWorkload,batchShare:0});const b=calculateLine({...batchWorkload,batchShare:.5});expect(b.batchSaving).toBeGreaterThan(a.batchSaving);});
 it('does not double-count levers: each subsequent lever uses the remaining balance',()=>{const r=calculateLine(base);const total=r.recommendedCost-r.cacheSaving-r.batchSaving-r.routingSaving-r.commitSaving;expect(r.optimizedCost).toBeCloseTo(Math.max(0,total),8);expect(r.optimizedCost).toBeGreaterThanOrEqual(0);});
 it('does not claim negative savings',()=>{const r=calculateLine({...base,modelId:'gpt-6-luna',quality:'frontier'});expect(r.savings).toBeGreaterThanOrEqual(0);});
 it('calculates monthly and annual report totals',()=>{const r=calculateReport([base],'report-1');expect(r.totals.annualSavings).toBeCloseTo(r.totals.monthlySavings*12);});
 it('keeps current spend at zero for zero requests',()=>{const r=calculateLine({...base,requests:0});expect(r.currentCost).toBe(0);});
});
