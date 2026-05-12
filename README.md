# Todo App

A modern, full-stack todo application built with React 19, Vite, and Supabase.

## Features

- ✅ Create, read, update, and delete todos
- 🔐 User authentication (email/password + OAuth with GitHub/Google)
- 💾 Real-time data persistence with Supabase
- 🎨 Clean, responsive UI with CSS Modules
- 🚀 Fast development with Vite
- 🐳 Docker support for easy deployment

## Prerequisites

- Node.js 20+
- Supabase account
- Docker (for deployment)

## Setup

### 1. Clone and Install

```bash
npm install
```

### 2. Configure Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Run the migration in `supabase/migrations/001_create_todos_table.sql` in the SQL Editor
3. Copy your project URL and anon key from Settings → API
4. Create `.env.local` with:

```
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_SITE_URL=http://localhost:5173
```

### 3. Enable OAuth Providers (Optional)

In Supabase Dashboard → Authentication → Providers:
- Enable GitHub and/or Google
- Configure OAuth apps in GitHub/Google
- Set redirect URL to: `https://your-project.supabase.co/auth/v1/callback`
- In URL Configuration, set Site URL to your deployed app URL (or `http://localhost:5173` for dev)

### 4. Run Development Server

```bash
npm run dev
```

Open http://localhost:5173

## Deployment

### Docker

```bash
docker build \
  --build-arg VITE_SUPABASE_URL=your_url \
  --build-arg VITE_SUPABASE_ANON_KEY=your_key \
  --build-arg VITE_SITE_URL=https://your-domain.com \
  -t todo-app .

docker run -p 80:80 todo-app
```

### Coolify

1. Connect your Git repository
2. Add environment variables (enable "Build time"):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_SITE_URL`
3. Deploy

## Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── auth/       # Authentication components
│   ├── layout/     # Layout components
│   └── todos/      # Todo-specific components
├── hooks/          # Custom React hooks
├── lib/            # Utilities (Supabase client)
├── pages/          # Route-level pages
├── styles/         # Global CSS
└── types/          # TypeScript types
```

## Technologies

- **React 19** - UI framework
- **Vite** - Build tool
- **TypeScript** - Type safety
- **Supabase** - Backend (database + auth)
- **React Router** - Client-side routing
- **CSS Modules** - Scoped styling
- **Lucide React** - Icons

## License

MIT