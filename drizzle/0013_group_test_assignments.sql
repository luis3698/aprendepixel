CREATE TABLE `class_group_test_assignments` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`group_id` bigint unsigned NOT NULL,
	`assessment_id` bigint unsigned NOT NULL,
	`due_date` date,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `class_group_test_assignments_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_class_group_test_assignments_group_test` UNIQUE(`group_id`,`assessment_id`)
);
--> statement-breakpoint
ALTER TABLE `class_group_test_assignments` ADD CONSTRAINT `class_group_test_assignments_group_id_class_groups_id_fk` FOREIGN KEY (`group_id`) REFERENCES `class_groups`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `class_group_test_assignments` ADD CONSTRAINT `class_group_test_assignments_assessment_id_assessments_id_fk` FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON DELETE cascade ON UPDATE no action;