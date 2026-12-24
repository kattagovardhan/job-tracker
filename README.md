# Job Tracker

A full-stack job application management platform for tracking applications, monitoring hiring stages, and reviewing application progress from a single dashboard.

## Why this project

Job searching creates a surprising amount of operational work: keeping application details consistent, remembering status changes, and finding opportunities quickly. Job Tracker turns that workflow into a structured application.

## Highlights

- Secure user registration and login with JWT authentication
- Dashboard with application statistics
- Create, edit, and delete job applications
- Search and filter by keywords, status, and job type
- User profile management
- Responsive interface for desktop and mobile
- REST API with validation and protected routes
- Password hashing with bcryptjs
- Email support through Nodemailer

## Stack

| Layer | Technologies |
| --- | --- |
| Client | React, Vite, React Router, Axios |
| UI | Tailwind CSS, shadcn/ui |
| Server | Node.js, Express |
| Database | MongoDB, Mongoose |
| Security | JWT, bcryptjs |
| Email | Nodemailer |

## Architecture

```text
React / Vite client
        |
        | HTTP / REST
        v
Node.js + Express API
        |
        +---- Authentication middleware
        +---- Controllers / validation
        +---- REST routes
        |
        v
MongoDB + Mongoose
```

The codebase is separated into `client` and `server` applications. The server exposes protected REST endpoints for authentication, jobs, profiles, and statistics, while the client provides the application interface and API integration.

## API Surface

### Authentication

- `POST /api/auth/register` — register a user
- `POST /api/auth/login` — authenticate a user
- `GET /api/auth/logout` — log out a user

### Jobs

- `GET /api/jobs` — list jobs for the authenticated user
- `POST /api/jobs` — create a job
- `GET /api/jobs/:id` — retrieve a job
- `PUT /api/jobs/:id` — update a job
- `DELETE /api/jobs/:id` — delete a job

### User & Profile

- `GET /api/user/stats-count` — retrieve job statistics
- `GET /api/profile` — retrieve the authenticated profile
- `PUT /api/profile/edit` — update the profile

## Local Development

### Prerequisites

- Node.js 18+
- npm
- MongoDB or a MongoDB-compatible hosted instance

### 1. Clone

```bash
git clone https://github.com/KattaGovardhan/job-tracker.git
cd job-tracker
```

### 2. Install the server

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=3000
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret>
NODE_ENV=development
SMTP_USER=<your_user>
SMTP_PASSWORD=<your_password>
SENDER_EMAIL=<your_email>
```

### 3. Install the client

```bash
cd ../client
npm install
```

Create `client/.env`:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

### 4. Run the application

Server:

```bash
cd server
npm run dev
```

Client:

```bash
cd client
npm run dev
```

## Scripts

### Server

- `npm start` — start the production server
- `npm run dev` — start with Nodemon
- `npm run lint` — lint backend code
- `npm run format` — format backend code
- `npm test` — run Jest tests

### Client

- `npm run dev` — start the Vite development server
- `npm run build` — create a production build
- `npm run lint` — lint frontend code
- `npm run preview` — preview the production build

## Project Structure

```text
job-tracker/
├── client/
│   └── src/
│       ├── components/
│       ├── features/
│       ├── hooks/
│       ├── lib/
│       ├── pages/
│       └── routes/
└── server/
    └── src/
        ├── config/
        ├── controllers/
        ├── middleware/
        ├── models/
        └── routes/
```

## Contributing

Contributions, bug reports, and feature ideas are welcome. Open an issue first for larger changes so the proposed direction can be discussed before implementation.

## License

ISC
