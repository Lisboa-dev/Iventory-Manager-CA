
import {Controller, Get, Put, Delete, Post, Param, Query, Body, UseGuards, Req, Res, Headers, ConflictException, InternalServerErrorException, NotFoundException} from "@nestjs/common";
//import {JwtAuthGuard} from "@auth/JWT/validateToken.JWT";
import { DeleteUser_UseCase, CreateUser_UseCase, UpdateUser_UseCase, GetUser_UseCase } from "@modules/users/application/use-cases/allUseCases";
import { CreateUserDTO } from "./dtos/createUser.dto"
import { UniqueConstraintError } from "@modules/users/domain/errors/uniqueCostraint.error";
import {EventDispatchError} from '@modules/users/application/error/event.error/dispatche.error'
import {User} from '@modules/users/domain/entities/users.entity'




@Controller('users')
export class UsersController {
  constructor(
    private readonly createUser: CreateUser_UseCase,
    private readonly deleteUser: DeleteUser_UseCase,
    private readonly updateUser: UpdateUser_UseCase,
    private readonly getUser: GetUser_UseCase,
    
  ) {}

  @Post()
async create(@Body() dto: CreateUserDTO) {
  try {
    const user = await this.createUser.execute(dto);
    return { message: 'Usuário criado com sucesso', userId: user.id.value};
  } catch (e) {
    if (e instanceof UniqueConstraintError) {
      throw new ConflictException({
        error: 'DUPLICATE_FIELD',
        field: e.field,
        message: e.message,
      });
    }
    if (e instanceof EventDispatchError){
      throw new ConflictException({
        error: e
        //implementar controle de errors internos, esse erro deve ser tratado internamente e não ser exposto
    })}
   
    throw new InternalServerErrorException();
  }
}



  //@UseGuards(JwtAuthGuard)
  @Put()
  async update(@Body() body: any) {
    return await this.updateUser.execute(body)
  }

  //@UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Param('id') userId: string) {
   const user = await this.deleteUser.execute(userId);

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

  return {
    message: 'Usuário deletado com sucesso',
    userId: user.id.value,
  };
  }

  

  //@UseGuards(JwtAuthGuard)
  @Get(':id')
  async getById(@Param('id') userId: string) {
    return await this.getUser.execute(userId)
  }

  //@UseGuards(JwtAuthGuard)
  @Get()
  async getAll() {
    return await this.getUser.executeAll()
  }
}