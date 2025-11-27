import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { OrderService } from './order.service';
import { OrderEntity } from './dto/orderresponse.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto, CancelOrderDto } from './dto/update-order.dto';

@ApiTags('Orders')
@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({
    summary: 'Create a new order',
    description:
      'Creates a new order with multiple items. Provide product ID with optional size/color. System automatically finds the matching variant, validates stock, applies promo codes, and deducts from inventory.',
  })
  @ApiBody({
    type: CreateOrderDto,
    examples: {
      example1: {
        summary: 'Order with size and color',
        value: {
          userId: '123e4567-e89b-12d3-a456-426614174000',
          addressId: '123e4567-e89b-12d3-a456-426614174001',
          promoCode: 'SAVE10',
          shippingCharge: 50,
          notes: 'Please deliver before 5 PM',
          orderItems: [
            {
              productId: '123e4567-e89b-12d3-a456-426614174010',
              sizeId: '123e4567-e89b-12d3-a456-426614174003',
              colorId: '123e4567-e89b-12d3-a456-426614174004',
              quantity: 2,
            },
          ],
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Order created successfully',
    type: OrderEntity,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Insufficient stock, invalid promo code, or validation error',
    examples: {
      insufficientStock: {
        summary: 'Insufficient stock example',
        value: {
          statusCode: 400,
          message: 'Insufficient stock for Silk Saree. Available: 10, Requested: 15',
          error: 'Bad Request',
        },
      },
      invalidPromo: {
        summary: 'Invalid promo example',
        value: {
          statusCode: 400,
          message: 'Promo code "SAVE10" has expired',
          error: 'Bad Request',
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'User, address, product, or variant not found',
    examples: {
      productNotFound: {
        summary: 'Product not found example',
        value: {
          statusCode: 404,
          message: 'Product with ID "123e4567-e89b-12d3-a456-426614174010" not found',
          error: 'Not Found',
        },
      },
      variantNotFound: {
        summary: 'Variant not found example',
        value: {
          statusCode: 404,
          message:
            'No matching variant found for product Silk Saree with the specified size/color',
          error: 'Not Found',
        },
      },
    },
  })
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.orderService.create(createOrderDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all orders' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of all orders retrieved successfully',
    type: [OrderEntity],
  })
  findAll() {
    return this.orderService.findAll();
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get order statistics' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Order statistics retrieved successfully',
    schema: {
      example: {
        total: 150,
        pending: 25,
        processing: 30,
        shipped: 40,
        delivered: 45,
        cancelled: 10,
        totalRevenue: 250000,
      },
    },
  })
  getStats() {
    return this.orderService.getOrderStats();
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get orders by user ID' })
  @ApiParam({
    name: 'userId',
    description: 'User ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'User orders retrieved successfully',
    type: [OrderEntity],
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'User not found',
  })
  findByUserId(@Param('userId') userId: string) {
    return this.orderService.findByUserId(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single order by ID' })
  @ApiParam({
    name: 'id',
    description: 'Order ID',
    example: '123e4567-e89b-12d3-a456-426614174007',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Order retrieved successfully',
    type: OrderEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Order not found',
  })
  findOne(@Param('id') id: string) {
    return this.orderService.findOne(id);
  }

  @Patch(':id/status')
  @ApiOperation({
    summary: 'Update order status',
    description:
      'Updates the status of an order. Valid transitions: pending → processing → shipped → delivered. Automatically sets deliveredAt timestamp when status is delivered.',
  })
  @ApiParam({
    name: 'id',
    description: 'Order ID',
    example: '123e4567-e89b-12d3-a456-426614174007',
  })
  @ApiBody({
    type: UpdateOrderStatusDto,
    examples: {
      processing: {
        summary: 'Set to processing',
        value: {
          status: 'processing',
        },
      },
      shipped: {
        summary: 'Set to shipped with estimated delivery',
        value: {
          status: 'shipped',
          estimatedDelivery: '2025-11-15T10:00:00.000Z',
        },
      },
      delivered: {
        summary: 'Set to delivered',
        value: {
          status: 'delivered',
          paymentStatus: 'paid',
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Order status updated successfully',
    type: OrderEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Order not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid status transition',
  })
  updateStatus(
    @Param('id') id: string,
    @Body() updateOrderStatusDto: UpdateOrderStatusDto,
  ) {
    return this.orderService.updateStatus(id, updateOrderStatusDto);
  }

  @Patch(':id/fulfill')
  @ApiOperation({
    summary: 'Fulfill order',
    description: 'Marks order as delivered and deducts stock from inventory. Sets deliveredAt timestamp.',
  })
  @ApiParam({
    name: 'id',
    description: 'Order ID',
    example: '123e4567-e89b-12d3-a456-426614174007',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Order fulfilled successfully',
    type: OrderEntity,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Order already delivered or cancelled',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Order not found',
  })
  fulfillOrder(@Param('id') id: string) {
    return this.orderService.fulfillOrder(id);
  }

  @Patch(':id/cancel')
  @ApiOperation({
    summary: 'Cancel an order',
    description: 'Cancels an order and restores product stock. Cannot cancel delivered orders. Sets cancelledAt timestamp.',
  })
  @ApiParam({
    name: 'id',
    description: 'Order ID',
    example: '123e4567-e89b-12d3-a456-426614174007',
  })
  @ApiBody({
    type: CancelOrderDto,
    examples: {
      customerRequest: {
        summary: 'Customer requested cancellation',
        value: {
          cancelReason: 'Customer changed mind',
        },
      },
      outOfStock: {
        summary: 'Out of stock cancellation',
        value: {
          cancelReason: 'Product out of stock',
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Order cancelled successfully',
    type: OrderEntity,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Order already cancelled or delivered',
    examples: {
      alreadyCancelled: {
        summary: 'Already cancelled example',
        value: {
          statusCode: 400,
          message: 'Order is already cancelled',
          error: 'Bad Request',
        },
      },
      delivered: {
        summary: 'Delivered cannot be cancelled example',
        value: {
          statusCode: 400,
          message: 'Cannot cancel a delivered order',
          error: 'Bad Request',
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Order not found',
  })
  cancelOrder(@Param('id') id: string, @Body() cancelOrderDto: CancelOrderDto) {
    return this.orderService.cancelOrder(id, cancelOrderDto.cancelReason);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete an order',
    description: 'Permanently deletes an order from the database. Only cancelled orders can be deleted. Use with caution.',
  })
  @ApiParam({
    name: 'id',
    description: 'Order ID',
    example: '123e4567-e89b-12d3-a456-426614174007',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Order deleted successfully',
    schema: {
      example: {
        message: 'Order deleted successfully',
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Order must be cancelled before deletion',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Order not found',
  })
  remove(@Param('id') id: string) {
    return this.orderService.remove(id);
  }
}