# Elite True Care

Angular 21 SPA migration for the Elite True Care website.

## Structure

- `src/app/core/layout` - shared site chrome such as header, drawer, navigation, and footer.
- `src/app/pages` - migrated static content pages generated from the original HTML.
- `src/app/features/products` - typed, data-driven product catalog ready for a future CMS/API.
- `public/assets` - normalized media and APK assets used by the Angular build.
- `legacy-static` - read-only backup of the original static website files.
- `scripts/migrate-static-to-angular.mjs` - repeatable migration helper for regenerating page templates from legacy HTML.

## Development

```powershell
npm install
npm start
```

## Production Build

```powershell
npm run build
```

The included `web.config` keeps APK MIME support and rewrites deep Angular routes back to `index.html` for IIS hosting.
