# Portfolio

A modern web portfolio built with **Vite + React + TypeScript**.

## Features

- Component-based UI (React)
- TypeScript for safer development
- Styled with Tailwind (and/or project styles)

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS (via `@tailwindcss/vite`)
- Router/Framework libraries:
  - `@tanstack/react-router`
  - `@tanstack/react-query`
  - `@tanstack/react-start`

## Development

### Install dependencies

If you use **npm**:

```bash
npm install
```

If you use **bun** (optional, since `bun.lock`/`bunfig.toml` exist):

```bash
bun install
```

### Run dev server

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

### Format

```bash
npm run format
```

## Project Structure

- `src/` — application source
- `src/routes/` — route definitions
- `src/components/` — reusable UI components
- `src/styles.css` — global styles
- `public/` — static assets

## Deployment

Push this repo to GitHub and deploy using your preferred host (Vercel/Netlify/Fly.io/etc.).

## License

Add your license here (e.g., MIT). If you don’t have one yet, remove this section.

