-- Auth.js Supabase adapter tables should already exist in the next_auth schema.
-- These product tables are used by Zoomify checkout verification and Polar webhooks.

alter table if exists next_auth.users
	add column if not exists created_at timestamptz not null default now();

create table if not exists public.purchases (
	id uuid primary key default gen_random_uuid(),
	user_id uuid not null references next_auth.users(id) on delete cascade,
	email text not null,
	polar_checkout_id text not null unique,
	plan text not null default 'pro',
	status text not null default 'succeeded',
	purchased_at timestamptz not null default now()
);

create index if not exists purchases_user_id_idx on public.purchases(user_id);
create index if not exists purchases_email_idx on public.purchases(email);

create table if not exists public.subscriptions (
	id uuid primary key default gen_random_uuid(),
	user_email text not null,
	polar_checkout_id text not null unique,
	status text not null,
	created_at timestamptz not null default now()
);

create index if not exists subscriptions_user_email_idx on public.subscriptions(user_email);
