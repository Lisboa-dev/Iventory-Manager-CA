import { EventCreateUser } from '@modules/users/domain/events/userCreate.event'

export class SendWelcomeEmailHandler {
  async handle(event: EventCreateUser): Promise<void> {
    // regra de reação ao evento
    console.log(
      `📧 Enviando email de boas-vindas para ${event.data.email}`
    )
  }
}
