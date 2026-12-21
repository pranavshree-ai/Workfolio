# CONTENT MIGRATION — Local to Supabase

Run the idempotent importer script:

```bash
# Safe dry-run (default without credentials):
node scripts/import-to-supabase.mjs

# Live idempotent upsert:
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co \
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key \
node scripts/import-to-supabase.mjs
```

- Verified dry-run output: `Prepared 43 content records for idempotent upsert.`
- Uses `on_conflict=type,slug` with `Prefer: resolution=merge-duplicates` so re-running never creates duplicate entries.
- Original Markdown files in `content/` remain untouched as backups.
