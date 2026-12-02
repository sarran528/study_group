# group_genius

## Production deployment

The backend Docker image uses the `prod` Spring profile and listens on the platform-provided `PORT` (default `8080`). Configure these backend environment variables in the hosting platform:

- `DATABASE_URL`, `DATABASE_USERNAME`, and `DATABASE_PASSWORD`
- `FRONTEND_URL` set to the frontend's HTTPS origin
- `JWT_SECRET` set to a unique random value of at least 32 bytes; never reuse the example or a development secret
- `APP_ALLOW_DEV_ORIGINS=false`

The production profile disables SQL script initialization. Hibernate schema updates remain enabled for compatibility with the current application; use a versioned database migration process before relying on automatic schema changes for production data.

For the frontend build, set `VITE_API_BASE_URL` to the backend HTTPS origin and `VITE_WS_URL` to `wss://<backend-host>/ws-chat`. Do not include `/api` in `VITE_API_BASE_URL`.