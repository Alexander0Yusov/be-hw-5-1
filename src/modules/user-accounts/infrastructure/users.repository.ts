import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from '../domain/user/user.entity';

import { DomainException } from '../../../core/exceptions/domain-exceptions';
import { DomainExceptionCode } from '../../../core/exceptions/domain-exception-codes';
import { DataSource } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';

@Injectable()
export class UsersRepository {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  async create(
    login: string,
    password_hash: string,
    email: string,
  ): Promise<string> {
    const result = await this.dataSource.query(
      `
    INSERT INTO public.users (login, password_hash, email, created_at, updated_at)
    VALUES ($1, $2, $3, NOW(), NOW())
    RETURNING id;
    `,
      [login, password_hash, email],
    );

    const userId = result[0].id;

    return userId;
  }

  async findByLoginOrEmail(login: string, email: string): Promise<any[]> {
    return await this.dataSource.query(
      `SELECT * FROM users WHERE login = $1 OR email = $2`,
      [login, email],
    );
  }

  async findAll() {
    return await this.dataSource.query(
      'SELECT * FROM public.users ORDER BY id ASC',
    );
  }
}
