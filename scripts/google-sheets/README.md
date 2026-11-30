# Quote form → Google Sheets

The site's quote form posts to the Cloudflare Worker (`/inquiry`). The Worker checks the fields and forwards them to a Google Apps Script web app. The web app adds a row to your sheet and emails you.

```
Browser form ──▶ Worker /inquiry ──▶ Apps Script web app ──▶ Sheet row + email
```

## One-time setup

1. **Create the sheet.** Make a new Google Sheet (for example "Portfolio inquiries").
2. **Add the script.** In the sheet, open **Extensions → Apps Script**, replace the editor contents with [`inquiry-webhook.gs`](./inquiry-webhook.gs), and save.
3. **Set the secret.** Go to **Project Settings → Script properties** and add:
   - `WEBHOOK_SECRET`: a long random string. Generate one with `openssl rand -hex 32` or any password generator.
   - `NOTIFY_EMAIL` (optional): where new-inquiry emails go. It defaults to your Google account.
   - `SHEET_ID`: only needed if the script was created at script.google.com rather than from the sheet's **Extensions** menu. It's the part of the sheet URL between `/d/` and `/edit`.
4. **Deploy it.** Click **Deploy → New deployment → Web app** and set:
   - Execute as: **Me**
   - Who has access: **Anyone**
   Authorize when Google asks (it needs Sheets and Gmail send access), then copy the **Web app URL** (`https://script.google.com/macros/s/…/exec`).
5. **Give the Worker the URL and the secret:**
   ```sh
   npx wrangler secret put SHEETS_WEBHOOK_URL --config workers/digital-twin/wrangler.toml
   npx wrangler secret put SHEETS_WEBHOOK_SECRET --config workers/digital-twin/wrangler.toml
   ```
6. **Local dev (optional).** Put the same two values in `.env` as `SHEETS_WEBHOOK_URL` and `SHEETS_WEBHOOK_SECRET`. Without them, `pnpm dev` logs each inquiry to the terminal instead of sending it.

## Updating the script later

After editing the script, use **Deploy → Manage deployments → Edit → Version: New version**. This keeps the same URL. Creating a *new* deployment gives you a new URL, which you'd then have to update in the Worker.

## Testing

Submit the form on the site. A new row should appear in the **Inquiries** tab, along with an email. The **Status** column starts as `New`; use it to track follow-ups.
