# Product gallery media and release gate

Feature-branch development preview. 12 of 14 products now have original source captures (including public entry screens, QA demo screens, and a local prototype); two still lack verified application captures. No invented UI or fabricated metrics. The owner must approve the visual preview before any production merge.

- AI Design Studio: Original application workspace screenshot
- Content Studio: Original news workspace capture
- Social Media Intelligence: Original analytics workspace · operational data redacted
- Content Tracker: Existing case-study cover — actual application capture pending.
- SplitMate: Original public sign-in screen (workspace capture pending)
- Clip Studio: Original product website (Windows app capture pending)
- Speak & Send: Original mobile web application screenshot
- Balaganesh Jewellers: Original Android customer-app catalogue · website capture pending
- CampusHire: Original QA demo dashboard · sample data
- Telugu Caption Studio: Original public welcome screen · workspace capture pending
- Maata: No verified media available — actual application capture pending.
- Digital Jathagam Studio: Original local prototype and sample report preview
- Vasool Babu Birthday: Original game entry screen (gameplay capture pending)
- Praja Parugu: Original 3D development-build entry screen · gameplay capture pending

## Provenance and restrictions
- AI Design Studio, Speak & Send, SplitMate, Clip Studio public site and Vasool Babu game entry: reviewed public browser captures from [run 46110200585](https://github.com/piaravinoth-dot/viswanathan-portfolio/actions/runs/46110200585).
- Telugu Caption Studio and Praja Parugu: original public welcome/development entry screens from [run 46110895622](https://github.com/piaravinoth-dot/viswanathan-portfolio/actions/runs/46110895622). No name submitted or account opened. The Vasool gameplay control timed out; its existing title-screen capture remains accurately labelled.
- CampusHire: original QA demo dashboard from its visual-review artifact, with sample names; no real candidate contact information visible. Balaganesh Jewellers: original Android emulator catalogue capture from the customer-app checks artifact; the private website remains uncaptured.
- Social Media Intelligence: original saved workspace screenshot with account identity, dates, and operational metrics opaquely redacted. Digital Jathagam Studio: original local prototype rendered offline, no personal details entered. Content Studio: original existing repository screenshot.
- Maata returned HTTP 401; no attempt was made to bypass access restrictions. Content Tracker retains its existing case-study cover until a safe original interface capture is available. The private app workspace, Windows app, private jewellery website, and active game scenes still need corresponding captures where the entry screen is currently used.
- All new WebP files have verified Git blob hashes and hash-suffixed filenames. Public source captures use unauthenticated browser contexts only. No private dashboard or credentials have been published.

## QA
Run the Product Gallery Preview QA workflow: build, SEO, browser and WCAG audit at 320/390/768/1440px, category filters, keyboard skip, image decoding and homepage carousel preservation. Keep PR #22 draft until capture gaps and owner approval are resolved.

## Latest media completion pass
- Maata and Content Tracker returned HTTP 401 and 403 respectively; use labelled neutral placeholders until authorized captures exist. No access bypass. Content Tracker's non-screenshot cover is no longer shown in the gallery.
- Added explicit intrinsic dimensions for current gallery media and optional gameplay figure support. Existing Content Studio JPEG and CampusHire sample-name screenshot are being converted/redacted for the gallery; source case studies remain untouched.
- Existing read-only preview QA workflow captures the original public games without registration or form submissions; candidate WebPs are uploaded for review before integration.
