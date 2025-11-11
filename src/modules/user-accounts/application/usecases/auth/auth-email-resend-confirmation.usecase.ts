import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UsersRepository } from 'src/modules/user-accounts/infrastructure/users.repository';
import { DomainException } from 'src/core/exceptions/domain-exceptions';
import { DomainExceptionCode } from 'src/core/exceptions/domain-exception-codes';
import { v4 as uuidv4 } from 'uuid';
import { addDays } from 'date-fns';
import { EmailService } from 'src/modules/mailer/email.service';

export class AuthEmailResendConfirmationCommand {
  constructor(public body: { email: string }) {}
}

@CommandHandler(AuthEmailResendConfirmationCommand)
export class AuthEmailResendConfirmationUseCase
  implements ICommandHandler<AuthEmailResendConfirmationCommand>
{
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly emailService: EmailService,
  ) {}

  async execute({ body }: AuthEmailResendConfirmationCommand): Promise<void> {
    const { userId, is_confirmed } =
      await this.usersRepository.getUserAndEmailConfirmationDataByEmailOrNotFoundFail(
        body.email,
      );

    if (is_confirmed !== null && !is_confirmed) {
      await this.usersRepository.setIsConfirmedEmailConfirmationCode(userId);
    }

    if (is_confirmed !== null && is_confirmed) {
      throw new DomainException({
        code: DomainExceptionCode.BadRequest,
        message: 'Something wrong with email',
        extensions: [
          {
            field: 'email',
            message: 'Email has been confirmed',
          },
        ],
      });
    }

    // этот код дублируется в регистрации и его лучше вынести в сервис
    const confirmCode = uuidv4() as string;
    const expirationDate = addDays(new Date(), 2); // to env

    await this.usersRepository.setEmailConfirmationCode(
      userId,
      confirmCode,
      expirationDate,
    );

    this.emailService
      .sendConfirmationEmail(body.email, confirmCode)
      .catch(console.error);
  }
}
