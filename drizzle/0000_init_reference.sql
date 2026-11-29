CREATE TABLE `data_sources` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`code` varchar(50) NOT NULL,
	`name` varchar(200) NOT NULL,
	`url` varchar(500),
	`license` varchar(200),
	`version` varchar(50),
	`retrieved_at` datetime(3),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `data_sources_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_data_sources_code` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `departments` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`dane_code` char(2) NOT NULL,
	`name` varchar(100) NOT NULL,
	`source_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `departments_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_departments_dane_code` UNIQUE(`dane_code`)
);
--> statement-breakpoint
CREATE TABLE `education_levels` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`code` varchar(30) NOT NULL,
	`name` varchar(60) NOT NULL,
	`sort_order` tinyint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `education_levels_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_education_levels_code` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `grades` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`number` tinyint unsigned NOT NULL,
	`name` varchar(30) NOT NULL,
	`education_level_id` bigint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `grades_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_grades_number` UNIQUE(`number`),
	CONSTRAINT `chk_grades_number` CHECK(`grades`.`number` BETWEEN 1 AND 11)
);
--> statement-breakpoint
CREATE TABLE `municipalities` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`dane_code` char(5) NOT NULL,
	`department_id` bigint unsigned NOT NULL,
	`name` varchar(120) NOT NULL,
	`source_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `municipalities_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_municipalities_dane_code` UNIQUE(`dane_code`)
);
--> statement-breakpoint
CREATE TABLE `subject_areas` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`code` varchar(30) NOT NULL,
	`name_kids` varchar(80) NOT NULL,
	`name_teen` varchar(80) NOT NULL,
	`icfes_test_code` varchar(30) NOT NULL,
	`color` char(7) NOT NULL,
	`sort_order` tinyint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `subject_areas_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_subject_areas_code` UNIQUE(`code`)
);
--> statement-breakpoint
ALTER TABLE `departments` ADD CONSTRAINT `departments_source_id_data_sources_id_fk` FOREIGN KEY (`source_id`) REFERENCES `data_sources`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `grades` ADD CONSTRAINT `grades_education_level_id_education_levels_id_fk` FOREIGN KEY (`education_level_id`) REFERENCES `education_levels`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `municipalities` ADD CONSTRAINT `municipalities_department_id_departments_id_fk` FOREIGN KEY (`department_id`) REFERENCES `departments`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `municipalities` ADD CONSTRAINT `municipalities_source_id_data_sources_id_fk` FOREIGN KEY (`source_id`) REFERENCES `data_sources`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_departments_name` ON `departments` (`name`);--> statement-breakpoint
CREATE INDEX `idx_municipalities_department_name` ON `municipalities` (`department_id`,`name`);