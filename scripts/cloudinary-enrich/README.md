# Cloudinary AI Vision Enrichment

A TypeScript CLI that uses the **Cloudinary AI Vision add-on** to analyze every
image in the account and enrich it for SEO + manageability: tags, alt text,
SEO-friendly public_id suggestions, structured metadata, and an asset category.

Built to the AI Vision add-on docs:
<https://cloudinary.com/documentation/cloudinary_ai_vision_addon>

## What it produces (per image)

1. **SEO tags** — from the brand taxonomy (`config.ts`), matched via
   `ai_vision_tagging` (high-confidence matches only).
2. **SEO alt text** — ≤125 chars, natural, describes what's visible (no stuffing).
3. **SEO-friendly public_id suggestion** — e.g. `west-des-moines-lip-filler-treatment`.
4. **Structured metadata** — `{ service, treatment_type, content_type,
   provider_type, location, seo_category }`.
5. **Asset category** — before-after / interior / exterior / product /
   team-provider / procedure / lifestyle / marketing / other.

The descriptive fields come from one `ai_vision_general` strict-JSON prompt;
the tags come from `ai_vision_tagging` (batched ≤10 definitions/call per the API
limit). Videos are skipped — AI Vision is images-only.

## Prerequisites

1. **AI Vision add-on** registered on the account — ✅ confirmed enabled
   (100k-token quota; usage shown after each run).
2. **API credentials** in `.env.local` (NOT committed):
   ```
   CLOUDINARY_CLOUD_NAME=aesthetic-collectives
   CLOUDINARY_API_KEY=********
   CLOUDINARY_API_SECRET=********
   ```
   The key+secret are required for **both** the Analyze endpoint and write-back.
   (The website itself never uses these — they're for this CLI only.)
3. **Structured-metadata fields** (only needed for the metadata write-back). In
   Cloudinary → Settings → Metadata, create text fields with these external_ids:
   `service`, `treatment_type`, `content_type`, `provider_type`, `location`,
   `seo_category`. If they don't exist, the tool still writes tags + alt and just
   skips metadata (it warns you).

## Usage

```bash
# 1) ANALYZE (read-only). Writes a report; never touches Cloudinary.
npm run enrich:analyze
#   options: --limit 20   --no-taxonomy   --report path.json

# 2) APPLY — DRY RUN (default). Shows exactly what would be written.
npm run enrich:apply:dry -- --from-report scripts/cloudinary-enrich/output/report.json

# 3) APPLY — for real. Writes tags + alt + metadata back to Cloudinary.
npm run enrich:apply -- --from-report scripts/cloudinary-enrich/output/report.json
#   options: --min-confidence 0.6   --rename-public-ids
```

Recommended flow: `analyze` → review `output/report.json` → `apply:dry` →
`apply` once happy. Start with `--limit 5` to sanity-check on a few assets.

## public_id renaming + website sync

`--rename-public-ids` renames assets to their SEO suggestion (Admin API
`rename`, `invalidate:true`) **and** rewrites any hardcoded public_ids in
`src/lib/cloudinary.ts` / `src/lib/site.ts` so **no on-page images break**.
It's **off by default** (renames are the riskiest change). Always run it once in
dry-run first to preview the rename + website-sync map. After a real rename run,
rebuild/redeploy the site so the updated IDs ship.

## Safety

- **Never deletes** anything (no delete calls exist in the tool).
- `apply` is **dry-run unless `--write`**.
- Confidence-gated (`--min-confidence`, default 0.5).
- Alt text hard-capped at 125 chars.
- Token-quota usage printed after every run.
- Tags are written **additively**; existing alt/metadata are overwritten only
  for the keys we set.

## Files

| File | Purpose |
|------|---------|
| `index.ts` | CLI entrypoint (analyze / apply) |
| `config.ts` | taxonomy, prompts, categories, env, brand/geo |
| `cloudinaryClient.ts` | SDK config + AI Vision Analyze REST + listing + quota |
| `enrich.ts` | per-image pipeline → the 5 deliverables |
| `apply.ts` | write-back (tags/alt/metadata) + optional rename |
| `websiteSync.ts` | rewrite hardcoded public_ids after renames |
| `output/` | generated `report.json` + `report.apply.json` |
