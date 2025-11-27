import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorator/roles.decorator';


@ApiTags('customers')
@Controller('customers')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Post()
  @ApiOperation({ summary: 'Create customer profile for current user' })
  @ApiResponse({ status: 201, description: 'Customer profile created successfully.' })
  @ApiResponse({ status: 400, description: 'Customer profile already exists.' })
  async create(@Request() req: any, @Body() createCustomerDto: CreateCustomerDto) {
    const customer = await this.customerService.create(req.user.id, createCustomerDto);
    return { message: 'Customer profile created successfully', customer };
  }

  @Get()
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get all customers (Admin only)' })
  @ApiQuery({ name: 'q', required: false, description: 'Search query' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Customers retrieved successfully.' })
  async findAll(@Query() query: any) {
    return this.customerService.findAll(query);
  }

  @Get('me')
  @ApiOperation({ summary: 'Get current user customer profile' })
  @ApiResponse({ status: 200, description: 'Customer profile retrieved successfully.' })
  @ApiResponse({ status: 404, description: 'Customer profile not found.' })
  async getMyProfile(@Request() req: any) {
    return this.customerService.findByUserId(req.user.id);
  }

  @Get(':id')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get customer by ID (Admin only)' })
  @ApiResponse({ status: 200, description: 'Customer retrieved successfully.' })
  @ApiResponse({ status: 404, description: 'Customer not found.' })
  async findOne(@Param('id') id: string) {
    return this.customerService.findOne(id);
  }

  @Patch('me')
  @ApiOperation({ summary: 'Update current user customer profile' })
  @ApiResponse({ status: 200, description: 'Customer profile updated successfully.' })
  @ApiResponse({ status: 404, description: 'Customer profile not found.' })
  async updateMyProfile(@Request() req: any, @Body() updateCustomerDto: UpdateCustomerDto) {
    const customer = await this.customerService.findByUserId(req.user.id);
    const updated = await this.customerService.update(customer.id, updateCustomerDto);
    return { message: 'Customer profile updated successfully', customer: updated };
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Update customer by ID (Admin only)' })
  @ApiResponse({ status: 200, description: 'Customer updated successfully.' })
  @ApiResponse({ status: 404, description: 'Customer not found.' })
  async update(@Param('id') id: string, @Body() updateCustomerDto: UpdateCustomerDto) {
    const customer = await this.customerService.update(id, updateCustomerDto);
    return { message: 'Customer updated successfully', customer };
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Delete customer by ID (Admin only)' })
  @ApiResponse({ status: 200, description: 'Customer deleted successfully.' })
  @ApiResponse({ status: 404, description: 'Customer not found.' })
  async remove(@Param('id') id: string) {
    return this.customerService.remove(id);
  }

  @Post('loyalty/add')
  @UseGuards(RolesGuard)
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Add loyalty points to customer (Admin only)' })
  @ApiResponse({ status: 200, description: 'Loyalty points added successfully.' })
  async addLoyaltyPoints(@Body() body: { userId: string; points: number }) {
    const customer = await this.customerService.addLoyaltyPoints(body.userId, body.points);
    return { message: 'Loyalty points added successfully', customer };
  }

  @Post('loyalty/redeem')
  @ApiOperation({ summary: 'Redeem loyalty points' })
  @ApiResponse({ status: 200, description: 'Loyalty points redeemed successfully.' })
  async redeemLoyaltyPoints(@Request() req: any, @Body() body: { points: number }) {
    const customer = await this.customerService.redeemLoyaltyPoints(req.user.id, body.points);
    return { message: 'Loyalty points redeemed successfully', customer };
  }
}