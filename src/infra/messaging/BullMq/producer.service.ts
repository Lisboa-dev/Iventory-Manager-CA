

// queue/email.producer.ts
import { Injectable } from '@nestjs/common';
import {Queue, JobsOptions} from 'bullmq'
import {ConfigClientService_InProcess} from './config.bullMQ.service'


@Injectable()
export class ProducerService_InProcess {
  constructor(public readonly config: ConfigClientService_InProcess) {}

  async post(
    data: any,
    queueName: string,
    nameEvent: string,
    tenantId?: string, // Adicionado suporte a tenant
    options?: JobsOptions
  ) {
    let fila = this.config.getFila(queueName, tenantId);
    
    // Se a fila não existir, cria automaticamente
    if (!fila) {
      fila = this.config.filaCreate(queueName, tenantId);
    }
    
    if (typeof fila === 'undefined' || fila === undefined || fila === null) {
      throw new Error('Error: a fila não existe e não pôde ser criada');
    }
    
    const post = await fila.add(nameEvent, data, options);

    if(post){this.config.onModuleDestroy()}
  }
}