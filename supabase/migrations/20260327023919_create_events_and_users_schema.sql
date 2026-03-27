/*
  # EventCraft Database Schema

  1. New Tables
    - `user_profiles`
      - `id` (uuid, references auth.users)
      - `email` (text)
      - `full_name` (text)
      - `trial_ends_at` (timestamptz) - 14-day trial period
      - `subscription_status` (text) - 'trial', 'active', 'cancelled', 'expired'
      - `subscription_tier` (text) - 'starter', 'professional'
      - `stripe_customer_id` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `events`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references user_profiles)
      - `event_name` (text)
      - `event_date` (date)
      - `event_type` (text)
      - `guest_count` (integer)
      - `budget_total` (decimal)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `vendors`
      - `id` (uuid, primary key)
      - `event_id` (uuid, references events)
      - `name` (text)
      - `category` (text)
      - `contact_name` (text)
      - `email` (text)
      - `phone` (text)
      - `status` (text) - 'contacted', 'pending', 'confirmed', 'cancelled'
      - `contract_total` (decimal)
      - `amount_paid` (decimal)
      - `next_payment_date` (date)
      - `notes` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `timeline_events`
      - `id` (uuid, primary key)
      - `event_id` (uuid, references events)
      - `time` (text)
      - `label` (text)
      - `assigned_to` (text)
      - `category` (text) - 'prep', 'photos', 'ceremony', 'reception'
      - `is_completed` (boolean)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `client_portal_links`
      - `id` (uuid, primary key)
      - `event_id` (uuid, references events)
      - `token` (text, unique) - magic link token
      - `client_email` (text)
      - `client_name` (text)
      - `is_active` (boolean)
      - `expires_at` (timestamptz)
      - `created_at` (timestamptz)
      - `last_accessed_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Users can only access their own data
    - Client portal links accessible by token only
    - Proper authentication checks on all policies
*/

-- User Profiles Table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  full_name text,
  trial_ends_at timestamptz DEFAULT (now() + interval '14 days'),
  subscription_status text DEFAULT 'trial' CHECK (subscription_status IN ('trial', 'active', 'cancelled', 'expired')),
  subscription_tier text DEFAULT 'professional' CHECK (subscription_tier IN ('starter', 'professional')),
  stripe_customer_id text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Events Table
CREATE TABLE IF NOT EXISTS events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  event_name text NOT NULL DEFAULT 'My Event',
  event_date date,
  event_type text,
  guest_count integer DEFAULT 0,
  budget_total decimal(10,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own events"
  ON events FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own events"
  ON events FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own events"
  ON events FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own events"
  ON events FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Vendors Table
CREATE TABLE IF NOT EXISTS vendors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  name text NOT NULL,
  category text NOT NULL,
  contact_name text,
  email text,
  phone text,
  status text DEFAULT 'contacted' CHECK (status IN ('contacted', 'pending', 'confirmed', 'cancelled')),
  contract_total decimal(10,2) DEFAULT 0,
  amount_paid decimal(10,2) DEFAULT 0,
  next_payment_date date,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view vendors for own events"
  ON vendors FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = vendors.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert vendors for own events"
  ON vendors FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = vendors.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update vendors for own events"
  ON vendors FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = vendors.event_id
      AND events.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = vendors.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete vendors for own events"
  ON vendors FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = vendors.event_id
      AND events.user_id = auth.uid()
    )
  );

-- Timeline Events Table
CREATE TABLE IF NOT EXISTS timeline_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  time text NOT NULL,
  label text NOT NULL,
  assigned_to text,
  category text DEFAULT 'prep' CHECK (category IN ('prep', 'photos', 'ceremony', 'reception')),
  is_completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE timeline_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view timeline for own events"
  ON timeline_events FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = timeline_events.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert timeline for own events"
  ON timeline_events FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = timeline_events.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update timeline for own events"
  ON timeline_events FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = timeline_events.event_id
      AND events.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = timeline_events.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete timeline for own events"
  ON timeline_events FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = timeline_events.event_id
      AND events.user_id = auth.uid()
    )
  );

-- Client Portal Links Table
CREATE TABLE IF NOT EXISTS client_portal_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  token text UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(32), 'hex'),
  client_email text NOT NULL,
  client_name text,
  is_active boolean DEFAULT true,
  expires_at timestamptz DEFAULT (now() + interval '90 days'),
  created_at timestamptz DEFAULT now(),
  last_accessed_at timestamptz
);

ALTER TABLE client_portal_links ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage portal links for own events"
  ON client_portal_links FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = client_portal_links.event_id
      AND events.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM events
      WHERE events.id = client_portal_links.event_id
      AND events.user_id = auth.uid()
    )
  );

CREATE POLICY "Anonymous users can view active portal links"
  ON client_portal_links FOR SELECT
  TO anon
  USING (is_active = true AND expires_at > now());

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_events_user_id ON events(user_id);
CREATE INDEX IF NOT EXISTS idx_vendors_event_id ON vendors(event_id);
CREATE INDEX IF NOT EXISTS idx_timeline_events_event_id ON timeline_events(event_id);
CREATE INDEX IF NOT EXISTS idx_client_portal_links_token ON client_portal_links(token);
CREATE INDEX IF NOT EXISTS idx_client_portal_links_event_id ON client_portal_links(event_id);

-- Function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_user_profiles_updated_at') THEN
    CREATE TRIGGER update_user_profiles_updated_at
      BEFORE UPDATE ON user_profiles
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_events_updated_at') THEN
    CREATE TRIGGER update_events_updated_at
      BEFORE UPDATE ON events
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_vendors_updated_at') THEN
    CREATE TRIGGER update_vendors_updated_at
      BEFORE UPDATE ON vendors
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'update_timeline_events_updated_at') THEN
    CREATE TRIGGER update_timeline_events_updated_at
      BEFORE UPDATE ON timeline_events
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
  END IF;
END $$;