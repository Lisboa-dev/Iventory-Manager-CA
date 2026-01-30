// users.providers.ts
import{CreateUser_UseCase, DeleteUser_UseCase,GetUser_UseCase,UpdateUser_UseCase} from '@modules/users/application/use-cases/allUseCases'
import{UserRepositoryPort} from '@modules/users/application/ports/users.repository.port'
import { EventOrchestratorPort } from '@modules/users/application/ports/orchestrator.event.port'

export const EVENT_ORCHESTRATOR = Symbol('EVENT_ORCHESTRATOR');
export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

const useCases = [
  CreateUser_UseCase,
  DeleteUser_UseCase,
  UpdateUser_UseCase,
  GetUser_UseCase,
];

export const userUseCaseProviders = useCases.map(UseCase => ({
  provide: UseCase,
  useFactory: (
   userRepository: UserRepositoryPort,
   eventOrchestrator: EventOrchestratorPort,
  ) => new UseCase(userRepository,eventOrchestrator),
  inject: [USER_REPOSITORY, EVENT_ORCHESTRATOR],
}));


