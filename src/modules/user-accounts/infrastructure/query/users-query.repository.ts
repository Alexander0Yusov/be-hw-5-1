import { Injectable, NotFoundException } from '@nestjs/common';
import { UserViewDto } from '../../dto/user/user-view.dto';
import { User } from '../../domain/user/user.entity';
import { GetUsersQueryParams } from '../../dto/user/get-users-query-params.input-dto';
import { PaginatedViewDto } from '../../../../core/dto/base.paginated.view-dto';

@Injectable()
export class UsersQueryRepository {
  constructor() // @InjectModel(User.name)
  // private UserModel: any,
  // UserModelType,
  {}
}
