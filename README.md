# Afintrix Appointment Scheduling and Booking Management

Booking pages, availability, calendar connections and confirmation emails for Afintrix.

This is the Afintrix version of the open source project [Cal.diy](https://github.com/calcom/cal.diy).
It is a fork, so updates of the original can be merged into it. The original is under the MIT license,
and its copyright notice stays in [LICENSE](./LICENSE).

## Start

```bash
cp cal.env.example cal.env    # then fill in the values
docker compose up -d --build
```

- `compose.yml` starts the application and its database. It expects the external Docker network `dokploy-network`.
- `NEXTAUTH_URL` and `NEXT_PUBLIC_WEBAPP_URL` are the public address.
- `cal.env` holds passwords and keys. Git ignores it, and it must never be committed.
- The build needs about 8 GB of memory and 15 GB of disk.

## Moving an existing installation to this repository

1. Back up the database first. This version removes the tables of Workflows, routing forms and
   impersonation logs, so an older version cannot run on the database afterwards.
2. Keep `CALENDSO_ENCRYPTION_KEY`, the database password and the Compose project name as they are.
   Another key makes the connected calendars unreadable, and another project name starts an empty database.
3. Build and start. The database is updated during the start.

## Accounts

People cannot register by themselves. An administrator adds them under Settings, Users.
To open registration, set `NEXT_PUBLIC_DISABLE_SIGNUP=false`.

## Merging updates of the original

```bash
git remote add upstream https://github.com/calcom/cal.diy.git
git fetch upstream
git merge upstream/main
```

Look for the original name and new emojis after a merge, and test the build before it goes live.
The places that carry most of the Afintrix design:

| What | Where |
| --- | --- |
| Names, links, logos | `packages/lib/constants.ts` |
| Colors and page design | `apps/web/styles/afintrix/`, `packages/config/theme/tokens.css` |
| Sign-in pages | `apps/web/components/ui/AuthContainer.tsx`, `apps/web/modules/auth/` |
| Footer | `apps/web/components/ui/AfintrixFoot.tsx` |
| Emails | `packages/emails/lib/afintrixEmail.ts`, `packages/emails/src/components/` |
| Dates (MM/DD/YY, 6:30pm, Eastern time) | `packages/dayjs/plugins/afintrix-format.ts`, `packages/lib/afintrixDates.ts` |
| Texts | `packages/i18n/locales/` |
