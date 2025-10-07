# Authentication App (Node + React)

A simple authentication example with a Node/Express backend and a React (Vite) frontend.
This repository implements user signup, login, JWT-based protection, password-reset via email, and a minimal protected user endpoint.

## Table of contents
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Environment variables](#environment-variables)
- [Setup & run (development)](#setup--run-development)
  - [Backend](#backend)
  - [Frontend](#frontend)
- [API endpoints](#api-endpoints)
- [Frontend notes](#frontend-notes)
- [Security & production notes](#security--production-notes)
- [Testing & linting](#testing--linting)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Tech stack
- Backend: Node.js, Express, MongoDB (Mongoose), JWT, Nodemailer
- Frontend: React (Vite), Axios, React Router

## Project structure

Top-level folders:
- `Backend/` — Express API, MongoDB connection, controllers, routes, services (email)
- `Frontend/` — React (Vite) single-page app

Key backend files:
- `Backend/server.js` — app entry, middleware, route mounting
- `Backend/config/db.js` — MongoDB connect helper
- `Backend/controllers/auth.controller.js` — signup, login, forgot/reset password flows
- `Backend/services/email.service.js` — nodemailer wrapper
- `Backend/public/` — static assets (includes `reset-password.html` served for password reset)

Key frontend files:
- `Frontend/src/context/AuthContext.jsx` — auth context, stores token and user, sets Axios auth header

## Features
- User signup and login with hashed passwords
- JWT authentication and protected routes
- Password reset token emailed to user (nodemailer)
- Minimal protected endpoint to fetch the current user's details

## Prerequisites
- Node.js (LTS recommended)
- npm (comes with Node.js)
- MongoDB instance (local or Atlas)

## Environment variables

Create a `.env` file in `Backend/` with the following variables:

- `MONGO_URI` — MongoDB connection string
- `PORT` — (optional) port for the backend server (default 3000)
- `JWT_SECRET` — secret used to sign JWTs
- `JWT_EXPIRES_IN` — token expiry (example: `7d`)
- `EMAIL_HOST` — SMTP host for sending emails (nodemailer)
- `EMAIL_PORT` — SMTP port (e.g. `587`)
- `EMAIL_USER` — SMTP username
- `EMAIL_PASSWORD` — SMTP password
- `EMAIL_FROM` — From address (example: `"My App" <no-reply@example.com>`)

Example `.env` (DO NOT commit real secrets):

```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/mydb?retryWrites=true&w=majority
PORT=3000
JWT_SECRET=replace_this_with_a_strong_secret
JWT_EXPIRES_IN=7d
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_USER=smtp-user
EMAIL_PASSWORD=smtp-pass
EMAIL_FROM="Auth App" <no-reply@example.com>
```

## Setup & run (development)

Open two terminals — one for Backend and one for Frontend.

### Backend

1. Install dependencies and start the backend (uses `nodemon` via the `start` script):

```powershell
cd Backend
npm install
npm start
```

The backend will, by default, listen on `http://localhost:3000` unless you set a different `PORT` in `.env`.

Static assets served from `Backend/public` (the password-reset page is available when requested by the reset flow).

### Frontend

1. Install dependencies and start the dev server (Vite):

```powershell
cd Frontend
npm install
npm run dev
```

The frontend dev server runs via Vite (default `http://localhost:5173`), and the app currently uses `http://localhost:3000` as the backend API base in `AuthContext.jsx`.

## API endpoints

Base URL (development): `http://localhost:3000/api`

Auth routes (mounted at `/api/auth`):
- POST `/signup` — Create a new user
  - Body: { firstName, lastName, email, password }
- POST `/login` — Login user and return JWT
  - Body: { email, password }
- POST `/forgot-password` — Request a password reset email
  - Body: { email }
- GET `/reset-password/:token` — Serves the reset HTML page (static file `Backend/public/reset-password.html`)
- POST `/reset-password/:token` — Accepts new password using the token
  - Body: { password }

User routes (mounted at `/api/user`):
- GET `/me` — Protected route; returns current user's details. Requires Authorization header: `Bearer <token>`

Notes:
- The backend responds with a JSON containing `token` on successful login/signup. The frontend sets that token as an Authorization header via Axios.

## Frontend notes
- The frontend currently calls the backend at `http://localhost:3000/api/auth/login` in `Frontend/src/context/AuthContext.jsx`.
- If you host the backend elsewhere, update that URL (or refactor to use a single `VITE_API_BASE` env var and `import.meta.env.VITE_API_BASE`).

## Security & production notes
- Use strong, random `JWT_SECRET` and keep it out of source control.
- For production email delivery, use a reliable SMTP provider or an email service (SendGrid, Mailgun, SES) and enable appropriate security (TLS, credentials rotation).
- Serve the frontend over HTTPS and configure CORS appropriately in `Backend/server.js`.
- Consider shortening token lifetimes and implementing refresh tokens for longer sessions.

## Testing & linting
- Backend: there are no automated tests included. You can test endpoints with tools like Postman or curl.
- Frontend: run `npm run lint` inside `Frontend/` to run ESLint.

## Deployment (high-level)

1. Build the frontend for production:

```powershell
cd Frontend
npm run build
```

2. Serve the built frontend from a static host (Netlify, Vercel, S3 + CloudFront) or copy the build into the backend `public/` folder and serve from Express.

3. Deploy the backend to a Node-friendly host (Heroku, DigitalOcean App Platform, AWS Elastic Beanstalk, Azure App Service) and set environment variables in the host's dashboard.

## Contributing
- Fork the repository, create a feature branch, make changes and open a pull request. Include clear descriptions and, if applicable, tests.

## License
This project does not include a license file.