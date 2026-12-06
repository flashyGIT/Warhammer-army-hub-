# Imperium Archives — Warhammer Army Hub

A React application for exploring Warhammer 40,000 factions, browsing units, building an army roster, and reading lore summaries.

## Current MVP features

- Home dashboard with faction and army statistics
- Faction explorer for Space Marines, Necrons, Orks, and Aeldari
- Army builder with add/remove actions and live points total
- Lore page powered by the Wikipedia REST API
- Client-side routing, shared Army Context, and responsive styling

## Technology stack

- React 18
- Vite 6
- React Router 6
- React Context API and React hooks
- Wikipedia REST API
- Vitest, React Testing Library, and jsdom
- Supabase JavaScript client (dependency included for the next authentication phase)

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Installation

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

```bash
npm run dev        # Start local development server
npm run build      # Create production build in dist/
npm run preview    # Preview production build locally
npm test           # Run unit tests once
npm run test:watch # Run tests in watch mode
```

## Tests

The current test suite contains starter tests for the home page and UnitCard. Run `npm test` before submitting changes. Authentication, route protection, API error states, and edge cases will be added in later phases.

## Environment configuration

No application secrets or environment variables are required for the current MVP. The Supabase URL and publishable/anon key will be configured in a local `.env` file during the authentication phase.

Do not commit `.env` files or service-role keys. Vite exposes variables prefixed with `VITE_` to browser code, so only public client configuration belongs there. Any privileged secret must remain on a trusted server.

## Deployment

The project is structured for Vercel:

1. Import the Git repository into Vercel.
2. Use `npm run build` as the build command.
3. Use `dist` as the output directory.
4. Configure environment variables in Vercel when Supabase integration is added.

Vercel's Vite preset should detect the framework automatically.

## Project structure

```text
.
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── Main.jsx
    ├── App.jsx
    ├── Index.css
    ├── Data/
    ├── Services/
    ├── Pages/
    ├── components/
    └── context/
```

## Known limitations / planned improvements

- Supabase registration, login, logout, and protected routes are not implemented yet.
- Army data currently lives in client-side React state and does not persist between reloads.
- Lore content depends on the external Wikipedia API being available.
- Expand automated test coverage before final submission.
- Add screenshots or a demo video after the final UI is complete.

## Disclaimer

Warhammer 40,000 is the intellectual property of Games Workshop. Imperium Archives is an unofficial fan project and is not affiliated with or endorsed by Games Workshop.
