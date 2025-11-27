import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSizeDto } from './dto/create-size.dto';
import { UpdateSizeDto } from './dto/update-size-dto';


@Injectable()
export class SizeService {
  constructor(private prisma: PrismaService) {}

  async create(createSizeDto: CreateSizeDto) {
    try {
      return await this.prisma.size.create({
        data: createSizeDto,
      });
    } catch (error: any) { 
      if (error.code === 'P2002') {
        throw new BadRequestException('Size name already exists');
      }
      throw error;
    }
  }

  async findAll() {
    return await this.prisma.size.findMany({
      include: {
        variants: true,
      },
    });
  }

  async findOne(id: string) {
    const size = await this.prisma.size.findUnique({
      where: { id },
      include: {
        variants: true,
      },
    });
    if (!size) {
      throw new NotFoundException(`Size with ID ${id} not found`);
    }
    return size;
  }

  async update(id: string, updateSizeDto: UpdateSizeDto) {
    try {
      return await this.prisma.size.update({
        where: { id },
        data: updateSizeDto,
      });
    } catch (error: any) { // 👈 fix here
      if (error.code === 'P2025') {
        throw new NotFoundException(`Size with ID ${id} not found`);
      }
      if (error.code === 'P2002') {
        throw new BadRequestException('Size name already exists');
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.size.delete({
        where: { id },
      });
    } catch (error: any) { // 👈 fix here
      if (error.code === 'P2025') {
        throw new NotFoundException(`Size with ID ${id} not found`);
      }
      throw error;
    }
  }
}
