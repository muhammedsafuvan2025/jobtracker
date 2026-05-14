# JobFlow - Job Application Tracker

A modern React + Vite + TypeScript job application tracker with local browser storage, analytics, exports, keyboard shortcuts, and a dark futuristic dashboard UI.

## Features

- Add, edit, delete, search, filter, and sort job applications
- LocalStorage persistence with sample data
- Dashboard stats, weekly goals, streaks, follow-up reminders, and response metrics
- Analytics charts with Recharts
- JSON, CSV, and browser print/PDF export
- JSON backup import
- Dark/light theme toggle
- Command palette with `Ctrl/Command + K`
- Quick add with `N`
- Responsive layout for desktop and mobile

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production files are created in `dist/`.

## Deploy

### GitHub Pages

This project includes a GitHub Pages workflow at `.github/workflows/deploy.yml`. Push the source code to GitHub, then GitHub can build and publish the `dist/` folder automatically.

1. Create a new GitHub repository.
2. Upload or push all project files except `node_modules/` and `dist/`.
3. Go to the repository's **Settings > Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Push to the `main` branch.
6. Open the **Actions** tab and wait for **Deploy to GitHub Pages** to finish.

GitHub does not show empty folders. A folder appears only when it contains at least one committed file.

### Vercel / Netlify

- Build command: `npm run build`
- Output directory: `dist`

## Future Database Upgrade

The app stores data through `src/lib/storage.ts` and exposes state through `src/hooks/useApplications.ts`. Replace that service layer with Supabase, Firebase, or an API client later without moving persistence logic into components.
