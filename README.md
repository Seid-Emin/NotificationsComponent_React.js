Simple Notification Component.

Demo - https://notifications-7fe85.web.app/

Conneted to Firebase - Realtime Database ( set `VITE_API_BASE_URL` in `.env` ). Polling interval defaults to 10 seconds ( `VITE_POLLING_INTERVAL` ). Uses LocalStorage to store the notifications data ( as which one are recieved, seen and deleted ).

Supports 3 main types :  text, bonus, promotion.

- When a notification expires will be removed from the notifications list. If they dont have an expiration time, could be removed manualy.

- The menu is opened/closed by a "Notifications (0) 'Bell' " button which shows the number of active notifications. Notifications of type bonus will not be counted in the notification count badge.

- When the API returns new notifications it will be added to the notifications list ( and also marked as 'new').

- When the API returns a response where some notifications are missing will be removed from the list.

- When the API returns new data for a specific notification it will be updated in the list and marked as 'new'.

- Opening and closing the notification menu are animated, as well as adding and removing items in the notification list.

Example data format can be found in "notifications.json".



Built with [React](https://react.dev/) and [Vite](https://vite.dev/). Requires Node.js 26 or later.

## Setup

```sh
npm install
cp .env.example .env   # then fill in the values
```

All environment variables are read in one place, `src/env.js`. Import `env` from there instead of using `import.meta.env` directly.



## Available Scripts

### `npm run dev` (or `npm start`)

Starts the Vite dev server at [http://localhost:3000](http://localhost:3000) with hot reload.

### `npm run build`

Builds the app for production to the `build` folder (the folder Firebase Hosting deploys, see `firebase.json`).

### `npm run preview`

Serves the production build locally.

### `npm run lint`

Runs ESLint.

### Deploy

`npm run deploy` builds the app and deploys it with the Firebase CLI (fetched on demand via `npx`, so it is not a project dependency). Run `npx firebase-tools@latest login` once first. See [deploy.md](deploy.md) for details.
