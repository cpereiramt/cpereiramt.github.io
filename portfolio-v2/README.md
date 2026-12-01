# Professional Portfolio V2
English-only professional showcase. Only Math Assistant and Hub da Web are featured. This isolated prototype preserves the existing root site and does not change production deployment.

## Local preview
Node.js 22 recommended. From this directory run:
- npm install
- npm run dev
- npm run build
- npm run typecheck

The asset preparation script reads the original root images/notebook.jpg and produces responsive WebP files. Next.js statically exports to out/. Serve that directory at the domain root for a production-like preview.

## Before release
Verify professional history and CV with the owner, image rights and crops, actual project architecture and screenshots, Lighthouse, accessibility, all legacy paths and CI/deployment. Commit a reviewed package-lock.json and use npm ci. Add a manual theme toggle and richer project case studies. Do not replace the existing root Pages workflow or publish this prototype until approved. No study projects should be featured.
