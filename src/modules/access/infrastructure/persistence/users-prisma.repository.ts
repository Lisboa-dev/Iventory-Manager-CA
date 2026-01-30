/*import { PrismaService } from '@infra/database/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import {UserMapper} from '../mappers/user.mapper'
import {UserRepository} from '@modules/users/application/ports/users.repository'
import {User} from '@modules/users/domain/entities/users.entity'
import {UserId} from '@modules/users/domain/value-objects/user-id.vo'


// infrastructure/persistence/users-prisma.repository.ts
@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}


  async findAll(): Promise<User[]>{
 
    const data = await this.prisma.user.findMany();
    return data.map(UserMapper.toDomain);
  }

  



  async findById(id: UserId): Promise<User | null> {
    const record = await this.prisma.user.findUnique({
      where: { id: id },
    });

    return record ? UserMapper.toDomain(record) : null;
  }




  async save(user: User): Promise<void> {
    const data = UserMapper.toPersistence(user);

    await this.prisma.user.create({ data });
  }



  async destroy(id: UserId){
   

    const response = await this.prisma.user.delete({
        where:{id:id},
    })
   
   // return response
  }


  async update(user: User): Promise<void> {
    await this.prisma.user.update({
        where: { id: user.id },
        data: UserMapper.toPersistence(user),
    });
}



}
*/