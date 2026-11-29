CREATE TABLE `activity_days` (
	`user_id` bigint unsigned NOT NULL,
	`activity_date` date NOT NULL,
	`qualifying_event` enum('lesson_completed','assessment_submitted') NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_activity_days` PRIMARY KEY(`user_id`,`activity_date`)
);
--> statement-breakpoint
CREATE TABLE `app_settings` (
	`key` varchar(60) NOT NULL,
	`value` varchar(255) NOT NULL,
	`description` varchar(255),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `app_settings_key` PRIMARY KEY(`key`)
);
--> statement-breakpoint
CREATE TABLE `badges` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`code` varchar(40) NOT NULL,
	`name` varchar(80) NOT NULL,
	`description` varchar(255) NOT NULL,
	`icon` varchar(20) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `badges_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_badges_code` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `point_ledger` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`rule_id` bigint unsigned NOT NULL,
	`points` smallint unsigned NOT NULL,
	`source_type` enum('lesson','question','assessment','course','streak','challenge') NOT NULL,
	`source_id` bigint unsigned NOT NULL,
	`awarded_at` datetime(3) NOT NULL,
	`period_month` char(7) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `point_ledger_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_point_ledger_fact` UNIQUE(`user_id`,`rule_id`,`source_type`,`source_id`),
	CONSTRAINT `chk_point_ledger_points` CHECK(`point_ledger`.`points` > 0)
);
--> statement-breakpoint
CREATE TABLE `point_rules` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`code` varchar(40) NOT NULL,
	`description` varchar(255) NOT NULL,
	`points` smallint unsigned NOT NULL,
	`active` boolean NOT NULL DEFAULT true,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `point_rules_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_point_rules_code` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `streaks` (
	`user_id` bigint unsigned NOT NULL,
	`current_length` smallint unsigned NOT NULL DEFAULT 0,
	`best_length` smallint unsigned NOT NULL DEFAULT 0,
	`freezes_available` tinyint unsigned NOT NULL DEFAULT 0,
	`last_activity_date` date,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `streaks_user_id` PRIMARY KEY(`user_id`)
);
--> statement-breakpoint
CREATE TABLE `user_badges` (
	`user_id` bigint unsigned NOT NULL,
	`badge_id` bigint unsigned NOT NULL,
	`awarded_at` datetime(3) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_user_badges` PRIMARY KEY(`user_id`,`badge_id`)
);
--> statement-breakpoint
ALTER TABLE `activity_days` ADD CONSTRAINT `activity_days_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `point_ledger` ADD CONSTRAINT `point_ledger_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `point_ledger` ADD CONSTRAINT `point_ledger_rule_id_point_rules_id_fk` FOREIGN KEY (`rule_id`) REFERENCES `point_rules`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `streaks` ADD CONSTRAINT `streaks_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `user_badges` ADD CONSTRAINT `user_badges_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `user_badges` ADD CONSTRAINT `user_badges_badge_id_badges_id_fk` FOREIGN KEY (`badge_id`) REFERENCES `badges`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_activity_days_date` ON `activity_days` (`activity_date`);--> statement-breakpoint
CREATE INDEX `idx_point_ledger_month_user` ON `point_ledger` (`period_month`,`user_id`);--> statement-breakpoint
CREATE INDEX `idx_point_ledger_user_awarded` ON `point_ledger` (`user_id`,`awarded_at`);