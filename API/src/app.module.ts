import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { CategoryModule } from './category/category.module';
import { SubcategoryModule } from './subcategory/subcategory.module';
import { BrandModule } from './brand/brand.module';
import { ColorModule } from './color/color.module';
import { SizeModule } from './size/size.module';
import { ProductVariantModule } from './productvariant/productvariant.module';
import { ProductModule } from './product/product.module';
import { AddressModule } from './address/address.module';
import { CartModule } from './cart/cart.module';
import { WishlistModule } from './wishlist/wishlist.module';
import { OrderModule } from './order/order.module';
import { PaymentModule } from './payment/payment.module';
import { CustomerModule } from './customer/customer.module';
import { ReviewModule } from './review/review.module';
import { RoleModule } from './role/role.module';
import { BannerModule } from './banner_offer/banner.module';
import { OfferModule } from './offer/offer.module';
import { StockModule } from './stock/stock.module';
import { OriginAuthMiddleware } from './middleware/origin-auth.middleware';
import { HumanCategoryModule } from './humancategory/human-category.module';
import { MulterModule } from '@nestjs/platform-express';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MulterModule.register({
      dest: './uploads',
    }),
    PrismaModule,
    UserModule,
    AuthModule,
    CategoryModule,
    SubcategoryModule,
    BrandModule,
    ColorModule,
    SizeModule,
    ProductVariantModule,
    ProductModule,
    AddressModule,
    CartModule,
    WishlistModule,
    OrderModule,
    CustomerModule,
    RoleModule,
    ReviewModule,
    BannerModule,
    PaymentModule,
    OfferModule,
    StockModule,
    HumanCategoryModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(OriginAuthMiddleware)
      .exclude(
        { path: 'auth/(.*)', method: RequestMethod.ALL },
        { path: 'api/(.*)', method: RequestMethod.ALL },
        { path: 'stock', method: RequestMethod.ALL },
        { path: 'stock/(.*)', method: RequestMethod.ALL },
        { path: 'cart', method: RequestMethod.ALL },
        { path: 'cart/(.*)', method: RequestMethod.ALL },
      )
      .forRoutes('*');
  }
}
