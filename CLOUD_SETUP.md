# NEW STEP account setup

GitHub Pages serves the static interface. Without cloud configuration, learners can continue as guests and progress stays in the current browser. No password is requested or stored in guest mode.

To enable accounts and cross-device progress:

1. Create a Supabase project you control. In Authentication, enable email/password and configure the site URL as https://asanov999.github.io/new-step/ . Add that URL to allowed redirect URLs. Configure email delivery and confirmation according to your requirements.
2. Run `supabase-setup.sql` in the SQL editor. It creates a per-user progress table and row-level security policies.
3. Set the project HTTPS URL and public anon key in `newstep-cloud-config.js`. Never publish a service-role key or a database password. The public key is intended for browser use with RLS enabled.
4. Publish the change and test signup, email confirmation, login, password recovery, logout and synchronization on two devices.

Progress and NS values are learning data controlled by the client. They must not authorize payments, paid access, prizes or trusted rankings. Those features need server-side validation and an authoritative ledger. Concurrent edits currently use last-write-wins. Cloud setup and email delivery must be verified in your own project. Guest progress is imported on immediate signup; email-confirmation signups may require a future explicit guest import flow.
