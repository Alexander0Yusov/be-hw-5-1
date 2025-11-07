import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from '../domain/user/user.entity';

import { DomainException } from '../../../core/exceptions/domain-exceptions';
import { DomainExceptionCode } from '../../../core/exceptions/domain-exception-codes';

@Injectable()
export class UsersRepository {
  constructor() {}
}
