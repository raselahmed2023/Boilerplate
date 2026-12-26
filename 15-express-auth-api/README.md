# Express API with login

[English](README.md) | [বাংলা](README.bn.md)

The API of a small clinic, written in TypeScript with PostgreSQL. Patients create an account and book a doctor. The reception confirms the appointments, and an admin manages doctors and accounts. Nobody sees what isn't meant for them.

**Step 4 of the [learning path](../LEARNING-PATH.md#step-4-a-complete-backend).** Read first: [Node.js + Express](../06-node-express/README.md), [TypeScript](../04-typescript/README.md) and the beginner topics of [PostgreSQL](../14-postgresql/README.md).

## How to run

You need [Node.js](https://nodejs.org/) 22.18 or newer. You don't have to install PostgreSQL: by default the project uses [PGlite](https://pglite.dev/), a real PostgreSQL inside Node.js.

```bash
cd 15-express-auth-api
npm install
npm run setup
npm start
```

`npm run setup` writes a `.env` file with secrets of its own, creates the tables and adds an admin and three doctors.

## Your first requests

Open <http://localhost:4000/docs>. You can try every request there.

1. Open **POST /auth/login** and press **Try it out**. The email address is `admin@example.com`, and the password is `ADMIN_PASSWORD` in your `.env` file. Press **Execute**.
2. Copy the `accessToken` from the answer. Press **Authorize** at the top and paste it.
3. Open **GET /users/me** and send it. The API knows who you are.

The token works for 15 minutes. After that, log in again or use **POST /auth/refresh**.

## Commands

| Command | What it does |
|---|---|
| `npm run setup` | Prepares `.env`, the tables, the admin and sample doctors |
| `npm start` | Starts the API |
| `npm run dev` | Starts it, and starts again after each change |
| `npm run migrate` | Only updates the tables, for a real server |
| `npm run check` | Checks the types |
| `npm test` | Runs the tests with a database in memory |

To start again, stop the API, delete the `data/` folder and run `npm run setup`.

## The API

| Address | Method | Who | What it does |
|---|---|---|---|
| `/api/auth/register` | `POST` | Everyone | Creates an account |
| `/api/auth/login` | `POST` | Everyone | Logs in |
| `/api/auth/refresh` | `POST` | With the cookie | Gives a new access token |
| `/api/auth/logout` | `POST` | Logged in | Logs out on this device |
| `/api/auth/change-password` | `POST` | Logged in | Changes the password and logs out other devices |
| `/api/auth/forgot-password` | `POST` | Everyone | Sends a link for a new password |
| `/api/auth/reset-password` | `POST` | With the link | Saves the new password |
| `/api/users/me` | `GET` | Logged in | Shows your own account |
| `/api/users` | `GET` | Admin | Lists all accounts |
| `/api/users/{id}` | `PATCH` | Admin | Changes a role, or blocks an account |
| `/api/doctors` | `GET` | Everyone | Finds doctors by name or field |
| `/api/doctors/{id}` | `GET` | Everyone | Shows one doctor |
| `/api/doctors` | `POST` | Admin | Adds a doctor |
| `/api/doctors/{id}` | `PUT`, `DELETE` | Admin | Changes or removes a doctor |
| `/api/appointments` | `POST` | Logged in | Books a time |
| `/api/appointments` | `GET` | Logged in | Lists appointments. Patients see only their own. |
| `/api/appointments/{id}` | `GET` | Owner, staff | Shows one appointment |
| `/api/appointments/{id}/status` | `PATCH` | Owner, staff | Confirms, completes or cancels. Patients can only cancel. |
| `/api/appointments/report` | `GET` | Staff | Counts the appointments of each doctor |

## Read the code in this order

Follow one booking, `POST /api/appointments`, through the code:

1. [`src/app.ts`](src/app.ts): every request passes through this list from top to bottom.
2. [`src/features/auth/guards.ts`](src/features/auth/guards.ts): who is asking, and may they do this?
3. [`src/features/appointments/appointments.routes.ts`](src/features/appointments/appointments.routes.ts): checks the values and calls the service.
4. [`src/features/appointments/appointments.service.ts`](src/features/appointments/appointments.service.ts): the rules of the clinic.
5. [`src/features/appointments/appointments.repository.ts`](src/features/appointments/appointments.repository.ts): the SQL.

Then read how a login works:

6. [`src/features/auth/auth.service.ts`](src/features/auth/auth.service.ts): the whole story, from registration to a forgotten password.
7. [`src/features/auth/passwords.ts`](src/features/auth/passwords.ts) and [`tokens.ts`](src/features/auth/tokens.ts): the two tools it needs.
8. [`tests/auth.test.ts`](tests/auth.test.ts): what an attacker could try, and what happens then.

## Files

| File | What it contains |
|---|---|
| `migrations/` | The tables, in the order in which they were added |
| `src/app.ts`, `src/server.ts` | Put the parts together and start the server |
| `src/config.ts` | Reads and checks the settings |
| `src/setup.ts` | The program behind `setup` and `migrate` |
| `src/openapi.ts` | Describes every route for `/docs` |
| `src/db/` | Opens the database and runs the migrations |
| `src/features/` | One folder each for logins, users, doctors and appointments |
| `src/shared/` | Errors, logs, mail and checks that every feature uses |
| `advanced/` | One small, working example for each advanced topic. The API itself doesn't use them |
| `tests/` | 26 tests of the API that send real requests, and 12 for `advanced/` |
| `CONCEPTS.md` | Every idea used here, explained |

## Try it

1. Register yourself as a patient and log in. Then try to add a doctor. Which status code do you get, and why is it a different one without a login?
2. Book a time twice. Then cancel the first appointment and book again.
3. Send **POST /auth/forgot-password** with your address. The mail appears in the terminal. Use the token after `#token=` for a new password, and then use it again.
4. In `appointments.service.ts`, change `appointment.patientId !== user.id` in `get` to `false`, and run `npm test`. Read which test complains, and then undo the change.

## Use a real PostgreSQL server

1. [Install PostgreSQL](https://www.postgresql.org/download/) 17 or newer, and create an empty database with `createdb -U postgres clinic`.
2. In `.env`, set `DATABASE_URL=postgres://postgres:YOUR-PASSWORD@localhost:5432/clinic`.
3. Run `npm run setup` again.

## Use it in your project

Copy this folder and keep `src/features/auth`, `src/features/users`, `src/shared` and `src/db`. Replace doctors and appointments with your own features, and add a migration for their tables.

Before real people use it:

- Set `NODE_ENV=production` and use HTTPS. The login cookie then travels only over HTTPS.
- Set `ALLOWED_ORIGIN` to your website's address, and `TRUSTED_PROXIES` to the number of proxies in front of the API.
- Write a `Mailer` for a real mail service. The one in `src/shared/mailer.ts` only prints to the terminal.
- Ask new users to confirm their email address. This project doesn't do that yet, so anybody can register with a stranger's address.
- With several servers, keep the rate limits in a shared store such as Redis.

---

**Next:** [Team workspaces](../16-team-workspaces/README.md), or go back to the [learning path](../LEARNING-PATH.md).
