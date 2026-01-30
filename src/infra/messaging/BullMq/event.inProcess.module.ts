import { Module } from '@nestjs/common';
import {ConsumerService_InProcess} from './consumer.service'
import {ProducerService_InProcess} from './producer.service'
import {ConfigClientService_InProcess} from './config.bullMQ.service'
import { RedisClient } from 'src/infra/database/redis/config.redis.service';



@Module({
  imports: [
    RedisClient
  ],
  controllers: [],
  providers: [
     RedisClient,
     ConsumerService_InProcess,
     ProducerService_InProcess,
     ConfigClientService_InProcess,
  ],
  exports:[
    ConsumerService_InProcess,
    ProducerService_InProcess,
    ConfigClientService_InProcess,
  ]
})
export class EventBullMQModule {}
