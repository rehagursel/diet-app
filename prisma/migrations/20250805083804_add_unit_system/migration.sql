/*
  Warnings:

  - You are about to drop the column `heightCm` on the `UserProfile` table. All the data in the column will be lost.
  - You are about to drop the column `weightKg` on the `UserProfile` table. All the data in the column will be lost.
  - Added the required column `height` to the `UserProfile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `weight` to the `UserProfile` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."UnitSystem" AS ENUM ('METRIC', 'IMPERIAL');

-- AlterTable
ALTER TABLE "public"."UserProfile" DROP COLUMN "heightCm",
DROP COLUMN "weightKg",
ADD COLUMN     "height" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "unitSystem" "public"."UnitSystem" NOT NULL DEFAULT 'METRIC',
ADD COLUMN     "weight" DOUBLE PRECISION NOT NULL;
