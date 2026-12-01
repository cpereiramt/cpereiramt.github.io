# Clayton Pereira — Professional Portfolio

English-only professional showcase featuring Math Assistant and Hub da Web. Built with Next.js, TypeScript, Tailwind CSS and static export.

## Local development

Use Node.js 22 or a supported newer LTS release.

```sh
npm install
npm run dev
npm run build
npm run typecheck
```

The asset preparation script converts assets/notebook.jpg to responsive WebP variants in public/images. The original photograph is retained as a build asset, not published directly. Production output is out/ and must be served at the domain root.

## Deployment

The Pages workflow builds and validates pull requests without deploying. Pushes to master or manual runs from master can deploy the static export through GitHub Pages, after the repository Pages source is set to GitHub Actions. The production environment should be protected as appropriate. No changes to production are intended until the draft PR is approved and merged. The initial workflow uses npm install until a reviewed package-lock.json is committed; it then uses npm ci.

## Version history and rollback

The original HTML portfolio is preserved in archive/legacy-html-v1 at commit ee9703ba9959500d911c2510f4c511d2b7e5ee79. Create the annotated v1.0.0 tag and Legacy HTML Portfolio release before publication. Create v2.0.0 only after validation and release. Tags preserve Git history, not live URLs. Inventory legacy routes and verify deployment configuration and rollback procedure before merging. A legacy restore must also restore the original Pages publishing configuration.

## Release checklist

Verify employment history and CV, original image rights and crop, project case studies and screenshots, dependency lockfile, build and typecheck, accessibility, Lighthouse, links and legacy paths. Add a manual theme toggle. Keep the public showcase limited to Math Assistant and Hub da Web. No study projects.
