
// infrastructure/mappers/user.mapper.ts
/*import { User } from '@modules/users/domain/entities/users.entity';
import { UserId } from '@modules/users/domain/value-objects/user-id.vo';
import { User as PrismaUser, Prisma } from '@prisma/client';

export class UserMapper {
  // Prisma → Domain
  static toDomain(raw: PrismaUser): User {
    return User.restore({
      id: raw.id,
      idade: raw.email,
    });
  }

  // Domain → Prisma
  static toPersistence(user: User): Prisma.UserCreateInput {
    return {   
      email: user.email,
      name: user.name, 
      profile: user.profile,
      password: user.password,
    };
  }
}
*/