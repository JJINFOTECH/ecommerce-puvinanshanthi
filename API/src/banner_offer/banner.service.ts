import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBannerDto } from './dto/create-banner.dto';
import { QueryBannerDto } from './dto/query-banner.dto';
import { UpdateBannerDto } from './dto/update-banner.dto';

@Injectable()
export class BannerService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createBannerDto: CreateBannerDto) {
    if (!createBannerDto.isAllTime) {
      if (!createBannerDto.startDate || !createBannerDto.endDate) {
        throw new BadRequestException(
          'Start date and end date are required when isAllTime is false'
        );
      }

      const startDate = new Date(createBannerDto.startDate);
      const endDate = new Date(createBannerDto.endDate);

      if (endDate <= startDate) {
        throw new BadRequestException('End date must be after start date');
      }
    }

    const data: any = {
      title: createBannerDto.title,
      offer: createBannerDto.offer,
      description: createBannerDto.description ?? '',
      imageUrl: createBannerDto.imageUrl,
      websiteUrl: createBannerDto.websiteUrl,
      category: createBannerDto.category,
      isAllTime: createBannerDto.isAllTime,
      status: createBannerDto.status || 'active',
    };

  
    if (createBannerDto.isAllTime) {
      data.startDate = new Date();
      data.endDate = null; 
    } else {
      
      if (createBannerDto.startDate && createBannerDto.endDate) {
        data.startDate = new Date(createBannerDto.startDate);
        data.endDate = new Date(createBannerDto.endDate);
      }
    }

    return await this.prisma.banner.create({ data });
  }

  async findAll(queryDto: QueryBannerDto) {
    const page = queryDto.page ?? 1;
    const limit = queryDto.limit ?? 10;
    const skip = (page - 1) * limit;
    const { search, status, sortBy = 'createdAt', sortOrder = 'desc' } = queryDto;

    const where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (status) {
      where.status = status;
    }

    const [banners, total] = await Promise.all([
      this.prisma.banner.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy as string]: sortOrder },
      }),
      this.prisma.banner.count({ where }),
    ]);

    return {
      data: banners,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findAllSimple() {
    return await this.prisma.banner.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const banner = await this.prisma.banner.findUnique({
      where: { id },
    });

    if (!banner) {
      throw new NotFoundException(`Banner with ID ${id} not found`);
    }

    return banner;
  }

  async update(id: string, updateBannerDto: UpdateBannerDto) {
    const existingBanner = await this.prisma.banner.findUnique({
      where: { id },
    });

    if (!existingBanner) {
      throw new NotFoundException(`Banner with ID ${id} not found`);
    }

    const isAllTime = updateBannerDto.isAllTime ?? existingBanner.isAllTime;

    if (!isAllTime) {
      const startDate = updateBannerDto.startDate
        ? new Date(updateBannerDto.startDate)
        : existingBanner.startDate;
      const endDate = updateBannerDto.endDate
        ? new Date(updateBannerDto.endDate)
        : existingBanner.endDate;

      if (!startDate || !endDate) {
        throw new BadRequestException(
          'Start date and end date are required when isAllTime is false'
        );
      }

      if (endDate <= startDate) {
        throw new BadRequestException('End date must be after start date');
      }
    }

    const data: any = {
      title: updateBannerDto.title ?? existingBanner.title,
      offer: updateBannerDto.offer ?? existingBanner.offer,
      description: updateBannerDto.description ?? existingBanner.description,
      imageUrl: updateBannerDto.imageUrl ?? existingBanner.imageUrl,
      websiteUrl: updateBannerDto.websiteUrl ?? existingBanner.websiteUrl,
      category: updateBannerDto.category ?? existingBanner.category,
      isAllTime: isAllTime,
      status: updateBannerDto.status ?? existingBanner.status,
    };

    
    if (isAllTime) {
     
      data.startDate = existingBanner.startDate || new Date();
      data.endDate = null;
    } else {
   
      data.startDate = updateBannerDto.startDate
        ? new Date(updateBannerDto.startDate)
        : existingBanner.startDate;
      data.endDate = updateBannerDto.endDate
        ? new Date(updateBannerDto.endDate)
        : existingBanner.endDate;
    }

    return await this.prisma.banner.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    const banner = await this.prisma.banner.findUnique({
      where: { id },
    });

    if (!banner) {
      throw new NotFoundException(`Banner with ID ${id} not found`);
    }

    await this.prisma.banner.delete({
      where: { id },
    });

    return { message: 'Banner deleted successfully' };
  }

  async toggleStatus(id: string) {
    const banner = await this.prisma.banner.findUnique({
      where: { id },
    });

    if (!banner) {
      throw new NotFoundException(`Banner with ID ${id} not found`);
    }

    const newStatus = banner.status === 'active' ? 'inactive' : 'active';

    return await this.prisma.banner.update({
      where: { id },
      data: { status: newStatus },
    });
  }

  async getActiveBanners() {
    const now = new Date();

    return await this.prisma.banner.findMany({
      where: {
        status: 'active',
        OR: [
         
          { 
            isAllTime: true,
            startDate: { lte: now },
            endDate: null
          },
         
          {
            isAllTime: false,
            startDate: { lte: now },
            endDate: { gte: now },
          },
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}