import { Module } from '@nestjs/common';
import { ProductVariantController } from './productvariant.controller';
import { ProductVariantService } from './productvariant.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [ProductVariantController],
  providers: [ProductVariantService, PrismaService],
  exports: [ProductVariantService],
})
export class ProductVariantModule {}
