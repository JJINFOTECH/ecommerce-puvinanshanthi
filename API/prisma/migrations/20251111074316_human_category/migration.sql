/*
  Warnings:

  - You are about to drop the `order_status_history` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."order_status_history" DROP CONSTRAINT "order_status_history_orderId_fkey";

-- AlterTable
ALTER TABLE "Category" ADD COLUMN     "humanCategoryId" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "address1" TEXT,
ADD COLUMN     "address2" TEXT,
ADD COLUMN     "city" TEXT,
ADD COLUMN     "country" TEXT,
ADD COLUMN     "landmark" TEXT,
ADD COLUMN     "latitude" DOUBLE PRECISION,
ADD COLUMN     "longitude" DOUBLE PRECISION,
ADD COLUMN     "state" TEXT,
ADD COLUMN     "zipCode" TEXT;

-- DropTable
DROP TABLE "public"."order_status_history";

-- CreateTable
CREATE TABLE "human_categories" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "displayOrder" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "human_categories_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "human_categories_name_key" ON "human_categories"("name");

-- CreateIndex
CREATE INDEX "Category_humanCategoryId_idx" ON "Category"("humanCategoryId");

-- AddForeignKey
ALTER TABLE "Category" ADD CONSTRAINT "Category_humanCategoryId_fkey" FOREIGN KEY ("humanCategoryId") REFERENCES "human_categories"("id") ON DELETE SET NULL ON UPDATE CASCADE;
