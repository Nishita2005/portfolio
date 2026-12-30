# Nishita Pandey - Portfolio

A Next.js portfolio with selected project work, a canvas water-ripple cursor trail, a Prisma-backed contact inbox, and an on-demand downloadable resume.

## Local development

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`. The default `file:./dev.db` URL uses the repository's local SQLite database.
3. Sync the Prisma schema with `npx prisma db push`.
4. Start the app with `npm run dev` and open `http://localhost:3000`.

The contact form validates and stores submissions in `ContactMessage`; it does not send email notifications. Resume downloads are generated as PDFs at request time and recorded in `ResumeDownload`. Contact messages can be reviewed in the configured database.

## Checks

```bash
npm run lint
npm run build
npm start
```

`npm run build` generates Prisma Client before building the Next.js application.

## Deployment

Deploy as a Node.js Next.js application; this project is not a static export because the contact and resume routes write to the database.

- Set `DATABASE_URL` in the hosting provider's secret environment configuration.
- For a remote Turso/LibSQL database, set `DATABASE_URL` to its `libsql://` URL and provide `TURSO_AUTH_TOKEN` as a secret.
- For a self-hosted SQLite deployment, point `DATABASE_URL` at a persistent mounted volume. A serverless or ephemeral filesystem is not suitable for storing the SQLite database.
- Provision the database tables from `prisma/schema.prisma` before accepting traffic. `npx prisma db push` is suitable for initial prototyping; use a migration workflow for ongoing production schema changes.
- Run `npm run build`, then start with `npm start` or the hosting platform's equivalent Next.js Node runtime.

Do not commit `.env` or database credentials. `.env.example` contains only the local development default.
