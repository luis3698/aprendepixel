CREATE TABLE `course_review_events` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`from_status` enum('draft','review','published','archived'),
	`to_status` enum('draft','review','published','archived') NOT NULL,
	`action` varchar(30) NOT NULL,
	`actor_user_id` bigint unsigned,
	`note` varchar(500),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `course_review_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `course_review_events` ADD CONSTRAINT `course_review_events_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_review_events` ADD CONSTRAINT `course_review_events_actor_user_id_users_id_fk` FOREIGN KEY (`actor_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_course_review_events_course` ON `course_review_events` (`course_id`,`created_at`);