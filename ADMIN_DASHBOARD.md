# Daily admin dashboard

The frontend serves `/admin.html`. It authenticates an existing Arivora account
and calls `admin_daily_metrics(days)` directly with the user's access token.
The token is kept in memory only. The database checks `dashboard_admins` on every
request; profile fields and user metadata cannot grant dashboard access.

Apply `supabase_admin_dashboard.sql` once. It grants nobody access by default.
An owner must explicitly approve a registered account before inserting that
account's `auth.users.id` in `dashboard_admins` through the SQL editor or a trusted
service-role connection. Do not put service-role credentials in the frontend.
Remove an allowlist row to revoke access immediately for subsequent requests.

The requested owner email was not registered on 22 November 2026. The production
migration is installed with no newly granted admin account. Complete account
registration and then grant that specific account access before end-to-end login
verification. No account was created and no password was changed by this release.

Counts use IST calendar days and include today. New visitors means first seen in
retained history (up to 90 days); returning means first seen on an earlier day.
Visitors are browser estimates. Do not sum daily unique visitors as period-unique
people. Registrations exclude deleted accounts. Payments include verified live
subscription purchases/renewals, excluding test payments and top-ups. Paid
subscribers are distinct payers per day, not current active subscriptions.
Anonymous visits are not linked to accounts, so these are not conversion counts.

Verification: from the parent Tutor Preethi workspace run
`node arivora-negative-backend/tests/admin_dashboard_database_test.mjs` with the
existing `.credit-pg-runtime` PGlite package. This uses an isolated local database.
Frontend tests: `node --test test/web/admin_dashboard_test.cjs` in the frontend repo.
