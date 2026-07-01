# Session Handoff: Espresso Dial-In Engine

## Current System State
- Full-stack application scaffolded (Next.js 15 frontend, Go 1.22 backend).
- SQLite Database schemas defined and startup executor tested (includes `password_hash` for local auth).
- Auth.js CredentialsProvider and Go JWT custom authentication fully implemented.
- Agent diagnostic rules (`espresso-theory.md`) configured and connected to the Analytics endpoint.

## Completed Work
- Database schema and Go models for User, Bean, Shot, VerificationToken, and PasswordResetToken.
- Core CRUD handlers, AI extraction diagnostic engine, and Email SMTP Service.
- Responsive UI components (Navigation, Bean Cellar, Log Shot).
- Complete custom Auth pages (Login, Register, Verify Email, Forgot Password, Reset Password).
- Compilation and build verification passed.
- `docker-compose.yml` added for deployment structure.

## Verified Metrics
- Next.js: Zero build warnings.
- Go: Successful compilation of the server package.

## Outstanding Issues
- Connect the frontend and backend physically via `docker-compose` if full containerization is desired in the future (the `docker-compose.yml` provides the skeleton).
- In production, configure exact `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

## Relevant Context Needed for Future Sessions
- The Go API checks for the `NEXTAUTH_SECRET` environment variable to decode the JWT from the frontend.
- If testing locally without Google Auth, ensure `GIN_MODE!=release` to trigger the mock fallback user ID.
