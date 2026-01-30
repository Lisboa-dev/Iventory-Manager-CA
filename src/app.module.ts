import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from '@modules/users/infraAdapter/users.module';
import { PrismaModule } from 'src/infra/database/prisma/prisma.module';
import { RedisClient } from 'src/infra/database/redis/config.redis.service';
import {EventBullMQModule} from 'src/infra/messaging/BullMq/event.inProcess.module'
//import { KafkaModule } from '@infra/messaging/kafka/kafka.module';


@Module({
  imports: [ 
    UsersModule,
    PrismaModule,
    RedisClient,
    EventBullMQModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
