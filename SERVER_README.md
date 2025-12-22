ContestHub — Server

This file lists required environment variables and deployment notes for the server.

Required environment variables:

- `PORT` - server port (optional; default commonly 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - secret used to sign and verify JWTs
- `CLIENT_URL` - allowed client origin (for CORS and redirects)
- `STRIPE_SECRET_KEY` - Stripe secret key for creating Checkout sessions
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook signing secret (required to verify webhooks)

Notes and deployment:

- Stripe webhooks: Configure your Stripe dashboard to send events to `/api/payments/webhook` on your deployed server. The server verifies webhook signatures using `STRIPE_WEBHOOK_SECRET`.
- Authentication: The server uses JWTs stored in an HTTP-only cookie and also accepts the token in the `Authorization` header for API requests. Ensure the client sets both cookie and header (the client `axios` interceptor handles this).
- Role-protected routes: Admin and Creator routes require roles stored in `user_roles` collection; the `Rolecheck` utility enforces role restrictions.
- Do not commit secrets to source control. Use environment variables or secret management in your hosting provider.

Local run

```bash
cd contesthub-server
npm install
node index.mjs
```

If you want, I can:

- Replace remaining demo-data usages in the client (WinnerAdvertisement and SubmittedTasks) with API calls.
- Add README content directly into main README files instead of separate client/server READMEs.
- Remove any committed `.env` files (requires your confirmation).
