import {User} from '../../domain/entities/users.entity';
import { UserRepositoryPort } from '../ports/users.repository.port';
import {EventOrchestratorPort} from '../ports/orchestrator.event.port'
import { UniqueConstraintError } from '@modules/users/domain/errors/uniqueCostraint.error';
import { EventDispatchError } from '../error/event.error/dispatche.error';



export class CreateUser_UseCase {
    constructor(private readonly userRepository: UserRepositoryPort , private readonly EventOrchestrator:EventOrchestratorPort){}
public async execute(input: {
  email: string;
  name: string;
  phoneNumber: string;
  password: string;
  userName: string;
}): Promise<User> {

  let user: User;

  try {
    user = User.create({
      userName: input.userName,
      email: input.email,
      name: input.name,
      phoneNumber: input.phoneNumber,
      password: input.password,
    });
  } catch (e) {
    throw e
  }

    try {
      await this.userRepository.save(user);
    } catch (e) {
    if (e instanceof UniqueConstraintError) {
        throw e;
    }
    throw new Error('Erro ao criar usuário');
    }
   
  try {
   const events = user.pullEvents();
    
   let  post
   for (const event of events) {
     console.log(event)
     console.log(this.EventOrchestrator)
     
      this.EventOrchestrator.Publisher(
        event.data,
        event.fila,
        event.event,
      )


    }

    console.log(post)

    console.log('pritntando user', user)
    return user;
  }
  catch (error) {
  console.log(error)
  throw new EventDispatchError(
    'Falha ao publicar eventos do usuário',
    error
  );
}
}}
