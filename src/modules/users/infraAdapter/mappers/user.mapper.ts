
// infrastructure/mappers/user.mapper.ts
import { User } from '@modules/users/domain/entities/users.entity';
import { UserId } from '@modules/users/domain/value-objects/user-id.vo';
import {User as PrismaUser, Prisma} from '@prisma/client';


export class UserMapper {


  // Prisma → Domain
  static toDomain(raw: PrismaUser): User | null {


   if (!raw.phoneNumber || !raw.updatedAt || !raw.password || !raw.name) {
      return null;
    }


    return User.restore({
       id: raw.id,
       userName:raw.userName,
       email: raw.email,
       name: raw.name,
       phoneNumber: raw.phoneNumber,
       password: raw.password,
       status: raw.status,
       createdAt: raw.createdAt,
       updatedAt: raw.updatedAt  ?? undefined,
    });
  }





  // Domain → Prisma
  static toPersistence(user: User): Prisma.UserCreateInput {
    return {   
      id: user.id.value,
      email: user.email.value,
      userName: user.userName.value,
      name:user.name.toString(),
      phoneNumber: user.phoneNumber.value,
      password: user.password.value,
      status: user.status.value,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt ?? undefined,
    };
  }

  static toPersistenceId(id: UserId): string {
    return id.value;
  }
}
