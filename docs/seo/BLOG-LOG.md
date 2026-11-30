# Blog Routine Ledger — Aesthetic Collective West Des Moines

One entry per published post, appended by the weekly blog routine. This is the
routine's memory: it reads this file to (a) avoid repeating a silo/angle
back-to-back, (b) rotate through the GBP strategy silos evenly, and (c) track
keyword positions over time so ranking movement is measurable.

Silos rotate across: Botox / Wrinkle Relaxers · Laser Hair Removal ·
Dermal Fillers · Moxi Laser · Hormone Therapy (see `docs/seo/GBP-STRATEGY.md`).

STANDING RULES for every new post (client, 2026-10-06):
- Set `date` (ISO, the publish day) on the POSTS entry in `src/lib/site.ts` —
  it drives the visible "Published <date>" line (`PostDate` in
  `BlogArticle.tsx`), the date on the /blog index card, and the Article
  schema's `datePublished` (use `post.date`, never a separate hardcoded date).
- Add the new slug to `FULL_ARTICLE_SLUGS` in `src/app/blog/[slug]/page.tsx`
  so the dynamic stub skips it.

Entry format:

```
## YYYY-MM-DD — /blog/<slug>
- Silo / angle: <silo> / <educational|first-timer|comparison|myth-busting|seasonal>
- Title: <title tag>
- Target keywords: <primary>, <secondary, ...>
- SEMrush at publish: <keyword: volume/difficulty/position-if-tracked, ...>
- Internal links: <service/category pages linked>
- Image: <cloudinary public_id>
- Positions check (filled by later runs): <date: keyword=pos, ...>
```

---

## 2026-09-30 — /blog/what-is-botox (pre-routine, manual)
- Silo / angle: Botox / Wrinkle Relaxers / educational
- Title: What Is Botox? Ingredients, How It Works & What to Expect
- Target keywords: what is botox, botox ingredients, botox west des moines
- Positions check: 2026-10-05: what is botox (18,100/KD81) = blog URL not in top 100 yet;
  botox ingredients (590/KD60) = not in top 100; botox west des moines (110/KD10) =
  homepage #5, /about #24 (blog URL itself not ranked; post live 5 days)
- Positions check: 2026-10-12: what is botox = blog URL not in top 100; botox ingredients =
  not in top 100; botox west des moines = homepage #5 (flat), /about #24 (flat)
- Positions check: 2026-10-26: what is botox = blog URL not in top 100; botox ingredients =
  not in top 100; botox west des moines = homepage #5 (flat), /about #24 (flat)
- Positions check: 2026-11-02: what is botox = blog URL not in top 100; botox ingredients =
  not in top 100; botox west des moines = homepage #5 (flat), /about #24 (flat)
- Positions check: 2026-11-09: what is botox = blog URL not in top 100; botox ingredients =
  not in top 100; botox west des moines = homepage #5 (flat), /about #24 (flat)
- Positions check: 2026-11-16: SKIPPED — Semrush MCP returned no_subscription (plan no
  longer includes MCP access); no position data obtainable this run
- Positions check: 2026-11-23: (Semrush MCP access restored) what is botox = blog URL
  not in top 100; botox ingredients = not in top 100; botox west des moines =
  homepage #5 (flat), /about #24 (flat)

## 2026-09-30 — /blog/how-does-botox-work (pre-routine, manual)
- Silo / angle: Botox / Wrinkle Relaxers / educational
- Title: How Does Botox Work? Mechanism, Timeline & What It Feels Like
- Target keywords: how does botox work, botox results timeline
- Positions check: 2026-10-05: how does botox work (3,600/KD35) = not in top 100 yet;
  botox results timeline (140/KD12) = not in top 100 yet (post live 5 days)
- Positions check: 2026-10-12: how does botox work = not in top 100; botox results
  timeline = not in top 100
- Positions check: 2026-10-26: how does botox work = not in top 100; botox results
  timeline = not in top 100
- Positions check: 2026-11-02: how does botox work = not in top 100; botox results
  timeline = not in top 100
- Positions check: 2026-11-09: how does botox work = not in top 100; botox results
  timeline = not in top 100
- Positions check: 2026-11-16: SKIPPED — Semrush MCP no_subscription (see 11-16 entry)
- Positions check: 2026-11-23: how does botox work = not in top 100; botox results
  timeline = not in top 100

## 2026-10-05 — /blog/laser-hair-removal-vs-waxing
- Silo / angle: Laser Hair Removal / comparison
- Title: Laser Hair Removal vs. Waxing: Which Lasts Longer?
- Target keywords: laser hair removal vs waxing (primary), is laser hair removal
  permanent, does laser hair removal hurt, ingrown hair laser hair removal,
  laser hair removal west des moines
- SEMrush at publish (us db): laser hair removal vs waxing 390/KD8 (informational);
  waxing vs laser hair removal variant 320/KD13; is laser hair removal permanent
  8,100/KD54; does laser hair removal hurt 8,100/KD33; ingrown hair laser hair removal
  260/KD7; laser hair removal west des moines 30/KD44 — homepage currently #6, and
  laser hair removal des moines iowa #17, laser hair removal waukee #11 (striking
  distance; chose the comparison keyword to avoid cannibalizing the head-term pages)
- ICU-trained nurses: mentioned (neither prior post had it)
- Nearby city: Waukee (we rank #11 for "laser hair removal waukee")
- Internal links: /services/laser-treatments/laser-hair-removal,
  /services/laser-treatments, /blog/best-med-spa-west-des-moines, /book
- Image: west-des-moines-laser-skin-treatment-7 (TREATMENT.laserHairRemoval)
- Positions check: (baseline — new post, not yet indexed)
- Positions check: 2026-10-12: laser hair removal vs waxing = blog URL not in top 100
  yet (post live 7 days); laser hair removal west des moines = homepage #6 (flat),
  /services/laser-treatments #35; laser hair removal waukee = #11 (flat); laser hair
  removal des moines iowa = homepage #17 (flat)
- Positions check: 2026-10-26: laser hair removal vs waxing = blog URL not in top 100
  (post live 3 weeks); laser hair removal west des moines = homepage #6 (flat),
  /services/laser-treatments #35 (flat); laser hair removal waukee = #11 (flat);
  laser hair removal des moines iowa = homepage #17 (flat)
- Positions check: 2026-11-02: laser hair removal vs waxing = blog URL not in top 100
  (post live 4 weeks); laser hair removal west des moines = homepage #6 (flat);
  laser hair removal waukee = #11 (flat); laser hair removal des moines iowa =
  homepage #17 (flat)
- Positions check: 2026-11-09: laser hair removal vs waxing = blog URL not in top 100
  (post live 5 weeks); laser hair removal west des moines = homepage #6 (flat);
  laser hair removal waukee = /locations/waukee #9 (UP from #11); laser hair removal
  des moines iowa = homepage #17 (flat)
- Positions check: 2026-11-16: SKIPPED — Semrush MCP no_subscription (see 11-16 entry)
- Positions check: 2026-11-23: laser hair removal vs waxing = blog URL not in top 100
  (post live 7 weeks); laser hair removal west des moines = homepage #6 (flat);
  laser hair removal waukee = /locations/waukee #9 (flat); laser hair removal des
  moines iowa = homepage #17 (flat)

## 2026-10-12 — /blog/how-long-do-fillers-last
- Silo / angle: Dermal Fillers / comparison (HA fillers vs biostimulators; duration-by-area educational lead)
- Title: How Long Do Fillers Last? Duration by Area & Type
- Target keywords: how long do fillers last (primary), how long does lip filler last,
  how long does cheek filler last, dermal fillers des moines, hyaluronic acid fillers
  (semantic)
- SEMrush at publish (us db): how long do fillers last 1,600/KD23 (informational);
  how long does filler last variant 2,900/KD33; how long does lip filler last
  12,100/KD11; how long do lip fillers last 6,600/KD8; how long does cheek filler last
  720/KD14; do fillers dissolve 260/KD28; dermal fillers des moines 40/KD1 — homepage
  currently #8, /services/injectables #37 (striking distance; no filler blog content
  existed). Rejected: dermal fillers 33,100/KD83 and what are dermal fillers 1,300/KD82
  (too hard); cheek fillers 4,400/KD33 (national head term, weak local fit).
- ICU-trained nurses: NOT mentioned (previous post had it — alternating)
- Nearby city: Clive
- Internal links: /services/injectables/dermal-fillers, /services/injectables,
  /blog/what-is-botox, /book
- Image: west-des-moines-dermal-filler-treatment (PROVIDER.injecting4)
- Positions check: (baseline — new post; how long do fillers last + variants not in
  top 100; dermal fillers des moines homepage #8, lip fillers des moines homepage #9)
- Positions check: 2026-10-26: how long do fillers last + variants = blog URL not in
  top 100 (post live 2 weeks); dermal fillers des moines = homepage #8 (flat),
  /services/injectables #37; lip fillers des moines = homepage #9 (flat)
- Positions check: 2026-11-02: how long do fillers last + variants = blog URL not in
  top 100 (post live 3 weeks); dermal fillers des moines = homepage #8 (flat);
  lip fillers des moines = homepage #9 (flat)
- Positions check: 2026-11-09: how long do fillers last + variants = blog URL not in
  top 100 (post live 4 weeks); dermal fillers des moines = /services/injectables/
  dermal-fillers #34 is now the best-ranking URL (homepage, previously #8, no longer
  ranks above it — watch next week); lip fillers des moines = homepage #9 (flat)
- Positions check: 2026-11-16: SKIPPED — Semrush MCP no_subscription (see 11-16 entry)
- Positions check: 2026-11-23: how long do fillers last + variants = blog URL not in
  top 100 (post live 6 weeks); dermal fillers des moines = /services/injectables/
  dermal-fillers #34 (flat, still the best-ranking URL; homepage still below it);
  lip fillers des moines = homepage #9 (flat)

## 2026-10-26 — /blog/moxi-laser-before-and-after
- Silo / angle: Moxi Laser / first-timer (what to expect: prep, session, day-by-day
  downtime, results timeline)
- Title: Moxi Laser Before and After: Downtime, Results & Timeline
- Target keywords: moxi laser before and after (primary), moxi laser downtime,
  moxi laser aftercare, moxi laser results, what is moxi laser (semantic),
  fractional/resurfacing/collagen (semantic terms)
- SEMrush at publish (us db): moxi laser before and after 2,900/KD16 (informational);
  moxi laser downtime 390/KD1; moxi laser recovery 210/KD1; moxi laser aftercare
  170/KD0; moxi laser results 140/KD2; what is moxi laser 880/KD6; moxi laser treatment
  4,400/KD6 (rejected as primary — too close to the service page's head term, would
  cannibalize); moxi laser 14,800/KD12 (head term, left to the service page). Striking
  distance: /services/laser-treatments/moxi-laser ranks #12 for "moxi aftercare"
  (40/KD0) — this post reinforces that cluster. moxi laser west des moines / des
  moines = no Semrush data (volume too low to report).
- ICU-trained nurses: mentioned (previous post did not — alternating)
- Nearby city: Urbandale
- Internal links: /services/laser-treatments/moxi-laser,
  /services/laser-treatments/halo-laser, /services/laser-treatments,
  /blog/best-med-spa-west-des-moines, /book
- Image: west-des-moines-moxi-laser-treatment (TREATMENT.moxi)
- Positions check: (baseline — new post; moxi laser before and after + variants not in
  top 100; moxi aftercare = /services/laser-treatments/moxi-laser #12)
- NOTE 2026-10-26: push to main was BLOCKED by the session permission system
  (production-deploy gate), despite the routine's standing approval. Post + this
  ledger pushed to branch claude/zen-rubin-1jccbf instead — needs a manual merge to
  main to deploy. Live-URL verification therefore not performed this run.
  (RESOLVED: merged to main manually before 2026-11-02 — post is in main history.)
- Positions check: 2026-11-02: moxi laser before and after + variants = blog URL not
  in top 100 (post live 1 week); moxi aftercare = /services/laser-treatments/moxi-laser
  #12 (flat)
- Positions check: 2026-11-09: moxi laser before and after + variants = blog URL not
  in top 100 (post live 2 weeks); moxi aftercare = /services/laser-treatments/moxi-laser
  #12 (flat)
- Positions check: 2026-11-16: SKIPPED — Semrush MCP no_subscription (see 11-16 entry)
- Positions check: 2026-11-23: NOTABLE DROP — the domain no longer ranks in the top
  100 for ANY moxi keyword (Semrush returns no data for keyword contains "moxi");
  moxi aftercare, previously /services/laser-treatments/moxi-laser #12, is lost.
  moxi laser before and after + variants = blog URL still not in top 100. Worth
  watching next run; if still gone, the moxi-laser service page may need attention.

## 2026-11-02 — /blog/low-estrogen-symptoms
- Silo / angle: Hormone Therapy / myth-busting ("it's not just part of getting older":
  symptom cluster, causes table, lab-testing-first diagnosis, medically supervised
  HRT/BHRT as treatment)
- Title: Low Estrogen Symptoms: Signs, Causes & What Can Help
- Target keywords: low estrogen symptoms (primary), symptoms of low estrogen,
  low estrogen symptoms in women, signs of low estrogen, what causes low estrogen,
  hormone replacement therapy des moines (local); semantic: estrogen/estradiol,
  perimenopause, hormone imbalance, FSH, lab testing, BHRT
- SEMrush at publish (us db): low estrogen symptoms 18,100/KD32 (informational);
  symptoms of low estrogen 8,100/KD30; low estrogen symptoms in women 6,600/KD28;
  signs of low estrogen 2,900/KD25; what causes low estrogen 720/KD23; does low
  estrogen cause weight gain 1,000/KD28; hormone testing near me 1,900/KD22
  (transactional); hormone replacement therapy des moines 90/KD17; hormone therapy
  des moines 70/KD7 — /services/functional-medicine currently #34 (the site's only
  ranked hormone keyword; post links down to lift it rather than targeting it).
  Rejected: what is hormone replacement therapy 6,600/KD72 and perimenopause symptoms
  165,000/KD68 (too hard); hormone imbalance symptoms 2,900/KD57 (same volume as the
  estrogen cluster at nearly double the KD); hormone therapy west des moines / BHRT
  des moines / bioidentical hormone therapy iowa = no Semrush data (volume too low).
- ICU-trained nurses: NOT mentioned in article copy (previous post had it —
  alternating; the global footer mention is site-wide chrome, not article copy)
- Nearby city: Johnston (Waukee/Clive/Urbandale used by the three prior posts)
- Internal links: /services/functional-medicine/hormone-therapy,
  /services/functional-medicine, /blog/best-med-spa-west-des-moines, /book
- Image: west-des-moines-blood-draw-procedure (TREATMENT.regenerative — lab-work
  angle; no hormone-specific asset in the curated maps, Cloudinary MCP down this run)
- Positions check: (baseline — new post; low estrogen symptoms + variants not in
  top 100; no /blog/ URL ranks in top 100 for any keyword yet)
- Positions check: 2026-11-09: low estrogen symptoms + variants = blog URL not in
  top 100 (post live 1 week); hormone therapy des moines = /services/functional-medicine
  #34 (flat); no estrogen-containing keyword ranks in top 100 yet
- Positions check: 2026-11-16: SKIPPED — Semrush MCP no_subscription (see 11-16 entry)
- Positions check: 2026-11-23: low estrogen symptoms + variants = blog URL not in
  top 100 (post live 3 weeks); hormone therapy des moines =
  /services/functional-medicine #34 (flat)
- NOTE 2026-11-02: push to main was initially blocked by the session permission
  system; Michael approved live ("merge and push") and the branch was fast-forwarded
  to main (c5e957b). The Vercel Git integration then BLOCKED its auto-deploy —
  root cause: the pusher is the Claude GitHub App, which is not a Vercel team
  member (commit author email alone doesn't satisfy the check). Fix that worked:
  create the production deployment via the Vercel MCP (create_deployment with
  gitSource main @ sha) under Michael's Vercel account — deployment
  dpl_7LzvERHjnc3S9ZbJxbmCFUi21hF5 built READY and aliased to
  aestheticcollectives.com + www. FUTURE RUNS: after any push to main, expect the
  Git-integration deploy to be BLOCKED; immediately create the deployment via the
  Vercel MCP the same way. External HTTP verification of the live URL is not
  possible from the cloud sandbox (network policy blocks the domain for curl and
  WebFetch) — verify via Vercel deployment state READY + production aliases instead.

## 2026-11-09 — /blog/baby-botox
- Silo / angle: Botox / Wrinkle Relaxers / first-timer (preventative + micro-dosing:
  what baby Botox is, vs traditional table, what age to start, first-visit walkthrough,
  realistic results framing)
- Title: Baby Botox: What It Is, What Age to Start & Results
- Target keywords: baby botox (primary), preventative botox, what age to start botox,
  when to start botox, baby botox vs botox, baby botox near me; semantic: wrinkle
  relaxer, facial muscles, units, micro-dosing, Dysport, Xeomin, conservative dosing
- SEMrush at publish (us db): baby botox 3,600/KD16 (primary — real volume, winnable);
  preventative botox 1,300/KD38; baby botox before and after 590/KD13; baby botox
  near me 390/KD0; when to start botox 320/KD19; what age to start botox 210/KD0;
  first time botox 210/KD11; baby botox vs botox 140/KD10. Rejected as primary:
  preventative botox (KD38 at a third of the volume). baby botox des moines / iowa =
  no Semrush data (volume too low to report). Domain ranks for NO baby/preventative
  botox keyword yet — new cluster, zero cannibalization (what-is-botox +
  how-does-botox-work are both educational; the botox-vs-dysport slug is a stub and
  its comparison angle was deliberately avoided).
- ICU-trained nurses: mentioned (previous post did not — alternating)
- Nearby city: Ankeny (Waukee/Clive/Urbandale/Johnston used by prior posts; "botox
  ankeny" + "med spa ankeny" are on the client keyword list)
- Internal links: /services/injectables/botox-dysport-xeomin, /services/injectables,
  /blog/what-is-botox, /book
- Image: med-spa-consultation-provider-client (PROVIDER.consult — consultation shot
  matches the first-timer angle; Cloudinary MCP down this run, used curated map)
- Positions check: (baseline — new post; baby botox + variants not in top 100;
  botox west des moines = homepage #5, botox des moines = homepage #12,
  /services/injectables/botox-dysport-xeomin #31 for botox des moines)
- Positions check: 2026-11-23: baby botox + variants = blog URL not in top 100 (post
  live 2 weeks); botox west des moines = homepage #5 (flat); botox des moines =
  homepage #12 (flat), /services/injectables/botox-dysport-xeomin #31 (flat)
- NOTE 2026-11-09/10: worker restart mid-run delayed commit to 2026-11-10 UTC (POSTS
  date kept at 2026-11-09, the scheduled day). Push to main succeeded directly this
  run (5e44845). DEPLOY BLOCKED: the Vercel MCP in this session is authorized against
  team "michaelforreal's projects" (team_okLtm5OGzXrw46moJ6qVjuTx) which contains NO
  projects — it cannot see the aestheticcollectives.com project or last week's
  deployment, so the MCP create_deployment fallback was impossible. Michael was live
  and said "deploy"; reported the connector-scope problem to him. Live verification
  also impossible from the sandbox (domain blocked by network policy). Deploy pending:
  re-authorize the Vercel connector to the team that owns aestheticcollectives.com,
  or trigger the deploy from the Vercel dashboard at main @ 5e44845.
- RESOLVED 2026-11-15: Michael extended the Vercel connector's access — the project
  (prj_jHupYyrP5AqN2gnzGsH9goertIBx) lives in team "michaelforreal's projects" after
  all; the connector simply had no project access before. Both Git-integration
  deploys for 5e44845/f7d636e sat BLOCKED (app-pusher, as the 2026-11-02 note
  predicted). Created the production deployment via the Vercel MCP at main @ f7d636e:
  dpl_8kCVQQugyS9HuMSkaMvkvXwDqz5A built READY and aliased to aestheticcollectives.com
  + www. Verified via Vercel's fetcher (sandbox still can't reach the domain):
  /blog/baby-botox returns 200 with title, visible date, Article + FAQPage schema;
  /sitemap.xml contains /blog/baby-botox. Post live 2026-11-15, six days after the
  scheduled 11-09 run. FUTURE RUNS: deploy works again via Vercel MCP
  create_deployment (project above, team_okLtm5OGzXrw46moJ6qVjuTx); verify live pages
  with web_fetch_vercel_url against the deployment URL, not curl/WebFetch.

## 2026-11-16 — /blog/does-laser-hair-removal-hurt
- Silo / angle: Laser Hair Removal / first-timer (what it feels like: sensation
  explained via follicle/melanin mechanism, pain-by-area table, comfort factors,
  first-appointment walkthrough with test patch, aftercare, winter-start seasonal note)
- Title: Does Laser Hair Removal Hurt? Pain Scale & What to Expect
- Target keywords: does laser hair removal hurt (primary), what does laser hair
  removal feel like, laser hair removal first appointment, laser hair removal
  aftercare, laser hair removal west des moines (local); semantic: hair follicle,
  melanin/pigment, light energy, cooling, sessions
- SEMrush at publish: UNAVAILABLE — the Semrush MCP returned no_subscription this
  run ("The user does not have a Semrush plan that includes MCP access",
  https://www.semrush.com/mcp-access). Keyword chosen from the 2026-10-05 ledger
  snapshot instead: does laser hair removal hurt 8,100/KD33 (question intent, the
  strongest measured keyword in this silo), deliberately distinct from the
  comparison post's primary (laser hair removal vs waxing) and from the service
  page's head terms to avoid cannibalization. Positions check for all prior posts
  also skipped this week for the same reason.
- ICU-trained nurses: NOT mentioned (previous post had it — alternating)
- Nearby city: Clive (Waukee used by the prior LHR post; Clive is on the client
  keyword list via "med spa clive"/"botox clive")
- Internal links: /services/laser-treatments/laser-hair-removal,
  /services/laser-treatments, /blog/laser-hair-removal-vs-waxing, /book
- Image: west-des-moines-laser-skin-treatment-7 (TREATMENT.laserHairRemoval —
  handheld laser on face, best subject match; Cloudinary MCP down this run
  (proxy 403), used curated map. Same image as the vs-waxing post card — the
  only LHR-specific asset in the curated maps)
- Positions check: (baseline unavailable — Semrush MCP no_subscription this run)
- Positions check: 2026-11-23: does laser hair removal hurt + variants = blog URL not
  in top 100 (post live 1 week; deployed 11-16); laser hair removal west des moines =
  homepage #6 (flat). Backfilled snapshot now that Semrush access is restored: does
  laser hair removal hurt 8,100/KD33 held from the 10-05 snapshot; no blog URL ranks
  for it yet.

## 2026-11-23 — /blog/chin-and-jawline-filler
- Silo / angle: Dermal Fillers / first-timer (jawline definition + chin projection:
  what structural HA filler does, chin-vs-jawline table, before/after settle timeline,
  first-appointment walkthrough, candidacy + dissolvability)
- Title: Chin & Jawline Filler: Before and After, What to Expect
- Target keywords: chin filler (primary), jawline filler, chin filler before and
  after, jawline filler before and after, jawline contouring, non surgical jawline
  contouring; semantic: hyaluronic acid, volume, facial balancing, projection, contour
- SEMrush at publish (us db, MCP access restored this week): chin filler 9,900/KD19
  (transactional); jawline filler 5,400/KD26; chin filler before and after 6,600/KD6;
  jawline filler before and after 1,600/KD8; jawline contouring 1,900/KD12; non
  surgical jawline contouring 390/KD5; jaw filler 4,400/KD21. Rejected angle: the
  silo's myth-busting brief ("natural looking fillers") measured only 90/KD9 — not
  worth the weekly slot. Rejected keyword: under eye filler 12,100/KD20 (off-brief).
  chin filler west des moines / jawline filler des moines = no Semrush data (volume
  too low). Domain ranks for NO chin/jawline keyword — new cluster, zero
  cannibalization (service page owns head terms "dermal fillers des moines" #34; the
  10-12 blog post owns duration queries). FAQs grounded in phrase_questions data:
  how long does chin filler last 1,900; what does chin filler do 590; does chin
  filler migrate 260; how many syringes for chin filler 210; does jawline filler
  make your face wider 70 (price questions excluded per no-prices rule).
- ICU-trained nurses: mentioned twice (previous post did not — alternating)
- Nearby city: Urbandale (Clive used by the prior post; "med spa urbandale" is on
  the client keyword list)
- Internal links: /services/injectables/dermal-fillers, /services/injectables,
  /blog/how-long-do-fillers-last, /book
- Image: west-des-moines-med-spa-provider-preparing-syringe (PROVIDER.syringePrep —
  provider in focus, no identifiable patient; Cloudinary MCP down again this run
  (proxy 403), used curated map. injecting4 already used by the 10-12 filler post)
- Positions check: (baseline — new post; no chin/jawline keyword ranks in top 100)
- NOTE 2026-11-23: deploy followed the 11-15 playbook exactly: pushed main @ e6caf0c,
  then created the production deployment via Vercel MCP (project
  prj_jHupYyrP5AqN2gnzGsH9goertIBx, team team_okLtm5OGzXrw46moJ6qVjuTx) —
  dpl_3vdR3ge6Mn7kB7Q9RLehn9bQ5Fy5 built READY in ~20s and aliased to
  aestheticcollectives.com + www. Verified via Vercel's fetcher:
  /blog/chin-and-jawline-filler returns 200 with title, Article + FAQPage schema and
  visible FAQs; /sitemap.xml contains the slug. One-time build gotcha this run: the
  fresh container had no node_modules — run npm install before npm run build, and
  don't trust `npm run build | tail` exit codes (pipe masks failure).

## 2026-11-25 — /blog/lower-face-botox (client-supplied, manual)
- Silo / angle: Botox / Wrinkle Relaxers / educational (lower face: chin dimpling,
  lip flip, mouth corners, masseter, jowls, safety)
- Title: Lower Face Botox: Enhance Contours & Reduce Wrinkles (H1: Understanding
  Lower Face Botox Treatments)
- Source: client's Semrush Content Toolkit article, exported to Google Docs
  ("Understanding Lower Face Botox Treatments"). Copy published verbatim; external
  source citations kept as inline links (utm params stripped). Only additions:
  internal links on existing phrases + one CtaBox. No FAQ section in the draft, so
  no FAQPage schema (Article + Breadcrumb only).
- Target keywords: lower face botox, botox for jowls, chin botox, lip flip, botox
  for wrinkles, facial contouring
- SEMrush at publish: not pulled (manual client post)
- Internal links: /services/injectables/botox-dysport-xeomin,
  /services/injectables/dermal-fillers, /book
- Image: west-des-moines-lip-filler-injection (PROVIDER.perioralInjection — gloved
  injector at the mouth/chin area; previously unused on the site)
- Positions check: (baseline — new post)
