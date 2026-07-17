-- Meals table
create table meals (
  id uuid default gen_random_uuid() primary key,
  short_code text unique not null,
  name text not null,
  date date not null,
  time text not null,
  area text not null,
  status text default 'open' check (status in ('open', 'closed')),
  created_at timestamptz default now()
);

-- Participants table
create table participants (
  id uuid default gen_random_uuid() primary key,
  meal_id uuid references meals(id) on delete cascade,
  name text not null,
  cuisines text[] not null,
  dietary text[] default '{}',
  price_min integer default 1 check (price_min between 1 and 4),
  price_max integer default 4 check (price_max between 1 and 4),
  created_at timestamptz default now()
);

-- Index for fast lookups
create index idx_meals_short_code on meals(short_code);
create index idx_participants_meal_id on participants(meal_id);

-- Enable Row Level Security
alter table meals enable row level security;
alter table participants enable row level security;

-- Allow public read/write (no auth required for MVP)
create policy "Anyone can create meals" on meals for insert with check (true);
create policy "Anyone can read meals" on meals for select using (true);
create policy "Anyone can update meals" on meals for update using (true);

create policy "Anyone can add participants" on participants for insert with check (true);
create policy "Anyone can read participants" on participants for select using (true);
