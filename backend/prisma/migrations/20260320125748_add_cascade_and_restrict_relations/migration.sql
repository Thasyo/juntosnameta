-- DropForeignKey
ALTER TABLE `goalprogress` DROP FOREIGN KEY `GoalProgress_goalId_fkey`;

-- DropForeignKey
ALTER TABLE `goaltransaction` DROP FOREIGN KEY `GoalTransaction_goalId_fkey`;

-- AddForeignKey
ALTER TABLE `GoalProgress` ADD CONSTRAINT `GoalProgress_goalId_fkey` FOREIGN KEY (`goalId`) REFERENCES `Goal`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `GoalTransaction` ADD CONSTRAINT `GoalTransaction_goalId_fkey` FOREIGN KEY (`goalId`) REFERENCES `Goal`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
