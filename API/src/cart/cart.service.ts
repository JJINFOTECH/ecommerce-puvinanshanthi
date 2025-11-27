import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddCartItemDto, UpdateCartItemDto , CheckoutDto } from './dto/cart.dto';
import { OrderService } from '../order/order.service';

@Injectable()
export class CartService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly orderService: OrderService,
  ) {}

  // Get or create cart
  async createOrGetCart(userId: string) {
    let cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: { items: true },
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { userId },
        include: { items: true },
      });
    }

    return cart;
  }

  // Add item
  async addItem(userId: string, dto: AddCartItemDto) {
    const { productVariantId, quantity } = dto;
    const cart = await this.createOrGetCart(userId);

    const variant = await this.prisma.productVariant.findUnique({
      where: { id: productVariantId },
      include: { product: true },
    });

    if (!variant) {
      throw new NotFoundException(`Product variant not found for ID: ${productVariantId}`);
    }

    const existingItem = await this.prisma.cartItem.findUnique({
      where: { cartId_productVariantId: { cartId: cart.id, productVariantId } },
    });

    if (existingItem) {
      const updatedItem = await this.prisma.cartItem.update({
        where: { cartId_productVariantId: { cartId: cart.id, productVariantId } },
        data: { quantity: existingItem.quantity + quantity },
      });

      return {
        message: 'Item quantity updated successfully',
        data: updatedItem,
      };
    }

    const newItem = await this.prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId: variant.product.id,
        productVariantId,
        quantity,
      },
      include: { product: true, productVariant: true },
    });

    return {
      message: 'Item added to cart successfully',
      data: newItem,
    };
  }

  // Get cart
  async getCart(userId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: { product: true, productVariant: true },
        },
      },
    });

    if (!cart) throw new NotFoundException('Cart not found');
    return cart;
  }

  // Update item
  async updateItem(userId: string, dto: UpdateCartItemDto) {
    const cart = await this.prisma.cart.findUnique({ where: { userId } });
    if (!cart) throw new NotFoundException('Cart not found');

    const { productVariantId, quantity } = dto;

    const item = await this.prisma.cartItem.findUnique({
      where: { cartId_productVariantId: { cartId: cart.id, productVariantId } },
    });

    if (!item) throw new NotFoundException('Item not found');

    if (quantity <= 0) {
      await this.prisma.cartItem.delete({
        where: { cartId_productVariantId: { cartId: cart.id, productVariantId } },
      });
      return { message: 'Item removed' };
    }

    return this.prisma.cartItem.update({
      where: { cartId_productVariantId: { cartId: cart.id, productVariantId } },
      data: { quantity },
    });
  }

  // Remove item
  async removeItem(userId: string, productVariantId: string) {
    const cart = await this.prisma.cart.findUnique({ where: { userId } });
    if (!cart) throw new NotFoundException('Cart not found');

    await this.prisma.cartItem.delete({
      where: { cartId_productVariantId: { cartId: cart.id, productVariantId } },
    });

    return { message: 'Item removed successfully' };
  }

  // Clear cart
  async clearCart(userId: string) {
    const cart = await this.prisma.cart.findUnique({ where: { userId } });
    if (!cart) throw new NotFoundException('Cart not found');

    await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    return { message: 'Cart cleared successfully' };
  }

   async checkout(userId: string, dto: CheckoutDto) {
    // load cart with variant & product data
    const cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            product: true,
            productVariant: true,
          },
        },
      },
    });

    if (!cart) throw new NotFoundException('Cart not found');
    if (!cart.items || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    // validate address belongs to user
    const address = await this.prisma.address.findUnique({
      where: { id: dto.addressId },
    });
    if (!address) throw new NotFoundException('Address not found');
    if (address.userId !== userId) {
      throw new ForbiddenException('Address does not belong to user');
    }

    // compute order items and subtotal
    const orderItems = cart.items.map((it) => {
      const unitPrice = it.productVariant?.price ?? it.product?.basePrice ?? 0;
      return {
        productId: it.productId,
        productVariantId: it.productVariantId,
        quantity: it.quantity,
        unitPrice,
        totalPrice: unitPrice * it.quantity,
      };
    });

    const subtotal = orderItems.reduce((sum, it) => sum + (it.totalPrice ?? 0), 0);
    const totalAmount = subtotal; // minimal: no shipping/tax/discount applied here

    // Build create order DTO expected by OrderService.create
    const createOrderDto: any = {
      userId,
      addressId: dto.addressId,
      orderItems: orderItems.map(it => ({
        productId: it.productId,
        productVariantId: it.productVariantId,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
      })),
      subtotal,
      totalAmount,
      // Leave promoCode/shipping/notes out intentionally (per request)
    };

    // create order (OrderService should handle orderNumber generation, stock reservation etc.)
    const order = await this.orderService.create(createOrderDto);

    // clear cart items after successful order creation
    await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

    // return a concise, necessary order payload
    return {
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status ?? 'pending',
      subtotal: order.subtotal ?? subtotal,
      totalAmount: order.totalAmount ?? totalAmount,
      items: order.orderItems ?? createOrderDto.orderItems,
      createdAt: order.createdAt ?? new Date().toISOString(),
    };
  }

}
