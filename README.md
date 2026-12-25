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

**Letters you receive.** When someone sends you a letter from this site, open it and click **📥 Keep in my letters**. It's saved under **My letters → Received** and, if your GitHub archive is connected in that browser, as `received/<year>/from-<name>_<id>.json`. From the Received tab you can reopen it, save a keepsake file, or **Write back**.

**Letters you got some other way** (WeChat, email, on paper): at the top of the form, choose **📥 Save a letter I received**, paste the text, and fill in **From (who wrote it)**. Then click **📥 Save to my received letters**. It's saved under **Received**, and to `received/` in the archive, in the same envelope format.

**Other options:**
- **Download backup / Import backup** saves all your letters to one `.json` file, or loads them back.
- **Save keepsake file** saves one `.html` file that opens the letter offline, with no website needed. Recipients get a **Save this letter** button too.

## Short links (optional, Cloudflare)

Under **Link style**, pick **🔗 Full link** (no server) or **✂️ Short link** (for example `https://newyearletter.<you>.workers.dev/k3F9xQ`).
A short link stores the letter on a small Cloudflare Worker (`shortlink/`) and redirects to the full link. It's free, and Cloudflare doesn't pause it.
If a short link can't be made, the page falls back to the full link.

One-time setup (run from `shortlink/`):

```sh
npx wrangler@3.99.0 login                          # opens the browser
npx wrangler@3.99.0 kv namespace create LETTERS    # put the printed id into wrangler.toml
npx wrangler@3.99.0 secret put WRITE_KEY           # any long random text; it's the key you'll paste into the site
npx wrangler@3.99.0 deploy                         # prints your https://….workers.dev address
```

On the site, choose **Short link** and enter that address and the key once (saved only in your browser).

## Publish with GitHub Pages

1. Push this repo to GitHub.
2. Open **Settings → Pages**, set **Source** to "Deploy from a branch", then choose `main` and `/ (root)`.
3. The site goes live at `https://<user>.github.io/newyearletter/`. Open it, write your letter, and click **Create shareable link**.

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```
