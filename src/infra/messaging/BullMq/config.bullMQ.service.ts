import { Injectable, OnModuleDestroy } from '@nestjs/common'
import * as bullmq from 'bullmq'
import {} from '@nestjs/bullmq'
import {Queue} from 'bullmq'


@Injectable()
export class ConfigClientService_InProcess implements OnModuleDestroy {
  private listFilas: Map<string, Queue> = new Map();

  public readonly connection: bullmq.ConnectionOptions = {
    host: 'localhost',
    port: 6379,
  };

  // Sugestão: Adicionar um prefixo global ou por tenant para evitar colisão no Redis
/*  private getPrefix(tenantId?: string): string {
    return tenantId ? `tenant:${tenantId}` : 'default';
  }*/

  get AllFilas() {
    return Array.from(this.listFilas.values());
  }

  getFila(name: string, tenantId?: string) {
    //const fullName = `${this.getPrefix(tenantId)}:${name}`;
    return this.listFilas.get(name);
  }
 
  filaCreate(filaName: string, tenantId?: string) {
    //const fullName = `${this.getPrefix(tenantId)}:${filaName}`;
    
    if (this.listFilas.has(filaName)) {
      return this.listFilas.get(filaName);
    }

    const fila = new Queue(filaName, {
      connection: this.connection,
      // O prefixo do BullMQ ajuda no isolamento físico no Redis
      //prefix: `{${this.getPrefix(tenantId)}}`, 
    });

    this.listFilas.set(filaName, fila);
    return fila;
  }

  async onModuleDestroy() {
    // Fechamento gracioso de todas as filas ao desligar o módulo
    for (const queue of this.listFilas.values()) {
      await queue.close();
    }
    this.listFilas.clear();
  }
}