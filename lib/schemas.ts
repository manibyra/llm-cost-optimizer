import {z} from 'zod';
export const WorkloadSchema=z.object({id:z.string().optional(),name:z.string().min(1).max(80),provider:z.string(),modelId:z.string(),requests:z.number().int().min(0).max(1_000_000_000),inputTokens:z.number().int().min(0).max(10_000_000),outputTokens:z.number().int().min(0).max(10_000_000),task:z.enum(['chat','classification','summarisation','code','rag','agentic']),quality:z.enum(['frontier','good','cheapest']),repeatedPrefix:z.number().min(0).max(1),batchShare:z.number().min(0).max(1)});
export const IntakeSchema=z.object({workloads:z.array(WorkloadSchema).min(1).max(10)});

export const WorkloadsSchema=z.array(WorkloadSchema).min(1).max(10);
