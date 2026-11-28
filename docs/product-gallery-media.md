# Product gallery media and release gate

Existing approved layout and six case studies are preserved. This is a feature-branch preview, not a production release. No generated interface images.

- Content Studio and CampusHire: original workspace and QA dashboard images, account/candidate details redacted; reviewed WebP artifacts from run 46115494104, verified by Git blob hash in run 46115820834.
- Praja Parugu: original entry screen plus two reviewed actual gameplay frames from the same runs.
- Vasool Babu Birthday: existing original entry screen; gameplay screens coming soon, supplied by owner. No further automated capture.
- Maata: neutral screens coming soon placeholder; owner to supply images.
- Content Tracker: original case-study cover from public/social/content-tracker.png, converted to WebP without changing its composition. No live login or capture.
- Other product images retain their existing provenance and captions. Public entry screens are not represented as authenticated workspaces.

Permanent read-only gallery-browser-qa checks the production build, SEO, responsive layouts, image dimensions/formats, lazy loading, keyboard access, filters, six case-study links and homepage carousel. Owner approval is required before any production merge.

Temporary media-transfer workflow and capture scripts removed. No automatic product capture remains in the permanent gallery QA workflow. No package or lockfile changes.
