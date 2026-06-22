#!/usr/bin/env node
/**
 * Seed demo banking data for the logged-in user.
 * Usage: Login first, then run: curl -X POST http://localhost:3000/api/seed/demo -H "Cookie: ..."
 * Or visit /dashboard after registering and call this from browser console:
 *   fetch('/api/seed/demo', { method: 'POST' }).then(r => r.json()).then(console.log)
 */
console.log(`
SBI YONO Demo Seed Instructions:
1. Start the app: npm run dev
2. Register at http://localhost:3000/register
3. Login at http://localhost:3000/login
4. Open browser console on /dashboard and run:
   fetch('/api/seed/demo', { method: 'POST' }).then(r => r.json()).then(console.log)
5. Refresh dashboard to see AI suggestions
`);
