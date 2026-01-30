import { PrismaService } from 'src/infra/database/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import {UserMapper} from '../mappers/user.mapper'
import {UserRepositoryPort} from '@modules/users/application/ports/users.repository.port'
import {User} from '@modules/users/domain/entities/users.entity'
import { UserId } from '@modules/users/domain/value-objects/user-id.vo';
import { Email } from '@modules/users/domain/value-objects/user-email.vo';
import {UniqueConstraintError} from '@modules/users/domain/errors/uniqueCostraint.error'
import {Prisma} from '@prisma/client'



// infrastructure/persistence/users-prisma.repository.ts
@Injectable()
export class PrismaUserRepository implements UserRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}


  async findAll(): Promise<(User | null)[]>{
    
    const data = await this.prisma.user.findMany();
    if(data !== undefined && data !== null){
     return data.map(UserMapper.toDomain);
    }
    return (User[0])
  }

  



  async findById(id: UserId): Promise<User | null> {
    const idPersistence = UserMapper.toPersistenceId(id)
    
    const record = await this.prisma.user.findUnique({
      where: { id: idPersistence },
    });

    return record ? UserMapper.toDomain(record) : null;
  }






  async save(user: User): Promise<void> {
    try {
      await this.prisma.user.create({
        data: UserMapper.toPersistence(user),
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        const field = (error?.meta as any)?.driverAdapterError?.cause?.constraint?.fields?.[0] ?? 'campo';
        throw new UniqueConstraintError(field);
      }

      throw error; // erro inesperado
    }
  }



  async destroy(id: UserId){
   
    const idPersistence = UserMapper.toPersistenceId(id)
    const response = await this.prisma.user.delete({
        where:{ id: idPersistence},
    })
   
   // return response
  }


  async update(user: User): Promise<void> {
    await this.prisma.user.update({
        where: { id: user.id.value },
        data: UserMapper.toPersistence(user),
    });

}

async loginForEmail(email: Email): Promise<User | void> {
  await this.prisma.user.findFirst({where:{email:email.value}})
}

async loginForName(name: string): Promise<User | void> {
  await this.prisma.user.findFirst({where:{userName:name}})
}


}
