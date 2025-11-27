import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentStatusDto } from './dto/update-payment.dto';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async create(createPaymentDto: CreatePaymentDto) {
    const { orderId, method, amount } = createPaymentDto;

    // ✅ Verify order exists
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { payment: true },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    // ✅ Prevent duplicate payments
    if (order.payment) {
      throw new BadRequestException('Payment already exists for this order');
    }

    // ✅ Fix floating-point precision issue when comparing amounts
    if (Math.abs(order.totalAmount - amount) > 0.01) {
      throw new BadRequestException('Payment amount does not match order total');
    }

    // ✅ Create new payment
    return this.prisma.payment.create({
      data: {
        orderId,
        method,
        amount,
        status: 'pending',
      },
      include: {
        order: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                emailId: true,
              },
            },
            address: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.payment.findMany({
      include: {
        order: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                emailId: true,
              },
            },
            address: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { id },
      include: {
        order: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                emailId: true,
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
          },
        },
      },
    });

    if (!payment) {
      throw new NotFoundException(`Payment with ID ${id} not found`);
    }

    return payment;
  }

  async findByOrderId(orderId: string) {
    const payment = await this.prisma.payment.findUnique({
      where: { orderId },
      include: {
        order: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                emailId: true,
              },
            },
            address: true,
          },
        },
      },
    });

    if (!payment) {
      throw new NotFoundException(`Payment for order ${orderId} not found`);
    }

    return payment;
  }

  async updateStatus(id: string, updatePaymentStatusDto: UpdatePaymentStatusDto) {
    const payment = await this.findOne(id);

  
    const updatedPayment = await this.prisma.payment.update({
      where: { id },
      data: { status: updatePaymentStatusDto.status },
      include: {
        order: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                emailId: true,
              },
            },
            address: true,
          },
        },
      },
    });

   
    if (updatePaymentStatusDto.status === 'completed') {
      await this.prisma.order.update({
        where: { id: payment.orderId },
        data: { status: 'processing' },
      });
    } else if (updatePaymentStatusDto.status === 'failed') {
      await this.prisma.order.update({
        where: { id: payment.orderId },
        data: { status: 'cancelled' },
      });
    }

    return updatedPayment;
  }

  async processRefund(id: string) {
    const payment = await this.findOne(id);

    if (payment.status === 'refunded') {
      throw new BadRequestException('Payment is already refunded');
    }

    if (payment.status !== 'completed') {
      throw new BadRequestException('Only completed payments can be refunded');
    }

    return this.prisma.payment.update({
      where: { id },
      data: { status: 'refunded' },
      include: {
        order: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                emailId: true,
              },
            },
            address: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.payment.delete({
      where: { id },
    });
  }
}
