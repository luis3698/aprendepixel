CREATE TABLE `learning_path_courses` (
	`path_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`position` tinyint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_learning_path_courses` PRIMARY KEY(`path_id`,`course_id`),
	CONSTRAINT `uq_learning_path_courses_position` UNIQUE(`path_id`,`position`)
);
--> statement-breakpoint
CREATE TABLE `learning_paths` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`slug` varchar(120) NOT NULL,
	`title` varchar(160) NOT NULL,
	`summary` varchar(300) NOT NULL,
	`description_md` text NOT NULL,
	`sort_order` tinyint unsigned NOT NULL DEFAULT 0,
	`status` enum('draft','published','archived') NOT NULL DEFAULT 'published',
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `learning_paths_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_learning_paths_slug` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `review_items` (
	`user_id` bigint unsigned NOT NULL,
	`question_id` bigint unsigned NOT NULL,
	`box` tinyint unsigned NOT NULL DEFAULT 1,
	`due_date` date NOT NULL,
	`times_correct` smallint unsigned NOT NULL DEFAULT 0,
	`times_wrong` smallint unsigned NOT NULL DEFAULT 1,
	`last_reviewed_at` datetime(3),
	`mastered_at` datetime(3),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_review_items` PRIMARY KEY(`user_id`,`question_id`),
	CONSTRAINT `chk_review_items_box` CHECK(`review_items`.`box` BETWEEN 1 AND 5)
);
--> statement-breakpoint
ALTER TABLE `learning_path_courses` ADD CONSTRAINT `learning_path_courses_path_id_learning_paths_id_fk` FOREIGN KEY (`path_id`) REFERENCES `learning_paths`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learning_path_courses` ADD CONSTRAINT `learning_path_courses_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `review_items` ADD CONSTRAINT `review_items_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `review_items` ADD CONSTRAINT `review_items_question_id_questions_id_fk` FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_review_items_user_due` ON `review_items` (`user_id`,`mastered_at`,`due_date`);