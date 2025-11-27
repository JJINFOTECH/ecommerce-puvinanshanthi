import { Module } from '@nestjs/common';
import { BrandModule } from '../brand/brand.module';
import { ProductVariantModule } from '../productvariant/productvariant.module';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { PrismaService } from '../prisma/prisma.service';


@Module({
  imports: [BrandModule, ProductVariantModule],
  controllers: [ProductController],
  providers: [ProductService, PrismaService],
  exports: [ProductService],
})
export class ProductModule {}