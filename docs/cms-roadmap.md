# CMS Roadmap

This Angular migration keeps the current public website working while preparing it for a future .NET Core CMS/API.

## Current Angular Boundary

- `core/layout` owns site-wide navigation, drawer behavior, footer links, and shared shell.
- `pages` holds migrated static page content. These can later be replaced one page at a time with API-driven components.
- `features/products` is already data-driven through `product-data.ts`; this is the first candidate for a CMS endpoint.
- `public/assets` is the temporary asset store for images, product mockups, and APK downloads.

## Future .NET Core CMS Boundary

Recommended backend shape:

- `GET /api/site/navigation` - menu items, labels, ordering, and visibility.
- `GET /api/pages/{slug}` - page title, SEO metadata, and section content.
- `GET /api/products?category={key}` - product catalog data.
- `GET /api/media/{id}` - media metadata and CDN URLs.
- `POST /api/contact-inquiries` - contact form submissions.

Recommended admin modules:

- Pages: editable sections, publish status, SEO fields.
- Products: category, image, badge, short description, full description, benefits.
- Gallery: image, caption, category, ordering.
- Testimonials: video URL, caption, visibility.
- Future projects: title, banner image, description, display order.

## Migration Order

1. Replace `product-data.ts` with an Angular service calling `/api/products`.
2. Move gallery and testimonials into typed data models.
3. Add CMS-managed SEO metadata per route.
4. Replace static page templates with section-driven Angular components.
5. Move uploaded media from `public/assets` to object storage or a CDN controlled by the .NET Core API.
