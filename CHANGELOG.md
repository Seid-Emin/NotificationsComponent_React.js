# Changelog

## 0.2.1

- Added `deploy.md` with deploy steps.
- Deploys only Firebase Hosting, to an explicitly named site.
- Stopped tracking the Firebase deploy cache.

## 0.2.0

- Moved from Create React App to Vite.
- Updated React to 19 and all dependencies to their latest versions.
- Removed unused dependencies.
- Removed the Firebase CLI from dependencies; deploy with `npm run deploy`.
- Added ESLint and an `npm run lint` script.
- Moved the API URL and polling interval to `.env`, read through `src/env.js`; added `.env.example`.
- Fixed notification animations, which broke on React 19.
- Fixed deleted notifications not animating out.
- Fixed new notifications showing twice.
- Fixed new notifications disappearing after opening the menu.
- Fixed a crash when opening the menu before any data loaded.
- Fixed the "new" label not hiding after opening the menu.
- Fixed expiry timers firing after a notification was removed.

## 0.1.0

- Initial release.
