import {ConfigClientService_InProcess} from 'src/infra/messaging/BullMq/config.bullMQ.service'
import {ConsumerService_InProcess} from 'src/infra/messaging/BullMq/consumer.service'
import {ProducerService_InProcess} from 'src/infra/messaging/BullMq/producer.service'
import { EventsInProcessOrquestre } from '@common/messaging/inplement.inPorcess.event'

const client = new ConfigClientService_InProcess



const producer = new ProducerService_InProcess(client)

const orquestrador  = new EventsInProcessOrquestre(client, producer)



 orquestrador.Publisher({test:'test'}, 'xcfgvyh', 'fcgvhb')



