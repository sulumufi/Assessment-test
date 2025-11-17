import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

const API_KEY = process.env.API_KEY || 'letmein';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    if (req.path === '/health') return true;
    const key = req.headers['x-api-key'];
    if (key !== API_KEY) throw new UnauthorizedException('Invalid API key');
    return true;
  }
}
