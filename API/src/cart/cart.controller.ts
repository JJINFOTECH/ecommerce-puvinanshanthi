import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
  UnauthorizedException,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CartService } from './cart.service';
import { AddCartItemDto, CheckoutDto, UpdateCartItemDto } from './dto/cart.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';

type AuthenticatedRequest = Request & {
  user?: {
    id: string;
    email?: string;
    role?: string;
  };
};

@ApiTags('Cart')
@ApiBearerAuth('JWT-auth')
@UseGuards(AuthGuard('jwt'))
@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Get user cart',
    description: 'Retrieve the current user\'s shopping cart with all items'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Cart fetched successfully.',
    schema: {
      example: {
        success: true,
        message: 'Cart fetched successfully.',
        cart: {
          id: 'cart_123',
          userId: 'user_123',
          items: [],
          totalItems: 0,
          totalQuantity: 0,
          totalPrice: 0,
          updatedAt: '2025-11-12T10:00:00.000Z'
        }
      }
    }
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getCart(@Req() req: AuthenticatedRequest) {
    if (!req.user?.id) {
      throw new UnauthorizedException('User not authenticated');
    }

    try {
      const cart = await this.cartService.getCart(req.user.id);

      const totalItems = cart.items.length;
      const totalQuantity = cart.items.reduce((sum, item) => sum + item.quantity, 0);
      const totalPrice = cart.items.reduce((sum, item) => {
        const price = item.productVariant?.price || 0;
        return sum + (price * item.quantity);
      }, 0);

      return {
        success: true,
        message: 'Cart fetched successfully.',
        cart: {
          id: cart.id,
          userId: cart.userId,
          items: cart.items.map(item => ({
            id: item.id,
            productId: item.productId,
            productName: item.product?.name || 'Unknown Product',
            variantId: item.productVariantId,
            variantName: 'Default Variant',
            quantity: item.quantity,
            price: item.productVariant?.price || 0,
            subtotal: (item.productVariant?.price || 0) * item.quantity,
          })),
          totalItems,
          totalQuantity,
          totalPrice,
          updatedAt: cart.updatedAt.toISOString(),
        },
      };
    } catch (error) {
      const cart = await this.cartService.createOrGetCart(req.user.id);
      return {
        success: true,
        message: 'Cart fetched successfully.',
        cart: {
          id: cart.id,
          userId: cart.userId,
          items: [],
          totalItems: 0,
          totalQuantity: 0,
          totalPrice: 0,
          updatedAt: cart.updatedAt.toISOString(),
        },
      };
    }
  }

 @Post('add')
@HttpCode(HttpStatus.CREATED)
@ApiOperation({ 
  summary: 'Add item to cart',
  description: 'Add a product variant to the shopping cart. If the item already exists, quantity will be incremented.'
})
@ApiBody({ 
  type: AddCartItemDto,
  description: 'Cart item details',
  examples: {
    example1: {
      summary: 'Add product to cart',
      value: {
        productId : "Pro_23234",
        productVariantId: 'var_12345',
        quantity: 2
      }
    }
  }
})
@ApiResponse({ 
  status: 201, 
  description: 'Item added to cart successfully.',
  schema: {
    example: {
      success: true,
      message: 'Item added to cart successfully.',
      item: {
        id: 'item_123',
        productId: 'prod_12345',
        productVariantId: 'var_12345',
        quantity: 2
      }
    }
  }
})
@ApiResponse({ status: 400, description: 'Invalid input data' })
@ApiResponse({ status: 401, description: 'Unauthorized' })
async addItem(
  @Req() req: AuthenticatedRequest,
  @Body() dto: AddCartItemDto,
) {
  if (!req.user?.id) {
    throw new UnauthorizedException('User not authenticated');
  }

  const result = await this.cartService.addItem(req.user.id, dto);

  // ✅ item is inside result.data (not directly on result)
  const item = result.data;

  return {
    success: true,
    message: result.message || 'Item added to cart successfully.',
    item: {
      id: item.id,
      productId: item.productId,
      productVariantId: item.productVariantId,
      quantity: item.quantity,
    },
  };
}


  @Patch('update')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Update cart item quantity',
    description: 'Update the quantity of an existing cart item. Set quantity to 0 to remove the item.'
  })
  @ApiBody({ 
    type: UpdateCartItemDto,
    description: 'Updated cart item details',
    examples: {
      example1: {
        summary: 'Update item quantity',
        value: {
          productVariantId: 'var_12345',
          quantity: 3
        }
      }
    }
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Cart item updated successfully.',
    schema: {
      example: {
        success: true,
        message: 'Cart item updated successfully.',
        updatedItem: {
          productVariantId: 'var_12345',
          quantity: 3
        }
      }
    }
  })
  @ApiResponse({ status: 404, description: 'Cart or item not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async updateItem(
    @Req() req: AuthenticatedRequest,
    @Body() dto: UpdateCartItemDto,
  ) {
    if (!req.user?.id) {
      throw new UnauthorizedException('User not authenticated');
    }

    const result = await this.cartService.updateItem(req.user.id, dto);

    return {
      success: true,
      message: 'Cart item updated successfully.',
      updatedItem: {
        productVariantId: dto.productVariantId,
        quantity: dto.quantity,
        ...(typeof result === 'object' && 'id' in result ? { id: result.id } : {}),
      },
    };
  }

  @Delete('remove/:variantId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Remove cart item',
    description: 'Remove a specific item from the cart by variant ID'
  })
  @ApiParam({
    name: 'variantId',
    description: 'ID of the product variant to remove',
    example: 'var_12345',
    type: String,
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Item removed from cart successfully.',
    schema: {
      example: {
        success: true,
        message: 'Item removed from cart successfully.',
        removedVariantId: 'var_12345'
      }
    }
  })
  @ApiResponse({ status: 404, description: 'Cart or item not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async removeItem(
    @Req() req: AuthenticatedRequest,
    @Param('variantId') variantId: string,
  ) {
    if (!req.user?.id) {
      throw new UnauthorizedException('User not authenticated');
    }

    await this.cartService.removeItem(req.user.id, variantId);

    return {
      success: true,
      message: 'Item removed from cart successfully.',
      removedVariantId: variantId,
    };
  }

  @Delete('clear')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Clear all items from the cart',
    description: 'Remove all items from the user\'s shopping cart'
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Cart cleared successfully.',
    schema: {
      example: {
        success: true,
        message: 'All items cleared from the cart.',
        cart: {
          id: 'cart_123',
          userId: 'user_123',
          items: [],
          totalItems: 0,
          totalQuantity: 0,
          totalPrice: 0
        }
      }
    }
  })
  @ApiResponse({ status: 404, description: 'Cart not found' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async clearCart(@Req() req: AuthenticatedRequest) {
    if (!req.user?.id) {
      throw new UnauthorizedException('User not authenticated');
    }

    await this.cartService.clearCart(req.user.id);

    return {
      success: true,
      message: 'All items cleared from the cart.',
      cart: {
        id: 'cart_' + req.user.id,
        userId: req.user.id,
        items: [],
        totalItems: 0,
        totalQuantity: 0,
        totalPrice: 0,
        updatedAt: new Date().toISOString(),
      },
    };
  }

    @Post('checkout')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Checkout cart and create order (minimal)',
    description: 'Convert user cart into an order. Only addressId is required.',
  })
  @ApiBody({ type: CheckoutDto })
  @ApiResponse({ status: 201, description: 'Order created from cart successfully' })
  async checkout(@Req() req: AuthenticatedRequest, @Body() dto: CheckoutDto) {
    if (!req.user?.id) {
      throw new UnauthorizedException('User not authenticated');
    }

    const orderSummary = await this.cartService.checkout(req.user.id, dto);

    return {
      success: true,
      message: 'Order created successfully from cart',
      order: orderSummary,
    };
  }


}





