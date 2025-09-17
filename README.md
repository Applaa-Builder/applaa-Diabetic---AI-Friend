# DiabetesWell

A comprehensive diabetes management app built with React Native, Expo, and Supabase.

## Features

- Blood glucose tracking
- Blood pressure monitoring
- Weight tracking
- Activity logging
- Medication reminders
- Food analysis with AI
- Educational content
- User authentication
- Data synchronization

## Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI
- Supabase account

### Setting Up Supabase

1. Create a Supabase account at [https://supabase.com](https://supabase.com)
2. Create a new project
3. Go to Project Settings > API to get your project URL and anon key
4. Create the required database tables using the SQL commands below
5. Set up Row Level Security (RLS) policies for each table

### Database Schema

Run the following SQL commands in the Supabase SQL Editor:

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

### Row Level Security (RLS) Policies

Set up the following RLS policies for each table:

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

### Setting Up Environment Variables

1. Copy `.env.example` to `.env`:
   ```
   cp .env.example .env
   ```

2. Update `.env` with your Supabase credentials:
   ```
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

### Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
   or
   ```
   yarn install
   ```

3. Start the development server:
   ```
   npx expo start
   ```

## Authentication Setup

1. In your Supabase project, go to Authentication > Settings
2. Enable Email/Password sign-in method
3. If you want to use social logins (Google, Apple):
   - Go to Authentication > Providers
   - Configure each provider with the appropriate credentials
   - For Google, you'll need to set up a Google Cloud project and OAuth credentials
   - For Apple, you'll need an Apple Developer account and configure Sign in with Apple

4. For OAuth redirects, add your app's URL scheme:
   - For development: `exp://localhost:19000/auth/callback`
   - For production: `diabeteswell://auth/callback`

## Transitioning from Dummy Data to Real Data

The app is currently set up to use dummy data when Supabase is not configured. Once you've set up your Supabase project and added your credentials to the `.env` file, the app will automatically start using real data from the database.

For users who are already using the app with dummy data, their data will be migrated to the database when they create an account and sign in.

## Troubleshooting

- If you encounter issues with Supabase authentication, check that your redirect URLs are correctly configured in the Supabase dashboard.
- If data isn't being saved to the database, verify that your RLS policies are correctly set up.
- For any other issues, check the console logs for error messages.

## License

This project is licensed under the MIT License.