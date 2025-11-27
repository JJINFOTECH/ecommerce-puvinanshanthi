import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOfferDto } from './dto/create-offer.dto';
import { UpdateOfferDto } from './dto/update-offer.dto';

@Injectable()
export class OfferService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createOfferDto: CreateOfferDto) {
    const { startDate, endDate, targetType, offerType, customerId, promoCode } =
      createOfferDto;

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      throw new BadRequestException('Start date and end date are required');
    }

    if (end <= start) {
      throw new BadRequestException('End date must be after start date');
    }

    if (targetType !== 'General' && !customerId) {
      throw new BadRequestException(
        'Customer ID is required for non-general targets',
      );
    }

    let promoCodeId: string | null = null;

    // ✅ FIX: Create promo code with proper discount values when offer type is "Promo Code"
    if (offerType === 'Promo Code') {
      if (!promoCode) {
        throw new BadRequestException(
          'Promo code is required for Promo Code offer type',
        );
      }

      const existingPromo = await this.prisma.promoCode.findUnique({
        where: { code: promoCode },
      });

      if (existingPromo) {
        // Update existing promo code with new dates
        await this.prisma.promoCode.update({
          where: { id: existingPromo.id },
          data: {
            startDate: start,
            endDate: end,
            isActive: true,
          },
        });
        promoCodeId = existingPromo.id;
      } else {
        // ✅ Create new promo code with values from DTO or defaults
        const newPromo = await this.prisma.promoCode.create({
          data: {
            code: promoCode,
            description: createOfferDto.description || `Promo code for ${createOfferDto.title}`,
            discountType: createOfferDto.promoDiscountType || 'percentage',
            discountValue: createOfferDto.promoDiscountValue || 10,
            minOrderAmount: createOfferDto.promoMinOrderAmount || 0,
            maxDiscount: createOfferDto.promoMaxDiscount || null,
            usageLimit: createOfferDto.promoUsageLimit || null,
            usagePerUser: createOfferDto.promoUsagePerUser || 1,
            applicableOn: 'all',
            categoryIds: [],
            productIds: [],
            startDate: start,
            endDate: end,
            isActive: true,
          },
        });
        promoCodeId = newPromo.id;
      }
    }

    // Create the offer
    return this.prisma.offer.create({
      data: {
        title: createOfferDto.title,
        offerType,
        category: createOfferDto.category,
        customerId: targetType === 'General' ? null : customerId,
        targetType,
        quantity: createOfferDto.quantity,
        quantityOffer: createOfferDto.quantityOffer,
        target: createOfferDto.target,
        promoCode: promoCode || null,
        startDate: start,
        endDate: end,
        description: createOfferDto.description,
        imageUrl: createOfferDto.imageUrl,
        status: createOfferDto.status || 'active',
      },
      include: {
        customer: {
          select: { id: true, userId: true },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.offer.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        customer: {
          select: { id: true, userId: true },
        },
      },
    });
  }

  async findOne(id: string) {
    const offer = await this.prisma.offer.findUnique({
      where: { id },
      include: {
        customer: {
          select: { id: true, userId: true },
        },
      },
    });

    if (!offer) {
      throw new NotFoundException(`Offer with ID ${id} not found`);
    }

    return offer;
  }

  async update(id: string, updateOfferDto: UpdateOfferDto) {
    const existingOffer = await this.prisma.offer.findUnique({ where: { id } });
    if (!existingOffer) {
      throw new NotFoundException(`Offer with ID ${id} not found`);
    }

    const start =
      updateOfferDto.startDate != null
        ? new Date(updateOfferDto.startDate)
        : existingOffer.startDate;
    const end =
      updateOfferDto.endDate != null
        ? new Date(updateOfferDto.endDate)
        : existingOffer.endDate;

    if (end <= start) {
      throw new BadRequestException('End date must be after start date');
    }

    const targetType = updateOfferDto.targetType ?? existingOffer.targetType;
    if (
      targetType !== 'General' &&
      !updateOfferDto.customerId &&
      !existingOffer.customerId
    ) {
      throw new BadRequestException(
        'Customer ID is required for non-general targets',
      );
    }

    const offerType = updateOfferDto.offerType ?? existingOffer.offerType;
    const newPromoCode = updateOfferDto.promoCode ?? existingOffer.promoCode;

    // ✅ Update or create promo code if offer type is "Promo Code"
    if (offerType === 'Promo Code' && newPromoCode) {
      const existingPromo = await this.prisma.promoCode.findUnique({
        where: { code: newPromoCode },
      });

      if (existingPromo) {
        await this.prisma.promoCode.update({
          where: { id: existingPromo.id },
          data: {
            startDate: start,
            endDate: end,
            isActive: updateOfferDto.status === 'active',
          },
        });
      } else {
        await this.prisma.promoCode.create({
          data: {
            code: newPromoCode,
            description: updateOfferDto.description || existingOffer.description,
            discountType: 'percentage',
            discountValue: 10,
            startDate: start,
            endDate: end,
            isActive: updateOfferDto.status === 'active',
          },
        });
      }
    }

    return this.prisma.offer.update({
      where: { id },
      data: {
        title: updateOfferDto.title ?? existingOffer.title,
        offerType,
        category: updateOfferDto.category ?? existingOffer.category,
        customerId:
          targetType === 'General'
            ? null
            : updateOfferDto.customerId ?? existingOffer.customerId,
        targetType,
        quantity: updateOfferDto.quantity ?? existingOffer.quantity,
        quantityOffer:
          updateOfferDto.quantityOffer ?? existingOffer.quantityOffer,
        target: updateOfferDto.target ?? existingOffer.target,
        promoCode: newPromoCode,
        startDate: start,
        endDate: end,
        description: updateOfferDto.description ?? existingOffer.description,
        imageUrl: updateOfferDto.imageUrl ?? existingOffer.imageUrl,
        status: updateOfferDto.status ?? existingOffer.status,
      },
      include: {
        customer: {
          select: { id: true, userId: true },
        },
      },
    });
  }

  async remove(id: string) {
    const offer = await this.prisma.offer.findUnique({ where: { id } });
    if (!offer) {
      throw new NotFoundException(`Offer with ID ${id} not found`);
    }

    await this.prisma.offer.delete({ where: { id } });
    return { message: 'Offer deleted successfully' };
  }

  async toggleStatus(id: string) {
    const offer = await this.prisma.offer.findUnique({ where: { id } });
    if (!offer) {
      throw new NotFoundException(`Offer with ID ${id} not found`);
    }

    const newStatus = offer.status === 'active' ? 'inactive' : 'active';

    // ✅ Update associated promo code status
    if (offer.promoCode && offer.offerType === 'Promo Code') {
      await this.prisma.promoCode.updateMany({
        where: { code: offer.promoCode },
        data: { isActive: newStatus === 'active' },
      });
    }

    return this.prisma.offer.update({
      where: { id },
      data: { status: newStatus },
      include: {
        customer: {
          select: { id: true, userId: true },
        },
      },
    });
  }

  async getActiveOffers() {
    const now = new Date();
    return this.prisma.offer.findMany({
      where: {
        status: 'active',
        startDate: { lte: now },
        endDate: { gte: now },
      },
      orderBy: { createdAt: 'desc' },
      include: {
        customer: {
          select: { id: true, userId: true },
        },
      },
    });
  }

 
  async getPromoCodeByCode(code: string) {
    const promoCode = await this.prisma.promoCode.findUnique({
      where: { code },
    });

    if (!promoCode) {
      throw new NotFoundException(`Promo code "${code}" not found`);
    }

    return promoCode;
  }

 
  async getActivePromoCodes() {
    const now = new Date();
    return this.prisma.promoCode.findMany({
      where: {
        isActive: true,
        startDate: { lte: now },
        endDate: { gte: now },
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}