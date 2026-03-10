/*
  Warnings:

  - You are about to drop the `goalstep` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `description` on table `goal` required. This step will fail if there are existing NULL values in that column.
  - Made the column `deadline` on table `goal` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `goalstep` DROP FOREIGN KEY `GoalStep_goalId_fkey`;

-- AlterTable
ALTER TABLE `goal` MODIFY `description` VARCHAR(191) NOT NULL,
    MODIFY `deadline` DATETIME(3) NOT NULL;

-- DropTable
DROP TABLE `goalstep`;

-- CreateTable
CREATE TABLE `GoalProgress` (
    `id` VARCHAR(191) NOT NULL,
    `goalId` VARCHAR(191) NOT NULL,
    `savedAmount` DECIMAL(10, 2) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `GoalProgress_goalId_key`(`goalId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `GoalProgress` ADD CONSTRAINT `GoalProgress_goalId_fkey` FOREIGN KEY (`goalId`) REFERENCES `Goal`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
