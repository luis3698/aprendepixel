CREATE TABLE `admin_content` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`kind` enum('course','test','path') NOT NULL,
	`key` varchar(120) NOT NULL,
	`data` json NOT NULL,
	`updated_by_user_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `admin_content_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_admin_content_kind_key` UNIQUE(`kind`,`key`)
);
--> statement-breakpoint
CREATE TABLE `content_audiences` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`course_id` bigint unsigned,
	`path_id` bigint unsigned,
	`assessment_id` bigint unsigned,
	`school_id` bigint unsigned,
	`grade_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `content_audiences_id` PRIMARY KEY(`id`),
	CONSTRAINT `chk_content_audiences_target` CHECK((`content_audiences`.`course_id` IS NOT NULL) + (`content_audiences`.`path_id` IS NOT NULL) + (`content_audiences`.`assessment_id` IS NOT NULL) = 1),
	CONSTRAINT `chk_content_audiences_rule` CHECK(`content_audiences`.`school_id` IS NOT NULL OR `content_audiences`.`grade_id` IS NOT NULL)
);
--> statement-breakpoint
CREATE TABLE `school_content_requests` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`school_id` bigint unsigned NOT NULL,
	`requested_type` enum('course','test','path') NOT NULL,
	`grade_numbers` varchar(40) NOT NULL,
	`title` varchar(160) NOT NULL,
	`description` text NOT NULL,
	`requester_role` varchar(120),
	`status` enum('received','in_progress','delivered','rejected') NOT NULL DEFAULT 'received',
	`course_id` bigint unsigned,
	`path_id` bigint unsigned,
	`assessment_id` bigint unsigned,
	`notes` varchar(1000),
	`created_by_user_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `school_content_requests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `assessments` ADD `is_published` boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE `admin_content` ADD CONSTRAINT `admin_content_updated_by_user_id_users_id_fk` FOREIGN KEY (`updated_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `content_audiences` ADD CONSTRAINT `content_audiences_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `content_audiences` ADD CONSTRAINT `content_audiences_path_id_learning_paths_id_fk` FOREIGN KEY (`path_id`) REFERENCES `learning_paths`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `content_audiences` ADD CONSTRAINT `content_audiences_assessment_id_assessments_id_fk` FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `content_audiences` ADD CONSTRAINT `content_audiences_school_id_schools_id_fk` FOREIGN KEY (`school_id`) REFERENCES `schools`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `content_audiences` ADD CONSTRAINT `content_audiences_grade_id_grades_id_fk` FOREIGN KEY (`grade_id`) REFERENCES `grades`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `school_content_requests` ADD CONSTRAINT `school_content_requests_school_id_schools_id_fk` FOREIGN KEY (`school_id`) REFERENCES `schools`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `school_content_requests` ADD CONSTRAINT `school_content_requests_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `school_content_requests` ADD CONSTRAINT `school_content_requests_path_id_learning_paths_id_fk` FOREIGN KEY (`path_id`) REFERENCES `learning_paths`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `school_content_requests` ADD CONSTRAINT `school_content_requests_assessment_id_assessments_id_fk` FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `school_content_requests` ADD CONSTRAINT `school_content_requests_created_by_user_id_users_id_fk` FOREIGN KEY (`created_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_content_audiences_course` ON `content_audiences` (`course_id`);--> statement-breakpoint
CREATE INDEX `idx_content_audiences_path` ON `content_audiences` (`path_id`);--> statement-breakpoint
CREATE INDEX `idx_content_audiences_assessment` ON `content_audiences` (`assessment_id`);--> statement-breakpoint
CREATE INDEX `idx_school_content_requests_status` ON `school_content_requests` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `idx_school_content_requests_school` ON `school_content_requests` (`school_id`);