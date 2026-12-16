export type TaskType='chat'|'classification'|'summarisation'|'code'|'rag'|'agentic';
export type Quality='frontier'|'good'|'cheapest';
export type Workload={id:string;inferred?:boolean;name:string;provider:string;modelId:string;requests:number;inputTokens:number;outputTokens:number;task:TaskType;quality:Quality;repeatedPrefix:number;batchShare:number};
export type Model={id:string;name:string;provider:string;input:number;output:number;cachedInput?:number;batchDiscount?:number;tier:'frontier'|'balanced'|'economy';tasks:TaskType[];source:string;notes?:string};
export type LineResult={workload:Workload;currentCost:number;recommended:Model;recommendedCost:number;cacheSaving:number;batchSaving:number;routingSaving:number;commitSaving:number;optimizedCost:number;savings:number;options:Model[];reason:string};
export type Report={id:string;createdAt:string;workloads:Workload[];results:LineResult[];totals:{current:number;optimized:number;monthlySavings:number;annualSavings:number};email?:string;company?:string};
