# Malipara Gangarampur Joutho Sanatani Sangha — Website

Pure HTML + CSS + JavaScript. No build, no npm, no server. Works by opening `index.html`, and works on GitHub Pages.

## Folder guide
- `index.html` — home page; `pages/` — all other pages
- `css/` — design (colors are at the top of `css/style.css`)
- `js/` — page behaviour (you rarely need to edit these)
- `data/` — **all editable content** (members, committee, village, festivals, gallery, archive)
- `assets/images/` — photos; `icons/favicon.svg` — site icon

## Publish on GitHub Pages
1. Download the ZIP and extract it.
2. On github.com click **New repository**, give it a name (e.g. `sangha-website`), keep it Public, click **Create**.
3. Click **uploading an existing file**, drag ALL extracted files and folders (including `.nojekyll`) in, then **Commit changes**.
4. Open **Settings → Pages**. Under *Branch* choose `main` and folder `/ (root)`, then **Save**.
5. After 1–2 minutes the site is live at `https://USERNAME.github.io/REPOSITORY-NAME/`.

## Update the website later
Open a file on GitHub, click the pencil (Edit) icon, change it, click **Commit changes**. The site updates in a minute.

## Common edits
- **Add a new member:** open `data/members.js`, copy one line `{ name: "...", ... },`, paste below it, change the name. For a photo, upload it to `assets/images/members/` and write `photo: "assets/images/members/file-name.jpg"`.
- **Add festival photos:** upload the image to e.g. `assets/images/durga-puja/`, then in `data/gallery.js` copy a line and change `src`, `caption`, `festival` (`durga-puja`, `harinam-kirtan`, `charak-puja` or `village`) and `year`.
- **Add a new archive year:** in `data/archive.js` add the year (e.g. `"২০২৭"`) to the `archiveYears` list (newest first), then add entries with `year: "২০২৭"`. Add matching photos in `data/gallery.js`.
- **Edit festival date / place / memories:** `data/festivals.js`.
- **Edit village history:** `data/village.js` (replace each sample text).
- **Update committee:** `data/committee.js`.
- **Contact details:** edit the list in `pages/contact.html`.
- **Developer credit:** in the `<footer>` of each page, class `developer-credit`.

All sample/demonstration texts are marked "(নমুনা)". Replace them with real information. Do not rename folders; all paths are relative, so the site works under a repository subpath.
