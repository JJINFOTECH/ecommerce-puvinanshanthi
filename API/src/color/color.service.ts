import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client'; 
import { CreateColorDto } from './dto/create-color.dto';
import { UpdateColorDto } from './dto/update-color.dto';

@Injectable()
export class ColorService {
  constructor(private prisma: PrismaService) {}

  // ✅ Create color
  async create(createColorDto: CreateColorDto) {
    try {
      return await this.prisma.color.create({
        data: createColorDto,
      });
    } catch (error: unknown) { 
      if (error instanceof Prisma.PrismaClientKnownRequestError) { 
        if (error.code === 'P2002') {
          throw new BadRequestException('Color name already exists');
        }
      }
      throw error;
    }
  }

  // ✅ Get all colors
  async findAll() {
    return await this.prisma.color.findMany({
      include: {
        variants: true,
      },
    });
  }

  // ✅ Get color by ID
  async findOne(id: string) {
    const color = await this.prisma.color.findUnique({
      where: { id },
      include: {
        variants: true,
      },
    });

    if (!color) {
      throw new NotFoundException(`Color with ID ${id} not found`);
    }
    return color;
  }

  // ✅ Update color
  async update(id: string, updateColorDto: UpdateColorDto) {
    try {
      return await this.prisma.color.update({
        where: { id },
        data: updateColorDto,
      });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Color with ID ${id} not found`);
        }
        if (error.code === 'P2002') {
          throw new BadRequestException('Color name already exists');
        }
      }
      throw error;
    }
  }

  // ✅ Delete color
  async remove(id: string) {
    try {
      return await this.prisma.color.delete({
        where: { id },
      });
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Color with ID ${id} not found`);
        }
      }
      throw error;
    }
  }
}
