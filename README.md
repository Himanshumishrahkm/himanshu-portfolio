# Himanshu Mishra — Portfolio

A static-first personal portfolio for Himanshu Mishra, a third-year B.Tech Information Technology student interested in software development, backend engineering, and full-stack applications.

## Stack

- Next.js App Router and TypeScript
- Tailwind CSS (with a small set of custom CSS styles)
- Lucide React icons
- Next.js Metadata API, JSON-LD, sitemap, and robots metadata routes
- Static export for low-cost hosting

## Local development

Requires Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. Before deploying, set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS origin (no trailing slash), for example the Vercel URL assigned to the project. The default `https://example.invalid` is a reserved placeholder; the suggested `himanshumishrahkm.vercel.app` hostname has not been verified or claimed. Do not submit placeholder URLs to search engines.

```bash
npm run typecheck
npm run lint
npm run build
```

The production build exports the site to `out/`.

## Deploy

### Vercel free tier

1. Push this repository to GitHub.
2. Import the repository in Vercel and use the Next.js preset.
3. Add `NEXT_PUBLIC_SITE_URL` with the HTTPS URL Vercel assigns (or a verified custom domain).
4. Deploy. The static export is generated from the build command.
5. Check `/sitemap.xml`, `/robots.txt`, page metadata, and project routes on the deployed origin.

### GitHub Pages

The project uses `output: "export"`; `npm run build` creates `out/`. Publish the contents of `out/` with GitHub Pages. Set `NEXT_PUBLIC_SITE_URL` to the final `https://<owner>.github.io` URL before building so canonical links and the sitemap point to the deployed site. For a repository subpath deployment, configure the Next.js `basePath` and `assetPrefix` to match that repository before building.

## SEO

- Shared defaults and route-specific titles/descriptions use the Next.js Metadata API.
- Canonicals are generated from `NEXT_PUBLIC_SITE_URL`; trailing slash handling is consistent.
- Open Graph and X/Twitter metadata use a generated 1200×630 social image.
- Person and WebSite JSON-LD are centralized in `src/lib/structured-data.ts`; page breadcrumbs use the same utility.
- `src/app/sitemap.ts` includes the public pages and project detail routes; `src/app/robots.ts` allows crawling and advertises the sitemap.
- Semantic landmarks, descriptive internal links, a single page H1, responsive layouts, and reduced-motion handling are included.

These technical foundations support discoverability; they do not guarantee ranking or indexing. After publishing, verify the property in Google Search Console and submit the deployed `/sitemap.xml`.

## Updating personal information

Edit `src/config/site.ts` to update your public name, headline, email, education/status, base URL source, and social profile URLs. The social profiles in that file are rendered throughout the site; do not add unverified accounts. The homepage portrait is `src/profileImage/profile.jpeg` and uses descriptive alt text.

## Adding projects

Add a record to `src/data/projects.ts` with a unique `slug`, name, truthful description, and technology list. Optional `github` and `demo` fields are rendered only when URLs are supplied. The project detail routes are generated from this data.

## Adding blog posts

The blog currently shows an empty state and suggested topics; no articles are presented as published. Add a route under `src/app/blog/` (or introduce an MDX content source) when an article is ready, then add its metadata, breadcrumb, and sitemap entry.

## Accuracy notes

No jobs, internships, awards, credentials, deployments, repository URLs, or testimonials are claimed. Project descriptions reflect the supplied brief. Confirm repository/demo links and the final deployment hostname before adding them or submitting the site to search engines.
