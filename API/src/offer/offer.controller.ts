import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  UseGuards,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { OfferService } from './offer.service';
import { Roles } from '../auth/decorator/roles.decorator';
import { CreateOfferDto } from './dto/create-offer.dto';
import { UpdateOfferDto } from './dto/update-offer.dto';

@ApiTags('Offers')
@Controller('offers')
export class OfferController {
  constructor(private readonly offerService: OfferService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new offer' })
  @ApiResponse({ status: 201, description: 'Offer created successfully' })
  async create(@Body() createOfferDto: CreateOfferDto) {
    const offer = await this.offerService.create(createOfferDto);
    return { success: true, message: 'Offer created successfully', data: offer };
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all offers' })
  async findAll() {
    const offers = await this.offerService.findAll();
    return { success: true, data: offers };
  }

  @Get('active')
  @ApiOperation({ summary: 'Get active offers (public)' })
  async getActiveOffers() {
    const offers = await this.offerService.getActiveOffers();
    return { success: true, data: offers };
  }

  // ✅ NEW: Get all active promo codes
  @Get('promo-codes/active')
  @ApiOperation({ summary: 'Get all active promo codes (public)' })
  @ApiResponse({ status: 200, description: 'Active promo codes retrieved successfully' })
  async getActivePromoCodes() {
    const promoCodes = await this.offerService.getActivePromoCodes();
    return { success: true, data: promoCodes };
  }

  // ✅ NEW: Get promo code by code
  @Get('promo-codes/:code')
  @ApiOperation({ summary: 'Get promo code details by code' })
  @ApiResponse({ status: 200, description: 'Promo code retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Promo code not found' })
  async getPromoCodeByCode(@Param('code') code: string) {
    const promoCode = await this.offerService.getPromoCodeByCode(code);
    return { success: true, data: promoCode };
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  async findOne(@Param('id') id: string) {
    const offer = await this.offerService.findOne(id);
    return { success: true, data: offer };
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  async update(@Param('id') id: string, @Body() updateOfferDto: UpdateOfferDto) {
    const offer = await this.offerService.update(id, updateOfferDto);
    return { success: true, message: 'Offer updated successfully', data: offer };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id') id: string) {
    const result = await this.offerService.remove(id);
    return { success: true, message: result.message };
  }

  @Put(':id/toggle-status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  async toggleStatus(@Param('id') id: string) {
    const offer = await this.offerService.toggleStatus(id);
    return { success: true, message: 'Offer status toggled successfully', data: offer };
  }
}