import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    private configService: ConfigService,
    private authService: AuthService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'defaultSecret',
    });
  }

  async validate(payload: any) {
    const user = await this.authService.validateUser(payload.emailId);
    
    if (!user) {
      throw new UnauthorizedException();
    }

    return {
      id: payload.sub,
      emailId: payload.emailId,
      firstName: payload.firstName,
      lastName: payload.lastName,
      roleName: payload.roleName,
      roleId: payload.roleId,
    };
  }
}
