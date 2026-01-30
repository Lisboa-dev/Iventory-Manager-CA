
import {} from '@nestjs/bullmq'
import {ConfigClientService_InProcess} from './config.bullMQ.service'
import { Injectable, OnModuleDestroy} from '@nestjs/common';
import { Worker, Job } from 'bullmq';

@Injectable()
export class ConsumerService_InProcess<T, R> implements OnModuleDestroy {
  private workers: Map<string, Worker<T, R>> = new Map();

  constructor(private readonly client: ConfigClientService_InProcess) {}

  createWorker(
    fila: string,
    func: (job: Job<T>) => Promise<R>,
    tenantId?: string
  ) {
    const prefix = tenantId ? `tenant:${tenantId}` : 'default';
    const fullName = `${prefix}:${fila}`;

    if (this.workers.has(fullName)) {
      throw new Error(`Worker para a fila ${fullName} já existe.`);
    }

    const worker = new Worker<T, R>(fullName, func, {
      connection: this.client.connection,
      prefix: `{${prefix}}`,
    });

    this.workers.set(fullName, worker);
    
    // Log de erro básico
    worker.on('failed', (job, err) => {
      console.error(`Job ${job?.id} na fila ${fullName} falhou: ${err.message}`);
    });
  }

  async onModuleDestroy() {
    for (const worker of this.workers.values()) {
      await worker.close();
    }
    this.workers.clear();
  }
}