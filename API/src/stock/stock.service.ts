import { Injectable, BadRequestException, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStockDto, ReserveStockDto, StockMovementDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';

@Injectable()
export class StockService {
  constructor(private prisma: PrismaService) {}

  async create(createStockDto: CreateStockDto) {
    try {
      if (!createStockDto.productId && !createStockDto.productVariantId) {
        throw new BadRequestException(
          'Either productId or productVariantId must be provided'
        );
      }

      if (createStockDto.productId && createStockDto.productVariantId) {
        throw new BadRequestException(
          'Cannot provide both productId and productVariantId. Choose one.'
        );
      }

      if (createStockDto.productId) {
        const product = await this.prisma.product.findUnique({
          where: { id: createStockDto.productId },
        });
        if (!product) {
          throw new NotFoundException(
            `Product with ID "${createStockDto.productId}" not found`
          );
        }

        const existingStock = await this.prisma.stock.findUnique({
          where: { productId: createStockDto.productId },
        });
        if (existingStock) {
          throw new ConflictException(
            `Stock already exists for product ID "${createStockDto.productId}"`
          );
        }
      }

      if (createStockDto.productVariantId) {
        const variant = await this.prisma.productVariant.findUnique({
          where: { id: createStockDto.productVariantId },
        });
        if (!variant) {
          throw new NotFoundException(
            `Product variant with ID "${createStockDto.productVariantId}" not found`
          );
        }

        const existingStock = await this.prisma.stock.findUnique({
          where: { productVariantId: createStockDto.productVariantId },
        });
        if (existingStock) {
          throw new ConflictException(
            `Stock already exists for product variant ID "${createStockDto.productVariantId}"`
          );
        }
      }

      const stock = await this.prisma.$transaction(async (tx) => {
        const newStock = await tx.stock.create({
          data: {
            productId: createStockDto.productId || null,
            productVariantId: createStockDto.productVariantId || null,
            quantity: createStockDto.quantity,
            reservedQuantity: 0,
            availableQuantity: createStockDto.quantity,
            isActive: true,
            lastRestocked: new Date(),
          },
          include: {
            product: {
              include: {
                subcategory: { include: { category: true } },
                brand: true,
              },
            },
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
              },
            },
          },
        });

        if (createStockDto.quantity > 0) {
          await tx.stockMovement.create({
            data: {
              stockId: newStock.id,
              movementType: 'IN',
              quantity: createStockDto.quantity,
              previousQty: 0,
              newQty: createStockDto.quantity,
              reference: 'INITIAL_STOCK',
              reason: 'Initial stock creation',
              notes: 'Initial stock entry',
            },
          });
        }

        return newStock;
      });

      return stock;
    } catch (error: any) {
      if (error instanceof NotFoundException || 
          error instanceof BadRequestException || 
          error instanceof ConflictException) {
        throw error;
      }
      throw error;
    }
  }

  async findAll() {
    return await this.prisma.stock.findMany({
      include: {
        product: {
          include: {
            subcategory: { include: { category: true } },
            brand: true,
          },
        },
        productVariant: {
          include: {
            product: true,
            size: true,
            color: true,
          },
        },
        stockMovements: {
          orderBy: { createdAt: 'desc' },
          take: 5,
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const stock = await this.prisma.stock.findUnique({
      where: { id },
      include: {
        product: {
          include: {
            subcategory: { include: { category: true } },
            brand: true,
          },
        },
        productVariant: {
          include: {
            product: true,
            size: true,
            color: true,
          },
        },
        stockMovements: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!stock) {
      throw new NotFoundException(`Stock with ID "${id}" not found`);
    }

    return stock;
  }

  async findByProduct(productId: string) {
    const stock = await this.prisma.stock.findUnique({
      where: { productId },
      include: {
        product: {
          include: {
            subcategory: { include: { category: true } },
            brand: true,
          },
        },
        stockMovements: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!stock) {
      throw new NotFoundException(`Stock for product ID "${productId}" not found`);
    }

    return stock;
  }

  async findByProductVariant(variantId: string) {
    const stock = await this.prisma.stock.findUnique({
      where: { productVariantId: variantId },
      include: {
        productVariant: {
          include: {
            product: true,
            size: true,
            color: true,
          },
        },
        stockMovements: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });

    if (!stock) {
      throw new NotFoundException(`Stock for variant ID "${variantId}" not found`);
    }

    return stock;
  }

  async getLowStock(threshold?: number) {
    const minThreshold = threshold ?? 20;
    
    return await this.prisma.stock.findMany({
      where: {
        availableQuantity: {
          lte: minThreshold,
        },
        isActive: true,
      },
      include: {
        product: {
          include: {
            subcategory: { include: { category: true } },
            brand: true,
          },
        },
        productVariant: {
          include: {
            product: true,
            size: true,
            color: true,
          },
        },
      },
      orderBy: { availableQuantity: 'asc' },
    });
  }

  async update(id: string, updateStockDto: UpdateStockDto) {
    try {
      const stock = await this.prisma.stock.findUnique({
        where: { id },
        include: {
          product: true,
          productVariant: true,
        },
      });

      if (!stock) {
        throw new NotFoundException(`Stock with ID "${id}" not found`);
      }

      if (updateStockDto.quantity === undefined) {
        throw new BadRequestException('Quantity is required for update');
      }

      const newQuantity = updateStockDto.quantity;
      const quantityChange = newQuantity - stock.quantity;
      let movementType: string | null = null;

      if (quantityChange > 0) {
        movementType = 'IN';
      } else if (quantityChange < 0) {
        movementType = 'OUT';
      }

      const newAvailableQuantity = newQuantity - stock.reservedQuantity;

      if (newAvailableQuantity < 0) {
        throw new BadRequestException(
          `Cannot update quantity. Reserved quantity (${stock.reservedQuantity}) exceeds new quantity (${newQuantity})`
        );
      }

      return await this.prisma.$transaction(async (tx) => {
        const updatedStock = await tx.stock.update({
          where: { id },
          data: {
            quantity: newQuantity,
            availableQuantity: newAvailableQuantity,
            lastRestocked: movementType === 'IN' ? new Date() : stock.lastRestocked,
          },
          include: {
            product: {
              include: {
                subcategory: { include: { category: true } },
                brand: true,
              },
            },
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
              },
            },
          },
        });

        if (movementType && quantityChange !== 0) {
          await tx.stockMovement.create({
            data: {
              stockId: id,
              movementType: movementType,
              quantity: Math.abs(quantityChange),
              previousQty: stock.quantity,
              newQty: newQuantity,
              reference: 'MANUAL_UPDATE',
              reason: updateStockDto.reason || (quantityChange > 0 
                ? 'Stock quantity increased' 
                : 'Stock quantity reduced'),
              notes: 'Manual quantity update',
            },
          });
        }

        return updatedStock;
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw error;
    }
  }

  async addStock(id: string, stockMovementDto: StockMovementDto) {
    try {
      const stock = await this.prisma.stock.findUnique({
        where: { id },
      });

      if (!stock) {
        throw new NotFoundException(`Stock with ID "${id}" not found`);
      }

      const validMovementTypes = ['IN', 'RETURN'];
      if (!validMovementTypes.includes(stockMovementDto.movementType)) {
        throw new BadRequestException(
          `Invalid movement type for adding stock. Use: ${validMovementTypes.join(', ')}`
        );
      }

      const previousQty = stock.quantity;
      const newQty = previousQty + stockMovementDto.quantity;
      const newAvailable = stock.availableQuantity + stockMovementDto.quantity;

      return await this.prisma.$transaction(async (tx) => {
        const updatedStock = await tx.stock.update({
          where: { id },
          data: {
            quantity: newQty,
            availableQuantity: newAvailable,
            lastRestocked: new Date(),
          },
          include: {
            product: {
              include: {
                subcategory: { include: { category: true } },
                brand: true,
              },
            },
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
              },
            },
          },
        });

        await tx.stockMovement.create({
          data: {
            stockId: id,
            movementType: stockMovementDto.movementType,
            quantity: stockMovementDto.quantity,
            previousQty,
            newQty,
            reference: null,
            reason: stockMovementDto.reason || 'Stock added',
            notes: null,
          },
        });

        return updatedStock;
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw error;
    }
  }

  async removeStock(id: string, stockMovementDto: StockMovementDto) {
    try {
      const stock = await this.prisma.stock.findUnique({
        where: { id },
      });

      if (!stock) {
        throw new NotFoundException(`Stock with ID "${id}" not found`);
      }

      const validMovementTypes = ['OUT', 'DAMAGED'];
      if (!validMovementTypes.includes(stockMovementDto.movementType)) {
        throw new BadRequestException(
          `Invalid movement type for removing stock. Use: ${validMovementTypes.join(', ')}`
        );
      }

      if (stock.availableQuantity < stockMovementDto.quantity) {
        throw new BadRequestException(
          `Insufficient available stock. Available: ${stock.availableQuantity}, Requested: ${stockMovementDto.quantity}`
        );
      }

      const previousQty = stock.quantity;
      const newQty = previousQty - stockMovementDto.quantity;
      const newAvailable = stock.availableQuantity - stockMovementDto.quantity;

      return await this.prisma.$transaction(async (tx) => {
        const updatedStock = await tx.stock.update({
          where: { id },
          data: {
            quantity: newQty,
            availableQuantity: newAvailable,
          },
          include: {
            product: {
              include: {
                subcategory: { include: { category: true } },
                brand: true,
              },
            },
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
              },
            },
          },
        });

        await tx.stockMovement.create({
          data: {
            stockId: id,
            movementType: stockMovementDto.movementType,
            quantity: stockMovementDto.quantity,
            previousQty,
            newQty,
            reference: null,
            reason: stockMovementDto.reason || 'Stock removed',
            notes: null,
          },
        });

        return updatedStock;
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw error;
    }
  }

  async adjustStock(id: string, stockMovementDto: StockMovementDto) {
    try {
      const stock = await this.prisma.stock.findUnique({
        where: { id },
      });

      if (!stock) {
        throw new NotFoundException(`Stock with ID "${id}" not found`);
      }

      if (stockMovementDto.movementType !== 'ADJUSTMENT') {
        throw new BadRequestException(
          'Movement type must be ADJUSTMENT for this operation'
        );
      }

      const previousQty = stock.quantity;
      const newQty = stockMovementDto.quantity;
      const difference = newQty - previousQty;
      const newAvailable = stock.availableQuantity + difference;

      if (newAvailable < 0) {
        throw new BadRequestException(
          `Adjustment would result in negative available quantity`
        );
      }

      return await this.prisma.$transaction(async (tx) => {
        const updatedStock = await tx.stock.update({
          where: { id },
          data: {
            quantity: newQty,
            availableQuantity: newAvailable,
            lastRestocked: difference > 0 ? new Date() : stock.lastRestocked,
          },
          include: {
            product: {
              include: {
                subcategory: { include: { category: true } },
                brand: true,
              },
            },
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
              },
            },
          },
        });

        await tx.stockMovement.create({
          data: {
            stockId: id,
            movementType: 'ADJUSTMENT',
            quantity: Math.abs(difference),
            previousQty,
            newQty,
            reference: null,
            reason: stockMovementDto.reason || 'Stock adjustment',
            notes: null,
          },
        });

        return updatedStock;
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw error;
    }
  }

  async reserveStock(id: string, reserveStockDto: ReserveStockDto) {
    try {
      const stock = await this.prisma.stock.findUnique({
        where: { id },
      });

      if (!stock) {
        throw new NotFoundException(`Stock with ID "${id}" not found`);
      }

      if (stock.availableQuantity < reserveStockDto.quantity) {
        throw new BadRequestException(
          `Insufficient available stock. Available: ${stock.availableQuantity}, Requested: ${reserveStockDto.quantity}`
        );
      }

      return await this.prisma.stock.update({
        where: { id },
        data: {
          reservedQuantity: stock.reservedQuantity + reserveStockDto.quantity,
          availableQuantity: stock.availableQuantity - reserveStockDto.quantity,
        },
        include: {
          product: true,
          productVariant: true,
        },
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw error;
    }
  }

  async releaseStock(id: string, reserveStockDto: ReserveStockDto) {
    try {
      const stock = await this.prisma.stock.findUnique({
        where: { id },
      });

      if (!stock) {
        throw new NotFoundException(`Stock with ID "${id}" not found`);
      }

      if (stock.reservedQuantity < reserveStockDto.quantity) {
        throw new BadRequestException(
          `Cannot release more than reserved. Reserved: ${stock.reservedQuantity}, Requested: ${reserveStockDto.quantity}`
        );
      }

      return await this.prisma.stock.update({
        where: { id },
        data: {
          reservedQuantity: stock.reservedQuantity - reserveStockDto.quantity,
          availableQuantity: stock.availableQuantity + reserveStockDto.quantity,
        },
        include: {
          product: true,
          productVariant: true,
        },
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      throw error;
    }
  }

  async getStockMovements(id: string) {
    const stock = await this.prisma.stock.findUnique({
      where: { id },
    });

    if (!stock) {
      throw new NotFoundException(`Stock with ID "${id}" not found`);
    }

    return await this.prisma.stockMovement.findMany({
      where: { stockId: id },
      orderBy: { createdAt: 'desc' },
    });
  }

  async remove(id: string) {
    try {
      const stock = await this.prisma.stock.findUnique({
        where: { id },
      });

      if (!stock) {
        throw new NotFoundException(`Stock with ID "${id}" not found`);
      }

      return await this.prisma.stock.delete({
        where: { id },
      });
    } catch (error: any) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      if (error.code === 'P2025') {
        throw new NotFoundException(`Stock with ID "${id}" not found`);
      }
      throw error;
    }
  }
}