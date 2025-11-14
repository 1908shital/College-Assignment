/*
  # Create leads table for university applications

  1. New Tables
    - `leads`
      - `id` (uuid, primary key)
      - `full_name` (text, required)
      - `email` (text, required)
      - `phone` (text, required, 10 digits)
      - `state` (text, required)
      - `course_interested` (text, required)
      - `intake_year` (text, required)
      - `university` (text, required)
      - `consent_given` (boolean, default true)
      - `created_at` (timestamp)
      
  2. Security
    - Enable RLS on `leads` table
    - Add policy for inserting leads (public access for form submission)
    - Add policy for authenticated users to read all leads
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  state text NOT NULL,
  course_interested text NOT NULL,
  intake_year text NOT NULL,
  university text NOT NULL,
  consent_given boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit leads"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read leads"
  ON leads
  FOR SELECT
  TO authenticated
  USING (true);