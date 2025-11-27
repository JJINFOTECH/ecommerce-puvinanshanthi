import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
  constructor(private prisma: PrismaService) {}

  async create(createAddressDto: CreateAddressDto) {
    const userExists = await this.prisma.user.findUnique({
      where: { id: createAddressDto.userId },
    });

    if (!userExists) {
      throw new NotFoundException(
        `User with ID ${createAddressDto.userId} not found`
      );
    }

    // If this is set as default, unset other default addresses
    if (createAddressDto.isDefault) {
      await this.prisma.address.updateMany({
        where: { 
          userId: createAddressDto.userId,
          isDefault: true 
        },
        data: { isDefault: false },
      });
    }

    // If this is the first address, make it default
    const addressCount = await this.prisma.address.count({
      where: { userId: createAddressDto.userId },
    });

    const isDefault = createAddressDto.isDefault ?? (addressCount === 0);

    try {
      return await this.prisma.address.create({
        data: {
          userId: createAddressDto.userId,
          addressType: createAddressDto.addressType || 'home',
          fullName: createAddressDto.fullName,
          mobileNumber: createAddressDto.mobileNumber,
          address1: createAddressDto.address1,
          address2: createAddressDto.address2,
          landmark: createAddressDto.landmark,
          city: createAddressDto.city,
          state: createAddressDto.state,
          country: createAddressDto.country,
          zipCode: createAddressDto.zipCode,
          isDefault: isDefault,
        },
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              emailId: true,
            },
          },
        },
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unexpected error occurred';
      throw new BadRequestException(`Failed to create address: ${message}`);
    }
  }

  async findAll() {
    return this.prisma.address.findMany({
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
          },
        },
      },
      orderBy: [
        { isDefault: 'desc' },
        { createdAt: 'desc' }
      ],
    });
  }

  async findOne(id: string) {
    const address = await this.prisma.address.findUnique({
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
      },
    });

    if (!address) {
      throw new NotFoundException(`Address with ID ${id} not found`);
    }

    return address;
  }

  async findByUserId(userId: string) {
    const userExists = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!userExists) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const addresses = await this.prisma.address.findMany({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
          },
        },
      },
      orderBy: [
        { isDefault: 'desc' },
        { createdAt: 'desc' }
      ],
    });

    return addresses;
  }

  async setDefault(id: string) {
    const address = await this.findOne(id);

    // Unset other default addresses for this user
    await this.prisma.address.updateMany({
      where: { 
        userId: address.userId,
        isDefault: true,
        id: { not: id }
      },
      data: { isDefault: false },
    });

    // Set this address as default
    return await this.prisma.address.update({
      where: { id },
      data: { isDefault: true },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            emailId: true,
          },
        },
      },
    });
  }

  async update(id: string, updateAddressDto: UpdateAddressDto) {
    await this.findOne(id);

    if (updateAddressDto.userId) {
      const userExists = await this.prisma.user.findUnique({
        where: { id: updateAddressDto.userId },
      });
      if (!userExists) {
        throw new NotFoundException(
          `User with ID ${updateAddressDto.userId} not found`
        );
      }
    }

    // If setting this as default, unset other defaults
    if (updateAddressDto.isDefault) {
      const currentAddress = await this.prisma.address.findUnique({
        where: { id },
        select: { userId: true },
      });

      if (currentAddress) {
        await this.prisma.address.updateMany({
          where: { 
            userId: currentAddress.userId,
            isDefault: true,
            id: { not: id }
          },
          data: { isDefault: false },
        });
      }
    }

    try {
      return await this.prisma.address.update({
        where: { id },
        data: updateAddressDto,
        include: {
          user: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              emailId: true,
            },
          },
        },
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unexpected error occurred';
      throw new BadRequestException(`Failed to update address: ${message}`);
    }
  }

  async remove(id: string) {
    const address = await this.findOne(id);

    try {
      const deleted = await this.prisma.address.delete({
        where: { id },
      });

      // If deleted address was default, set another as default
      if (address.isDefault) {
        const nextAddress = await this.prisma.address.findFirst({
          where: { userId: address.userId },
          orderBy: { createdAt: 'desc' },
        });

        if (nextAddress) {
          await this.prisma.address.update({
            where: { id: nextAddress.id },
            data: { isDefault: true },
          });
        }
      }

      return deleted;
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unexpected error occurred';
      throw new BadRequestException(`Failed to delete address: ${message}`);
    }
  }
}