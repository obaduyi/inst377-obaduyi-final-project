# Supabase Setup

1. Create a Supabase project.
2. Open the SQL Editor.
3. Run `docs/supabase.sql`.
4. In Project Settings > API, copy the project URL and an appropriate key.
5. For local development, set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `.env.local`.
6. For Vercel, add the same environment variables in Project Settings > Environment Variables.

An anon key must have table privileges. A service-role key is a server secret and should never be included in frontend code.
