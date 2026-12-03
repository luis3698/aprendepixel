CREATE TABLE `league_members` (
	`user_id` bigint unsigned NOT NULL,
	`week_start` date NOT NULL,
	`tier` tinyint unsigned NOT NULL,
	`cohort` smallint unsigned NOT NULL,
	`points` int unsigned,
	`final_rank` smallint unsigned,
	`result` enum('sube','queda','baja'),
	`created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	`updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
	CONSTRAINT `pk_league_members` PRIMARY KEY(`user_id`,`week_start`)
);
--> statement-breakpoint
ALTER TABLE `league_members` ADD CONSTRAINT `league_members_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `idx_league_members_cohort` ON `league_members` (`week_start`,`tier`,`cohort`);