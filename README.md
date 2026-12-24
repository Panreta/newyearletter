# New Year Letter

Write a New Year letter, generate a link, and send it to anyone. When they open the link, they see an envelope, tap it, and the letter opens with fireworks.

## How it works

- `index.html` is the whole site. It has no backend and no database.
- The letter is compressed and stored in the link itself, after the `#`. Browsers never send that part of a URL to a server, so the letter isn't stored or logged anywhere.
- Anyone who has the link can read the letter.

## Keeping your letters

**GitHub archive (recommended).** Under *My sent letters*, click **Connect GitHub archive** and follow the three steps there to create a token. After that:
- Each letter you create a link for is saved as a file in your **private** archive repo, for example `letters/2027/to-Grandma_ab12cd34ef.json`. The file has the readable text and the link.
- Open the site on any computer, connect, and all your letters show up.
- Every save is a git commit, so nothing is ever lost. It's free and never paused.
- The token is saved only in that browser, and it can only access the one repo you picked. The page won't connect to a public repo.

**Other options:**
- **Download backup / Import backup** saves all your letters to one `.json` file, or loads them back.
- **Save keepsake file** saves one `.html` file that opens the letter offline, with no website needed. Recipients get a **Save this letter** button too.

## Publish with GitHub Pages

1. Push this repo to GitHub.
2. Open **Settings → Pages**, set **Source** to "Deploy from a branch", then choose `main` and `/ (root)`.
3. The site goes live at `https://<user>.github.io/newyearletter/`. Open it, write your letter, and click **Create shareable link**.

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```
