ALTER TABLE `avatars` ADD `unlock_badge_id` bigint unsigned;--> statement-breakpoint
ALTER TABLE `avatars` ADD CONSTRAINT `avatars_unlock_badge_id_badges_id_fk` FOREIGN KEY (`unlock_badge_id`) REFERENCES `badges`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_avatars_unlock_badge` ON `avatars` (`unlock_badge_id`);