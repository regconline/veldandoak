# Database notes
Backend: Supabase (PostgreSQL 17, Auth, Storage, RLS). Tables: enquiries, bookings, packages, services, portfolio_*, blog_*, testimonials, site_settings, profiles, roles, permissions, email_notifications, admin_activity_logs, rate_limits.
Public forms call SECURITY DEFINER RPCs `submit_enquiry` / `submit_booking` (validation, consent, 5/hour rate limit per hashed IP).
Double booking is blocked by exclusion constraint `bookings_no_overlap` on approved bookings.
Roles: super_admin, admin, editor (enforced by RLS via is_super/is_admin/is_staff).
Buckets: `portfolio` (public), `enquiry-uploads` (private; anon insert to incoming/ only).
