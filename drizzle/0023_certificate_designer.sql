CREATE TABLE `certificate_assets` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`name` varchar(120) NOT NULL,
	`kind` enum('signature','logo','image') NOT NULL,
	`mime` enum('image/png','image/jpeg') NOT NULL,
	`width` smallint unsigned NOT NULL,
	`height` smallint unsigned NOT NULL,
	`size` int unsigned NOT NULL,
	`data` mediumblob NOT NULL,
	`created_by_user_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `certificate_assets_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_certificate_assets_public_id` UNIQUE(`public_id`)
);
--> statement-breakpoint
CREATE TABLE `certificate_templates` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`name` varchar(120) NOT NULL,
	`design` json NOT NULL,
	`updated_by_user_id` bigint unsigned,
	`archived_at` datetime(3),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `certificate_templates_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_certificate_templates_public_id` UNIQUE(`public_id`)
);
--> statement-breakpoint
CREATE TABLE `course_certificate_templates` (
	`course_id` bigint unsigned NOT NULL,
	`template_id` bigint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `course_certificate_templates_course_id` PRIMARY KEY(`course_id`)
);
--> statement-breakpoint
ALTER TABLE `certificate_assets` ADD CONSTRAINT `certificate_assets_created_by_user_id_users_id_fk` FOREIGN KEY (`created_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `certificate_templates` ADD CONSTRAINT `certificate_templates_updated_by_user_id_users_id_fk` FOREIGN KEY (`updated_by_user_id`) REFERENCES `users`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_certificate_templates` ADD CONSTRAINT `course_certificate_templates_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_certificate_templates` ADD CONSTRAINT `fk_course_cert_templates_template` FOREIGN KEY (`template_id`) REFERENCES `certificate_templates`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_course_certificate_templates_template` ON `course_certificate_templates` (`template_id`);