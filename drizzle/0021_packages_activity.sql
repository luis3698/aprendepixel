CREATE TABLE `daily_active_users` (
	`activity_date` date NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_daily_active_users` PRIMARY KEY(`activity_date`,`user_id`)
);
--> statement-breakpoint
CREATE TABLE `account_packages` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`name` varchar(120) NOT NULL,
	`code` char(10) NOT NULL,
	`school_id` bigint unsigned,
	`max_accounts` smallint unsigned,
	`expires_at` datetime(3),
	`status` enum('active','blocked') NOT NULL DEFAULT 'active',
	`created_by_user_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `account_packages_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_account_packages_public_id` UNIQUE(`public_id`),
	CONSTRAINT `uq_account_packages_code` UNIQUE(`code`)
);
--> statement-breakpoint
ALTER TABLE `sessions` ADD `last_seen_at` datetime(3);--> statement-breakpoint
ALTER TABLE `profiles` ADD `package_id` bigint unsigned;--> statement-breakpoint
ALTER TABLE `daily_active_users` ADD CONSTRAINT `daily_active_users_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `account_packages` ADD CONSTRAINT `account_packages_school_id_schools_id_fk` FOREIGN KEY (`school_id`) REFERENCES `schools`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `account_packages` ADD CONSTRAINT `account_packages_created_by_user_id_users_id_fk` FOREIGN KEY (`created_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_daily_active_users_user` ON `daily_active_users` (`user_id`);--> statement-breakpoint
ALTER TABLE `profiles` ADD CONSTRAINT `profiles_package_id_account_packages_id_fk` FOREIGN KEY (`package_id`) REFERENCES `account_packages`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_profiles_package` ON `profiles` (`package_id`);