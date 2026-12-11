# Duvishka Kumburage · personal website

A portfolio and article site built with [Astro](https://astro.build), hosted free on GitHub Pages, with a browser-based admin portal ([Sveltia CMS](https://github.com/sveltia/sveltia-cms)) for writing articles.

---

## 1. Put in your GitHub username (2 files)

Replace `YOUR-GITHUB-USERNAME` with your GitHub username in:

- `astro.config.mjs` (once)
- `public/admin/config.yml` (in `repo`, `site_url` and `display_url`)

## 2. Create the repository and push

1. On GitHub, create a **new public repository** named exactly `YOUR-USERNAME.github.io`. Don't add a README.
2. In a terminal, inside this project folder:

   ```bash
   git init
   git add .
   git commit -m "First version of my site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-USERNAME.github.io.git
   git push -u origin main
   ```

   (Use the terminal rather than GitHub's web upload, which skips the hidden `.github` folder that holds the deploy workflow.)

## 3. Turn on GitHub Pages

In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Open the **Actions** tab and wait for the green check (about 1–2 minutes). Your site is now live at `https://YOUR-USERNAME.github.io`.

## 4. Log in to the admin portal

1. On GitHub, go to **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - Repository access: **Only select repositories** → your `.github.io` repo
   - Permissions → Repository permissions → **Contents: Read and write**
   - Set an expiry (e.g. 1 year) and copy the token. Keep it private, like a password.
2. Open `https://YOUR-USERNAME.github.io/admin/` and choose **Sign in with Token**, then paste it.

Anyone can see the `/admin` page, but only someone with write access to your repo can log in or change anything. Turn on two-factor authentication on your GitHub account.

## 5. Writing an article

**Admin → Articles → New Article.** Fill in the title, summary, date, category and tags, add a cover image, and write the body. Drag images straight into the editor. Click **Save** and the article goes live about a minute later.

- **Feature on homepage** puts it in the "Featured writing" list.
- **Draft** keeps it saved but hidden from the site.
- Equations: write LaTeX between `$...$` (inline) or `$$...$$` (own line).

## 6. First things to update

- **Site settings → Profile:** photo, bio, interests, email, CV PDF, Google Scholar/ORCID/LinkedIn links.
- **Publications:** add your papers and talks, then delete the two "Example" entries.
- **Research projects:** replace the two placeholder projects.
- **Articles:** delete the five sample articles once you have your own.

## Working on the site locally (optional)

Needs [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev        # preview at http://localhost:4321
```

Articles are plain Markdown files in `src/content/articles/`, so you can also write them in any editor and push.

## Where things live

| What | Where |
|---|---|
| Articles | `src/content/articles/*.md` |
| Research projects | `src/content/projects/*.md` |
| Publications | `src/content/publications/*.yml` |
| Profile & links | `src/data/profile.json` |
| Uploaded images/files | `public/images/uploads/` |
| Colors & fonts | `src/styles/global.css` (`--accent` is the green) |
| Page layouts | `src/pages/` and `src/components/` |
| Admin portal setup | `public/admin/config.yml` |
| Auto-deploy | `.github/workflows/deploy.yml` |

## Custom domain (later)

Buy a domain, then add it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions. Update `site` in `astro.config.mjs` and `site_url` in `public/admin/config.yml` to the new address.
