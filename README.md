# sarahgholliday.com

Plain HTML, CSS and a little JavaScript. No build step, no framework, no monthly fee.

| File | What it is |
|---|---|
| `index.html` | Page layout: headline, highlight tiles, about, experience, contact |
| `content.js` | **Your projects and the theme descriptions.** The work grid, the index list and the project panel are all built from this file |
| `app.js` | Filters, hover previews, side panel. No need to edit |
| `styles.css` | Fonts, colors and layout. The colors are set at the top |
| `favicon.svg` | Browser tab icon |
| `CNAME` | Tells GitHub Pages to serve the site at www.sarahgholliday.com |
| `versions/` | Earlier designs, kept for comparison only. **Don't upload this folder** |

The site shows a sample of your work. Each project opens a preview panel with a "Request this case study" button, which starts an email to you with the project name in the subject line. No case studies are published.

## Before you publish: fill in the Yahoo parts

Anything still to replace is **highlighted in yellow** on the page.

1. **`content.js`:** in `THEMES.yahoo`, write the headline and intro. In the three Yahoo entries in `PROJECTS`, set `title`, `year`, `img` (for example `"images/yahoo/project-1.png"`) and `alt` (a short description of the image). Then delete `todo: true` from each one you finish.
2. **`index.html`:** search for `TODO(Sarah)`. Your Yahoo title appears in the "Now" tile and in the experience list. Delete `todo` from each `class="…"` once it's filled in.
3. Optional: add your LinkedIn in the contact section.

To add a project, copy one `{ id: … }` line in `content.js`, give it a new `id`, and set `theme` to `yahoo`, `vision`, `zero` or `lead`. To change the large featured project at the top, edit the `t-feature` tile in `index.html`.

## Tailored page: Babylist (`babylist/`)

A private version of the site for the Babylist *Director, Product Design – eCommerce* application, at `sarahgholliday.com/babylist/`.

- It is **hidden from search engines** (`noindex`) and isn't linked from the main site. Only people you send the link to will see it.
- It shares `styles.css`, `app.js` and `favicon.svg` with the main site, so edit those in one place.
- Styled like the original sarahgholliday.com: white, very large Inter Tight claims, small serif labels. Each section is a big claim in your voice for one of Babylist's top needs, followed by the work that proves it. It has its own `page.css` and `page.js`.
- Content lives in `babylist/content.js`: `SECTIONS` (the claims and which projects sit under each) and `PROJECTS`. Projects not used in a section appear under More work. Projects without an image show a short word, since the Yahoo work is confidential.
- `babylist/notes.md` holds the private notes from going through the listing. **Don't upload it.**
- Each project has a summary (problem, my role, outcome, ask me about) that shows in the side panel. Fields listed in `todo: [...]` are highlighted yellow; remove a field from that list once you've confirmed it.
- **Before sending:** fill in or delete every yellow highlight. In particular: outcomes and dates for each project, and the Why Babylist line.

To make a page for another job, copy the `babylist/` folder, rename it, and rewrite its `content.js` and `index.html`.

## Preview on your computer

```bash
python3 -m http.server 4173
```
Then open http://localhost:4173.

## Put it on GitHub Pages

1. Create a GitHub account if you don't have one, then make a **new public repository** (for example `portfolio`).
2. Upload these files: on the repo page choose **Add file → Upload files**, drag them all in, then **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**, then **Save**.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/portfolio/`. Check it there first.

## Move your domain from Squarespace

Do this once the github.io address looks right. The domain's DNS settings are wherever you bought it. If you bought it through Squarespace, they're under **Domains → sarahgholliday.com → DNS**.

1. Delete Squarespace's existing **A** records for `@` and its **CNAME** for `www`.
2. Add these records:

   | Type | Host | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | CNAME | www | YOUR-USERNAME.github.io |

3. In GitHub, go to **Settings → Pages → Custom domain**, enter `www.sarahgholliday.com` and save. Once the DNS check passes, tick **Enforce HTTPS**. DNS changes can take up to a day.
4. Keep your domain registration. If it's registered with Squarespace, renew or transfer it, because cancelling the Squarespace *website* plan is separate from the *domain*. Cancel the website plan only after the new site is live at your domain.

## Images

The Hinge Health, Lyft and OpenTable images, and the company logos, still load from Squarespace's servers. **Copy them into an `images/` folder before you cancel Squarespace**, or they'll break when the plan ends. Then update the `img` paths in `content.js` and the featured tile in `index.html`.
