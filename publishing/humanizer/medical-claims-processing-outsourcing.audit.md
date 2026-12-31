# Humanizer audit: medical-claims-processing-outsourcing (saved-release correction)

Date: 2026-12-29. Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Input: publishing/humanizer/medical-claims-processing-outsourcing.before-correction.md (SHA256 6eabc686a0e2b16697bd52a8080a5652d477ffb32efcf4d74bfb08a5892759aa), the previously published markdown.
Final: publishing/humanizer/medical-claims-processing-outsourcing.md (SHA256 782a8e0fa761d8cef5d454950a3511ec851f8a682e37bf57aee73949b5703f0d).

Passes run: humanize -> audit -> final_fix.

## Why this pass was needed

The saved queue's Humanizer gate failed the old text on simple-language limits: 12.2 average words per sentence, grade 7.36, 1 long sentence (over the limits of 12, 3.9, and 0). The review JSON also lacked the tracked article source path, so evidence collection could not match lib/december29-blog.ts. This pass rewrites the prose and records the corrected evidence; no facts were added.

## Tells found and edits made

- Long compound sentences: split almost every sentence over 12 words into 2-3 short sentences. Examples: "The payer checks the claim. It pays it. Or it sends it back." and "A covered group may share details with a vendor. It needs a business associate contract."
- Repeated sentence openings: varied strings of "Ask..." and "It shows..." in the partner and testing paragraphs, for example "What if a device is lost? What if an account is misused?" and "You learn how they answer your staff."
- Heavy words: replaced words like "exceptions", "decides", "encryption, and monitoring", "duplicate", "federal already", and "required" with shorter plain words ("odd cases", "picks", "locked data, and checks", "extra", "U.S. rules say", "empty field") without changing the claim.
- Formal phrasing: "come down to two things. They are accuracy and speed" became "come down to accuracy and speed". The two setup sentences "The right split depends on your team. It depends on what your team does well." became "The right split depends on what your team does well." Paragraphs now state the point in the first sentence.
- Formatting: the References list now puts each URL in parentheses ending with a period, so each citation is its own sentence; the URLs and labels are unchanged. No em or en dashes appear.

## Facts and structure preserved

- Headings: all 10 Markdown headings are unchanged and reviewed in order (H1; Overview; Benefits; Technological tools; Choosing; Impact; Common questions; both FAQ questions; References). unreviewed_sections is empty.
- Keyword and intent: primary phrase "medical claims processing outsourcing" remains in the H1, Overview, Choosing, and Impact sections; secondary phrases "medical claims", "outsourcing benefits", and "technology acceleration" remain in the body.
- FAQ asset: both required questions and exact answers are unchanged.
- Internal link: the service-handoff sentence keeps https://virtualclaimsassistant.com/contact-us.
- First-party claims kept: CMS Administrative Simplification e-claims standards (ASC X12N and NCPDP); claims/encounter, payment/remittance, claim status, eligibility, and coordination of benefits coverage; Original Medicare Part A and Part B five-level appeal path and MAC first review; 45 CFR 164.504(e) business associate contract requirement; illustrative 90-day five-doctor practice example explicitly labeled "not a measured result".
- No new statistics, prices, offers, quotes, or personal experience were added. Frontmatter, slug, date, metadata, and source URLs are unchanged.

## Final check

Re-ran humanizer_gate.metrics on the final Markdown: words 1674, sentences 211, average words per sentence 7.93, estimated grade 3.38, long sentences 0. All three passes were applied before saving lib/december29-blog.ts from the same reviewed prose.

## Paragraph-splitting correction after exact-commit rendered QA (c06620b)

Rendered QA on c06620b5ad0d2e700672eb7914ad41b8980cccf0 failed two checks: `short_desktop.paragraphs_max_three` (36 body paragraphs had 4-8 sentences after the simple-language rewrite) and `short_desktop.sidebar_full_height` (the sticky sidebar rail stopped at content height instead of filling the available viewport height). No facts, links, FAQ wording, headings or metadata changed.

- Saved this pre-edit markdown as `publishing/humanizer/medical-claims-processing-outsourcing.before-paragraph-fix.md` (SHA256 782a8e0fa761d8cef5d454950a3511ec851f8a682e37bf57aee73949b5703f0d).
- Split all 36 dense paragraphs at sentence boundaries into 2-3 sentence paragraphs in both the reviewed markdown and `lib/december29-blog.ts`: for example "Health bills pass through many hands. A patient sees a doctor." now stands as its own paragraph, and the eight-sentence staff-time paragraph splits into three short paragraphs. Order, wording, citations and the illustrative-example label are unchanged.
- Added full viewport height to the shared editorial sidebar rule in `app/ledger.css` (`.editorial-detail .editorial-sidebar` height and max-height `calc(100vh - 108px)`), so the desktop rail spans from its sticky top to the viewport bottom and scrolls internally when contents exceed the screen.
- Re-ran the Humanizer audit on the final markdown: average sentence words 7.93 (limit <=12), estimated grade 3.38 (limit <=3.9), 0 sentences over 25 words, 0 dense paragraphs over 3 sentences in rendered-prose segments. All previously reviewed sections keep the same exact headings and factual content. Final SHA256 9e91119354111718c8f9622ae31ffd5fdae46958be6a336a7038ed5716c4c020.

## 2026-12-30 publication-date refresh

Prose, headings, FAQ answers, links and sources are unchanged. Only the frontmatter publication date fields moved from 2026-12-29 to 2026-12-30 for the 2026-12-30 rollover. Final markdown SHA256 updated from 9e91119354111718c8f9622ae31ffd5fdae46958be6a336a7038ed5716c4c020 to b4a52cdbd5463ff0de9249c14e159779a6bfddb056778023f6d4ac57e6e0a4c8.
