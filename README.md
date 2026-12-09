# Team Availability Tracker

A responsive team status dashboard for checking availability, finding teammates, and recording availability changes in MySQL. The database is the source of truth: the interface updates only after a successful server response.

## Features
- Dashboard statistics, availability chart, and recently updated teammates.
- Searchable member cards with all, available, and unavailable filters.
- Availability overview and individual `/team/:id` profiles.
- Server-confirmed availability changes, loading states, and clear API errors.
- Responsive navigation and layouts for desktop, tablet, and mobile.

## Technology
React 18, Vite, React Router, Axios, Lucide React; Node.js, Express, mysql2, dotenv, CORS; MySQL.

## Project structure
```text
backend/
  config/db.js  controllers/members.js  routes/members.js
  server.js  package.json  .env.example
database/database.sql
frontend/
  src/App.jsx  src/main.jsx  src/index.css  src/services/api.js
  index.html  vite.config.js  package.json
screenshots/desktop/  screenshots/mobile/
package.json  .gitignore  README.md
```

## Prerequisites
Node.js 18 or later, npm, and MySQL 8 or a compatible MySQL server.

## Database setup
Run the included SQL script from the project root:
```sh
mysql -u root -p < database/database.sql
```
It creates `team_availability`, the `members` table (including `updated_at`), and eight example team members. The insert is safe to rerun for the same existing IDs only when the table already contains them; if you need a clean seed, recreate the database first.

## Configure and run
Copy `backend/.env.example` to `backend/.env`; configure `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`. `PORT` defaults to 5000 and `CLIENT_ORIGIN` to `http://localhost:5173`.

Install packages from the project root:
```sh
npm install
npm run install:all
```
Start both development servers:
```sh
npm run dev
```
Open http://localhost:5173. The API listens at http://localhost:5000. Servers can be run separately with `npm run dev --prefix backend` and `npm run dev --prefix frontend`. Build the frontend with `npm run build`.

Optional frontend API URL: set `VITE_API_URL` in `frontend/.env` (default `http://localhost:5000`).

## API
All endpoints return JSON. Errors have an `error` message.
| Method | Endpoint | Behavior |
|---|---|---|
| GET | `/members` | Returns all database members |
| GET | `/members/:id` | Returns one member; missing member is 404 |
| PATCH | `/members/:id` | Accepts `{ "available": true }`, requires positive integer ID and boolean, returns saved member |
| GET | `/health` | Checks MySQL with `SELECT 1`; returns 503 if disconnected |

## Verification
With the database and both servers running, visit `/`, `/members`, `/availability`, `/team/1`, and `/about`. Check `http://localhost:5000/health`, list members, PATCH a member, then refresh and confirm the saved state. Invalid IDs or payloads should return 400; a valid but unknown member ID should return 404. Run the frontend production compilation with `npm run build`.

## Screenshots
Save real screenshots captured from the running application under `screenshots/desktop/` and `screenshots/mobile/`. Suggested views are dashboard and member directory. No placeholder or generated screenshots are included. To capture manually, run the project, open each route in a browser, use its screenshot tool at desktop width and at a mobile viewport, and save PNG files in those folders.

## Publish to GitHub
Create an empty GitHub repository, then run:
```sh
git init
git add .
git commit -m "Build team availability tracker"
git branch -M main
git remote add origin https://github.com/YOUR-USER/team-availability-tracker.git
git push -u origin main
```
`.gitignore` excludes `node_modules`, build output, and environment files. Never commit real credentials.
