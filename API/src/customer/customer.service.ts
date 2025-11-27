import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomerService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, createCustomerDto: CreateCustomerDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { customer: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.customer) {
      throw new BadRequestException('Customer profile already exists for this user');
    }

    return this.prisma.customer.create({
      data: {
        userId,
        ...createCustomerDto,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
            mobileNumber: true,
            createdAt: true,
          },
        },
      },
    });
  }

  async findAll(params: { page?: number; limit?: number; q?: string }) {
    const { page = 1, limit = 10, q } = params;

    const where: any = {};

    if (q) {
      where.user = {
        OR: [
          { firstName: { contains: q, mode: 'insensitive' } },
          { lastName: { contains: q, mode: 'insensitive' } },
          { emailId: { contains: q, mode: 'insensitive' } },
          { mobileNumber: { contains: q } },
        ],
      };
    }

    const [customers, total] = await this.prisma.$transaction([
      this.prisma.customer.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              emailId: true,
              mobileNumber: true,
              createdAt: true,
            },
          },
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.customer.count({ where }),
    ]);

    return {
      data: customers,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const customer = await this.prisma.customer.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
            mobileNumber: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    // Fetch orders for this customer
    const orders = await this.prisma.order.findMany({
      where: {
        userId: customer.userId,
      },
      include: {
        orderItems: {
          include: {
            productVariant: {
              include: {
                product: {
                  select: {
                    id: true,
                    name: true,
                    description: true,
                  },
                },
                size: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
                color: {
                  select: {
                    id: true,
                    name: true,
                    hexCode: true,
                  },
                },
              },
            },
          },
        },
        address: {
          select: {
            id: true,
            address1: true,
            address2: true,
            city: true,
            state: true,
            country: true,
            zipCode: true,
          },
        },
        payment: {
          select: {
            id: true,
            method: true,
            status: true,
            amount: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Calculate total spent and total orders
    const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const totalOrders = orders.length;

    return {
      ...customer,
      orders,
      totalSpent,
      totalOrders,
    };
  }

  async findByUserId(userId: string) {
    const customer = await this.prisma.customer.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
            mobileNumber: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });

    if (!customer) {
      throw new NotFoundException('Customer profile not found');
    }

    // Fetch orders for this customer
    const orders = await this.prisma.order.findMany({
      where: {
        userId: userId,
      },
      include: {
        orderItems: {
          include: {
            productVariant: {
              include: {
                product: {
                  select: {
                    id: true,
                    name: true,
                    description: true,
                  },
                },
                size: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
                color: {
                  select: {
                    id: true,
                    name: true,
                    hexCode: true,
                  },
                },
              },
            },
          },
        },
        address: {
          select: {
            id: true,
            address1: true,
            address2: true,
            city: true,
            state: true,
            country: true,
            zipCode: true,
          },
        },
        payment: {
          select: {
            id: true,
            method: true,
            status: true,
            amount: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Calculate total spent and total orders
    const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);
    const totalOrders = orders.length;

    return {
      ...customer,
      orders,
      totalSpent,
      totalOrders,
    };
  }

  async update(id: string, updateCustomerDto: UpdateCustomerDto) {
    const customer = await this.prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return this.prisma.customer.update({
      where: { id },
      data: updateCustomerDto,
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
      },
    });
  }

  async remove(id: string) {
    const customer = await this.prisma.customer.findUnique({
      where: { id },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    await this.prisma.customer.delete({
      where: { id },
    });

    return { message: 'Customer profile deleted successfully' };
  }

  async addLoyaltyPoints(userId: string, points: number) {
    const customer = await this.prisma.customer.findUnique({
      where: { userId },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return this.prisma.customer.update({
      where: { userId },
      data: {
        loyaltyPoints: {
          increment: points,
        },
      },
    });
  }

  async redeemLoyaltyPoints(userId: string, points: number) {
    const customer = await this.prisma.customer.findUnique({
      where: { userId },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    if (customer.loyaltyPoints < points) {
      throw new BadRequestException('Insufficient loyalty points');
    }

    return this.prisma.customer.update({
      where: { userId },
      data: {
        loyaltyPoints: {
          decrement: points,
        },
      },
    });
  }
}