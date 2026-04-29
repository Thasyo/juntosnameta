-- AlterTable: affiliateUrl and imageUrl to TEXT to support long URLs
ALTER TABLE `AffiliateProduct` MODIFY COLUMN `affiliateUrl` TEXT NOT NULL;
ALTER TABLE `AffiliateProduct` MODIFY COLUMN `imageUrl` TEXT NULL;

-- AlterTable: coverImageUrl on BlogPost to TEXT
ALTER TABLE `BlogPost` MODIFY COLUMN `coverImageUrl` TEXT NULL;
