import { Module } from '@nestjs/common';
import { SizeController } from './size.controller';
import { SizeService } from './size.service';
import { PrismaService } from '../prisma/prisma.service';


@Module({
  controllers: [SizeController],
  providers: [SizeService, PrismaService],
  exports: [SizeService],
})
export class SizeModule {}
