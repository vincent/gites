# Gîtes en Sologne

Static website (Hugo) for the three gîtes in Neung-sur-Beuvron — Les Alouettes, Les Hirondelles, La Pierrette.
Available in French (default, `/`), English (`/en/`) and German (`/de/`).

## Local development

```sh
hugo server      # http://localhost:1313/gites-neung/
hugo --gc --minify
```
Requires Hugo **extended** ≥ 0.171.

## Where things are

| What | Where |
| --- | --- |
| Site settings, menus, contact details, map coordinates | `hugo.toml` |
| Homes (one page bundle per house: text, photos, booking link) | `content/homes/<house>/index.{fr,en,de}.md` |
| Village / Sologne / FAQ / Contact | `content/{village,region,faq,contact}/index.{fr,en,de}.md` |
| UI strings (buttons, labels) | `i18n/{fr,en,de}.toml` |
| Layouts, CSS, lightbox JS | `layouts/`, `assets/` |

A house's booking button comes from `booking_url` in its front matter. Photos are listed under `gallery:` in front matter.
The FAQ map is the `{{< map >}}` shortcode (Leaflet + OpenStreetMap — free, no API key); coordinates are in `hugo.toml`.

## Deployment

`.github/workflows/hugo.yml` builds and publishes to GitHub Pages on every push to `main`.
Enable it once in **Settings → Pages → Source: GitHub Actions**. For a custom domain, add `static/CNAME`.
