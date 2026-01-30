import { Return } from "@prisma/client/runtime/client";

//criar

//Producer
//Consumer
//Config
//Queue

// application/ports/event-bus.ts
export interface EventOrchestratorPort
{
  NewQueue(data:{filaName, BCProducerName, context }):void
  NewCosumer<T,R>(filaName:string, func:()=>Promise<R>):void
  Publisher(data:{},queueName:string, nameEvent:string)
}
