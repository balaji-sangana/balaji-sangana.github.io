# Portfolio analytics

The static site serves the interface. Supabase Auth provides password and authenticator verification. PostgreSQL stores visits and calculates the dashboard results. Tracking and sign-in stay disabled until the public configuration is set.

## Activate

1. Use a dedicated Supabase project. Enable the email/password provider and authenticator (TOTP) verification and enrollment. Disable public sign-ups, anonymous sign-ins and unused identity providers. Use a unique password and enroll the authenticator from a trusted device immediately after setup.
2. In Authentication → Users, create the confirmed account for **balajisangana731@gmail.com**. Choose the password privately in Supabase. Never put it in the code, SQL or chat.
3. Enable Cron (pg_cron). Run [schema.sql](schema.sql) in the SQL editor, then [setup.sql](setup.sql). The second script binds the one confirmed account to its UUID and schedules daily cleanup of records older than 30 days. It fails if the owner is missing or ambiguous. Verify the scheduled job in Cron.
4. Set only the project URL (https://PROJECT_REF.supabase.co with no trailing slash) and the **publishable** key beginning with sb_publishable_ in [analytics-config.js](../assets/js/analytics-config.js). Keep site equal to the exact HTTPS origin serving this portfolio. Do not use a service-role key or a secret key.
5. Publish the site. Visit /admin.html, enter the owner credentials, scan the private QR code with an authenticator and submit a six-digit code. Store account recovery information privately. Subsequent logins require the password and the current code. Sign out on shared devices.
6. In a separate browser, accept analytics and open two pages. Verify that the page table shows two views and one visitor, then hide the browser and confirm that visible time stops. Decline analytics in a second browser and confirm it sends no events. Verify that the unconfigured site, the admin page and local previews send no visit events.

## Privacy and interpretation

- Visitors are estimated by random browser IDs stored for up to 30 days after opt-in. Clearing storage or changing browsers can count the same person twice. A visit is one page load, even across several visibility changes. The admin page is excluded.
- Only the public page path, random visitor and view IDs, visibility state, elapsed seconds and event order are sent by the script. It omits search terms, fragments, referrers, email and form values. The infrastructure provider may have separate request logs.
- A foreground tab reports about every 20 seconds. A hidden tab stops reporting and tries to send its last elapsed time. A visible page counts as active until hidden or silent for 50 seconds. The measured duration is approximate and capped at 24 hours. It measures visibility, not attention. Totals group views by start date in India.
- No historical visits are imported. A browser can decline or withdraw through Analytics preferences. Browsers indicating Global Privacy Control or Do Not Track are skipped. Prior visits expire through the daily cleanup job.
- Public analytics events are untrusted. The RPC validates the path and bounds, but automated clients can still inflate counts. Monitor database usage and apply provider rate limiting if traffic warrants it. Use these figures as estimates.
- Only the configured confirmed owner with an active Supabase session, verified TOTP and an aal2 token can query aggregate statistics. Raw tables are private. The browser keeps the admin session in memory and signs out after 15 minutes of inactivity. To revoke dashboard access, remove the owner row in portfolio_private.owner and revoke the account’s sessions in Supabase.
- When adding a page, update the path list in schema.sql and the display name in assets/js/page-names.js. Apply schema.sql again to update the RPC.

The vendored client is @supabase/supabase-js 2.121.0, loaded only on the admin page. Its license is bundled under assets/vendor/supabase. See the [TOTP guide](https://supabase.com/docs/guides/auth/auth-mfa/totp), [publishable keys](https://supabase.com/docs/guides/api/api-keys) and [Cron guide](https://supabase.com/docs/guides/cron/quickstart).

## Local database test

Run node analytics/test.cjs from the project root with @electric-sql/pglite 0.6.4 available. It creates a throwaway PostgreSQL database with simulated Auth claims and Cron. It checks the owner and MFA gates, revoked sessions, heartbeat ordering, distinct counts and restricted paths without contacting a production database.
