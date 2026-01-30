import {Email, UserId, Password, PhoneNumber} from  '@modules/users/domain/value-objects/allClasses.vo'
import {User} from '@modules/users/domain/entities/users.entity'




export interface UserRepositoryPort
{
  findAll(ElementUser?:{id?:'id', email?: 'email'}):Promise<(User | null)[]>
  findById(id:UserId, ElementUser?:{id?:'id', email?: 'email'}):Promise<User | null>
  save(user: User): Promise<void>
  destroy(id:UserId): Promise<void>
  update(user: User): Promise<User | void>
  loginForEmail(email:Email ):Promise<User|void>
  loginForName(name: string):Promise<User|void>
}