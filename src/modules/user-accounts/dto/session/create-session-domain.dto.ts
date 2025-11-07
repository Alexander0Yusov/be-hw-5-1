export class CreateSessionDomainDto {
  deviceId: string;
  userId: any; // Types.ObjectId;
  ip: string;
  deviceName: string;
  expiresAt: Date;
  lastActiveDate: Date;
  isRevoked: boolean;
}
