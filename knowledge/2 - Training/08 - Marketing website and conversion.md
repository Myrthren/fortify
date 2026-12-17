# Marketing website and conversion

Public pages need the same level of craft as the dashboard, with an appropriately different density. The page must explain what a visitor can achieve and give a reliable path to value.

## Public page composition

1. Location/navigation: logo, clear product/pricing/help/account paths, single primary trial/start action. Mobile menu is semantic, usable and dismissible.
2. Hero: one specific statement of the verified outcome; concise support text naming the audience/job; main CTA and optional demonstration; genuine product image or original conceptual asset explaining the workflow. Do not make the visitor decode poetic terms like intelligent synergies. Show hierarchy quickly; no excessive hero content, redundant badges or empty abstract graphic.
3. Proof of workflow: three steps corresponding to actual Fortify capabilities (context -> find/draft -> save/track, for example). Show a small number of authentic product artifacts; demonstrate actual inputs, sources/results and actions. Mark illustrative fixture values. Do not add unauthenticated customer logos, testimonials, ratings, counters or revenue promises.
4. Feature explanation: evidence of what tools do, who can use them, limits, and why they matter. Avoid exaggerated superlatives and feature list overload. Use typography, aligned ruled rows and thoughtful media rather than cards for every sentence.
5. Pricing: expected period/currency, current tier features and allowance, upgrade/management conditions, FAQs, real checkout links and clear terms. Confirm current plan data against server and provider mappings. Do not imply a trial, refund, availability or savings without verification.
6. Footer: real support, privacy, terms, trust and navigation. Relevant links must actually work.

Design tone: near-black/white or bright light version with silver and neutral depth. Use original brand assets, purposeful imagery and small well-crafted interactions. Product previews can have cinematic lighting in marketing, but when compared with a working app they must reflect real features and usability. Keep asset sizes and display proportions optimized.

## Copy and content

Write a product promise tied to job and outcome; support with concrete capability, not impossible guarantee. Example proposed copy: "Find your next prospect. Turn research into outreach you can track." This is illustrative copy, not approved positioning. Explain what will happen after clicking. Clear nouns and verbs beat marketing jargon. Avoid claiming revenue, guaranteed leads, autonomous business management, or fully live integrations without evidence. Keep internal technical details out of product copy unless needed to make an informed decision. Make labels consistent from marketing to app, not different names for the same tool.

## Conversion loop

Visitor -> intent CTA -> sign in -> task context (only necessary input) -> valid result -> saved work -> next useful action -> paid tier when it unlocks wanted value. Show existing user's sign-in separately when needed. Discord sign-in is currently part of the repo; alternative sign-in should be assessed for identity matching, migration and account recovery, not merely a new visual button. A customer should not be forced into unrelated communities to see value if the product architecture and approved policy allow alternatives.

Make friction visible: authorization failures have a direct recovery, signup should return to intended route, checkout redirect says pending until verified, cancel leaves understandable state. User input survives retry where possible. Test signed out, free, paid, disconnected, pending payment and duplicate callback. Track actual steps through server-confirmed entitlement, not just button clicks. Include accessible-form errors and mobile keyboard behavior.

## Metadata and search

Use server-rendered meaningful content for public pages; unique descriptive title/meta and canonical where applicable. Provide legitimate Open Graph preview and favicon using approved assets. Use heading structure, descriptive links, alt, sitemap and robots rules; do not index private dashboard/user content or expose sensitive URLs. Check status codes (404 real 404, redirects deliberate), crawlable navigation and route metadata. Avoid duplicate thin tool pages or keyword stuffing. Structured data only if factual and supported; never fabricate review markup. Image optimization: provide dimensions/aspect, responsive sizes and modern compressed formats, keep initial hero fast. Public pages should remain intelligible with disabled decorative JS. Validate in Search Console when access is available, and use lab/field evidence. [Google Search Central developer guide](https://developers.google.com/search/docs/fundamentals/get-started-developers), [SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).

## Checkout and trust review

- Checkout button targets the actual plan and vendor; pending payment is not successful. No secret in browser.
- Confirm fees, billing period, cancellation/currency and plan limits accurate; keep user in control.
- Test account association after payment and entitlement reconciliation; do not use client URL parameters as trusted entitlement.
- Support escalation for failures includes request reference but no sensitive payload.
- Marketing claims remain consistent through onboarding and dashboard. Track conversion guardrail (refunds, support, errors).
- Consent/privacy settings are functional and readable; no unnecessary trackers or dark patterns. Verify region-specific privacy and consumer requirements with appropriate current sources before implementing consequential changes.

## Landing page quality review

Review first viewport at desktop laptop and mobile. Does a visitor understand product/job in five seconds? Is CTA apparent? Is it obvious what is real? Can keyboard user navigate, open details and sign in? Are actions, links, images and responsive menu functional? Can visitor compare actual plans and know what comes next? Is the visual hierarchy purposeful, with a single focal area? Is text legible over all gradients? Is preview faithful to current code? Measure LCP/INP/CLS and image payload. Capture screenshots before and after and record any unverified provider behavior.

Sources: [Foundable homepage](https://foundable.com/), [Intercom signup evolution](https://www.intercom.com/blog/yesterdays-signup-wont-work-today/), [Shopify checkout optimization](https://www.shopify.com/blog/checkout-process-optimization), [Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [Web Vitals](https://web.dev/articles/vitals), [GOV.UK service simplicity](https://www.gov.uk/service-manual/service-standard/point-4-make-the-service-simple-to-use).
