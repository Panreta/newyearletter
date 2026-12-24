# New Year Letter

Write a New Year letter, generate a link, and send it to anyone. When they open the link, they see an envelope, tap it, and the letter opens with fireworks.

## How it works

- `index.html` is the whole site. It has no backend and no database.
- The letter is compressed and stored in the link itself, after the `#`. Browsers never send that part of a URL to a server, so the letter isn't stored or logged anywhere.
- Anyone who has the link can read the letter.

## Keeping your letters

- **My sent letters**: each letter you create a link for is listed under the composer. From the list you can reopen it, copy its link, or start a new letter from a copy. The list is saved in your browser, so click **Download backup** now and then to keep a `.json` copy. You can load it into any browser with **Import backup**.
- **Keepsake file**: **Save keepsake file** downloads one `.html` file with the letter inside it. It opens offline by double-clicking, with no website needed. Recipients can save their own copy with **Save this letter**.
- To keep letters for good, put keepsakes and backups in a **separate private** repo, for example `new-year-letters-archive`. Don't put them in this repo: it's public, and GitHub Pages would publish them.

## Publish with GitHub Pages

1. Push this repo to GitHub.
2. Open **Settings → Pages**, set **Source** to "Deploy from a branch", then choose `main` and `/ (root)`.
3. The site goes live at `https://<user>.github.io/newyearletter/`. Open it, write your letter, and click **Create shareable link**.

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```
