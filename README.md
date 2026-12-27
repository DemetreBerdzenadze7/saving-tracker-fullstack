# Savings Tracker

A full-stack app for tracking savings goals. Create a goal, add deposits and watch your progress until you reach the target.

**Live site:** [savings-tracker-fullstack.vercel.app](https://savings-tracker-fullstack.vercel.app)

The backend runs on a free server that sleeps when nobody uses it, so the first request can take about a minute.

![Home page with savings stats, monthly deposits and goals](docs/home.png)

![Goal details page with progress, deposit form and deposit history](docs/details.png)

## Features

- Sign up, sign in, and reset a forgotten password with a code sent by email
- Create, edit and delete savings goals, with an optional deadline
- Add deposits with a note and see the full deposit history
- Total savings, active and completed goals, and deposits for the last 12 months
- Filter goals by status and sort them by date, deadline, progress or name
- Form validation with clear messages next to each field, before anything is sent to the server
- Responsive layout for mobile, tablet and desktop

## Tech stack

| Part     | Technologies                                                                       |
| -------- | ---------------------------------------------------------------------------------- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4, NextAuth, Axios, React Hook Form |
| Backend  | Node.js, Express 5, MongoDB, Mongoose, JWT, bcrypt, Brevo API                      |
| Testing  | Vitest, React Testing Library, Playwright                                          |

## Getting started

You need Node.js 24, a MongoDB database, and a [Brevo](https://www.brevo.com) account with a verified sender for the password reset emails.

### 1. Backend

Create `back/.env`:

```env
PORT=8000
CLIENT_URL=http://localhost:3000
DB_URL=your-mongodb-connection-string
JWT_SECRET=your-long-random-string
EMAIL_USER=your-verified-brevo-sender
BREVO_API_KEY=your-brevo-api-key
```

```bash
cd back
npm install
npm run start:dev
```

### 2. Frontend

Create `front/.env`:

```env
API_URL=http://localhost:8000/api
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=another-long-random-string
```

In a second terminal, from the project root:

```bash
cd front
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Tests

Run these from the `front` folder:

```bash
npm test
```

Runs the unit and component tests.

```bash
npx playwright install chromium
npm run test:e2e
```

Runs the end-to-end tests in a real browser. They build the app and use a small fake backend, so they don't need a database. Run `npm run build` again before `npm start`, because the test build points to the fake backend.

## API

All goal and deposit routes need an `Authorization: Bearer <token>` header. The token comes from `log-in`.

| Method | Route                        | Description                           |
| ------ | ---------------------------- | ------------------------------------- |
| POST   | `/api/users/sign-up`         | Create an account                     |
| POST   | `/api/users/log-in`          | Log in and get a token                |
| POST   | `/api/users/forgot-password` | Send a reset code by email            |
| POST   | `/api/users/reset-password`  | Set a new password with the code      |
| GET    | `/api/goals`                 | Get all goals with their saved amount |
| POST   | `/api/goals`                 | Create a goal                         |
| GET    | `/api/goals/:id`             | Get one goal                          |
| PATCH  | `/api/goals/:id`             | Update a goal                         |
| DELETE | `/api/goals/:id`             | Delete a goal and its deposits        |
| GET    | `/api/deposits`              | Get all deposits                      |
| GET    | `/api/deposits/:goalId`      | Get the deposits of one goal          |
| POST   | `/api/deposits/:goalId`      | Add a deposit to a goal               |

## Project structure

```text
back/
  controllers/   request logic
  middlewares/   auth and error handling
  models/        Mongoose models
  routes/        API routes
  utils/         email sending
front/
  __tests__/     unit, component and e2e tests
  app/           pages
  components/    UI and forms
  lib/           API calls, validation rules and helper functions
```
