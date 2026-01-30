
import { ConfigClientService_InProcess } from 'src/infra/messaging/BullMq/config.bullMQ.service';
import {} from '@modules/users/infraAdapter/mappers/mapper.inProcess.envent'
import { ConsumerService_InProcess } from 'src/infra/messaging/BullMq/consumer.service';
import { ProducerService_InProcess } from 'src/infra/messaging/BullMq/producer.service';
import { Injectable } from '@nestjs/common';
import { EventOrchestratorPort } from '@modules/users/application/ports/orchestrator.event.port';
import { Queue } from 'bullmq';





@Injectable()

export class EventsInProcessOrquestre implements EventOrchestratorPort{
   
    constructor(
        private readonly clientConfig : ConfigClientService_InProcess,
        private readonly producer:ProducerService_InProcess
    ){}

    NewQueue(filaName ){
        this.clientConfig.filaCreate(filaName)
        console.log(filaName)
    }
    

    NewCosumer<T,R>(filaName:string, func:()=>Promise<R>){
       const consumer = new ConsumerService_InProcess<T,R>(this.clientConfig)
       console.log(consumer)
       consumer.createWorker(filaName, func)
    }

   async Publisher (data:any,queueName:string, nameEvent:string) {

        if(this.clientConfig.getFila(queueName)!==undefined){
          await this.producer.post(data, queueName, nameEvent)
          console.log('dcfvgbh')
          console.log('1')
          return
        }
       await this.NewQueue(queueName)
       await this.producer.post(data, queueName, nameEvent )
         console.log('2')
        return
    }
}





