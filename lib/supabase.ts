import { createClient } from '@supabase/supabase-js';

// Uses your own Supabase project — see supabase/schema.sql for setup.
// Fill in .env.local (copy from .env.example) with your project's URL and anon key.

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
