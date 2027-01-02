# CodePilot AI - Frontend

React, TypeScript, Tailwind CSS, React Router, Motion and Lucide icons.

Shortcuts: Ctrl+K (Cmd+K) searches. J and K move between findings. Logout opens the sign-in page (#/signin).

## Run it
Requires Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Then open the address shown in the terminal (usually http://localhost:5173).

## Structure
- `src/pages` - one file per screen
- `src/components` - reusable parts
- `src/data` - types and sample data
- `src/index.css` - colour theme

## Connecting the backend
All data is sample data. Replace the imports from `src/data/demo.ts` with calls to your Express API,
and replace `demoAnswer` in `src/pages/Ask.tsx` with your RAG endpoint.
Sign in, repository connection and settings storage are not implemented yet.
