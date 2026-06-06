# ePrivacy, Cookies, And Tracking

This reference covers engineering prompts for cookies and terminal-equipment access. Member-state implementation and regulator guidance can differ; verify official local guidance for final decisions.

## Official Anchors

- Consolidated ePrivacy Directive 2002/58/EC as amended: https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A02002L0058-20091219
- EDPB consent guidance: https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-052020-consent-under-regulation-2016679_en

Use the consolidated amended directive for cookie and terminal-equipment analysis. Article 5(3) is the MVP anchor for storing information on, or gaining access to information already stored in, a user's terminal equipment, subject to member-state implementation and local regulator guidance.

## What To Flag

Review any code that stores or reads from user devices:

- cookies, local storage, session storage, IndexedDB, cache APIs
- tracking pixels, tags, analytics SDKs, heatmaps, replay tools
- ad tech, attribution, A/B testing, personalization, cross-site identifiers
- device fingerprinting, IP enrichment, geolocation, user-agent profiling

## Engineering Questions

- Is the storage/access strictly necessary for a user-requested service, or does it require consent review?
- Is consent collected before non-essential tracking starts?
- Can users refuse or withdraw without losing unrelated service functionality?
- Does the UI avoid pre-ticked boxes, bundled consent, dark patterns, or vague categories?
- Is consent state versioned, timestamped, and scoped to purposes/vendors?
- Are scripts blocked until the correct consent state exists?
- Are SDKs, pixels, server-side tags, local storage, and similar terminal-equipment access paths covered by the same consent gate?
- Is server-side tracking still happening when client-side tracking is disabled?
- Are consent records retained only as needed to prove consent and support withdrawal?

## Implementation Patterns

- Default to no non-essential tracking until consent state is known.
- Keep consent categories purpose-based and vendor-aware.
- Make consent withdrawal as easy as giving consent.
- Gate third-party script loading through a single consent-aware loader.
- Avoid mixing authentication/session cookies with analytics or advertising identifiers.
- Do not treat "cookie-free" tracking as automatically outside ePrivacy or GDPR review.

## Output Language

Use: "This tracking path requires ePrivacy/GDPR consent review and likely must be blocked until valid consent unless it is strictly necessary."

Do not use: "This cookie banner is compliant."
