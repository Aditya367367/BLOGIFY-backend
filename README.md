# Backend (Express + MongoDB)

Overview

- This is the backend API for the Blogify coding assignment. It is built with Node.js, Express and MongoDB.

Prerequisites

- Node.js v16+ (recommended v18+)
- npm
- MongoDB (local or a hosted cluster)

Quickstart

1. Install dependencies

```bash
cd backend
npm install
```

2. Create a `.env` file in the `backend` folder with these variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/blogify
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
CORS_ORIGIN=http://localhost:5173
```

3. Run in development mode (auto-reload via nodemon)

```bash
npm run dev
```

4. Run in production mode

```bash
npm start
```

API

- Base path: `/api/v1` (verify in `server.js` if different)

Common endpoints (auth):

- `POST /auth/signup` — Register a user. Returns `{ message, accessToken, refreshToken, user }` on success.
- `POST /auth/login` — Login. Returns `{ accessToken, refreshToken, user }` on success.
- `POST /auth/logout` — Logout (blacklist tokens).
- `POST /auth/refresh` — Refresh access token using refresh token.

Other endpoints: see `routes/v1` for `blogRoutes.js` and `userRoutes.js` for blog and user CRUD operations.

Validation and Errors

- Validation middleware returns `400` with `{ message: "..." }` when payloads are invalid.
- Standardized response format for success/error; check controllers in `controllers/`.

Troubleshooting

- MongoDB connection issues: confirm `MONGO_URI` and that MongoDB is running.
- Ports already in use: update `PORT` or stop the other process.
- JWT errors: ensure secrets are set and consistent across environments.

Notes

- Token blacklisting is implemented using `TokenBlacklist` model to support logout.
- Logging and more advanced error handling can be extended in `server.js` and controllers.

Files of interest

- `server.js` — app entrypoint
- `controllers/` — request handlers
- `models/` — Mongoose models
- `routes/v1/` — route definitions
- `middleware/` — auth, validation, rate-limiting

License

This repository is for the coding assignment and internal use.