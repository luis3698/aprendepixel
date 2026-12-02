CREATE TABLE `announcement_images` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`mime` enum('image/png','image/jpeg') NOT NULL,
	`width` smallint unsigned NOT NULL,
	`height` smallint unsigned NOT NULL,
	`size` int unsigned NOT NULL,
	`data` mediumblob NOT NULL,
	`created_by_user_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `announcement_images_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_announcement_images_public_id` UNIQUE(`public_id`)
);
--> statement-breakpoint
ALTER TABLE `announcements` ADD `image_id` char(26);--> statement-breakpoint
ALTER TABLE `announcement_images` ADD CONSTRAINT `announcement_images_created_by_user_id_users_id_fk` FOREIGN KEY (`created_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;