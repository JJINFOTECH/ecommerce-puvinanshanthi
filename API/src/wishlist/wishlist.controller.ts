import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { WishlistService } from './wishlist.service';
import { WishlistEntity, WishlistItemEntity } from './dto/wishlistresponse.dto';
import { CreateWishlistDto } from './dto/create-wishlist.dto';
import { AddWishlistItemDto } from './dto/add-wishlist-item.dto';


@ApiTags('Wishlists')
@Controller('wishlists')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new wishlist' })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Wishlist created successfully',
    type: WishlistEntity,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'User not found',
  })
  create(@Body() createWishlistDto: CreateWishlistDto) {
    return this.wishlistService.create(createWishlistDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all wishlists' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'List of all wishlists retrieved successfully',
    type: [WishlistEntity],
  })
  findAll() {
    return this.wishlistService.findAll();
  }

  @Get('user/:userId')
  @ApiOperation({ 
    summary: 'Get wishlist by user ID',
    description: 'Retrieves the wishlist for a specific user. If wishlist does not exist, creates a new one.',
  })
  @ApiParam({
    name: 'userId',
    description: 'User ID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Wishlist retrieved successfully',
    type: WishlistEntity,
  })
  findByUserId(@Param('userId') userId: string) {
    return this.wishlistService.findByUserId(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single wishlist by ID' })
  @ApiParam({
    name: 'id',
    description: 'Wishlist ID',
    example: '123e4567-e89b-12d3-a456-426614174006',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Wishlist retrieved successfully',
    type: WishlistEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Wishlist not found',
  })
  findOne(@Param('id') id: string) {
    return this.wishlistService.findOne(id);
  }

  @Post(':id/items')
  @ApiOperation({ 
    summary: 'Add item to wishlist',
    description: 'Adds a product variant to the wishlist. Prevents duplicate items.',
  })
  @ApiParam({
    name: 'id',
    description: 'Wishlist ID',
    example: '123e4567-e89b-12d3-a456-426614174006',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Item added to wishlist successfully',
    type: WishlistItemEntity,
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Item already exists in wishlist',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Wishlist or product variant not found',
  })
  addItem(
    @Param('id') id: string,
    @Body() addWishlistItemDto: AddWishlistItemDto,
  ) {
    return this.wishlistService.addItem(id, addWishlistItemDto);
  }

  @Delete('items/:itemId')
  @ApiOperation({ summary: 'Remove item from wishlist' })
  @ApiParam({
    name: 'itemId',
    description: 'Wishlist Item ID',
    example: '123e4567-e89b-12d3-a456-426614174060',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Item removed from wishlist successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Wishlist item not found',
  })
  removeItem(@Param('itemId') itemId: string) {
    return this.wishlistService.removeItem(itemId);
  }

  @Delete(':id/clear')
  @ApiOperation({ 
    summary: 'Clear all items from wishlist',
    description: 'Removes all items from the specified wishlist',
  })
  @ApiParam({
    name: 'id',
    description: 'Wishlist ID',
    example: '123e4567-e89b-12d3-a456-426614174006',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Wishlist cleared successfully',
    schema: {
      type: 'object',
      properties: {
        count: {
          type: 'number',
          example: 5,
          description: 'Number of items removed',
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Wishlist not found',
  })
  clearWishlist(@Param('id') id: string) {
    return this.wishlistService.clearWishlist(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete wishlist' })
  @ApiParam({
    name: 'id',
    description: 'Wishlist ID',
    example: '123e4567-e89b-12d3-a456-426614174006',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Wishlist deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Wishlist not found',
  })
  remove(@Param('id') id: string) {
    return this.wishlistService.remove(id);
  }
}