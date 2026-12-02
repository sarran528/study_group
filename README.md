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

The chat client uses SockJS, which takes an HTTP(S) endpoint and negotiates the secure WebSocket transport (WSS) itself. This setup deploys the frontend to Vercel and the backend to a separate WebSocket-capable host. If using Vercel's container runtime for the backend instead, configure it as a separate container service. On the backend host, set `FRONTEND_URL` to the exact HTTPS origin of the Vercel production frontend and keep `APP_ALLOW_DEV_ORIGINS=false`. Ensure the frontend’s configured backend host is the same host as the backend’s deployed HTTPS URL.

## Deploy the backend to Render

Create a Render **Web Service** from this repository and select **Docker** as the runtime. Set the service root directory to `backend` so Render uses `backend/Dockerfile` and the matching Docker build context. Render provides `PORT`; the container passes it through to Spring Boot.

Set these environment variables in Render (do not upload a `.env` file):

- `DATABASE_URL`, `DATABASE_USERNAME`, and `DATABASE_PASSWORD`
- `JWT_SECRET` with a unique random value of at least 32 bytes
- `FRONTEND_URL` to the exact production Vercel origin
- `APP_ALLOW_DEV_ORIGINS=false`
- Cloudinary credentials if image uploads are enabled
- SMTP credentials and `EMAIL_ENABLED=true` if email sending is enabled

After the Render service is live, use its HTTPS URL for both `VITE_API_BASE_URL` and `VITE_WS_URL` in the Vercel project settings, then redeploy the frontend.