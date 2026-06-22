# SBI YONO Digital Engagement Platform

Hackathon project for **SBI Pillar 3: Digital Engagement** — an AI-powered net-banking platform that proactively interacts with customers based on spending behavior, financial patterns, and life events.

## Features

- **Authentic YONO UI** — Pixel-accurate SBI YONO Net-Banking dashboard (purple theme) + SBI Online login (blue theme)
- **Secure Email Auth** — Supabase email/password with mandatory verification, Cloudflare Turnstile CAPTCHA, RLS policies, audit logs
- **Proactive AI** — Detects salary credits → investment suggestions, marriage → home loan, new child → education planning
- **MCP Banking Agent** — TypeScript MCP server with banking tools (transactions, FD, loans, pattern analysis)
- **OpenAI Integration** — GPT-4o powered PFM chat and enhanced life event detection
- **Banking Flows** — Fixed Deposit, Mutual Fund, Loan applications with MCP pre-fill

## Architecture

```
apps/web          → Next.js 15 frontend + API routes
apps/mcp-server   → MCP banking agent (stdio)
packages/shared   → Shared TypeScript types
supabase/         → Migrations, Edge Functions, seed data
```

## Quick Start

### 1. Prerequisites

- Node.js 18+
- Supabase project ([supabase.com](https://supabase.com))
- Cloudflare Turnstile keys ([dash.cloudflare.com](https://dash.cloudflare.com))
- OpenAI API key

### 2. Environment Setup

```bash
cp .env.example apps/web/.env.local
```

**Important:** Next.js reads env from `apps/web/.env.local` (not the repo root). Put all keys there.

Fill in your keys in `apps/web/.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-turnstile-site-key
TURNSTILE_SECRET_KEY=your-turnstile-secret-key
OPENAI_API_KEY=sk-...
```

### 3. Database Setup

Run the migration in Supabase SQL Editor:
```
supabase/migrations/001_initial.sql
```

Deploy the Turnstile Edge Function:
```bash
supabase functions deploy verify-turnstile
```

### 4. Install & Run

```bash
npm install
cd apps/mcp-server && npm install && cd ../..
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Demo User Setup

1. Register at `/register` with your email
2. Verify email via Supabase confirmation link
3. Login at `/login`
4. Manually seed account data via Supabase dashboard or run seed script

**Suggested demo data:**
- Savings account: `XXXXXXXX4794`, balance `₹3,96,584.99`
- Salary credit: `₹85,000` — "SALARY CREDIT - TECH CORP"
- Marriage signal: `₹1,50,000` debit — "TANISHQ JEWELLERS"
- Child signal: `₹45,000` debit — "APOLLO HOSPITAL MATERNITY"

## MCP Server

Run the standalone MCP banking agent:

```bash
npm run mcp
```

Configure in Cursor MCP settings:
```json
{
  "mcpServers": {
    "sbi-banking": {
      "command": "npx",
      "args": ["tsx", "apps/mcp-server/src/index.ts"],
      "env": {
        "SUPABASE_URL": "your-url",
        "SUPABASE_SERVICE_ROLE_KEY": "your-key",
        "OPENAI_API_KEY": "sk-..."
      }
    }
  }
}
```

## 3-Minute Demo Script

1. **Landing** — Show SBI Online blue landing page → "Continue to Login"
2. **Secure Login** — Email + password + Turnstile CAPTCHA
3. **Dashboard** — Highlight authentic YONO purple UI with Relationship Overview
4. **AI Insight** — Point out proactive card: "Salary credited → FD suggestion"
5. **One-Click Action** — Click CTA → auto-navigates to Deposits with pre-filled ₹20,000 FD
6. **PFM Chat** — Open Personal Finance Manager → ask "I'm getting married, what loan options?"
7. **Security** — Mention audit logs, RLS, email verification, CAPTCHA

## API Routes

| Route | Purpose |
|-------|---------|
| `POST /api/auth/verify-captcha` | Turnstile verification |
| `POST /api/auth/audit` | Audit log entries |
| `POST /api/agent` | MCP agent tool execution + PFM chat |
| `POST /api/agent/analyze` | Trigger pattern analysis + suggestions |
| `POST /api/banking/fd` | Fixed Deposit application |
| `POST /api/banking/loan` | Loan application |
| `POST /api/banking/mf` | Mutual Fund order |

## Security

- Email-only authentication (no phone OTP)
- Cloudflare Turnstile CAPTCHA on login/register
- Supabase Row Level Security on all tables
- httpOnly session cookies via `@supabase/ssr`
- Password policy: 12+ chars, uppercase, number, special char
- Append-only audit logs for login, suggestions, applications
- Protected routes via Next.js middleware

## Deploy

**Frontend:** Vercel
```bash
cd apps/web && vercel
```

**Backend:** Supabase Cloud (already hosted)

Set all environment variables in Vercel dashboard.

## License

Hackathon project — not affiliated with State Bank of India.
