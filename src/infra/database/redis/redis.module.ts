import { Module } from '@nestjs/common';
import {RedisClient} from './config.redis.service'
@Module({
    imports:[],
    exports:[RedisClient],
    providers:[RedisClient],
})
export class RedisModule{}