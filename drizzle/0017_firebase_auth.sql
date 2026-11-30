DROP TABLE `email_change_requests`;--> statement-breakpoint
DROP TABLE `email_verification_tokens`;--> statement-breakpoint
DROP TABLE `password_reset_tokens`;--> statement-breakpoint
ALTER TABLE `users` ADD `firebase_uid` varchar(128) NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD CONSTRAINT `uq_users_firebase_uid` UNIQUE(`firebase_uid`);