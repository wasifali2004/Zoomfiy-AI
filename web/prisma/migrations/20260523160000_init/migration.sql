-- Auth.js stores Google users, linked accounts, and database sessions here.
-- Zoomify purchase/subscription records share the same Prisma-managed public schema.

create table if not exists "users" (
	"id" text primary key,
	"name" text,
	"email" text unique,
	"email_verified" timestamptz(6),
	"image" text,
	"created_at" timestamptz(6) not null default current_timestamp,
	"updated_at" timestamptz(6) not null default current_timestamp
);

create table if not exists "accounts" (
	"id" text primary key,
	"user_id" text not null references "users"("id") on delete cascade on update cascade,
	"type" text not null,
	"provider" text not null,
	"provider_account_id" text not null,
	"refresh_token" text,
	"access_token" text,
	"expires_at" integer,
	"token_type" text,
	"scope" text,
	"id_token" text,
	"session_state" text
);

create unique index if not exists "accounts_provider_provider_account_id_key"
	on "accounts"("provider", "provider_account_id");
create index if not exists "accounts_user_id_idx" on "accounts"("user_id");

create table if not exists "sessions" (
	"id" text primary key,
	"session_token" text not null unique,
	"user_id" text not null references "users"("id") on delete cascade on update cascade,
	"expires" timestamptz(6) not null
);

create index if not exists "sessions_user_id_idx" on "sessions"("user_id");

create table if not exists "verification_tokens" (
	"identifier" text not null,
	"token" text not null,
	"expires" timestamptz(6) not null,
	primary key ("identifier", "token")
);

create table if not exists "authenticators" (
	"credential_id" text not null unique,
	"user_id" text not null references "users"("id") on delete cascade on update cascade,
	"provider_account_id" text not null,
	"credential_public_key" text not null,
	"counter" integer not null,
	"credential_device_type" text not null,
	"credential_backed_up" boolean not null,
	"transports" text,
	primary key ("user_id", "credential_id")
);

create table if not exists "purchases" (
	"id" text primary key,
	"user_id" text not null references "users"("id") on delete cascade on update cascade,
	"email" text not null,
	"polar_checkout_id" text not null unique,
	"plan" text not null default 'pro',
	"status" text not null default 'succeeded',
	"purchased_at" timestamptz(6) not null default current_timestamp
);

create index if not exists "purchases_user_id_idx" on "purchases"("user_id");
create index if not exists "purchases_email_idx" on "purchases"("email");

create table if not exists "subscriptions" (
	"id" text primary key,
	"user_email" text not null,
	"polar_checkout_id" text not null unique,
	"status" text not null,
	"created_at" timestamptz(6) not null default current_timestamp
);

create index if not exists "subscriptions_user_email_idx" on "subscriptions"("user_email");
