# group_genius

## Production deployment

The backend Docker image uses the `prod` Spring profile and listens on the platform-provided `PORT` (default `8080`). Configure these backend environment variables in the hosting platform:

- `DATABASE_URL`, `DATABASE_USERNAME`, and `DATABASE_PASSWORD`
- `FRONTEND_URL` set to the frontend's HTTPS origin
- `JWT_SECRET` set to a unique random value of at least 32 bytes; never reuse the example or a development secret
- `APP_ALLOW_DEV_ORIGINS=false`

The production profile disables SQL script initialization. Hibernate schema updates remain enabled for compatibility with the current application; use a versioned database migration process before relying on automatic schema changes for production data.

For Vercel, set the project root to `frontend`, the build command to `npm run build`, and the output directory to `dist`. The included Vercel config rewrites app routes to the Vite entry point.

Set these Vercel project environment variables for Production, then redeploy:

- `VITE_API_BASE_URL=https://<backend-host>` (do not append `/api`)
- `VITE_WS_URL=https://<backend-host>/ws-chat`

The chat client uses SockJS, which takes an HTTP(S) endpoint and negotiates the secure WebSocket transport (WSS) itself. The backend must run on a separate WebSocket-capable host; Vercel hosts the frontend here, not this Spring Boot backend. On the backend host, set `FRONTEND_URL` to the exact HTTPS origin of the Vercel production frontend and keep `APP_ALLOW_DEV_ORIGINS=false`. Ensure the frontend’s configured backend host is the same host as the backend’s deployed HTTPS URL.