# International patients website

PHP website for international patients, hosted on Vercel with the community
[`vercel-php`](https://github.com/vercel-community/php) runtime (PHP 8.3).

## Structure

| Path | Purpose |
|---|---|
| `config.php` | Site name, contact details, treatments, country list. Edit this first. |
| `pages/` | One file per page (`home`, `treatments`, `treatment`, `doctors`, `plan-your-visit`, `faq`, `contact`, `404`). |
| `includes/` | Shared header, footer and helper functions. |
| `api/index.php` | Router. Every URL goes through this file (see `vercel.json`). |
| `public/assets/` | CSS and images, served as static files. |
| `router.php` | Local development helper. |

## Run it locally

```
php -S localhost:8000 router.php
```

Then open http://localhost:8000.

## Deploy on Vercel

1. Import this repository in Vercel. No build command and no framework preset are needed.
2. Add the environment variable below, then redeploy.

| Variable | What it does |
|---|---|
| `LEAD_WEBHOOK_URL` | Address that receives each enquiry as JSON (a Google Sheets, Zapier, Make or CRM webhook). Until it is set, the enquiry form tells visitors it could not send and nothing is lost silently. |

The enquiry JSON contains: `submitted_at`, `name`, `email`, `phone` (with country code, e.g. `+971 501234567`), `country`, `treatment`, `language`, `message` (the visitor's requirements), `source`, `page`, `photo_count` and `photos` (up to 5, each `{filename, mime, base64}`, resized in the browser to max 1600 px).

**Easiest receiver:** a Google Sheet that also saves the photos to Google Drive. Follow the steps at the top of [`docs/google-apps-script-enquiry.gs`](docs/google-apps-script-enquiry.gs). Until `LEAD_WEBHOOK_URL` is set, the forms send visitors to WhatsApp with their details filled in (and, on phones, offer to share their photos straight into WhatsApp), so no enquiry is lost.

| Optional variable | What it does |
|---|---|
| `YOUTUBE_API_KEY` | Lets the doctor pages find videos across the whole True Artis YouTube channel. Without it, only the channel's latest 15 videos are searched. Create a free key in Google Cloud Console with **YouTube Data API v3** enabled. |

## Doctor profiles

`public/assets/doctors.js` holds every doctor (education, memberships, awards, expertise, photos). The page is `doctor-detail.html?d=<slug>`.

- **Videos**: each doctor's page shows True Artis YouTube videos whose title or description contains one of the words in that doctor's `yt` list. To always show a particular video, add its link or ID to `videos`, e.g. `videos:["https://youtu.be/XXXXXXXXXXX"]`.
- **Membership logos**: set in `window.MEMBERSHIPS`. Each logo is loaded from the organisation's site or Google's logo service; if neither is available a name badge is shown. For full control, save logo files in `public/assets/logos/` and point `logo:` at them.
- Photos and before/after images live in `public/assets/doctors/`; procedure icons in `public/assets/expertise/`.

## Things to know about PHP on Vercel

- Each request runs as a short-lived serverless function. Nothing written to disk is kept.
- There are no long-lived PHP sessions, and `mail()` does not work. Use the webhook, or an email API.
- Put images and other static files in `public/`, not next to the PHP files.

## Content status

The text on every page is a draft for your doctors and care team to review. Doctor profiles, phone,
WhatsApp, email and address are empty until you provide them in `config.php` and the `pages/` files.
