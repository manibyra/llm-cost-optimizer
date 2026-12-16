import {describe,it,expect} from 'vitest';import {IntakeSchema,WorkloadSchema} from '../lib/schemas';
const good={name:'Support bot',provider:'OpenAI',modelId:'gpt-6.2-sol',requests:40000,inputTokens:1000,outputTokens:300,task:'chat',quality:'good',repeatedPrefix:.4,batchShare:.2};
describe('AI intake schema validation',()=>{
 it('accepts a valid structured workload',()=>{expect(WorkloadSchema.safeParse(good).success).toBe(true);});
 it('rejects invalid task labels',()=>{expect(WorkloadSchema.safeParse({...good,task:'whatever'}).success).toBe(false);});
 it('rejects ratios outside 0..1',()=>{expect(WorkloadSchema.safeParse({...good,repeatedPrefix:1.4}).success).toBe(false);});
 it('rejects negative request volume',()=>{expect(WorkloadSchema.safeParse({...good,requests:-1}).success).toBe(false);});
 it('rejects empty workload arrays',()=>{expect(IntakeSchema.safeParse({workloads:[]}).success).toBe(false);});
});
