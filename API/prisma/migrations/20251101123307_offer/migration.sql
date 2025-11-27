-- CreateTable
CREATE TABLE "Offer" (
    "id" TEXT NOT NULL,
    "offerType" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "customerId" TEXT NOT NULL,
    "targetType" TEXT NOT NULL,
    "websiteUrl" TEXT NOT NULL,
    "startDate" TIMESTAMP(3) NOT NULL,
    "endDate" TIMESTAMP(3) NOT NULL,
    "description" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'inactive',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Offer_pkey" PRIMARY KEY ("id")
);
