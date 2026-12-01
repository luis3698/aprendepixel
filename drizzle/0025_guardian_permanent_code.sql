ALTER TABLE `guardian_link_codes` MODIFY COLUMN `expires_at` datetime(3);--> statement-breakpoint
ALTER TABLE `guardian_link_codes` ADD `code` char(8);