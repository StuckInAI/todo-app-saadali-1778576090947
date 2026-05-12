-- Create todos table
create table if not exists todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  text text not null,
  completed boolean default false,
  created_at timestamp with time zone default now()
);

-- Set user_id default to current user
alter table todos alter column user_id set default auth.uid();

-- Create index on user_id for faster queries
create index if not exists todos_user_id_idx on todos(user_id);

-- Enable Row Level Security
alter table todos enable row level security;

-- Policy: Users can only see their own todos
create policy "Users can view own todos"
  on todos for select
  to authenticated
  using (auth.uid() = user_id);

-- Policy: Users can insert their own todos
create policy "Users can insert own todos"
  on todos for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Policy: Users can update their own todos
create policy "Users can update own todos"
  on todos for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Policy: Users can delete their own todos
create policy "Users can delete own todos"
  on todos for delete
  to authenticated
  using (auth.uid() = user_id);