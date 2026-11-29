CREATE TABLE `competencies` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`area_id` bigint unsigned NOT NULL,
	`code` varchar(60) NOT NULL,
	`name` varchar(200) NOT NULL,
	`description` text,
	`framework_version` varchar(50),
	`source_id` bigint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `competencies_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_competencies_code` UNIQUE(`code`)
);
--> statement-breakpoint
CREATE TABLE `course_competencies` (
	`course_id` bigint unsigned NOT NULL,
	`competency_id` bigint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_course_competencies` PRIMARY KEY(`course_id`,`competency_id`)
);
--> statement-breakpoint
CREATE TABLE `course_grades` (
	`course_id` bigint unsigned NOT NULL,
	`grade_id` bigint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_course_grades` PRIMARY KEY(`course_id`,`grade_id`)
);
--> statement-breakpoint
CREATE TABLE `course_objectives` (
	`course_id` bigint unsigned NOT NULL,
	`position` tinyint unsigned NOT NULL,
	`text` varchar(300) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_course_objectives` PRIMARY KEY(`course_id`,`position`)
);
--> statement-breakpoint
CREATE TABLE `course_prerequisites` (
	`course_id` bigint unsigned NOT NULL,
	`prerequisite_course_id` bigint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_course_prerequisites` PRIMARY KEY(`course_id`,`prerequisite_course_id`),
	CONSTRAINT `chk_course_prerequisites_not_self` CHECK(`course_prerequisites`.`course_id` <> `course_prerequisites`.`prerequisite_course_id`)
);
--> statement-breakpoint
CREATE TABLE `courses` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`slug` varchar(120) NOT NULL,
	`title` varchar(160) NOT NULL,
	`summary` varchar(300) NOT NULL,
	`description_md` text NOT NULL,
	`area_id` bigint unsigned NOT NULL,
	`difficulty` tinyint unsigned NOT NULL,
	`estimated_minutes` smallint unsigned NOT NULL,
	`status` enum('draft','review','published','archived') NOT NULL DEFAULT 'draft',
	`is_demo` boolean NOT NULL DEFAULT true,
	`author` varchar(160) NOT NULL,
	`license` varchar(120) NOT NULL,
	`version` varchar(20) NOT NULL,
	`reviewed_at` datetime(3),
	`content_hash` char(64) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `courses_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_courses_public_id` UNIQUE(`public_id`),
	CONSTRAINT `uq_courses_slug` UNIQUE(`slug`),
	CONSTRAINT `chk_courses_difficulty` CHECK(`courses`.`difficulty` BETWEEN 1 AND 5)
);
--> statement-breakpoint
CREATE TABLE `lessons` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`module_id` bigint unsigned NOT NULL,
	`key` varchar(60) NOT NULL,
	`position` tinyint unsigned NOT NULL,
	`title` varchar(160) NOT NULL,
	`content_md` mediumtext NOT NULL,
	`estimated_minutes` tinyint unsigned NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `lessons_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_lessons_module_key` UNIQUE(`module_id`,`key`)
);
--> statement-breakpoint
CREATE TABLE `modules` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`key` varchar(60) NOT NULL,
	`position` tinyint unsigned NOT NULL,
	`title` varchar(160) NOT NULL,
	`summary` varchar(300),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `modules_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_modules_course_key` UNIQUE(`course_id`,`key`)
);
--> statement-breakpoint
CREATE TABLE `assessment_questions` (
	`assessment_id` bigint unsigned NOT NULL,
	`question_id` bigint unsigned NOT NULL,
	`position` tinyint unsigned NOT NULL,
	`points` tinyint unsigned NOT NULL DEFAULT 1,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_assessment_questions` PRIMARY KEY(`assessment_id`,`question_id`)
);
--> statement-breakpoint
CREATE TABLE `assessments` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`key` varchar(60) NOT NULL,
	`type` enum('practice','module_quiz','final_exam','diagnostic','mock_exam') NOT NULL,
	`course_id` bigint unsigned,
	`module_id` bigint unsigned,
	`lesson_id` bigint unsigned,
	`title` varchar(160) NOT NULL,
	`time_limit_seconds` smallint unsigned,
	`passing_score_pct` tinyint unsigned NOT NULL DEFAULT 60,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `assessments_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_assessments_public_id` UNIQUE(`public_id`),
	CONSTRAINT `uq_assessments_course_key` UNIQUE(`course_id`,`key`),
	CONSTRAINT `chk_assessments_passing` CHECK(`assessments`.`passing_score_pct` BETWEEN 0 AND 100),
	CONSTRAINT `chk_assessments_parent` CHECK((`assessments`.`type` = 'practice' AND `assessments`.`lesson_id` IS NOT NULL)
       OR (`assessments`.`type` = 'module_quiz' AND `assessments`.`module_id` IS NOT NULL AND `assessments`.`lesson_id` IS NULL)
       OR (`assessments`.`type` = 'final_exam' AND `assessments`.`course_id` IS NOT NULL AND `assessments`.`module_id` IS NULL AND `assessments`.`lesson_id` IS NULL)
       OR (`assessments`.`type` IN ('diagnostic', 'mock_exam') AND `assessments`.`module_id` IS NULL AND `assessments`.`lesson_id` IS NULL))
);
--> statement-breakpoint
CREATE TABLE `question_numeric_answers` (
	`question_id` bigint unsigned NOT NULL,
	`value` decimal(14,4) NOT NULL,
	`tolerance` decimal(14,4) NOT NULL DEFAULT '0',
	`unit` varchar(30),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `question_numeric_answers_question_id` PRIMARY KEY(`question_id`)
);
--> statement-breakpoint
CREATE TABLE `question_options` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`question_id` bigint unsigned NOT NULL,
	`key` varchar(10) NOT NULL,
	`position` tinyint unsigned NOT NULL,
	`label_md` varchar(500) NOT NULL,
	`is_correct` boolean NOT NULL DEFAULT false,
	`match_key` varchar(255),
	`correct_position` tinyint unsigned,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `question_options_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_question_options_question_key` UNIQUE(`question_id`,`key`)
);
--> statement-breakpoint
CREATE TABLE `question_text_answers` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`question_id` bigint unsigned NOT NULL,
	`accepted_text` varchar(255) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `question_text_answers_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_question_text_answers` UNIQUE(`question_id`,`accepted_text`)
);
--> statement-breakpoint
CREATE TABLE `questions` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`key` varchar(120) NOT NULL,
	`type` enum('single_choice','multi_choice','true_false','matching','ordering','numeric','short_text') NOT NULL,
	`stem_md` text NOT NULL,
	`explanation_md` text NOT NULL,
	`hint_md` text,
	`difficulty` tinyint unsigned NOT NULL,
	`competency_id` bigint unsigned,
	`source_id` bigint unsigned,
	`status` enum('draft','published','retired') NOT NULL DEFAULT 'published',
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `questions_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_questions_public_id` UNIQUE(`public_id`),
	CONSTRAINT `uq_questions_key` UNIQUE(`key`),
	CONSTRAINT `chk_questions_difficulty` CHECK(`questions`.`difficulty` BETWEEN 1 AND 5)
);
--> statement-breakpoint
CREATE TABLE `assessment_attempts` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`public_id` char(26) NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`assessment_id` bigint unsigned NOT NULL,
	`status` enum('in_progress','submitted') NOT NULL DEFAULT 'in_progress',
	`started_at` datetime(3) NOT NULL,
	`submitted_at` datetime(3),
	`score` smallint unsigned,
	`max_score` smallint unsigned,
	`passed` boolean,
	`scoring_version` varchar(20) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `assessment_attempts_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_assessment_attempts_public_id` UNIQUE(`public_id`),
	CONSTRAINT `chk_assessment_attempts_submitted` CHECK(`assessment_attempts`.`status` <> 'submitted' OR (`assessment_attempts`.`submitted_at` IS NOT NULL AND `assessment_attempts`.`score` IS NOT NULL))
);
--> statement-breakpoint
CREATE TABLE `attempt_answers` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`attempt_id` bigint unsigned NOT NULL,
	`question_id` bigint unsigned NOT NULL,
	`response_json` json NOT NULL,
	`is_correct` boolean NOT NULL,
	`points_awarded` smallint unsigned NOT NULL,
	`try_number` smallint unsigned NOT NULL DEFAULT 1,
	`answered_at` datetime(3) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `attempt_answers_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `enrollments` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`user_id` bigint unsigned NOT NULL,
	`course_id` bigint unsigned NOT NULL,
	`started_at` datetime(3) NOT NULL,
	`completed_at` datetime(3),
	`last_lesson_id` bigint unsigned,
	`last_activity_at` datetime(3) NOT NULL,
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `enrollments_id` PRIMARY KEY(`id`),
	CONSTRAINT `uq_enrollments_user_course` UNIQUE(`user_id`,`course_id`)
);
--> statement-breakpoint
CREATE TABLE `lesson_progress` (
	`user_id` bigint unsigned NOT NULL,
	`lesson_id` bigint unsigned NOT NULL,
	`status` enum('in_progress','completed') NOT NULL DEFAULT 'in_progress',
	`started_at` datetime(3) NOT NULL,
	`completed_at` datetime(3),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_lesson_progress` PRIMARY KEY(`user_id`,`lesson_id`),
	CONSTRAINT `chk_lesson_progress_completed` CHECK(`lesson_progress`.`status` <> 'completed' OR `lesson_progress`.`completed_at` IS NOT NULL)
);
--> statement-breakpoint
ALTER TABLE `competencies` ADD CONSTRAINT `competencies_area_id_subject_areas_id_fk` FOREIGN KEY (`area_id`) REFERENCES `subject_areas`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `competencies` ADD CONSTRAINT `competencies_source_id_data_sources_id_fk` FOREIGN KEY (`source_id`) REFERENCES `data_sources`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_competencies` ADD CONSTRAINT `course_competencies_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_competencies` ADD CONSTRAINT `course_competencies_competency_id_competencies_id_fk` FOREIGN KEY (`competency_id`) REFERENCES `competencies`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_grades` ADD CONSTRAINT `course_grades_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_grades` ADD CONSTRAINT `course_grades_grade_id_grades_id_fk` FOREIGN KEY (`grade_id`) REFERENCES `grades`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_objectives` ADD CONSTRAINT `course_objectives_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_prerequisites` ADD CONSTRAINT `course_prerequisites_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `course_prerequisites` ADD CONSTRAINT `course_prerequisites_prerequisite_course_id_courses_id_fk` FOREIGN KEY (`prerequisite_course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `courses` ADD CONSTRAINT `courses_area_id_subject_areas_id_fk` FOREIGN KEY (`area_id`) REFERENCES `subject_areas`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lessons` ADD CONSTRAINT `lessons_module_id_modules_id_fk` FOREIGN KEY (`module_id`) REFERENCES `modules`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `modules` ADD CONSTRAINT `modules_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `assessment_questions` ADD CONSTRAINT `assessment_questions_assessment_id_assessments_id_fk` FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `assessment_questions` ADD CONSTRAINT `assessment_questions_question_id_questions_id_fk` FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `assessments` ADD CONSTRAINT `assessments_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `assessments` ADD CONSTRAINT `assessments_module_id_modules_id_fk` FOREIGN KEY (`module_id`) REFERENCES `modules`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `assessments` ADD CONSTRAINT `assessments_lesson_id_lessons_id_fk` FOREIGN KEY (`lesson_id`) REFERENCES `lessons`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `question_numeric_answers` ADD CONSTRAINT `question_numeric_answers_question_id_questions_id_fk` FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `question_options` ADD CONSTRAINT `question_options_question_id_questions_id_fk` FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `question_text_answers` ADD CONSTRAINT `question_text_answers_question_id_questions_id_fk` FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `questions` ADD CONSTRAINT `questions_competency_id_competencies_id_fk` FOREIGN KEY (`competency_id`) REFERENCES `competencies`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `questions` ADD CONSTRAINT `questions_source_id_data_sources_id_fk` FOREIGN KEY (`source_id`) REFERENCES `data_sources`(`id`) ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `assessment_attempts` ADD CONSTRAINT `assessment_attempts_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `assessment_attempts` ADD CONSTRAINT `assessment_attempts_assessment_id_assessments_id_fk` FOREIGN KEY (`assessment_id`) REFERENCES `assessments`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `attempt_answers` ADD CONSTRAINT `attempt_answers_attempt_id_assessment_attempts_id_fk` FOREIGN KEY (`attempt_id`) REFERENCES `assessment_attempts`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `attempt_answers` ADD CONSTRAINT `attempt_answers_question_id_questions_id_fk` FOREIGN KEY (`question_id`) REFERENCES `questions`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `enrollments` ADD CONSTRAINT `enrollments_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `enrollments` ADD CONSTRAINT `enrollments_course_id_courses_id_fk` FOREIGN KEY (`course_id`) REFERENCES `courses`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `enrollments` ADD CONSTRAINT `enrollments_last_lesson_id_lessons_id_fk` FOREIGN KEY (`last_lesson_id`) REFERENCES `lessons`(`id`) ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lesson_progress` ADD CONSTRAINT `lesson_progress_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lesson_progress` ADD CONSTRAINT `lesson_progress_lesson_id_lessons_id_fk` FOREIGN KEY (`lesson_id`) REFERENCES `lessons`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_competencies_area` ON `competencies` (`area_id`);--> statement-breakpoint
CREATE INDEX `idx_course_grades_grade` ON `course_grades` (`grade_id`);--> statement-breakpoint
CREATE INDEX `idx_courses_area_status` ON `courses` (`area_id`,`status`);--> statement-breakpoint
CREATE INDEX `idx_lessons_module_position` ON `lessons` (`module_id`,`position`);--> statement-breakpoint
CREATE INDEX `idx_modules_course_position` ON `modules` (`course_id`,`position`);--> statement-breakpoint
CREATE INDEX `idx_assessment_questions_position` ON `assessment_questions` (`assessment_id`,`position`);--> statement-breakpoint
CREATE INDEX `idx_assessments_lesson` ON `assessments` (`lesson_id`);--> statement-breakpoint
CREATE INDEX `idx_assessments_module` ON `assessments` (`module_id`);--> statement-breakpoint
CREATE INDEX `idx_questions_competency` ON `questions` (`competency_id`);--> statement-breakpoint
CREATE INDEX `idx_assessment_attempts_user_assessment` ON `assessment_attempts` (`user_id`,`assessment_id`,`status`);--> statement-breakpoint
CREATE INDEX `idx_attempt_answers_attempt_question` ON `attempt_answers` (`attempt_id`,`question_id`);--> statement-breakpoint
CREATE INDEX `idx_enrollments_user_activity` ON `enrollments` (`user_id`,`last_activity_at`);