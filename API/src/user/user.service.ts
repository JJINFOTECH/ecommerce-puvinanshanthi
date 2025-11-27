import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { Prisma, User } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  // ✅ Create new user based on roleId (UUID)
  async create(createUserDto: CreateUserDto): Promise<any> {
    const { firstName, lastName, mobileNumber, emailId, password, roleId } = createUserDto;

    // Check if user already exists
    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [{ emailId }, { mobileNumber }],
      },
    });

    if (existingUser) {
      throw new BadRequestException('Email or Mobile Number already exists');
    }

    // ✅ Validate roleId
    const role = await this.prisma.role.findUnique({ where: { id: roleId } });
    if (!role) {
      throw new NotFoundException('Invalid roleId — role does not exist');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Create user with role
    const result = await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          firstName,
          lastName,
          mobileNumber,
          emailId,
          password: hashedPassword,
          roleId, // direct UUID assignment
        },
        include: {
          role: true,
        },
      });

      // ✅ Auto-create customer profile if role is CUSTOMER
      if (role.name.toUpperCase() === 'CUSTOMER') {
        await tx.customer.create({
          data: {
            userId: user.id,
          },
        });
      }

      return user;
    });

    const { password: _, ...userWithoutPassword } = result;
    return userWithoutPassword;
  }

  // ✅ Fetch all users with filters
  async findAll(params: {
    q?: string;
    page?: number;
    limit?: number;
    roleName?: string;
  }) {
    const { q, page = 1, limit = 10, roleName } = params;

    const where: any = {};

    if (q) {
      where.OR = [
        { firstName: { contains: q, mode: 'insensitive' } },
        { lastName: { contains: q, mode: 'insensitive' } },
        { emailId: { contains: q, mode: 'insensitive' } },
        { mobileNumber: { contains: q } },
      ];
    }

    if (roleName) {
      where.role = {
        name: roleName,
      };
    }

    const [users, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          emailId: true,
          mobileNumber: true,
          role: {
            select: {
              id: true,
              name: true,
              description: true,
            },
          },
          customer: {
            select: {
              id: true,
              loyaltyPoints: true,
              profilePicture: true,
            },
          },
          createdAt: true,
          updatedAt: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prisma.user.count({ where }),
    ]);

    return {
      data: users,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // ✅ Find user by ID
  async findOne(id: string): Promise<any> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        role: true,
        customer: true,
      },
    });

    if (!user) throw new NotFoundException('User not found');

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  // ✅ Find user by Email (for Auth)
  async findByEmail(
    emailId: string,
  ): Promise<Prisma.UserGetPayload<{ include: { role: true } }> | null> {
    return this.prisma.user.findUnique({
      where: { emailId },
      include: { role: true },
    });
  }

  // ✅ Update user
  async update(id: string, updateUserDto: UpdateUserDto): Promise<any> {
    const existingUser = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!existingUser) throw new NotFoundException('User not found');

    // Check for duplicate email or mobile
    if (updateUserDto.emailId || updateUserDto.mobileNumber) {
      const duplicate = await this.prisma.user.findFirst({
        where: {
          AND: [
            { id: { not: id } },
            {
              OR: [
                updateUserDto.emailId ? { emailId: updateUserDto.emailId } : {},
                updateUserDto.mobileNumber ? { mobileNumber: updateUserDto.mobileNumber } : {},
              ],
            },
          ],
        },
      });

      if (duplicate) throw new BadRequestException('Email or Mobile Number already exists');
    }

    const updateData: any = { ...updateUserDto };

    // ✅ Handle password update
    if (updateUserDto.password) {
      updateData.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    // ✅ Handle roleId update
    if (updateUserDto.roleId) {
      const role = await this.prisma.role.findUnique({
        where: { id: updateUserDto.roleId },
      });

      if (!role) throw new BadRequestException('Invalid roleId');
      updateData.roleId = role.id;
    }

    const user = await this.prisma.user.update({
      where: { id },
      data: updateData,
      include: { role: true, customer: true },
    });

    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  // ✅ Delete user
  async remove(id: string): Promise<void> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) throw new NotFoundException('User not found');

    await this.prisma.user.delete({ where: { id } });
  }
}
