# Supabase setup and production notes

## 1. Create the backend
1. Create a Supabase project.
2. Open SQL Editor and run `supabase/migrations/202612110001_catalog_and_admin.sql`.
3. In Authentication, create your administrator account using an email you control.
4. Copy that account's user UUID from Authentication > Users.
5. Run the commented bootstrap statement at the bottom of the migration, replacing `AUTH_USER_UUID` with the exact UUID.
6. Set these frontend build variables in your hosting provider:
   - `SITE_URL`: the exact production origin, e.g. `https://your-real-domain.com` (no trailing slash). This is used to generate canonical URLs, `sitemap.xml`, and `robots.txt`.
   - `VITE_SUPABASE_URL`: project URL.
   - `VITE_SUPABASE_ANON_KEY`: publishable/anon key only.
7. Never put a service-role key in a `VITE_*` variable or browser code.

## 2. Security model
- Supabase Auth handles password sign-in.
- A profile row with role `admin` is required for the admin workspace.
- Row Level Security blocks non-admin writes and private catalog reads.
- Anonymous visitors can read only rows whose status is `published`.
- Admin account creation and role promotion are deliberately manual.

## 3. SEO landing pages
The production build (`npm run build`) generates localized static landing pages for the 12 currently implemented public calculators under `/en/calculators/{slug}` and `/es/calculators/{slug}`. Each page receives a localized title, description, canonical and alternate-language link. The app reads the route and opens the matching calculator UI.

Before launch:
- Set `SITE_URL` to the verified production domain in the hosting build environment; the generator will use it for canonicals and the sitemap.
- Configure the hosting provider to serve each generated `index.html` and preserve asset paths.
- Submit the generated sitemap after the canonical domain is set.
- Review every calculator's copy, formula, units, and disclaimers.

## 4. Current boundaries
The Supabase integration is code-ready but requires a project, SQL migration, admin bootstrap, and hosting environment variables before shared persistence and sign-in work. It does not create a Supabase project or deploy the site on your behalf. Legal/tax calculators remain disabled unless their jurisdiction rules are verified.
