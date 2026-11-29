CREATE TABLE `glossary_terms` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`term` varchar(80) NOT NULL,
	`normalized_term` varchar(80) NOT NULL,
	`definition_md` text NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `glossary_terms_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_glossary_terms_course_term` UNIQUE(`course_id`,`normalized_term`)
);
--> statement-breakpoint
ALTER TABLE `glossary_terms` ADD CONSTRAINT `glossary_terms_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;