import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(private prisma: PrismaService) {}

  async create(createCategoryDto: CreateCategoryDto) {
    const { name, description, imageUrl, humanCategoryId, isActive } = createCategoryDto;

    const existing = await this.prisma.category.findUnique({ where: { name } });
    if (existing) {
      throw new BadRequestException('Category name already exists');
    }

    if (humanCategoryId) {
      const humanCategory = await this.prisma.humanCategory.findUnique({
        where: { id: humanCategoryId },
      });
      if (!humanCategory) {
        throw new NotFoundException(`Human category with ID ${humanCategoryId} not found`);
      }
    }

    return this.prisma.category.create({
      data: {
        name,
        description: description ?? null,
        imageUrl: imageUrl ?? null,
        humanCategoryId: humanCategoryId ?? null,
        isActive: isActive ?? true,
      },
      include: {
        humanCategory: true,
        subcategories: true,
      },
    });
  }

  async findAll() {
    return this.prisma.category.findMany({
      include: {
        humanCategory: true,
        subcategories: true,
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async findOne(id: string) {
    const category = await this.prisma.category.findUnique({
      where: { id },
      include: {
        humanCategory: true,
        subcategories: {
          include: {
            products: true,
          },
        },
      },
    });
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }
    return category;
  }

  async findByHumanCategoryId(humanCategoryId: string) {
    const humanCategory = await this.prisma.humanCategory.findUnique({
      where: { id: humanCategoryId },
    });
    if (!humanCategory) {
      throw new NotFoundException(`Human category with ID ${humanCategoryId} not found`);
    }

    return this.prisma.category.findMany({
      where: { humanCategoryId },
      include: {
        humanCategory: true,
        subcategories: true,
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async update(id: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    const { name, description, imageUrl, humanCategoryId, isActive } = updateCategoryDto;

    // Check if name already exists (excluding current record)
    if (name) {
      const existing = await this.prisma.category.findUnique({ where: { name } });
      if (existing && existing.id !== id) {
        throw new BadRequestException('Category name already exists');
      }
    }

    // Validate human category if provided
    if (humanCategoryId !== undefined && humanCategoryId !== null) {
      const humanCategory = await this.prisma.humanCategory.findUnique({
        where: { id: humanCategoryId },
      });
      if (!humanCategory) {
        throw new NotFoundException(`Human category with ID ${humanCategoryId} not found`);
      }
    }

    return this.prisma.category.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(imageUrl !== undefined && { imageUrl }),
        ...(humanCategoryId !== undefined && { humanCategoryId }),
        ...(isActive !== undefined && { isActive }),
      },
      include: {
        humanCategory: true,
        subcategories: true,
      },
    });
  }

  async remove(id: string) {
    const category = await this.prisma.category.findUnique({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    const hasSubcategories = await this.prisma.subcategory.findFirst({
      where: { categoryId: id },
    });
    if (hasSubcategories) {
      throw new BadRequestException('Cannot delete category with subcategories');
    }

    return this.prisma.category.delete({ where: { id } });
  }
}