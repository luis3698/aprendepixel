CREATE TABLE `class_group_reinforcements` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`group_id` bigint unsigned NOT NULL,
	`student_user_id` bigint unsigned NOT NULL,
	`lesson_id` bigint unsigned NOT NULL,
	`competency_code` varchar(60) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `class_group_reinforcements_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_class_group_reinforcements` UNIQUE(`group_id`,`student_user_id`,`lesson_id`)
);
--> statement-breakpoint
ALTER TABLE `class_group_reinforcements` ADD CONSTRAINT `class_group_reinforcements_group_id_class_groups_id_fk` FOREIGN KEY (`group_id`) REFERENCES `class_groups`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `class_group_reinforcements` ADD CONSTRAINT `class_group_reinforcements_student_user_id_users_id_fk` FOREIGN KEY (`student_user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `class_group_reinforcements` ADD CONSTRAINT `class_group_reinforcements_lesson_id_lessons_id_fk` FOREIGN KEY (`lesson_id`) REFERENCES `lessons`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_class_group_reinforcements_student` ON `class_group_reinforcements` (`student_user_id`);