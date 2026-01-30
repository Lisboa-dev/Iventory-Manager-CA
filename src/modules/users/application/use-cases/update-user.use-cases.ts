import {Email, UserId, Password, PhoneNumber} from  '@modules/users/domain/value-objects/allClasses.vo'
import { UserRepositoryPort } from '../ports/users.repository.port';
import {User} from '@modules/users/domain/entities/users.entity'


export class UpdateUser_UseCase{
   constructor (private readonly userRepository:UserRepositoryPort){}

   async execute(props:{
    id:string,
    name:string,
    email:string,
    phoneNumber:string,
   }){
      
   }
}