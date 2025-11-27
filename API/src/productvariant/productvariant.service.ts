import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductVariantDto } from './dto/create-productvariant.dto';
import { UpdateProductVariantDto } from './dto/update-productvariant.dto';

@Injectable()
export class ProductVariantService {
  constructor(private prisma: PrismaService) {}

  async create(createProductVariantDto: CreateProductVariantDto) {
    try {
      const product = await this.prisma.product.findUnique({
        where: { id: createProductVariantDto.productId },
      });
      if (!product) {
        throw new NotFoundException(
          `Product with ID "${createProductVariantDto.productId}" not found. Please create a product first.`,
        );
      }

      if (createProductVariantDto.sizeId) {
        const size = await this.prisma.size.findUnique({
          where: { id: createProductVariantDto.sizeId },
        });
        if (!size) {
          throw new NotFoundException(
            `Size with ID "${createProductVariantDto.sizeId}" not found. Please create a size first.`,
          );
        }
      }

      if (createProductVariantDto.colorId) {
        const color = await this.prisma.color.findUnique({
          where: { id: createProductVariantDto.colorId },
        });
        if (!color) {
          throw new NotFoundException(
            `Color with ID "${createProductVariantDto.colorId}" not found. Please create a color first.`,
          );
        }
      }

      if (createProductVariantDto.sku) {
        const existingSku = await this.prisma.productVariant.findUnique({
          where: { sku: createProductVariantDto.sku },
        });
        if (existingSku) {
          throw new BadRequestException(
            `SKU "${createProductVariantDto.sku}" already exists. Please use a unique SKU.`,
          );
        }
      }

      return await this.prisma.$transaction(async (tx) => {
        const variant = await tx.productVariant.create({
          data: {
            productId: createProductVariantDto.productId,
            sizeId: createProductVariantDto.sizeId || null,
            colorId: createProductVariantDto.colorId || null,
            sku: createProductVariantDto.sku || null,
            price: createProductVariantDto.price,
            variantType: 'default',
          },
          include: {
            product: {
              include: { brand: true, subcategory: true },
            },
            size: true,
            color: true,
          },
        });

        // Create stock entry if stock is provided
        if (createProductVariantDto.stock && createProductVariantDto.stock > 0) {
          const stockEntry = await tx.stock.create({
            data: {
              productVariantId: variant.id,
              quantity: createProductVariantDto.stock,
              reservedQuantity: 0,
              availableQuantity: createProductVariantDto.stock,
              minStockLevel: 10,
              reorderPoint: 20,
              lastRestocked: new Date(),
              isActive: true,
            },
          });

          await tx.stockMovement.create({
            data: {
              stockId: stockEntry.id,
              movementType: 'IN',
              quantity: createProductVariantDto.stock,
              previousQty: 0,
              newQty: createProductVariantDto.stock,
              reference: 'INITIAL_STOCK',
              reason: 'Initial variant stock creation',
            },
          });
        }

        // Return variant with stock info
        return await tx.productVariant.findUnique({
          where: { id: variant.id },
          include: {
            product: {
              include: { brand: true, subcategory: true },
            },
            size: true,
            color: true,
            stockInfo: true,
          },
        });
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      if (error.code === 'P2002') {
        throw new BadRequestException('Product variant SKU already exists.');
      }
      if (error.code === 'P2003') {
        throw new BadRequestException(
          'Foreign key constraint violated. Ensure Product, Size, and Color IDs exist.',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return await this.prisma.productVariant.findMany({
      include: {
        product: { include: { brand: true, subcategory: true } },
        size: true,
        color: true,
        stockInfo: true,
        orderItems: true,
        cartItems: true,
        wishlistItems: true,
      },
    });
  }

  async findOne(id: string) {
    const variant = await this.prisma.productVariant.findUnique({
      where: { id },
      include: {
        product: { include: { brand: true, subcategory: true } },
        size: true,
        color: true,
        stockInfo: {
          include: {
            stockMovements: {
              orderBy: { createdAt: 'desc' },
              take: 10,
            },
          },
        },
        orderItems: true,
        cartItems: true,
        wishlistItems: true,
      },
    });

    if (!variant) {
      throw new NotFoundException(`Product Variant with ID "${id}" not found`);
    }

    return variant;
  }

  async findByProduct(productId: string) {
    const product = await this.prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      throw new NotFoundException(`Product with ID "${productId}" not found`);
    }

    return await this.prisma.productVariant.findMany({
      where: { productId },
      include: {
        size: true,
        color: true,
        stockInfo: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(id: string, updateProductVariantDto: UpdateProductVariantDto) {
    try {
      const variant = await this.prisma.productVariant.findUnique({ where: { id } });
      if (!variant) {
        throw new NotFoundException(`Product Variant with ID "${id}" not found`);
      }

      if (updateProductVariantDto.sizeId) {
        const size = await this.prisma.size.findUnique({ where: { id: updateProductVariantDto.sizeId } });
        if (!size) throw new NotFoundException(`Size with ID "${updateProductVariantDto.sizeId}" not found`);
      }

      if (updateProductVariantDto.colorId) {
        const color = await this.prisma.color.findUnique({ where: { id: updateProductVariantDto.colorId } });
        if (!color) throw new NotFoundException(`Color with ID "${updateProductVariantDto.colorId}" not found`);
      }

      if (updateProductVariantDto.sku && updateProductVariantDto.sku !== variant.sku) {
        const existingSku = await this.prisma.productVariant.findUnique({ where: { sku: updateProductVariantDto.sku } });
        if (existingSku) throw new BadRequestException(`SKU "${updateProductVariantDto.sku}" already exists.`);
      }

      return await this.prisma.productVariant.update({
        where: { id },
        data: {
          sizeId: updateProductVariantDto.sizeId,
          colorId: updateProductVariantDto.colorId,
          sku: updateProductVariantDto.sku,
          price: updateProductVariantDto.price,
        },
        include: {
          product: { include: { brand: true, subcategory: true } },
          size: true,
          color: true,
          stockInfo: true,
        },
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) throw error;
      if (error.code === 'P2002') throw new BadRequestException('SKU already exists.');
      if (error.code === 'P2003') throw new BadRequestException('Foreign key constraint violated.');
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const variant = await this.prisma.productVariant.findUnique({ where: { id } });
      if (!variant) throw new NotFoundException(`Product Variant with ID "${id}" not found`);

      return await this.prisma.productVariant.delete({ where: { id } });
    } catch (error: any) {
      if (error.code === 'P2025') throw new NotFoundException(`Product Variant with ID "${id}" not found`);
      throw error;
    }
  }

  // Update stock - now uses Stock model
  async updateStock(id: string, quantity: number) {
    const variant = await this.prisma.productVariant.findUnique({
      where: { id },
      include: { stockInfo: true },
    });

    if (!variant) {
      throw new NotFoundException(`Product Variant with ID "${id}" not found`);
    }

    if (!variant.stockInfo) {
      throw new NotFoundException(`No stock entry found for variant ID "${id}". Please create stock first.`);
    }

    if (variant.stockInfo.availableQuantity < quantity) {
      throw new BadRequestException(
        `Insufficient stock. Available: ${variant.stockInfo.availableQuantity}, Requested: ${quantity}`
      );
    }

    // Update stock through Stock model
    const previousQty = variant.stockInfo.quantity;
    const newQty = previousQty - quantity;
    const newAvailable = variant.stockInfo.availableQuantity - quantity;

    return await this.prisma.$transaction(async (tx) => {
      const updatedStock = await tx.stock.update({
        where: { id: variant.stockInfo!.id },
        data: {
          quantity: newQty,
          availableQuantity: newAvailable,
        },
      });

      await tx.stockMovement.create({
        data: {
          stockId: updatedStock.id,
          movementType: 'OUT',
          quantity: quantity,
          previousQty: previousQty,
          newQty: newQty,
          reason: 'Stock update via variant service',
        },
      });

      return await tx.productVariant.findUnique({
        where: { id },
        include: { stockInfo: true },
      });
    });
  }

  // Get stock status
  async getStockStatus(id: string) {
    const variant = await this.prisma.productVariant.findUnique({
      where: { id },
      include: {
        product: true,
        size: true,
        color: true,
        stockInfo: true,
      },
    });

    if (!variant) {
      throw new NotFoundException(`Product Variant with ID "${id}" not found`);
    }

    const stockQuantity = variant.stockInfo?.availableQuantity || 0;

    return {
      id: variant.id,
      sku: variant.sku,
      price: variant.price,
      stockQuantity: stockQuantity,
      totalQuantity: variant.stockInfo?.quantity || 0,
      reservedQuantity: variant.stockInfo?.reservedQuantity || 0,
      availableQuantity: variant.stockInfo?.availableQuantity || 0,
      inStock: stockQuantity > 0,
      lowStock: stockQuantity < 10 && stockQuantity > 0,
      product: variant.product.name,
      size: variant.size?.name || null,
      color: variant.color?.name || null,
      stockInfo: variant.stockInfo,
    };
  }
}