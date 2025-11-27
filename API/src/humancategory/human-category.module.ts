import { Module } from '@nestjs/common';
import { HumanCategoryController } from './human-category.controller';
import { HumanCategoryService } from './human-category.service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [HumanCategoryController],
  providers: [HumanCategoryService, PrismaService],
  exports: [HumanCategoryService],
})
export class HumanCategoryModule {}