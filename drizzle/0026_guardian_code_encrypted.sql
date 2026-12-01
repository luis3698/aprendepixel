ALTER TABLE `guardian_link_codes` MODIFY COLUMN `code` varchar(120);--> statement-breakpoint
UPDATE `guardian_link_codes` SET `used_at` = COALESCE(`used_at`, NOW(3)), `code` = NULL WHERE `code` IS NOT NULL AND `code` NOT LIKE 'v1.%';
