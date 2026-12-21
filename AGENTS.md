# Project rules

- Storage security regression tests live in `supabase/tests` and run with `bun test`; use only public credentials and read-only requests so checks cannot modify live files.