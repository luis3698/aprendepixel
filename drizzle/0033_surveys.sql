CREATE TABLE `survey_responses` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`survey_id` bigint unsigned NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`answers` json,
	`skipped` boolean NOT NULL DEFAULT false,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `survey_responses_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_survey_responses_user` UNIQUE(`survey_id`,`user_id`)
);
--> statement-breakpoint
CREATE TABLE `surveys` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`title` varchar(120) NOT NULL,
	`intro` varchar(255),
	`audience` enum('all','student','teacher','guardian') NOT NULL,
	`questions` json NOT NULL,
	`is_active` boolean NOT NULL DEFAULT true,
	`ends_at` datetime(3),
	`created_by_user_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `surveys_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_surveys_public_id` UNIQUE(`public_id`)
);
--> statement-breakpoint
ALTER TABLE `survey_responses` ADD CONSTRAINT `survey_responses_survey_id_surveys_id_fk` FOREIGN KEY (`survey_id`) REFERENCES `surveys`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `survey_responses` ADD CONSTRAINT `survey_responses_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `surveys` ADD CONSTRAINT `surveys_created_by_user_id_users_id_fk` FOREIGN KEY (`created_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_surveys_active` ON `surveys` (`is_active`,`audience`);