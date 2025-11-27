import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { StockService } from './stock.service';
import { CreateStockDto, ReserveStockDto, StockMovementDto } from './dto/create-stock.dto';
import { UpdateStockDto } from './dto/update-stock.dto';


@ApiTags('Stock Management')
@Controller('stock')
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create stock entry' })
  @ApiBody({
    type: CreateStockDto,
    examples: {
      product: {
        summary: 'Stock for Product',
        value: {
          productId: '123e4567-e89b-12d3-a456-426614174000',
          quantity: 100,
        },
      },
      variant: {
        summary: 'Stock for Variant',
        value: {
          productVariantId: '123e4567-e89b-12d3-a456-426614174001',
          quantity: 50,
        },
      },
    },
  })
  @ApiResponse({
    status: 201,
    description: 'Stock created successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Bad Request',
  })
  @ApiResponse({
    status: 404,
    description: 'Product or Variant not found',
  })
  @ApiResponse({
    status: 409,
    description: 'Stock already exists',
  })
  create(@Body() createStockDto: CreateStockDto) {
    return this.stockService.create(createStockDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get all stock entries' })
  @ApiResponse({
    status: 200,
    description: 'List of all stock entries',
  })
  findAll() {
    return this.stockService.findAll();
  }

  @Get('low-stock')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get low stock items' })
  @ApiQuery({
    name: 'threshold',
    required: false,
    description: 'Stock threshold level (default: 20)',
    example: 20,
  })
  @ApiResponse({
    status: 200,
    description: 'List of low stock items',
  })
  getLowStock(@Query('threshold') threshold?: number) {
    return this.stockService.getLowStock(threshold);
  }

  @Get('product/:productId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get stock by product ID' })
  @ApiParam({
    name: 'productId',
    description: 'Product ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Stock details',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  findByProduct(@Param('productId') productId: string) {
    return this.stockService.findByProduct(productId);
  }

  @Get('variant/:variantId')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get stock by variant ID' })
  @ApiParam({
    name: 'variantId',
    description: 'Variant ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Stock details',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  findByProductVariant(@Param('variantId') variantId: string) {
    return this.stockService.findByProductVariant(variantId);
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get stock by ID' })
  @ApiResponse({
    status: 200,
    description: 'Stock details',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  findOne(@Param('id') id: string) {
    return this.stockService.findOne(id);
  }

  @Get(':id/movements')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Get stock movements' })
  @ApiResponse({
    status: 200,
    description: 'List of stock movements',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  getStockMovements(@Param('id') id: string) {
    return this.stockService.getStockMovements(id);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update stock quantity' })
  @ApiBody({
    type: UpdateStockDto,
    examples: {
      increase: {
        summary: 'Increase quantity',
        value: {
          quantity: 150,
        },
      },
      decrease: {
        summary: 'Decrease quantity',
        value: {
          quantity: 25,
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Stock updated successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  update(@Param('id') id: string, @Body() updateStockDto: UpdateStockDto) {
    return this.stockService.update(id, updateStockDto);
  }

  @Post(':id/add')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Add stock' })
  @ApiBody({
    type: StockMovementDto,
    examples: {
      add: {
        summary: 'Add Stock',
        value: {
          movementType: 'IN',
          quantity: 50,
        },
      },
      addWithReason: {
        summary: 'Add with Reason',
        value: {
          movementType: 'IN',
          quantity: 50,
          reason: 'New stock received',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Stock added successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid movement type',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  addStock(@Param('id') id: string, @Body() stockMovementDto: StockMovementDto) {
    return this.stockService.addStock(id, stockMovementDto);
  }

  @Post(':id/remove')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Remove stock' })
  @ApiBody({
    type: StockMovementDto,
    examples: {
      remove: {
        summary: 'Remove Stock',
        value: {
          movementType: 'OUT',
          quantity: 10,
        },
      },
      damaged: {
        summary: 'Mark as Damaged',
        value: {
          movementType: 'DAMAGED',
          quantity: 2,
          reason: 'Product damaged',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Stock removed successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Insufficient stock',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  removeStock(@Param('id') id: string, @Body() stockMovementDto: StockMovementDto) {
    return this.stockService.removeStock(id, stockMovementDto);
  }

  @Post(':id/adjust')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Adjust stock to exact quantity' })
  @ApiBody({
    type: StockMovementDto,
    examples: {
      adjust: {
        summary: 'Adjust Stock',
        value: {
          movementType: 'ADJUSTMENT',
          quantity: 75,
          reason: 'Physical count adjustment',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Stock adjusted successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid adjustment',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  adjustStock(@Param('id') id: string, @Body() stockMovementDto: StockMovementDto) {
    return this.stockService.adjustStock(id, stockMovementDto);
  }

  @Post(':id/reserve')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reserve stock for an order' })
  @ApiBody({
    type: ReserveStockDto,
    examples: {
      reserve: {
        summary: 'Reserve Stock',
        value: {
          quantity: 5,
          reference: 'ORD-2024-999',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Stock reserved successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Insufficient stock',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  reserveStock(@Param('id') id: string, @Body() reserveStockDto: ReserveStockDto) {
    return this.stockService.reserveStock(id, reserveStockDto);
  }

  @Post(':id/release')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Release reserved stock' })
  @ApiBody({
    type: ReserveStockDto,
    examples: {
      release: {
        summary: 'Release Stock',
        value: {
          quantity: 5,
          reference: 'ORD-2024-999',
        },
      },
    },
  })
  @ApiResponse({
    status: 200,
    description: 'Stock released successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Cannot release more than reserved',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  releaseStock(@Param('id') id: string, @Body() reserveStockDto: ReserveStockDto) {
    return this.stockService.releaseStock(id, reserveStockDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Delete stock entry' })
  @ApiResponse({
    status: 200,
    description: 'Stock deleted successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Stock not found',
  })
  remove(@Param('id') id: string) {
    return this.stockService.remove(id);
  }
}