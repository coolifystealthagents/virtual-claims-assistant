# Humanizer audit: medical-claims-processing-outsourcing

Policy: plain-language-humanizer-2026-12-08. Skill commit: a32f24407364c74c812b43c15926d638bee1e072.
Article source reviewed: publishing/humanizer/medical-claims-processing-outsourcing.md (complete file, frontmatter ignored as metadata).
Before copy: publishing/humanizer/medical-claims-processing-outsourcing.before.md.

## Pass 1: humanize
- Read the whole draft section by section: Medical Claims Processing Outsourcing; Overview of medical claims processing outsourcing; Benefits specific to medical claims; Technological tools used to accelerate processing; Choosing the right outsourcing partner; Impact on healthcare providers and insurers; Common questions; Why outsource medical claims processing?; What technologies support outsourced medical claims?; References.
- Tells marked: several paragraphs ran to 4 or 5 sentences and stacked two ideas at once; some sentences used formal wording ("tie back to", "comes down to", "practical benefit") that a grade 3 reader would not need; a few procedure lists read like formal boilerplate.
- Rewrites applied: split each long paragraph at its natural idea boundary into 2 or 3 short sentences; replaced formal wording with plain verbs; kept every fact, source, link target and the two required FAQ answers word for word. The plan sentence keeps the word "leverage" only because the sheet's required FAQ answer uses it verbatim.

## Pass 2: audit
- Checked staged openers and negative contrasts: removed the "It does not come from one product" fragment pair by turning it into a plain statement about one product. No "not X but Y", no "the real question", no closing one-line verdicts.
- Checked triads and dashes: no em dashes, en dashes or double hyphen dashes in the article body. Lists name real items from the CMS transactions page rather than decorative threes.
- Checked headings: all five outline headings keep sentence case and match the sheet outline; FAQ headings are questions.
- Checked emphasis and links: no decorative bold in body or FAQ; the FAQ answers stay plain sentences because the committed article template renders FAQ text as plain text. The contact-us address stays a literal URL in the handoff paragraph, and the registered contact page link is set through internalService.
- Checked numbers and claims: no measured statistics were invented. The 90-day trial and five-clinician practice sit inside a paragraph explicitly labelled as an illustrative example, not a measured result. The five Original Medicare appeal levels and the 45 CFR 164.504(e) business associate contract requirement match the CMS and eCFR sources.

## Pass 3: final_fix
- Re-read the whole final article. Split three remaining 4-sentence paragraphs (partner security, partner training, partner pilot) at sentence boundaries so every body paragraph has 2 or 3 sentences.
- Reworked the security paragraph so it states the contract requirement without claiming more than 45 CFR 164.504(e) says.
- Confirmed the final markdown copy, the site article record in lib/december29-blog.ts, and the working draft carry the same body text.
- Result: every section reviewed, no unreviewed sections, plain language review passed, facts preserved.
