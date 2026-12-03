CREATE TABLE `student_alerts` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`student_user_id` bigint unsigned NOT NULL,
	`kind` enum('inactividad','racha','desempeno') NOT NULL,
	`message` varchar(255) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `student_alerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `student_alerts` ADD CONSTRAINT `student_alerts_student_user_id_users_id_fk` FOREIGN KEY (`student_user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_student_alerts_student` ON `student_alerts` (`student_user_id`,`kind`,`created_at`);--> statement-breakpoint
CREATE INDEX `idx_student_alerts_created` ON `student_alerts` (`created_at`);