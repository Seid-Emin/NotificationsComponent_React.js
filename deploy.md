# Deploying Notifications Component

The app is a static site on **Firebase Hosting**:

- Firebase project: `notifications-7fe85`
- Hosting site: `notifications-7fe85`, live at https://notifications-7fe85.web.app
- Config: `firebase.json` (serves the `build/` folder, all routes rewrite to `index.html`) and `.firebaserc`
  (default project)

Only Hosting is deployed from this repo. The notifications data lives in the project's **Realtime Database**, which is
set up in the Firebase console (see [below](#firebase-console-settings-the-app-relies-on)).

Deploys are manual, with `npm run deploy` from your machine. There is no GitHub Actions workflow yet. To add one, copy
the setup from MyMoviesCollection (`.github/workflows/prod_deply_firebase.yml` and its `deploy.md`). It needs a
service account secret for `notifications-7fe85`, plus `VITE_API_BASE_URL` and `VITE_POLLING_INTERVAL` secrets for the
`.env` file.

---

## Manual deploy from your machine

You need:

- Node.js 26+ and the dependencies (`npm ci`).
- A `.env` file (copy `.env.example`). The values are built into the site, so set them before deploying.
- A Google account with access to the Firebase project.

The Firebase CLI is **not** a dependency of this project (its own dependencies fail `npm audit`), so it runs through
`npx firebase-tools`. Always use the package name `firebase-tools`, not `firebase`: see
[Troubleshooting](#npx-firebase--could-not-determine-executable-to-run).

```bash
npx firebase-tools@latest login --reauth   # only when not logged in, or the login expired
npm run deploy                             # builds, then: firebase deploy --only hosting
```

The login is stored for your user, so it is shared with other projects (for example MyMoviesCollection).

To check a build without making it live, deploy it to a temporary preview channel instead:

```bash
npm run build
npx firebase-tools@latest hosting:channel:deploy preview --expires 7d
```

## Rolling back

**Firebase console → Hosting → Release history**: pick an earlier release and choose **Rollback**.

## Firebase console settings the app relies on

- **Realtime Database:** must be active. The app reads the whole database root (`<VITE_API_BASE_URL>.json`), so the
  rules must allow public read. The data is a list of notifications in the format of `notifications.json`.

As of 2026-12-09 the database is **deactivated**. Requests return `423` with
`The Firebase database 'notifications-7fe85' has been deactivated.` The deployed site still loads, but shows no
notifications. To bring it back, reactivate or recreate the database in the Firebase console, import
`notifications.json`, and update `VITE_API_BASE_URL` if the URL changes.

## Troubleshooting

### `npx firebase ...` → `could not determine executable to run`

`npx` runs a command from the package of the same name. In MyMoviesCollection, `firebase-tools` is installed in
`node_modules` and provides a `firebase` command, so `npx firebase` finds it there. This project doesn't install
`firebase-tools`, so `npx` downloads the npm package called **`firebase`**, which is the Firebase JavaScript SDK. That
package has no command, hence the error. Use `npx firebase-tools@latest <command>` instead.

### `resolving hosting target of a site with no site name or target name`

Seen in MyMoviesCollection when the CLI login had expired. Log in again with
`npx firebase-tools@latest login --reauth`. `firebase.json` names the site (`"site": "notifications-7fe85"`), so the
CLI doesn't have to look it up.

---

## How it was deployed before

- **April 2020:** deployed by hand with `firebase deploy` from a local machine (commit "firebase deplyed demo"). The
  build was made with Create React App.
- **December 2026:** the project moved to Vite and the Firebase CLI was removed from the dependencies. `npm run deploy`
  now runs it through `npx firebase-tools`, and `firebase.json` names the hosting site explicitly. The Vite version
  has not been deployed yet.
