CREATE TABLE `adaptive_answers` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`question_id` bigint unsigned NOT NULL,
	`area_id` bigint unsigned NOT NULL,
	`difficulty` tinyint unsigned NOT NULL,
	`is_correct` boolean NOT NULL,
	`rating_before` decimal(3,2) NOT NULL,
	`rating_after` decimal(3,2) NOT NULL,
	`answered_at` datetime(3) NOT NULL,
	CONSTRAINT `adaptive_answers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `adaptive_skills` (
	`user_id` bigint unsigned NOT NULL,
	`area_id` bigint unsigned NOT NULL,
	`rating` decimal(3,2) NOT NULL,
	`answered` smallint unsigned NOT NULL DEFAULT 0,
	`correct` smallint unsigned NOT NULL DEFAULT 0,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_adaptive_skills` PRIMARY KEY(`user_id`,`area_id`),
	CONSTRAINT `chk_adaptive_skills_rating` CHECK(`adaptive_skills`.`rating` BETWEEN 1 AND 5)
);
--> statement-breakpoint
ALTER TABLE `adaptive_answers` ADD CONSTRAINT `adaptive_answers_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `adaptive_answers` ADD CONSTRAINT `adaptive_answers_question_id_questions_id_fk` FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `adaptive_answers` ADD CONSTRAINT `adaptive_answers_area_id_subject_areas_id_fk` FOREIGN KEY (`area_id`) REFERENCES `subject_areas`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `adaptive_skills` ADD CONSTRAINT `adaptive_skills_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `adaptive_skills` ADD CONSTRAINT `adaptive_skills_area_id_subject_areas_id_fk` FOREIGN KEY (`area_id`) REFERENCES `subject_areas`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_adaptive_answers_user_area` ON `adaptive_answers` (`user_id`,`area_id`,`answered_at`);--> statement-breakpoint
CREATE INDEX `idx_adaptive_answers_user_question` ON `adaptive_answers` (`user_id`,`question_id`);