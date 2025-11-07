import { Injectable } from '@nestjs/common';
import { Session } from '../../domain/session/session.entity';
import { SessionViewDto } from '../../dto/session/session-view.dto';

@Injectable()
export class SessionsQueryRepository {
  constructor() {} // SessionModelType, // private SessionModel: any, // @InjectModel(Session.name)

  async findManyForCurrentUser(userId: string): Promise<SessionViewDto[]> {
    // const items = await this.SessionModel.find({
    //   userId: '', // new Types.ObjectId(userId),
    //   isRevoked: false,
    //   expiresAt: { $gt: new Date() },
    // })
    //   .sort({ lastActiveDate: -1 })
    //   .lean();

    // return items.map((item) => ({
    //   ip: item.ip,
    //   title: item.deviceName,
    //   lastActiveDate: item.lastActiveDate.toISOString(),
    //   deviceId: item.deviceId,
    // }));

    return [
      {
        ip: '',
        title: '',
        lastActiveDate: '',
        deviceId: '',
      },
    ];
  }
}
