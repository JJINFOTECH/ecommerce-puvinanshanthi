// import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
// import { Request, Response, NextFunction } from 'express';
// import * as jwt from 'jsonwebtoken';

// @Injectable()
// export class OriginAuthMiddleware implements NestMiddleware {
//   use(req: Request, res: Response, next: NextFunction) {
//     const origin = req.headers.origin;
//     const token = req.headers.authorization?.split(' ')[1];
//     const jwtSecret = process.env.JWT_SECRET;

//     if (!jwtSecret) {
//       throw new Error('JWT_SECRET is not defined in environment variables');
//     }

//     // 🧩 Log request for debugging
//     console.log('🛰️', req.method, req.url, '| Origin:', origin || '(none)');

//     const ADMIN_ORIGIN = 'http://localhost:5173';
//     const ADMIN_ORIGIN_ALT = 'http://127.0.0.1:5173';
//     const SITE_ORIGIN = 'http://localhost:3001';
//     const API_ORIGIN = 'http://localhost:3000';
//     const PROD_ADMIN = 'https://admin.shanthisarees.com';
//     const PROD_SITE = 'https://www.shanthisarees.com';

//     // ✅ 1. Always allow Swagger, Auth, Stock, and CORS preflight requests
//     if (
//       req.url.startsWith('/api') ||    // allows all API routes including /api/offers
//       req.url.startsWith('/auth') ||
//       req.url.startsWith('/stock') ||
//       req.url.startsWith('/offers') || // if any public /offers outside /api
//       req.method === 'OPTIONS'
//     ) {
//       return next();
//     }


//     // ✅ 2. Allow server-side / Postman / internal requests (no Origin)
//     if (!origin) {
//       return next();
//     }

//     // ✅ 3. Require JWT only for Admin panel origins
//     if (
//       origin === ADMIN_ORIGIN ||
//       origin === ADMIN_ORIGIN_ALT ||
//       origin === PROD_ADMIN
//     ) {
//       if (!token) {
//         throw new UnauthorizedException('Admin token required');
//       }

//       try {
//         jwt.verify(token, jwtSecret);
//       } catch (err) {
//         throw new UnauthorizedException('Invalid or expired token');
//       }

//       return next();
//     }

//     // ✅ 4. Allow known public origins (site / API)
//     if (
//       origin === SITE_ORIGIN ||
//       origin === API_ORIGIN ||
//       origin === PROD_SITE
//     ) {
//       return next();
//     }

//     // 5. Reject all unknown origins
//     throw new UnauthorizedException(`Unauthorized origin: ${origin}`);
//   }
// }
import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';
 
@Injectable()
export class OriginAuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const origin = req.headers.origin;
    const token = req.headers.authorization?.split(' ')[1];
    const jwtSecret = process.env.JWT_SECRET;
 
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not defined in environment variables');
    }
 
    //  Log request for debugging
    console.log('🛰️', req.method, req.path, '| Origin:', origin || '(none)');
 
    //  1. Public paths (Swagger, auth, stock, offers)
    const PUBLIC_PATHS = ['/api', '/auth', '/stock', '/offers' , '/cart'];
    if (PUBLIC_PATHS.some(p => req.path.startsWith(p)) || req.method === 'OPTIONS') {
      return next();
    }
 
    //  2. Server-side / Postman / internal requests (no Origin)
    if (!origin) {
      return next();
    }
 
    //  3. Admin origins require JWT
    const ADMIN_ORIGINS = [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'https://admin.shanthisarees.com',
    ];
    if (ADMIN_ORIGINS.includes(origin)) {
      if (!token) {
        throw new UnauthorizedException('Admin token required');
      }
 
      try {
        jwt.verify(token, jwtSecret);
      } catch {
        throw new UnauthorizedException('Invalid or expired token');
      }
 
      return next();
    }
 
    //  4. Known public origins (site / API)
    const PUBLIC_ORIGINS = [
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'http://localhost:3001',
      'https://www.shanthisarees.com',
    ];
    if (PUBLIC_ORIGINS.includes(origin)) {
      return next();
    }
 
    //  5. Reject unknown origins
    throw new UnauthorizedException(`Unauthorized origin: ${origin}`);
  }
}



