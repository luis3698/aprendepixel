ALTER TABLE `assessments` ADD `description_md` text;--> statement-breakpoint
ALTER TABLE `assessments` ADD `min_grade` tinyint unsigned;--> statement-breakpoint
ALTER TABLE `assessments` ADD `max_grade` tinyint unsigned;--> statement-breakpoint
ALTER TABLE `assessments` ADD `standalone_key` varchar(60) GENERATED ALWAYS AS ((CASE WHEN course_id IS NULL THEN `key` END)) VIRTUAL;--> statement-breakpoint
ALTER TABLE `assessments` ADD CONSTRAINT `uq_assessments_standalone_key` UNIQUE(`standalone_key`);--> statement-breakpoint
ALTER TABLE `assessments` ADD CONSTRAINT `chk_assessments_grades` CHECK (`assessments`.`min_grade` IS NULL OR (`assessments`.`min_grade` BETWEEN 1 AND 11 AND `assessments`.`max_grade` BETWEEN `assessments`.`min_grade` AND 11));