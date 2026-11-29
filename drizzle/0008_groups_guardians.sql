CREATE TABLE `class_group_assignments` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`group_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`due_date` date,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `class_group_assignments_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_class_group_assignments_group_course` UNIQUE(`group_id`,`course_id`)
);
--> statement-breakpoint
CREATE TABLE `class_group_members` (
	`group_id` bigint unsigned NOT NULL,
	`student_user_id` bigint unsigned NOT NULL,
	`joined_at` datetime(3) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_class_group_members` PRIMARY KEY(`group_id`,`student_user_id`)
);
--> statement-breakpoint
CREATE TABLE `class_groups` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`teacher_user_id` bigint unsigned NOT NULL,
	`name` varchar(80) NOT NULL,
	`join_code` char(8) NOT NULL,
	`school_id` bigint unsigned,
	`grade_id` bigint unsigned,
	`archived_at` datetime(3),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `class_groups_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_class_groups_public_id` UNIQUE(`public_id`),
	CONSTRAINT `uq_class_groups_join_code` UNIQUE(`join_code`)
);
--> statement-breakpoint
CREATE TABLE `guardian_link_codes` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`student_user_id` bigint unsigned NOT NULL,
	`code_hash` char(64) NOT NULL,
	`expires_at` datetime(3) NOT NULL,
	`used_at` datetime(3),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `guardian_link_codes_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_guardian_link_codes_hash` UNIQUE(`code_hash`)
);
--> statement-breakpoint
CREATE TABLE `guardian_links` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`guardian_user_id` bigint unsigned NOT NULL,
	`student_user_id` bigint unsigned NOT NULL,
	`status` enum('active','revoked') NOT NULL DEFAULT 'active',
	`linked_at` datetime(3) NOT NULL,
	`revoked_at` datetime(3),
	`revoked_by_user_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `guardian_links_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_guardian_links_pair` UNIQUE(`guardian_user_id`,`student_user_id`),
	CONSTRAINT `chk_guardian_links_not_self` CHECK(`guardian_links`.`guardian_user_id` <> `guardian_links`.`student_user_id`)
);
--> statement-breakpoint
ALTER TABLE `auth_rate_limits` MODIFY COLUMN `action` enum('login','register','check_email','password_reset','verify_resend','join_code','guardian_code') NOT NULL;--> statement-breakpoint
ALTER TABLE `class_group_assignments` ADD CONSTRAINT `class_group_assignments_group_id_class_groups_id_fk` FOREIGN KEY (`group_id`) REFERENCES `class_groups`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `class_group_assignments` ADD CONSTRAINT `class_group_assignments_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `class_group_members` ADD CONSTRAINT `class_group_members_group_id_class_groups_id_fk` FOREIGN KEY (`group_id`) REFERENCES `class_groups`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `class_group_members` ADD CONSTRAINT `class_group_members_student_user_id_users_id_fk` FOREIGN KEY (`student_user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `class_groups` ADD CONSTRAINT `class_groups_teacher_user_id_users_id_fk` FOREIGN KEY (`teacher_user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `class_groups` ADD CONSTRAINT `class_groups_school_id_schools_id_fk` FOREIGN KEY (`school_id`) REFERENCES `schools`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `class_groups` ADD CONSTRAINT `class_groups_grade_id_grades_id_fk` FOREIGN KEY (`grade_id`) REFERENCES `grades`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `guardian_link_codes` ADD CONSTRAINT `guardian_link_codes_student_user_id_users_id_fk` FOREIGN KEY (`student_user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `guardian_links` ADD CONSTRAINT `guardian_links_guardian_user_id_users_id_fk` FOREIGN KEY (`guardian_user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `guardian_links` ADD CONSTRAINT `guardian_links_student_user_id_users_id_fk` FOREIGN KEY (`student_user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `guardian_links` ADD CONSTRAINT `guardian_links_revoked_by_user_id_users_id_fk` FOREIGN KEY (`revoked_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_class_group_members_student` ON `class_group_members` (`student_user_id`);--> statement-breakpoint
CREATE INDEX `idx_class_groups_teacher` ON `class_groups` (`teacher_user_id`,`archived_at`);--> statement-breakpoint
CREATE INDEX `idx_guardian_link_codes_student` ON `guardian_link_codes` (`student_user_id`);--> statement-breakpoint
CREATE INDEX `idx_guardian_links_student` ON `guardian_links` (`student_user_id`,`status`);