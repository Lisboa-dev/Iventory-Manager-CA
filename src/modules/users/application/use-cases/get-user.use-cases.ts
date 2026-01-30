import { UserRepositoryPort } from '../ports/users.repository.port';
import { UserId } from '../../domain/value-objects/user-id.vo';


export class GetUser_UseCase{
    constructor(private readonly userRepository: UserRepositoryPort) {}

    async execute(id:string){
      
      const userId = UserId.restore(id)
      return await this.userRepository.findById(userId)
    }

    async executeAll(){
      return await this.userRepository.findAll()
    }
}