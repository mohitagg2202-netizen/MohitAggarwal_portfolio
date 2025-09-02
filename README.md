
# Mohit — Finance Portfolio (Static, Deploy-in-10-min)

This is a no-DB, no-build static site you can drag onto **Netlify**, **Vercel (Static)**, or **GitHub Pages** and go live fast. It already includes a Tesla post placeholder so you can ship tonight.

## TL;DR Ship Plan

1) Drop your Tesla files into `files/`:
   - `files/tesla_deck.pptx`
   - `files/tesla_model.xlsx`
   - `files/tesla_onepager.pdf`

2) Edit **content/posts.json** → update the Tesla card (title, rating, target, summary, body_html, tags, etc.).

3) (Optional but recommended) Upload your PPTX/XLSX to a public URL (e.g., Netlify file, Google Drive direct link) and paste that URL into `embeds.url` using:
   - Office Web Viewer for PPTX/XLSX:
     `https://view.officeapps.live.com/op/embed.aspx?src=YOUR_PUBLIC_FILE_URL`
   - Google Sheets viewer:
     `https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/preview`

4) Deploy:
   - **Netlify**: Drag the whole folder into Netlify Drop (no config needed).
   - **Vercel**: New Project → "Other" → Upload → set Output to default (static).
   - **GitHub Pages**: Push to a repo → Pages → set branch to `main` and `/root`.

Your site will be live with a clean grid, search, sorting, modal detail view, downloads, and live embeds.

## Structure

```
mohit-portfolio/
  index.html             # Home + modal detail (hash router)
  assets/
    styles.css           # Minimal sleek styling (dark, finance vibe)
    app.js               # Loads content/posts.json and renders UI
    placeholder.svg      # Cover image placeholder
  content/
    posts.json           # Your content source of truth
  files/                 # Put PPTX/XLSX/PDFs here for downloads
    .gitkeep
  README.md
```

## Content Model (`content/posts.json`)

Each post supports:
- `id` (unique string) — used in the URL hash to open modal
- `vertical` — one of: Sell-Side, Buy-Side, Real Estate, Consulting
- `ticker` (optional) — e.g., TSLA
- `title`, `date`, `summary`, `tags` (array)
- `cover_image` — relative path or full URL
- `files` — array of `{label, path}` for downloads
- `embeds` — array of `{label, url}` for iframes (PPTX/XLSX viewers, etc.)
- `body_html` — rich HTML for thesis, valuation, risks

## Embedding PPTX/XLSX (Live Viewer)

Once deployed and your file has a public URL, build the viewer link like:
```
https://view.officeapps.live.com/op/embed.aspx?src=FULLY_QUALIFIED_URL_TO_YOUR_FILE
```
> Example after Netlify deploy:
> If your deck lives at `https://your-site.netlify.app/files/tesla_deck.pptx`,
> set `embeds[0].url` to:
> `https://view.officeapps.live.com/op/embed.aspx?src=https%3A%2F%2Fyour-site.netlify.app%2Ffiles%2Ftesla_deck.pptx`

Use `encodeURIComponent` in case you build it manually.

## Adding More Verticals/Posts

- Add any number of posts to `posts[]` with the same schema.
- To add a new vertical, add it to `verticals[]` and use it in posts.

## Styling/Branding

- Colors and spacing tuned for a modern finance look.
- Tweak `assets/styles.css` for branding or add your logo to `.brand-logo`.

## Roadmap (Post-Launch Upgrades)

- **Phase 2 (light backend)**: Hook to a headless CMS (Sanity, Supabase) so you can add posts from a form.
- **Auth**: Private drafts behind a passcode.
- **Charts**: Embed charts/PDF previews directly inside posts.

---

If you need me to adapt this to **Next.js** or add a CMS, we can refactor after you ship Tesla tonight.
