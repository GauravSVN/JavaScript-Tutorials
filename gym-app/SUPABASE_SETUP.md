# Supabase Setup Guide for FitPulse Gym App

This guide will help you set up Supabase authentication and database for your gym tracking app.

## Step 1: Create a Supabase Account

1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project" or sign in if you already have an account
3. Create a new project

## Step 2: Get Your Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy your:
   - **Project URL** (the full URL, e.g., `https://your-project.supabase.co`)
   - **Anon Key** (the public anonymous key)

## Step 3: Configure Environment Variables

1. In the `gym-app` folder, create a `.env.local` file (copy from `.env.example`)
2. Add your credentials:

```
REACT_APP_SUPABASE_URL=https://your-project.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 4: Create Database Tables

Run these SQL queries in your Supabase dashboard (**SQL Editor** → **New Query**):

### Create User Profiles Table

```sql
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id),
  full_name VARCHAR,
  age INT,
  weight DECIMAL,
  height DECIMAL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Create Workouts Table

```sql
CREATE TABLE workouts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  exercise VARCHAR NOT NULL,
  sets INT,
  reps INT,
  weight INT,
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Create Meals Table

```sql
CREATE TABLE meals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  name VARCHAR NOT NULL,
  calories INT,
  protein INT,
  carbs INT,
  fats INT,
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Step 5: Enable Row Level Security (RLS)

Run these in your SQL editor to ensure users can only see their own data:

```sql
-- Enable RLS on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;

-- User profiles policy
CREATE POLICY "Users can only view their own profile" 
ON user_profiles FOR SELECT 
USING (auth.uid() = user_id);

-- Workouts policy
CREATE POLICY "Users can only view their own workouts" 
ON workouts FOR SELECT 
USING (auth.uid() = user_id);

-- Meals policy
CREATE POLICY "Users can only view their own meals" 
ON meals FOR SELECT 
USING (auth.uid() = user_id);
```

## Step 6: Restart the App

1. Stop the development server (Ctrl+C)
2. Restart it: `npm start`
3. The app will now connect to your Supabase backend!

## Testing Authentication

1. Click "Sign Up" to create a new account
2. Enter an email and password
3. You'll be logged in and can start tracking workouts

## Features Now Connected

✅ User authentication with email/password  
✅ User profile management  
✅ Workout data persistence  
✅ Meal logging with data storage  
✅ Secure data isolation per user  

## Troubleshooting

**Still getting localhost errors?**
- Make sure your `.env.local` file is in the `gym-app` root folder
- Restart the development server after adding environment variables

**Can't log in?**
- Check that your Supabase URL and Anon Key are correct
- Ensure authentication is enabled in Supabase dashboard

**Need Help?**
- Check [Supabase Docs](https://supabase.com/docs)
- Visit [Supabase Community](https://discord.supabase.com)
