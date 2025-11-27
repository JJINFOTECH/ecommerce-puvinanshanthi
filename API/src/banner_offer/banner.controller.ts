import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiConsumes,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { BannerService } from './banner.service';
import { Roles } from '../auth/decorator/roles.decorator';
import { CreateBannerDto } from './dto/create-banner.dto';
import { UpdateBannerDto } from './dto/update-banner.dto';

@ApiTags('Banners')
@Controller('banners')
export class BannerController {
  constructor(private readonly bannerService: BannerService) {}

 
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new banner' })
  @ApiResponse({ status: 201, description: 'Banner created successfully' })
  async create(@Body() createBannerDto: CreateBannerDto) {
    const banner = await this.bannerService.create(createBannerDto);
    return {
      success: true,
      message: 'Banner created successfully',
      data: banner,
    };
  }

  
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all banners (no pagination)' })
  @ApiResponse({ status: 200, description: 'Banners retrieved successfully' })
  async findAll() {
    const banners = await this.bannerService.findAllSimple();
    return {
      success: true,
      message: 'All banners retrieved successfully',
      data: banners,
    };
  }

 
  @Get('active')
  @ApiOperation({ summary: 'Get active banners (public endpoint)' })
  @ApiResponse({ status: 200, description: 'Active banners retrieved successfully' })
  async getActiveBanners() {
    const banners = await this.bannerService.getActiveBanners();
    return {
      success: true,
      data: banners,
    };
  }

  
  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get a banner by ID' })
  @ApiResponse({ status: 200, description: 'Banner retrieved successfully' })
  async findOne(@Param('id') id: string) {
    const banner = await this.bannerService.findOne(id);
    return {
      success: true,
      data: banner,
    };
  }

 
  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a banner' })
  @ApiResponse({ status: 200, description: 'Banner updated successfully' })
  async update(@Param('id') id: string, @Body() updateBannerDto: UpdateBannerDto) {
    const banner = await this.bannerService.update(id, updateBannerDto);
    return {
      success: true,
      message: 'Banner updated successfully',
      data: banner,
    };
  }


  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete a banner' })
  @ApiResponse({ status: 200, description: 'Banner deleted successfully' })
  async remove(@Param('id') id: string) {
    const result = await this.bannerService.remove(id);
    return {
      success: true,
      message: result.message,
    };
  }

}
