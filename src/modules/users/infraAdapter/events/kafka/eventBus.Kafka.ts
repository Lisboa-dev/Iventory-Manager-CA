// infrastructure/messaging/kafka-event-bus.ts
/*import { Injectable } from '@nestjs/common'
import { EventBus } from '@modules/users/application/ports/Bus.event.port'
import { KafkaService } from '@infra/messaging/kafka/kafka.service'

@Injectable()
export class KafkaEventBus implements EventBus {
  constructor(private readonly kafka: KafkaService) {}
  
  async publish(event: unknown): Promise<void> {
    await this.kafka.send('user.created', event)
  }
}
*/