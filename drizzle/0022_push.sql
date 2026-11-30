CREATE TABLE `push_broadcasts` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`title` varchar(80) NOT NULL,
	`body` varchar(240) NOT NULL,
	`link` varchar(200),
	`audience` enum('all','role','school','package') NOT NULL,
	`audience_value` varchar(40),
	`recipients` int unsigned NOT NULL DEFAULT 0,
	`delivered` int unsigned NOT NULL DEFAULT 0,
	`failed` int unsigned NOT NULL DEFAULT 0,
	`created_by_user_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `push_broadcasts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `push_tokens` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`token` varchar(512) NOT NULL,
	`user_agent` varchar(255),
	`last_seen_at` datetime(3) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `push_tokens_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_push_tokens_token` UNIQUE(`token`)
);
--> statement-breakpoint
ALTER TABLE `push_broadcasts` ADD CONSTRAINT `push_broadcasts_created_by_user_id_users_id_fk` FOREIGN KEY (`created_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `push_tokens` ADD CONSTRAINT `push_tokens_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_push_broadcasts_created` ON `push_broadcasts` (`created_at`);--> statement-breakpoint
CREATE INDEX `idx_push_tokens_user` ON `push_tokens` (`user_id`);