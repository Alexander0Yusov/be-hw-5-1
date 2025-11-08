import { Inject } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { JwtService } from '@nestjs/jwt';
import { REFRESH_TOKEN_STRATEGY_INJECT_TOKEN } from 'src/modules/user-accounts/constants/auth-tokens.inject-constants';
import { CreateSessionDomainDto } from 'src/modules/user-accounts/dto/session/create-session-domain.dto';
import { JwtRefreshPayload } from 'src/modules/user-accounts/dto/session/jwt-refresh-payload.dto';

import { UserInputDto } from 'src/modules/user-accounts/dto/user/user-input.dto';
import { SessionsRepository } from 'src/modules/user-accounts/infrastructure/sessions.repository';
import { UsersRepository } from 'src/modules/user-accounts/infrastructure/users.repository';
import { CryptoService } from '../../crupto.service';
import { DomainException } from 'src/core/exceptions/domain-exceptions';
import { DomainExceptionCode } from 'src/core/exceptions/domain-exception-codes';

export class CreateUserCommand {
  constructor(public dto: UserInputDto) {}
}

@CommandHandler(CreateUserCommand)
export class CreateUserUseCase
  implements ICommandHandler<CreateUserCommand, string>
{
  constructor(
    private cryptoService: CryptoService,
    private usersRepository: UsersRepository,
  ) {}

  async execute({
    dto: { login, password, email },
  }: CreateUserCommand): Promise<string> {
    const existsUsers = await this.usersRepository.findByLoginOrEmail(
      login,
      email,
    );

    if (existsUsers.length) {
      throw new DomainException({
        code: DomainExceptionCode.BadRequest,
        message: 'Email or login already exists',
      });
    }

    const password_hash = await this.cryptoService.createPasswordHash(password);

    const userId = await this.usersRepository.create(
      login,
      password_hash,
      email,
    );

    return userId;
  }
}
