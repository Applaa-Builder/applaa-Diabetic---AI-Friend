# Supabase Setup Guide for DiabetesWell

This guide will walk you through setting up your Supabase project for the DiabetesWell app.

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign up or log in
2. Click "New Project"
3. Enter a name for your project (e.g., "DiabetesWell")
4. Set a secure database password (save this somewhere safe)
5. Choose a region closest to your users
6. Click "Create new project"

## 2. Get Your API Credentials

1. Once your project is created, go to Project Settings > API
2. You'll see your project URL and anon key
3. Copy these values - you'll need them for your app

## 3. Set Up Database Tables

1. Go to the SQL Editor in your Supabase dashboard
2. Create the following tables by running these SQL commands:

```sql
-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  name TEXT,
  email TEXT,
  avatar_url TEXT,
  diabetes_type TEXT,
  is_premium BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE
);

-- Glucose readings table
CREATE TABLE glucose_readings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  value NUMERIC NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Blood pressure readings table
CREATE TABLE blood_pressure_readings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  systolic NUMERIC NOT NULL,
  diastolic NUMERIC NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Weight readings table
CREATE TABLE weight_readings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  value NUMERIC NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activity readings table
CREATE TABLE activity_readings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  minutes INTEGER NOT NULL,
  type TEXT NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reminders table
CREATE TABLE reminders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id),
  title TEXT NOT NULL,
  description TEXT,
  time TEXT NOT NULL,
  days TEXT[] DEFAULT ARRAY['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  is_enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE
);
```

## 4. Set Up Row Level Security (RLS)

Run these SQL commands to set up security policies:

```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE glucose_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE blood_pressure_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE weight_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminders ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view their own profile" 
ON profiles FOR SELECT 
USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
ON profiles FOR UPDATE 
USING (auth.uid() = id);

-- Glucose readings policies
CREATE POLICY "Users can view their own glucose readings" 
ON glucose_readings FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own glucose readings" 
ON glucose_readings FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own glucose readings" 
ON glucose_readings FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own glucose readings" 
ON glucose_readings FOR DELETE 
USING (auth.uid() = user_id);

-- Blood pressure readings policies
CREATE POLICY "Users can view their own blood pressure readings" 
ON blood_pressure_readings FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own blood pressure readings" 
ON blood_pressure_readings FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own blood pressure readings" 
ON blood_pressure_readings FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own blood pressure readings" 
ON blood_pressure_readings FOR DELETE 
USING (auth.uid() = user_id);

-- Weight readings policies
CREATE POLICY "Users can view their own weight readings" 
ON weight_readings FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own weight readings" 
ON weight_readings FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own weight readings" 
ON weight_readings FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own weight readings" 
ON weight_readings FOR DELETE 
USING (auth.uid() = user_id);

-- Activity readings policies
CREATE POLICY "Users can view their own activity readings" 
ON activity_readings FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own activity readings" 
ON activity_readings FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own activity readings" 
ON activity_readings FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own activity readings" 
ON activity_readings FOR DELETE 
USING (auth.uid() = user_id);

-- Reminders policies
CREATE POLICY "Users can view their own reminders" 
ON reminders FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own reminders" 
ON reminders FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own reminders" 
ON reminders FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own reminders" 
ON reminders FOR DELETE 
USING (auth.uid() = user_id);
```

## 5. Configure Authentication

### Email/Password Authentication

1. Go to Authentication > Settings
2. Make sure Email auth is enabled
3. Configure email templates if desired

### Social Login (Optional)

#### Google Authentication

1. Go to Authentication > Providers > Google
2. Set up a project in Google Cloud Console
3. Create OAuth credentials
4. Add your redirect URLs:
   - For development: `https://[your-project-ref].supabase.co/auth/v1/callback`
   - For production: Add your app's URL scheme

#### Apple Authentication

1. Go to Authentication > Providers > Apple
2. Set up Sign in with Apple in your Apple Developer account
3. Add your redirect URLs:
   - For development: `https://[your-project-ref].supabase.co/auth/v1/callback`
   - For production: Add your app's URL scheme

## 6. Configure Your App

1. Create a `.env` file in your project root
2. Add your Supabase credentials:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. Restart your development server

## 7. Testing Your Setup

1. Create a test user through the app's signup process
2. Check the Authentication > Users section in Supabase to confirm the user was created
3. Add some test data through the app
4. Check the Table Editor in Supabase to confirm the data was saved

## Troubleshooting

- **Authentication Issues**: Check that your redirect URLs are correctly configured
- **Database Issues**: Verify that your RLS policies are set up correctly
- **API Issues**: Make sure your API keys are correctly set in your `.env` file