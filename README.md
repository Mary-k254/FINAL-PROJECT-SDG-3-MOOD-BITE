# Smart Booking Software for Public Transport

A modern, full-stack MVP mimicking the Bolt app experience for public transport in Kenya.

## 🚀 Deployment Guide (Vercel + Supabase)

To fix the "Registration failed" error on Vercel, you **must** connect a persistent database (like Supabase).

### 1. Set up Supabase
1. Create a project on [Supabase](https://supabase.com/).
2. Go to **Project Settings > Database** and copy your **Connection string** (URI). It should look like:
   `postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres`

### 2. Configure Vercel
1. Go to your project on Vercel.
2. Navigate to **Settings > Environment Variables**.
3. Add a new variable:
   - **Key**: `DATABASE_URL`
   - **Value**: [Your Supabase Connection String]
4. **Redeploy** the application.

### 3. Initialize the Database
Once the environment variable is set, you need to push the schema to Supabase. You can do this locally if you have the code:
```bash
npm run db:push
```
Or it will be handled during the build process if configured.

## Features

- **Passenger Dashboard**: Route search, real-time vehicle tracking (simulated), and distance-based fare estimation.
- **Driver Interface**: Go online/offline, real-time location simulation, traffic alerts, and navigation to pickups.
- **Manager Portal**: Sacco revenue tracking, fleet efficiency analytics, and passenger feedback management.
- **Security**: Row Level Security (RLS) simulation, Rate Limiting (max 100 req), and SQL Injection prevention.
- **Modern UI**: Dark-themed interactive interface with premium animations.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Framer Motion.
- **Backend**: Node.js, Express, TypeScript, Prisma ORM.
- **Database**: PostgreSQL (via Supabase).

## Local Development

1. Install dependencies: `npm install`
2. Set `DATABASE_URL` in `backend/.env`.
3. Run `npm run db:push`.
4. Start dev: `npm run dev --workspace=frontend` and `npm run dev --workspace=backend`.
