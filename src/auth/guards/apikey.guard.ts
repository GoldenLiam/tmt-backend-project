import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  private readonly validApiKey = process.env.API_KEY;

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    if (!request.headers['authorization']?.startsWith('Bearer ')) {
      throw new UnauthorizedException('API Key không hợp lệ !');
    }
    const token = request.headers['authorization']?.replace('Bearer ', '');

    if (!token || token !== this.validApiKey) {
      throw new UnauthorizedException('API Key không hợp lệ !');
    }

    return true;
  }
}
