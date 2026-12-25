# LexStudy AI

Mobile-first browser workspace for Indian law study across six semesters.

## Features
- English, Tamil and Tanglish question routing.
- Document-grounded chat, local model integration and official legal research links.
- PDF/text import, handwritten-style topic notebooks and PDF/image export.
- Conversation history, study planner and flashcards stored on the user's device.
- Progressive Web App installation on supported browsers.

## Run locally
Requires Python 3 to serve the app; Node.js is used for tests.
```sh
python -m http.server 8000
```
Open http://localhost:8000 in a compatible browser. The public source distribution contains no personal information, uploaded course files, private hosting configuration or preloaded full-text legal database. Import your own authorized PDF/text material in Law library. Authentication and access control are deployment-specific and are not included in this static source package. Do not expose a private deployment without suitable server-side authentication.

WebGPU is required for local model inference. Model files are downloaded to the browser when selected; translation and speech features depend on device/browser support. Verify answers with original statutes and current official sources. This is a study tool, not legal advice.

## Tests
```sh
for test in auto-language.cjs chat-recovery.cjs pwa.cjs reference-links.cjs tamil-research.cjs; do node "$test"; done
```

## Dependencies
Uses WebLLM (MLC AI), PDF.js, html2canvas and browser APIs. Web fonts are requested from Google Fonts. Third-party libraries and models remain subject to their own licenses.
