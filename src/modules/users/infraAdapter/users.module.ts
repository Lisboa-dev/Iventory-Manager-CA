import {Module} from '@nestjs/common'
import {UsersController} from './controllers/users.controller'
import { CreateUser_UseCase, DeleteUser_UseCase, UpdateUser_UseCase, GetUser_UseCase} from '../application/use-cases/allUseCases'
import { PrismaUserRepository } from './persistence/users-prisma.repository'
import {ConfigClientService_InProcess} from 'src/infra/messaging/BullMq/config.bullMQ.service'
import {ConsumerService_InProcess} from 'src/infra/messaging/BullMq/consumer.service'
import {ProducerService_InProcess} from 'src/infra/messaging/BullMq/producer.service'
import { EventBullMQModule } from 'src/infra/messaging/BullMq/event.inProcess.module'
import { userUseCaseProviders, USER_REPOSITORY, EVENT_ORCHESTRATOR} from './providers/createUser.provider'
import { EventsInProcessOrquestre } from '@common/messaging/inplement.inPorcess.event'





@Module({
  imports: [EventBullMQModule],
  controllers: [UsersController],
  providers: [
    ...userUseCaseProviders,
    {
      provide: USER_REPOSITORY,
      useClass: PrismaUserRepository,
    },
    {
      provide: EVENT_ORCHESTRATOR,
      useClass: EventsInProcessOrquestre,
    },
    ConsumerService_InProcess,
    ProducerService_InProcess,
    ConfigClientService_InProcess,
  ],
})
export class UsersModule {}
