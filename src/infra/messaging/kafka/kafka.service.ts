
// kafka/kafka.service.ts
import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common'
import { Kafka, Producer } from 'kafkajs'

@Injectable()
export class KafkaService implements OnModuleInit, OnModuleDestroy {
  private kafka = new Kafka({
    clientId: 'app',
    brokers: ['localhost:9092'],
  })

  private producer: Producer

  async onModuleInit() {
    this.producer = this.kafka.producer()
    await this.producer.connect()
  }

  async onModuleDestroy() {
    await this.producer.disconnect()
  }

  async send(topic: string, message: unknown) {
    await this.producer.send({
      topic,
      messages: [
        {
          value: JSON.stringify(message),
        },
      ],
    })
  }

  createConsumer(groupId: string) {
    return this.kafka.consumer({ groupId })
  }

  createProducer(groupId: string) {
    return this.kafka.producer()
  }

}
