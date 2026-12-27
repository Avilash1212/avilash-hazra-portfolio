# Avilash Hazra: portfolio

A static portfolio of AI products, product teardowns and AI evaluations. Built with Next.js, TypeScript, Tailwind CSS and Framer Motion. There is no database and no paid API.

## Run it locally

You need Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run build` | Checks the content, then builds the site |
| `npm start` | Serves the built site |
| `npm run typecheck` | Checks types |
| `npm run check:content` | Checks fields, images and internal links |
| `npm run check:links` | Requests every external link |

## Add or edit content

Each item is one Markdown file. The file name becomes the URL, and pages, cards and the sitemap update on the next build.

| To add | Create a file in | Images go in |
|---|---|---|
| A product | `content/projects` | `public/images/projects` |
| A teardown | `content/teardowns` | `public/images/teardowns` |
| An evaluation | `content/evaluations` | |

Copy an existing file and change the fields at the top.

- `order` sets the position, and `featured: true` puts the item on the homepage.
- Images must be PNG files.
- For a product, set `demo` or `github` to `null` if there is no public link. The button is then hidden.
- For an evaluation, `status` must be `Completed`, `Ongoing`, `Proposed` or `Learning exercise`.

Profile text, navigation, skills and links are in `src/lib/site.ts`. To update the résumé, replace `public/resume/Avilash-Hazra-Resume.pdf`.

## Settings

Both are optional. See `.env.example`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shows an email address in the contact section |
| `NEXT_PUBLIC_SITE_URL` | The public address, once there is a custom domain |

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository. The default settings work.
3. Add `NEXT_PUBLIC_CONTACT_EMAIL` under **Environment Variables** if you want an email address on the site.
4. Deploy. Later pushes to `main` deploy automatically.

For a custom domain, add it under **Settings > Domains**, set `NEXT_PUBLIC_SITE_URL` to it, and redeploy.

## Note on versions

Tailwind CSS is pinned to 4.1.18. Version 4.3.5 installs a dependency that fails to build on Node 20.18.
