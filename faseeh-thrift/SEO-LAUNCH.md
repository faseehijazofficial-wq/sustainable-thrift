# SEO launch checklist

The public domain has not been selected. Before publishing, replace every `https://example.com/sustainable-thrifts/` placeholder in `robots.txt` and `sitemap.xml` with the final HTTPS site URL. Deploy this folder at that URL path, or adjust the paths to match the final hosting setup.

## Current indexing choices

- The homepage, shop, About, shopping guide and contact pages are indexable and self-canonical.
- The bag is `noindex,follow` because it is a private utility page.
- The product detail template is `noindex,follow` because the current catalog is sample data. Once real item data is connected, make product pages crawlable and render a distinct title, description, canonical URL and accurate product details for each item.
- Search and category query-string variations canonicalize to `shop.html`; they are client-side filters, not separate landing pages.
- The sitemap lists the main public pages and excludes the private bag and sample product template.

## Before submitting the sitemap

1. Replace the placeholder domain in both SEO files.
2. Set absolute, self-referencing canonical URLs and static absolute `og:url` values for the final domain; verify the runtime metadata uses that same origin.
3. Replace sample product photos, prices, sizing and descriptions with verified inventory.
4. Confirm delivery, payment and return information before promoting it in search snippets.
5. Submit `/sitemap.xml` in Google Search Console and inspect the important public URLs.

The site uses descriptive `.html` paths and relative internal links so it remains directly openable without a build step. Clean extensionless product URLs require hosting rewrites or pre-rendered product pages; do not enable product indexing until those URLs return unique, useful product content.

## Performance notes

- Page photography is bundled as WebP, with responsive 480/800-pixel product variants and a responsive, preloaded hero image.
- DM Sans and Playfair Display are self-hosted as WOFF2 with `font-display: swap`; their Open Font Licenses are included beside the files.
- The hero image is prioritized, while below-fold photography is lazy-loaded, asynchronously decoded and dimensioned to reserve layout space.
- The home featured products are static HTML, and the shared header reserves its rendered height, so those areas do not shift when JavaScript initializes.
- No analytics, tag manager or third-party JavaScript is included. The storefront script is deferred.
- Configure the production host to serve Brotli or gzip for HTML/CSS/JS and long-lived immutable caching for versioned assets. Validate real-user LCP, INP and CLS after deployment; local preview timing is not representative of Pakistan mobile networks.
