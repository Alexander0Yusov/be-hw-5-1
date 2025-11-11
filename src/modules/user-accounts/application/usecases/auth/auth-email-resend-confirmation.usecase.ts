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
    try {
      const { userId } =
        await this.usersRepository.getUserAndEmailConfirmationDataByEmailOrNotFoundFail(
          body.email,
        );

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
    } catch (er) {
      throw new DomainException({
        code: DomainExceptionCode.BadRequest,
        message: 'Something wrong with code',
        extensions: [
          {
            field: 'code',
            message:
              'The confirmation code is incorrect, expired or already been applied',
          },
        ],
      });
    }
  }
}
