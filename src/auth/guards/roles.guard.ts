import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector){}
  
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    const requiredRoles = this.reflector.get<string[]>(
      'roles',
      context.getHandler(),
    );
    if (!requiredRoles) return true; // không có yêu cầu roles

    const request = context.switchToHttp().getRequest();
    const user = request.user; // JWT Guard gắn user ở đây
    if (!requiredRoles.some(role => user.role?.includes(role))) throw new ForbiddenException("Bạn không có quyền vào Endpoint này !")
    return true;
  }
}
