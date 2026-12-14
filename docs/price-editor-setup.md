# Switching on one-click price publishing

Do this once. After that, prices are changed entirely from
`/price-editor.html` — no GitHub, no files.

## 1. Make a GitHub token

1. Go to https://github.com/settings/personal-access-tokens/new
2. **Token name**: `true-artis price editor`
3. **Expiration**: 1 year (diarise renewing it)
4. **Repository access** → *Only select repositories* → pick
   `international-patients-website`
5. **Permissions** → *Repository permissions* → **Contents** → **Read and write**
   (leave everything else alone)
6. Generate, then copy the token. GitHub shows it once.

Only the repository owner (pranavagrawal-debug) can make this token.

## 2. Add two settings in Vercel

Vercel → the project → **Settings** → **Environment Variables**.
Add both, for Production:

| Name | Value |
|---|---|
| `GITHUB_TOKEN` | the token from step 1 |
| `PRICE_EDITOR_PASSWORD` | any password you choose |

Then **Deployments** → the latest one → **Redeploy**. Environment
variables only take effect on a new deployment.

## 3. Use it

Open `/price-editor.html`, change prices, press **Publish to the live
site**, enter the password. The site updates in about a minute.

## Notes

- Anyone with the page URL *and* the password can change prices. Share
  the password narrowly; change it by editing the variable in Vercel.
- Every publish is an ordinary commit on `main`, so the history is in
  GitHub and any change can be undone there.
- The endpoint refuses anything that does not look like the price file,
  so a half-saved file cannot reach the live site.
- If publishing is ever unavailable, **Copy file** and **Download** still
  work the old way.
