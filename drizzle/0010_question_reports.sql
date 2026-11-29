CREATE TABLE `question_reports` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`question_id` bigint unsigned NOT NULL,
	`reporter_user_id` bigint unsigned,
	`reason` enum('wrong_answer','unclear','typo','inappropriate','other') NOT NULL,
	`comment` varchar(500),
	`status` enum('open','resolved','dismissed') NOT NULL DEFAULT 'open',
	`resolution_note` varchar(500),
	`resolved_by_user_id` bigint unsigned,
	`resolved_at` datetime(3),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `question_reports_id` PRIMARY KEY(`id`),
	CONSTRAINT `chk_question_reports_resolution` CHECK((`question_reports`.`status` = 'open') = (`question_reports`.`resolved_at` IS NULL))
);
--> statement-breakpoint
ALTER TABLE `auth_rate_limits` MODIFY COLUMN `action` enum('login','register','check_email','password_reset','verify_resend','join_code','guardian_code','question_report') NOT NULL;--> statement-breakpoint
ALTER TABLE `question_reports` ADD CONSTRAINT `question_reports_question_id_questions_id_fk` FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `question_reports` ADD CONSTRAINT `question_reports_reporter_user_id_users_id_fk` FOREIGN KEY (`reporter_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `question_reports` ADD CONSTRAINT `question_reports_resolved_by_user_id_users_id_fk` FOREIGN KEY (`resolved_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_question_reports_status_created` ON `question_reports` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `idx_question_reports_question` ON `question_reports` (`question_id`,`status`);--> statement-breakpoint
CREATE INDEX `idx_question_reports_reporter` ON `question_reports` (`reporter_user_id`,`question_id`);