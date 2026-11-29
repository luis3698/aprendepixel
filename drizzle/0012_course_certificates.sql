CREATE TABLE `course_certificates` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`code` char(10) NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`completed_at` datetime(3) NOT NULL,
	`issued_at` datetime(3) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `course_certificates_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_course_certificates_code` UNIQUE(`code`),
	CONSTRAINT `uq_course_certificates_user_course` UNIQUE(`user_id`,`course_id`)
);
--> statement-breakpoint
ALTER TABLE `course_certificates` ADD CONSTRAINT `course_certificates_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_certificates` ADD CONSTRAINT `course_certificates_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;