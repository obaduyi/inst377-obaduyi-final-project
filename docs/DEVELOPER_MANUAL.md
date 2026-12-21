# Developer Manual

See the full setup and API documentation in the project [README](../README.md). This copy is included for future maintainers.

## Install

```sh
npm install
```

## Run

```sh
vercel dev
```

The static frontend is served from `public/` and serverless routes are served from `api/`.

## Test

```sh
npm test
```

## API

- `GET /api/external-stocks`
- `GET /api/saved-stocks`
- `POST /api/save-stock`

## Environment

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY` or `SUPABASE_SERVICE_ROLE_KEY`

Configure the database using [supabase.sql](supabase.sql). Known limitations and the roadmap are maintained in the [README](../README.md).
