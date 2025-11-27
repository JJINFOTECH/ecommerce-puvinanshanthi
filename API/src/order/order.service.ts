import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order.dto';

interface OrderItemDetail {
  productVariantId: string;
  productName: string;
  variantDetails?: string | null;
  quantity: number;
  unitPrice: number;
  discount: number;
  tax: number;
  totalPrice: number;
}

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) { }


  async create(createOrderDto: CreateOrderDto) {
    const { userId, addressId, orderItems, promoCode, shippingCharge, notes } = createOrderDto;


    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    const address = await this.prisma.address.findFirst({
      where: { id: addressId, userId },
    });
    if (!address)
      throw new NotFoundException('Address not found or does not belong to user');


    const orderItemsWithDetails: OrderItemDetail[] = [];

    for (const item of orderItems) {
      const product = await this.prisma.product.findUnique({
        where: { id: item.productId },
        include: {
          variants: {
            include: {
              size: true,
              color: true,
              stockInfo: true,
            },
          },
          stockInfo: true,
        },
      });

      if (!product) {
        throw new NotFoundException(`Product with ID ${item.productId} not found`);
      }


      let variant = undefined;

      if (item.sizeId && item.colorId) {
        variant = product.variants.find(
          (v) => v.sizeId === item.sizeId && v.colorId === item.colorId && v.isActive,
        );
      } else if (item.sizeId) {
        variant = product.variants.find((v) => v.sizeId === item.sizeId && v.isActive);
      } else if (item.colorId) {
        variant = product.variants.find((v) => v.colorId === item.colorId && v.isActive);
      } else {

        variant = product.variants.find((v) => v.isActive);
      }

      if (!variant) {
        throw new NotFoundException(
          `No matching variant found for product ${product.name} with the specified size/color`,
        );
      }

      let availableStock = 0;
      let stockId: string | null = null;
      let useVariantStock = false;


      if (variant.stockInfo && variant.stockInfo.availableQuantity > 0) {

        availableStock = variant.stockInfo.availableQuantity;
        stockId = variant.stockInfo.id;
        useVariantStock = true;
      } else if (product.stockInfo && product.stockInfo.availableQuantity > 0) {

        availableStock = product.stockInfo.availableQuantity;
        stockId = product.stockInfo.id;
        useVariantStock = false;
      } else {

        throw new BadRequestException(
          `Insufficient stock for ${product.name}. Available: 0, Requested: ${item.quantity}`,
        );
      }

      if (availableStock < item.quantity) {
        throw new BadRequestException(
          `Insufficient stock for ${product.name}. Available: ${availableStock}, Requested: ${item.quantity}`,
        );
      }


      const unitPrice = variant.price;
      const discount = (variant.discount || 0) * item.quantity;

      const taxRate = product.cgst && product.sgst
        ? (product.cgst + product.sgst) / 100
        : product.igst
          ? product.igst / 100
          : 0;

      const taxAmount = (unitPrice * item.quantity - discount) * taxRate;
      const totalPrice = unitPrice * item.quantity - discount + taxAmount;


      const variantDetails = [
        variant.size ? `Size: ${variant.size.name}` : null,
        variant.color ? `Color: ${variant.color.name}` : null,
      ].filter(Boolean).join(', ') || null;

      orderItemsWithDetails.push({
        productVariantId: variant.id,
        productName: product.name,
        variantDetails,
        quantity: item.quantity,
        unitPrice,
        discount,
        tax: taxAmount,
        totalPrice,
      });
    }

    let promoCodeId: string | null = null;
    let promoDiscount = 0;

    if (promoCode) {
      const promo = await this.prisma.promoCode.findUnique({
        where: { code: promoCode },
      });

      if (!promo) {
        throw new NotFoundException(`Promo code "${promoCode}" not found`);
      }

      if (!promo.isActive) {
        throw new BadRequestException(`Promo code "${promoCode}" is not active`);
      }

      const now = new Date();
      const start = new Date(promo.startDate);
      const end = new Date(promo.endDate);


      if (now < start) {
        throw new BadRequestException(`Promo code "${promoCode}" is not yet active`);
      }

      if (now > end) {
        throw new BadRequestException(`Promo code "${promoCode}" has expired`);
      }

      if (promo.usageLimit && promo.usageCount >= promo.usageLimit) {
        throw new BadRequestException(`Promo code "${promoCode}" has reached its usage limit`);
      }

      const subtotalForPromo = orderItemsWithDetails.reduce(
        (sum, it) => sum + it.unitPrice * it.quantity,
        0,
      );

      if (promo.minOrderAmount && subtotalForPromo < promo.minOrderAmount) {
        throw new BadRequestException(
          `Minimum order amount of ₹${promo.minOrderAmount} required to use this promo code`,
        );
      }

      if (promo.discountType === 'percentage') {
        promoDiscount = (subtotalForPromo * promo.discountValue) / 100;
        if (promo.maxDiscount && promoDiscount > promo.maxDiscount) {
          promoDiscount = promo.maxDiscount;
        }
      } else {
        promoDiscount = promo.discountValue;
      }

      promoCodeId = promo.id;
    }


    const subtotal = orderItemsWithDetails.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );
    const taxAmount = orderItemsWithDetails.reduce((sum, item) => sum + item.tax, 0);
    const itemDiscount = orderItemsWithDetails.reduce((sum, item) => sum + item.discount, 0);
    const totalDiscount = itemDiscount + promoDiscount;
    const finalShippingCharge = shippingCharge || 0;
    const totalAmount = subtotal + taxAmount - totalDiscount + finalShippingCharge;


    const order = await this.prisma.$transaction(async (tx) => {
      const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          userId,
          addressId,
          subtotal,
          taxAmount,
          shippingCharge: finalShippingCharge,
          discount: totalDiscount,
          totalAmount,
          status: 'pending',
          paymentStatus: 'pending',
          promoCodeId,
          notes: notes || null,
          orderItems: {
            create: orderItemsWithDetails.map((it) => ({
              productVariantId: it.productVariantId,
              productName: it.productName,
              variantDetails: it.variantDetails,
              quantity: it.quantity,
              unitPrice: it.unitPrice,
              discount: it.discount,
              tax: it.tax,
              totalPrice: it.totalPrice,
            })),
          },
        },
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              emailId: true,
              mobileNumber: true,
            },
          },
          address: true,
          orderItems: {
            include: {
              productVariant: {
                include: {
                  product: {
                    include: {
                      stockInfo: true,
                    }
                  },
                  size: true,
                  color: true,
                  stockInfo: true,
                },
              },
            },
          },
          payment: true,
          promoCode: true,
        },
      });

      for (let i = 0; i < orderItemsWithDetails.length; i++) {
        const item = orderItemsWithDetails[i];
        const orderItem = orderItems[i];

        const variant = await tx.productVariant.findUnique({
          where: { id: item.productVariantId },
          include: {
            stockInfo: true,
            product: {
              include: {
                stockInfo: true,
              }
            }
          },
        });

        if (!variant) continue;

        let stockToUpdate = null;


        if (variant.stockInfo && variant.stockInfo.availableQuantity >= item.quantity) {

          stockToUpdate = variant.stockInfo;
        } else if (variant.product?.stockInfo && variant.product.stockInfo.availableQuantity >= item.quantity) {

          stockToUpdate = variant.product.stockInfo;
        }

        if (stockToUpdate) {
          await tx.stock.update({
            where: { id: stockToUpdate.id },
            data: {
              reservedQuantity: {
                increment: item.quantity,
              },
              availableQuantity: {
                decrement: item.quantity,
              },
            },
          });


          await tx.stockMovement.create({
            data: {
              stockId: stockToUpdate.id,
              movementType: 'OUT',
              quantity: item.quantity,
              previousQty: stockToUpdate.quantity,
              newQty: stockToUpdate.quantity,
              reference: orderNumber,
              reason: 'Order created - stock reserved',
            },
          });
        }
      }

      if (promoCodeId) {
        await tx.promoCode.update({
          where: { id: promoCodeId },
          data: { usageCount: { increment: 1 } },
        });
      }

      return newOrder;
    });

    return order;
  }


  async findAll() {
    return this.prisma.order.findMany({
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
            mobileNumber: true,
          },
        },
        address: true,
        orderItems: {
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
        payment: true,
        promoCode: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }


  async findOne(id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
            mobileNumber: true,
          },
        },
        address: true,
        orderItems: {
          include: {
            productVariant: {
              include: {
                product: true,
                size: true,
                color: true,
                stockInfo: true,
              },
            },
          },
        },
        payment: true,
        promoCode: true,
      },
    });

    if (!order) {
      throw new NotFoundException(`Order with ID ${id} not found`);
    }

    return order;
  }


  async findByUserId(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: {
        address: true,
        orderItems: {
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
        payment: true,
        promoCode: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // 🟢 Update order status
  async updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto) {
    const order = await this.findOne(id);

    return this.prisma.order.update({
      where: { id },
      data: {
        status: updateOrderStatusDto.status,
        paymentStatus: updateOrderStatusDto.paymentStatus,
        estimatedDelivery: updateOrderStatusDto.estimatedDelivery,
        deliveredAt: updateOrderStatusDto.status === 'delivered' ? new Date() : order.deliveredAt,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
            mobileNumber: true,
          },
        },
        address: true,
        orderItems: {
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
        payment: true,
        promoCode: true,
      },
    });
  }

  // 🟢 Fulfill order (mark as delivered and deduct from total stock)
  async fulfillOrder(id: string) {
    const order = await this.findOne(id);

    if (order.status === 'delivered') {
      throw new BadRequestException('Order is already delivered');
    }

    if (order.status === 'cancelled') {
      throw new BadRequestException('Cannot fulfill a cancelled order');
    }

    return await this.prisma.$transaction(async (tx) => {
      // Update order status
      const updatedOrder = await tx.order.update({
        where: { id },
        data: {
          status: 'delivered',
          deliveredAt: new Date(),
        },
        include: {
          orderItems: {
            include: {
              productVariant: {
                include: {
                  stockInfo: true,
                  product: {
                    include: {
                      stockInfo: true,
                    }
                  }
                },
              },
            },
          },
        },
      });

      // ✅ Deduct from total quantity and unreserve
      for (const item of updatedOrder.orderItems) {
        let stockToUpdate = null;

        if (item.productVariant.stockInfo) {
          stockToUpdate = item.productVariant.stockInfo;
        } else if (item.productVariant.product?.stockInfo) {
          stockToUpdate = item.productVariant.product.stockInfo;
        }

        if (stockToUpdate) {
          const currentStock = await tx.stock.findUnique({
            where: { id: stockToUpdate.id },
          });

          if (currentStock) {
            await tx.stock.update({
              where: { id: stockToUpdate.id },
              data: {
                quantity: {
                  decrement: item.quantity,
                },
                reservedQuantity: {
                  decrement: item.quantity,
                },
              },
            });

            // Create stock movement record
            await tx.stockMovement.create({
              data: {
                stockId: stockToUpdate.id,
                movementType: 'OUT',
                quantity: item.quantity,
                previousQty: currentStock.quantity,
                newQty: currentStock.quantity - item.quantity,
                reference: order.orderNumber,
                reason: 'Order fulfilled and delivered',
              },
            });
          }
        }
      }

      return updatedOrder;
    });
  }

  // 🟢 Cancel order
  async cancelOrder(id: string, cancelReason: string) {
    const order = await this.findOne(id);

    if (order.status === 'delivered') {
      throw new BadRequestException('Cannot cancel a delivered order');
    }

    if (order.status === 'cancelled') {
      throw new BadRequestException('Order is already cancelled');
    }

    return await this.prisma.$transaction(async (tx) => {
      // Update order status
      const updatedOrder = await tx.order.update({
        where: { id },
        data: {
          status: 'cancelled',
          cancelReason,
          cancelledAt: new Date(),
        },
        include: {
          orderItems: {
            include: {
              productVariant: {
                include: {
                  stockInfo: true,
                  product: {
                    include: {
                      stockInfo: true,
                    }
                  }
                },
              },
            },
          },
        },
      });

      // ✅ Release reserved stock (unreserve and add back to available)
      for (const item of updatedOrder.orderItems) {
        let stockToUpdate = null;

        if (item.productVariant.stockInfo) {
          stockToUpdate = item.productVariant.stockInfo;
        } else if (item.productVariant.product?.stockInfo) {
          stockToUpdate = item.productVariant.product.stockInfo;
        }

        if (stockToUpdate) {
          const currentStock = await tx.stock.findUnique({
            where: { id: stockToUpdate.id },
          });

          if (currentStock) {
            await tx.stock.update({
              where: { id: stockToUpdate.id },
              data: {
                reservedQuantity: {
                  decrement: item.quantity,
                },
                availableQuantity: {
                  increment: item.quantity,
                },
              },
            });

            // Create stock movement record
            await tx.stockMovement.create({
              data: {
                stockId: stockToUpdate.id,
                movementType: 'RETURN',
                quantity: item.quantity,
                previousQty: currentStock.quantity,
                newQty: currentStock.quantity,
                reference: order.orderNumber,
                reason: `Order cancelled: ${cancelReason}`,
              },
            });
          }
        }
      }

      return updatedOrder;
    });
  }

  // 🟢 Delete order (admin only - with stock restoration)
  async remove(id: string) {
    const order = await this.findOne(id);

    if (order.status !== 'cancelled') {
      throw new BadRequestException(
        'Only cancelled orders can be deleted. Please cancel the order first.'
      );
    }

    return this.prisma.order.delete({
      where: { id },
    });
  }

  // 🟢 Get order statistics
  async getOrderStats(userId?: string) {
    const where = userId ? { userId } : {};

    const [total, pending, processing, shipped, delivered, cancelled] = await Promise.all([
      this.prisma.order.count({ where }),
      this.prisma.order.count({ where: { ...where, status: 'pending' } }),
      this.prisma.order.count({ where: { ...where, status: 'processing' } }),
      this.prisma.order.count({ where: { ...where, status: 'shipped' } }),
      this.prisma.order.count({ where: { ...where, status: 'delivered' } }),
      this.prisma.order.count({ where: { ...where, status: 'cancelled' } }),
    ]);

    const totalRevenue = await this.prisma.order.aggregate({
      where: { ...where, status: 'delivered' },
      _sum: {
        totalAmount: true,
      },
    });

    return {
      total,
      pending,
      processing,
      shipped,
      delivered,
      cancelled,
      totalRevenue: totalRevenue._sum.totalAmount || 0,
    };
  }
}