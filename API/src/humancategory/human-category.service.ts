import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateHumanCategoryDto } from './dto/create-humancategory.dto';
import { UpdateHumanCategoryDto } from './dto/update-humancategory.dto';

@Injectable()
export class HumanCategoryService {
  constructor(private prisma: PrismaService) {}

  // Create Human Category
  async create(createHumanCategoryDto: CreateHumanCategoryDto) {
    const { name, description, imageUrl, isActive } = createHumanCategoryDto;

    const existing = await this.prisma.humanCategory.findUnique({ where: { name } });
    if (existing) {
      throw new BadRequestException('Human category name already exists');
    }

    return this.prisma.humanCategory.create({
      data: {
        name,
        description: description ?? null,
        imageUrl: imageUrl ?? null,
        isActive: isActive ?? true,
      },
    });
  }

  // Get all Human Categories
  async findAll() {
    return this.prisma.humanCategory.findMany({
      include: {
        categories: {
          include: {
            subcategories: {
              include: {
                products: {
                  select: {
                    id: true,
                    name: true,
                    basePrice: true,
                    thumbnail: true,
                    isFeatured: true,
                    isActive: true,
                  },
                },
              },
            },
          },
        },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  // Get one Human Category
  async findOne(id: string) {
    const humanCategory = await this.prisma.humanCategory.findUnique({
      where: { id },
      include: {
        categories: {
          include: {
            subcategories: {
              include: {
                products: {
                  select: {
                    id: true,
                    name: true,
                    basePrice: true,
                    thumbnail: true,
                    isFeatured: true,
                    isActive: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!humanCategory) {
      throw new NotFoundException(`Human category with ID ${id} not found`);
    }

    return humanCategory;
  }

  // Find by name
  async findByName(name: string) {
    const humanCategory = await this.prisma.humanCategory.findUnique({
      where: { name },
      include: {
        categories: {
          include: {
            subcategories: {
              include: { products: true },
            },
          },
        },
      },
    });

    if (!humanCategory) {
      throw new NotFoundException(`Human category with name ${name} not found`);
    }

    return humanCategory;
  }

  // Update Human Category
  async update(id: string, updateHumanCategoryDto: UpdateHumanCategoryDto) {
    const humanCategory = await this.prisma.humanCategory.findUnique({ where: { id } });
    if (!humanCategory) {
      throw new NotFoundException(`Human category with ID ${id} not found`);
    }

    const { name, description, imageUrl, isActive } = updateHumanCategoryDto;

    if (name) {
      const existing = await this.prisma.humanCategory.findUnique({ where: { name } });
      if (existing && existing.id !== id) {
        throw new BadRequestException('Human category name already exists');
      }
    }

    return this.prisma.humanCategory.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(imageUrl !== undefined && { imageUrl }),
        ...(isActive !== undefined && { isActive }),
      },
    });
  }

  // Delete Human Category
  async remove(id: string) {
    const humanCategory = await this.prisma.humanCategory.findUnique({ where: { id } });
    if (!humanCategory) {
      throw new NotFoundException(`Human category with ID ${id} not found`);
    }

    const hasCategories = await this.prisma.category.findFirst({
      where: { humanCategoryId: id },
    });

    if (hasCategories) {
      throw new BadRequestException('Cannot delete human category with associated categories');
    }

    return this.prisma.humanCategory.delete({ where: { id } });
  }

  // Get all categories under a Human Category
  async getCategoriesByHumanCategory(humanCategoryId: string) {
    const humanCategory = await this.prisma.humanCategory.findUnique({
      where: { id: humanCategoryId },
    });

    if (!humanCategory) {
      throw new NotFoundException(`Human category with ID ${humanCategoryId} not found`);
    }

    return this.prisma.category.findMany({
      where: { humanCategoryId },
      include: {
        subcategories: {
          include: {
            products: true,
          },
        },
      },
    });
  }
}