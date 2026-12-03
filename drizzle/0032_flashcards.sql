CREATE TABLE `flashcard_progress` (
	`user_id` bigint unsigned NOT NULL,
	`term_id` bigint unsigned NOT NULL,
	`box` tinyint unsigned NOT NULL DEFAULT 1,
	`due_date` date NOT NULL,
	`times_known` smallint unsigned NOT NULL DEFAULT 0,
	`times_forgot` smallint unsigned NOT NULL DEFAULT 0,
	`last_reviewed_at` datetime(3) NOT NULL,
	`mastered_at` datetime(3),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_flashcard_progress` PRIMARY KEY(`user_id`,`term_id`)
);
--> statement-breakpoint
ALTER TABLE `flashcard_progress` ADD CONSTRAINT `flashcard_progress_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `flashcard_progress` ADD CONSTRAINT `flashcard_progress_term_id_glossary_terms_id_fk` FOREIGN KEY (`term_id`) REFERENCES `glossary_terms`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_flashcard_progress_user_due` ON `flashcard_progress` (`user_id`,`mastered_at`,`due_date`);