import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSubcategoryDto } from './dto/create-subcategory.dto';
import { UpdateSubcategoryDto } from './dto/update-subcategory.dto';


@Injectable()
export class SubcategoryService {
  constructor(private prisma: PrismaService) {}

  async create(createSubcategoryDto: CreateSubcategoryDto, imageUrl: string | null) {
    const { categoryId, name, description } = createSubcategoryDto;

    // Check if category exists
    const categoryExists = await this.prisma.category.findUnique({
      where: { id: categoryId },
    });
    if (!categoryExists) {
      throw new NotFoundException(`Category with ID ${categoryId} not found`);
    }

    // Check if subcategory name already exists in this category
    const existing = await this.prisma.subcategory.findUnique({
      where: {
        categoryId_name: {
          categoryId,
          name,
        },
      },
    });
    if (existing) {
      throw new BadRequestException('Subcategory name already exists in this category');
    }

    return this.prisma.subcategory.create({
      data: {
        categoryId,
        name,
        description: description ?? null,
        imageUrl,
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.subcategory.findMany({
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByCategory(categoryId: string) {
    return this.prisma.subcategory.findMany({
      where: { categoryId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const subcategory = await this.prisma.subcategory.findUnique({
      where: { id },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    if (!subcategory) {
      throw new NotFoundException(`Subcategory with ID ${id} not found`);
    }
    return subcategory;
  }

  async update(id: string, updateSubcategoryDto: UpdateSubcategoryDto, imageUrl?: string) {
    const subcategory = await this.prisma.subcategory.findUnique({
      where: { id },
    });
    if (!subcategory) {
      throw new NotFoundException(`Subcategory with ID ${id} not found`);
    }

    const { categoryId, name, description } = updateSubcategoryDto;

    // If categoryId is being updated, check if the new category exists
    if (categoryId && categoryId !== subcategory.categoryId) {
      const categoryExists = await this.prisma.category.findUnique({
        where: { id: categoryId },
      });
      if (!categoryExists) {
        throw new NotFoundException(`Category with ID ${categoryId} not found`);
      }
    }

    // If name or categoryId is being updated, check for duplicates
    if (name || categoryId) {
      const newCategoryId = categoryId || subcategory.categoryId;
      const newName = name || subcategory.name;

      // Only check if it's actually a change
      if (newName !== subcategory.name || newCategoryId !== subcategory.categoryId) {
        const existing = await this.prisma.subcategory.findUnique({
          where: {
            categoryId_name: {
              categoryId: newCategoryId,
              name: newName,
            },
          },
        });
        if (existing && existing.id !== id) {
          throw new BadRequestException('Subcategory name already exists in this category');
        }
      }
    }

    return this.prisma.subcategory.update({
      where: { id },
      data: {
        ...(categoryId && { categoryId }),
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(imageUrl !== undefined && { imageUrl }),
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const subcategory = await this.prisma.subcategory.findUnique({
      where: { id },
    });
    if (!subcategory) {
      throw new NotFoundException(`Subcategory with ID ${id} not found`);
    }

    // Check if subcategory has products
    const hasProducts = await this.prisma.product.findFirst({
      where: { subcategoryId: id },
    });
    if (hasProducts) {
      throw new BadRequestException('Cannot delete subcategory with products');
    }

    return this.prisma.subcategory.delete({
      where: { id },
    });
  }
}