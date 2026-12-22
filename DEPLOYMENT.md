# Deploying the portfolio to Firebase

- Firebase project: `portfolio-9bfc8`
- Hosting site: `suhailkk`
- Live URL: https://suhailkk.web.app/
- Build directory: `build/`

Run the commands below from the repository root. Pushing to `master` does not automatically deploy with the current configuration.

## 1. Install dependencies

For a fresh checkout:

```bash
npm ci
```

If the Firebase CLI is not installed:

```bash
npm install -g firebase-tools
```

## 2. Sign in or refresh your Firebase login

```bash
firebase login --reauth
```

Complete the browser sign-in with the Google account that has access to `portfolio-9bfc8`.

## 3. Confirm project access

```bash
firebase projects:list
```

Make sure `portfolio-9bfc8` appears in the list before continuing. If it is missing, check that you signed in with the correct Google account and that the account has access to the project.

## 4. Build and validate

```bash
npm run build
npm run check:build
```

The build generates optimized assets and prerendered HTML. The validation checks the rendered content, metadata, structured data and required local files. Resolve any errors before deploying.

## 5. Deploy to Firebase Hosting

```bash
firebase deploy --only hosting --project portfolio-9bfc8
```

This publishes the contents of `build/` using `firebase.json`. Wait for the CLI to report a successful deployment.

Use this Firebase command for the live portfolio. The existing `npm run deploy` script publishes to GitHub Pages instead.

## 6. Verify the live site

Open https://suhailkk.web.app/ and check:

- The latest content appears on desktop and mobile.
- Project links, navigation and the photography viewer work.
- Images load and the contact form displays correctly.
- https://suhailkk.web.app/robots.txt and https://suhailkk.web.app/sitemap.xml are available.

If the browser still shows an older version, perform a hard refresh or check in a private window.

## Troubleshooting: HTTP 401 invalid authentication credentials

A message such as the following means Firebase rejected the CLI's authentication credentials:

```text
HTTP Error: 401, Request had invalid authentication credentials.
```

Refresh your login, verify access, then retry deployment:

```bash
firebase login --reauth
firebase projects:list
firebase deploy --only hosting --project portfolio-9bfc8
```

If the 401 persists, a stale `FIREBASE_TOKEN` environment variable may be overriding your login. Clear it in your current terminal session, sign in again, and retry:

```bash
unset FIREBASE_TOKEN
firebase login --reauth
firebase projects:list
firebase deploy --only hosting --project portfolio-9bfc8
```

If it still fails, sign out and sign back in:

```bash
firebase logout
firebase login
firebase projects:list
```

After project access is confirmed, retry the deployment command from step 5. Rebuild first if the source files have changed since the previous build.

Reference: [Firebase CLI documentation](https://firebase.google.com/docs/cli).
