-- CreateEnum
CREATE TYPE "public"."Gender" AS ENUM ('MALE', 'FEMALE', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."UnitSystem" AS ENUM ('METRIC', 'IMPERIAL');

-- CreateEnum
CREATE TYPE "public"."ActivityLevel" AS ENUM ('SEDENTARY', 'LIGHTLY_ACTIVE', 'MODERATELY_ACTIVE', 'VERY_ACTIVE', 'EXTREMELY_ACTIVE');

-- CreateEnum
CREATE TYPE "public"."MainGoal" AS ENUM ('LOSE_WEIGHT', 'GAIN_MUSCLE', 'EAT_HEALTHY');

-- CreateEnum
CREATE TYPE "public"."DietType" AS ENUM ('MEDITERRANEAN', 'VEGAN', 'VEGETARIAN', 'PESCATARIAN', 'FLEXITARIAN', 'KETO', 'PALEO', 'LOW_CARB', 'LOW_FAT', 'HIGH_PROTEIN', 'WHOLE30', 'INTERMITTENT_FASTING', 'DAIRY_FREE', 'GLUTEN_FREE');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "surname" TEXT NOT NULL,
    "profileImage" TEXT,
    "language" TEXT NOT NULL DEFAULT 'en',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."UserProfile" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "birthDate" TIMESTAMP(3) NOT NULL,
    "gender" "public"."Gender" NOT NULL,
    "height" DOUBLE PRECISION NOT NULL,
    "weight" DOUBLE PRECISION NOT NULL,
    "unitSystem" "public"."UnitSystem" NOT NULL DEFAULT 'METRIC',
    "activityLevel" "public"."ActivityLevel" NOT NULL,
    "mainGoal" "public"."MainGoal" NOT NULL,
    "dietType" "public"."DietType",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Allergy" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Allergy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."DietaryRestriction" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "DietaryRestriction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."_AllergyToUserProfile" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_AllergyToUserProfile_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "public"."_DietaryRestrictionToUserProfile" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_DietaryRestrictionToUserProfile_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE INDEX "User_name_surname_idx" ON "public"."User"("name", "surname");

-- CreateIndex
CREATE UNIQUE INDEX "UserProfile_userId_key" ON "public"."UserProfile"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Allergy_name_key" ON "public"."Allergy"("name");

-- CreateIndex
CREATE UNIQUE INDEX "DietaryRestriction_name_key" ON "public"."DietaryRestriction"("name");

-- CreateIndex
CREATE INDEX "_AllergyToUserProfile_B_index" ON "public"."_AllergyToUserProfile"("B");

-- CreateIndex
CREATE INDEX "_DietaryRestrictionToUserProfile_B_index" ON "public"."_DietaryRestrictionToUserProfile"("B");

-- AddForeignKey
ALTER TABLE "public"."UserProfile" ADD CONSTRAINT "UserProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_AllergyToUserProfile" ADD CONSTRAINT "_AllergyToUserProfile_A_fkey" FOREIGN KEY ("A") REFERENCES "public"."Allergy"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_AllergyToUserProfile" ADD CONSTRAINT "_AllergyToUserProfile_B_fkey" FOREIGN KEY ("B") REFERENCES "public"."UserProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_DietaryRestrictionToUserProfile" ADD CONSTRAINT "_DietaryRestrictionToUserProfile_A_fkey" FOREIGN KEY ("A") REFERENCES "public"."DietaryRestriction"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_DietaryRestrictionToUserProfile" ADD CONSTRAINT "_DietaryRestrictionToUserProfile_B_fkey" FOREIGN KEY ("B") REFERENCES "public"."UserProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
