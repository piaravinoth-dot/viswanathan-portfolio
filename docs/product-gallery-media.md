# Product gallery media and release gate

This branch is a design/development preview. Only Content Studio has an existing actual interface capture in the portfolio repository. All other screenshot/gameplay captures need to be collected, checked for private information and replaced before final visual approval. Existing illustrations, original product assets and existing case-study covers are labelled as such; they are not passed off as screenshots.

- AI Design Studio: Existing workspace illustration — interface/gameplay capture pending.
- Content Studio: Original news workspace capture
- Social Media Intelligence: Existing case-study cover — interface/gameplay capture pending.
- Content Tracker: Existing case-study cover — interface/gameplay capture pending.
- SplitMate: Existing case-study cover — interface/gameplay capture pending.
- Clip Studio: Existing case-study cover — interface/gameplay capture pending.
- Speak & Send: No verified media available — interface/gameplay capture pending.
- Balaganesh Jewellers: Original showroom catalogue photograph — interface/gameplay capture pending.
- CampusHire: Original CampusHire app mark — interface/gameplay capture pending.
- Telugu Caption Studio: No verified media available — interface/gameplay capture pending.
- Maata: No verified media available — interface/gameplay capture pending.
- Digital Jathagam Studio: No verified media available — interface/gameplay capture pending.
- Vasool Babu Birthday: Original project landing-page video poster (not gameplay) — interface/gameplay capture pending.
- Praja Parugu: No verified media available — interface/gameplay capture pending.

The /products social share image temporarily reuses the existing portfolio social cover. A dedicated social image can be exported after visual approval. Run npm run build and existing QA, plus QA_URL=<preview> node scripts/qa-products.mjs. Do not publish until imagery and QA are approved.

## Capture and QA workflow

The branch-only Product Gallery Preview QA workflow runs a production build, exact prerender-route browser QA at 320/390/768/1440px, and WCAG checks. Its separate public-capture job collects candidate images from previously shared public product entry points in fresh browser contexts. No sign-in, form submission or access to private dashboards; all candidate images need inspection before inclusion in the portfolio. Neither job writes to a repository branch or deploys. Private/internal and local-only prototypes require a sanitized demo capture, not production customer or campaign data.
