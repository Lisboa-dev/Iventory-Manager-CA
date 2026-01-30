
import { UserRepositoryPort } from '../ports/users.repository.port';
import { UserId } from '../../domain/value-objects/user-id.vo';
import {User} from '../../domain/entities/users.entity'
import { EventOrchestratorPort } from '../ports/orchestrator.event.port';

export class DeleteUser_UseCase{
    constructor(private readonly userRepository: UserRepositoryPort, private readonly eventOrchestrator: EventOrchestratorPort) {}

    async execute(id:string):Promise<User|undefined>{
       const userId= UserId.restore(id) 
       let user

       try{ 
          user = await this.userRepository.findById(userId)
          user = user.delete()
          if(user){
           await this.userRepository.destroy(userId);
          }
       }catch(e){
          throw new Error(e)
       }
       
 try {
    const events = user.pullEvents();
        
    
    for (const event of events) {
        
        this.eventOrchestrator.Publisher(
            event.data,
            event.fila,
            event.event,
        )}
       return user
    }catch(e){

    }
       
    
}}