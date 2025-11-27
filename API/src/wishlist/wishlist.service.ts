import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWishlistDto } from './dto/create-wishlist.dto';
import { AddWishlistItemDto } from './dto/add-wishlist-item.dto';

@Injectable()
export class WishlistService {
  constructor(private prisma: PrismaService) {}

  async create(createWishlistDto: CreateWishlistDto) {
    return this.prisma.wishlist.create({
      data: createWishlistDto,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
          },
        },
        items: {
          include: {
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
              },
            },
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.wishlist.findMany({
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
          },
        },
        items: {
          include: {
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
              },
            },
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const wishlist = await this.prisma.wishlist.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
          },
        },
        items: {
          include: {
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
              },
            },
          },
        },
      },
    });

    if (!wishlist) {
      throw new NotFoundException(`Wishlist with ID ${id} not found`);
    }

    return wishlist;
  }

  async findByUserId(userId: string) {
    const wishlist = await this.prisma.wishlist.findFirst({
      where: { userId },
      include: {
        items: {
          include: {
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
              },
            },
          },
        },
      },
    });

    if (!wishlist) {
      return this.create({ userId });
    }

    return wishlist;
  }

  async addItem(wishlistId: string, addWishlistItemDto: AddWishlistItemDto) {
    const wishlist = await this.findOne(wishlistId);
    
    const variant = await this.prisma.productVariant.findUnique({
      where: { id: addWishlistItemDto.productVariantId },
    });

    if (!variant) {
      throw new NotFoundException('Product variant not found');
    }

    const existingItem = await this.prisma.wishlistItem.findFirst({
      where: {
        wishlistId,
        productVariantId: addWishlistItemDto.productVariantId,
      },
    });

    if (existingItem) {
      throw new ConflictException('Item already exists in wishlist');
    }

    return this.prisma.wishlistItem.create({
      data: {
        wishlistId,
        productVariantId: addWishlistItemDto.productVariantId,
      },
      include: {
        productVariant: {
          include: {
            product: true,
            size: true,
            color: true,
          },
        },
      },
    });
  }

  async removeItem(itemId: string) {
    const item = await this.prisma.wishlistItem.findUnique({
      where: { id: itemId },
    });

    if (!item) {
      throw new NotFoundException('Wishlist item not found');
    }

    return this.prisma.wishlistItem.delete({
      where: { id: itemId },
    });
  }

  async clearWishlist(wishlistId: string) {
    await this.findOne(wishlistId);
    return this.prisma.wishlistItem.deleteMany({
      where: { wishlistId },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.wishlist.delete({
      where: { id },
    });
  }
}
