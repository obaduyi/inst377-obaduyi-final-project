# Class Activities

Class Activities is a responsive stock-trends explorer based on the assignment's stocks and dogs activity concept. It combines an external market-social-data provider with a Supabase-backed saved-stock list.

## Link 
https://inst377-obaduyi-final-project.vercel.app/ 

## Target browsers

- Desktop: current Chrome, Edge, Firefox, and Safari
- Mobile: current iOS Safari and Android Chrome

The interface uses responsive CSS and is designed to remain usable at common desktop and mobile widths.

## Documentation

- [Developer Manual](docs/DEVELOPER_MANUAL.md)
- [Supabase setup](docs/SUPABASE_SETUP.md)

# Developer Manual

## Audience

This manual is for future developers who will maintain or extend the application. It assumes general web application knowledge but not prior knowledge of this system.

## Local setup

1. Install Node.js 18 or newer and Vercel CLI.
2. Install dependencies: `npm install`
3. Create a Supabase project and run `docs/supabase.sql` in its SQL editor.
4. Create `.env.local` in the project directory:

```text
SUPABASE_URL=https://YOUR_PROJECT.supabase.co
SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

For server-only deployments, `SUPABASE_SERVICE_ROLE_KEY` can be used instead. Never expose a service-role key in browser code.

5. Run `vercel dev`
6. Open the local URL printed by Vercel.

## Tests

Run `npm test`. The test suite covers API response helpers and configuration behavior.

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/external-stocks` | Retrieves stock/mention data from ApeWisdom through the backend |
| GET | `/api/saved-stocks` | Retrieves recently saved stocks from Supabase |
| POST | `/api/save-stock` | Validates and inserts a ticker and mentions count into Supabase |

All Supabase routes require `SUPABASE_URL` and a key.

## Known bugs and roadmap

- Supabase credentials and the `saved_stocks` table must be configured before database routes work.
- ApeWisdom availability and response shape are provider-dependent; provider failures return a backend error.
- The assignment's in-browser API key and direct-provider pattern was intentionally replaced with backend routes.
- Roadmap: authenticated users, server-side result caching, pagination, deletion of saved items, provider health monitoring, and automated end-to-end tests.
