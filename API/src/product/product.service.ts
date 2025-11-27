import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto, CreateProductVariantDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  private readonly includeRelations = {
    subcategory: {
      include: {
        category: true,
      },
    },
    brand: true,
    variants: {
      include: {
        size: true,
        color: true,
        stockInfo: true,
      },
    },
    stockInfo: true,
    reviews: {
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    },
  };

  async create(createProductDto: CreateProductDto) {
    try {
      const subcategory = await this.prisma.subcategory.findUnique({
        where: { id: createProductDto.subcategoryId },
      });
      if (!subcategory) {
        throw new NotFoundException(
          `Subcategory with ID "${createProductDto.subcategoryId}" not found. Please create a subcategory first.`,
        );
      }

      if (createProductDto.brandId) {
        const brand = await this.prisma.brand.findUnique({
          where: { id: createProductDto.brandId },
        });
        if (!brand) {
          throw new NotFoundException(
            `Brand with ID "${createProductDto.brandId}" not found. Please create a brand first.`,
          );
        }
      }

      if (createProductDto.sku) {
        const existingProductSku = await this.prisma.product.findUnique({
          where: { sku: createProductDto.sku },
        });
        if (existingProductSku) {
          throw new BadRequestException(
            `Product SKU "${createProductDto.sku}" already exists. Please use a unique SKU.`,
          );
        }
      }

      // Ensure variants is an array
      const variants = Array.isArray(createProductDto.variants) 
        ? createProductDto.variants 
        : [];

      if (variants.length > 0) {
        const skus = variants
          .filter((v: CreateProductVariantDto) => v.sku)
          .map((v: CreateProductVariantDto) => v.sku as string);
        const duplicateSkus = skus.filter((sku: string, index: number) => skus.indexOf(sku) !== index);
        if (duplicateSkus.length > 0) {
          throw new BadRequestException(
            `Duplicate variant SKUs found in request: ${duplicateSkus.join(', ')}. Each variant must have a unique SKU.`,
          );
        }

        for (const variant of variants) {
          if (variant.sku) {
            const existingSku = await this.prisma.productVariant.findUnique({
              where: { sku: variant.sku },
            });
            if (existingSku) {
              throw new BadRequestException(
                `SKU "${variant.sku}" already exists. Please use a unique SKU.`,
              );
            }
          }

          if (variant.sizeId) {
            const size = await this.prisma.size.findUnique({
              where: { id: variant.sizeId },
            });
            if (!size) {
              throw new NotFoundException(
                `Size with ID "${variant.sizeId}" not found. Please create the size first.`,
              );
            }
          }

          if (variant.colorId) {
            const color = await this.prisma.color.findUnique({
              where: { id: variant.colorId },
            });
            if (!color) {
              throw new NotFoundException(
                `Color with ID "${variant.colorId}" not found. Please create the color first.`,
              );
            }
          }
        }
      }

      // Ensure tags is an array
      const tags = Array.isArray(createProductDto.tags) 
        ? createProductDto.tags 
        : [];

      const product = await this.prisma.$transaction(async (tx) => {
        const newProduct = await tx.product.create({
          data: {
            subcategoryId: createProductDto.subcategoryId,
            brandId: createProductDto.brandId || null,
            name: createProductDto.name,
            description: createProductDto.description || null,
            sku: createProductDto.sku || null,
            basePrice: createProductDto.basePrice,
            gender: createProductDto.gender || null,
            imageUrls: createProductDto.imageUrls || [],
            thumbnail: createProductDto.thumbnail || null,
            cgst: createProductDto.cgst || null,
            sgst: createProductDto.sgst || null,
            igst: createProductDto.igst || null,
            hsnCode: createProductDto.hsnCode || null,
            weight: createProductDto.weight || null,
            dimensions: createProductDto.dimensions || null,
            material: createProductDto.material || null,
            careInstructions: createProductDto.careInstructions || null,
            returnPolicy: createProductDto.returnPolicy || null,
            warranty: createProductDto.warranty || null,
            isFeatured: createProductDto.isFeatured ?? false,
            isActive: createProductDto.isActive ?? true,
            tags: tags,
          },
        });

        if (variants.length > 0) {
          for (const variant of variants) {
            const newVariant = await tx.productVariant.create({
              data: {
                productId: newProduct.id,
                variantType: variant.variantType,
                sizeId: variant.sizeId || null,
                colorId: variant.colorId || null,
                sku: variant.sku || null,
                length: variant.length || null,
                width: variant.width || null,
                height: variant.height || null,
                discount: variant.discount || 0,
                price: variant.price,
                imageUrl: variant.imageUrl || null,
                isActive: variant.isActive ?? true,
              },
            });

            if (variant.stock && variant.stock > 0) {
              const stockEntry = await tx.stock.create({
                data: {
                  productVariantId: newVariant.id,
                  quantity: variant.stock,
                  reservedQuantity: 0,
                  availableQuantity: variant.stock,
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
                  quantity: variant.stock,
                  previousQty: 0,
                  newQty: variant.stock,
                  reference: 'INITIAL_STOCK',
                  reason: 'Initial variant stock creation',
                },
              });
            }
          }
        }

        if (createProductDto.stock && createProductDto.stock > 0 && variants.length === 0) {
          const stockEntry = await tx.stock.create({
            data: {
              productId: newProduct.id,
              quantity: createProductDto.stock,
              reservedQuantity: 0,
              availableQuantity: createProductDto.stock,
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
              quantity: createProductDto.stock,
              previousQty: 0,
              newQty: createProductDto.stock,
              reference: 'INITIAL_STOCK',
              reason: 'Initial product stock creation',
            },
          });
        }

        return await tx.product.findUnique({
          where: { id: newProduct.id },
          include: this.includeRelations,
        });
      });

      return product;
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      if (error.code === 'P2002') {
        throw new BadRequestException('SKU already exists. Please use a unique SKU.');
      }
      if (error.code === 'P2003') {
        throw new BadRequestException(
          'Foreign key constraint violated. Please check if all referenced entities exist.',
        );
      }
      throw error;
    }
  }

  async findAll(subcategoryId?: string, brandId?: string) {
    const where: any = {};

    // Only validate if IDs are provided
    if (subcategoryId && subcategoryId.trim()) {
      const subcategoryExists = await this.prisma.subcategory.findUnique({
        where: { id: subcategoryId },
      });
      if (!subcategoryExists) {
        throw new NotFoundException(
          `Subcategory with ID "${subcategoryId}" not found`,
        );
      }
      where.subcategoryId = subcategoryId;
    }

    if (brandId && brandId.trim()) {
      const brandExists = await this.prisma.brand.findUnique({
        where: { id: brandId },
      });
      if (!brandExists) {
        throw new NotFoundException(`Brand with ID "${brandId}" not found`);
      }
      where.brandId = brandId;
    }

    // Return all products if no filters provided
    return await this.prisma.product.findMany({
      where,
      include: this.includeRelations,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: {
        ...this.includeRelations,
        variants: {
          include: {
            size: true,
            color: true,
            stockInfo: {
              include: {
                stockMovements: {
                  orderBy: { createdAt: 'desc' },
                  take: 5,
                },
              },
            },
            orderItems: true,
            cartItems: true,
            wishlistItems: true,
          },
        },
        stockInfo: {
          include: {
            stockMovements: {
              orderBy: { createdAt: 'desc' },
              take: 5,
            },
          },
        },
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!product) {
      throw new NotFoundException(
        `Product with ID "${id}" not found`,
      );
    }

    return product;
  }

  async findBySubcategory(subcategoryId: string) {
    const subcategoryExists = await this.prisma.subcategory.findUnique({
      where: { id: subcategoryId },
    });
    if (!subcategoryExists) {
      throw new NotFoundException(
        `Subcategory with ID "${subcategoryId}" not found`,
      );
    }

    return await this.prisma.product.findMany({
      where: { subcategoryId },
      include: this.includeRelations,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    try {
      const product = await this.prisma.product.findUnique({
        where: { id },
      });
      if (!product) {
        throw new NotFoundException(
          `Product with ID "${id}" not found`,
        );
      }

      if (updateProductDto.subcategoryId) {
        const subcategory = await this.prisma.subcategory.findUnique({
          where: { id: updateProductDto.subcategoryId },
        });
        if (!subcategory) {
          throw new NotFoundException(
            `Subcategory with ID "${updateProductDto.subcategoryId}" not found`,
          );
        }
      }

      if (updateProductDto.brandId) {
        const brand = await this.prisma.brand.findUnique({
          where: { id: updateProductDto.brandId },
        });
        if (!brand) {
          throw new NotFoundException(
            `Brand with ID "${updateProductDto.brandId}" not found`,
          );
        }
      }

      if (updateProductDto.sku && updateProductDto.sku !== product.sku) {
        const existingProductSku = await this.prisma.product.findUnique({
          where: { sku: updateProductDto.sku },
        });
        if (existingProductSku) {
          throw new BadRequestException(
            `Product SKU "${updateProductDto.sku}" already exists. Please use a unique SKU.`,
          );
        }
      }

      // Ensure tags is an array if provided
      const tags = updateProductDto.tags 
        ? (Array.isArray(updateProductDto.tags) ? updateProductDto.tags : [])
        : undefined;

      return await this.prisma.product.update({
        where: { id },
        data: {
          name: updateProductDto.name,
          description: updateProductDto.description,
          brandId: updateProductDto.brandId,
          subcategoryId: updateProductDto.subcategoryId,
          sku: updateProductDto.sku,
          basePrice: updateProductDto.basePrice,
          gender: updateProductDto.gender,
          imageUrls: updateProductDto.imageUrls,
          thumbnail: updateProductDto.thumbnail,
          cgst: updateProductDto.cgst,
          sgst: updateProductDto.sgst,
          igst: updateProductDto.igst,
          hsnCode: updateProductDto.hsnCode,
          weight: updateProductDto.weight,
          dimensions: updateProductDto.dimensions,
          material: updateProductDto.material,
          careInstructions: updateProductDto.careInstructions,
          returnPolicy: updateProductDto.returnPolicy,
          warranty: updateProductDto.warranty,
          isFeatured: updateProductDto.isFeatured,
          isActive: updateProductDto.isActive,
          tags: tags,
        },
        include: this.includeRelations,
      });
    } catch (error: any) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error;
      }
      if (error.code === 'P2002') {
        throw new BadRequestException('SKU already exists. Please use a unique SKU.');
      }
      if (error.code === 'P2003') {
        throw new BadRequestException(
          'Foreign key constraint violated. Please check if all referenced entities exist.',
        );
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      const product = await this.prisma.product.findUnique({
        where: { id },
      });
      if (!product) {
        throw new NotFoundException(
          `Product with ID "${id}" not found`,
        );
      }

      return await this.prisma.product.delete({
        where: { id },
      });
    } catch (error: any) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      if (error.code === 'P2025') {
        throw new NotFoundException(`Product with ID "${id}" not found`);
      }
      throw error;
    }
  }

  async search(query: string) {
    if (!query || query.trim().length === 0) {
      throw new BadRequestException('Search query cannot be empty');
    }

    return await this.prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { brand: { name: { contains: query, mode: 'insensitive' } } },
          { tags: { has: query } },
          { material: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: this.includeRelations,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}