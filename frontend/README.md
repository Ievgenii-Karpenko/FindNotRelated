# Odd One Out Mini App

A Ukrainian-language odd-one-out game built with React and Vite.

## Run locally

Requires Node.js `^20.19.0 || >=22.12.0`.

```sh
npm install
npm run dev
```

Build for production with `npm run build`.

## Deploy over HTTPS

The GitHub Actions workflow `.github/workflows/deploy-frontend.yml` deploys the `frontend` app to Azure Static Web Apps on pushes to `main`. Create an Azure Static Web App on the Free plan, then add its deployment token in the GitHub repository as the Actions secret `AZURE_STATIC_WEB_APPS_API_TOKEN`. Do not commit or share the token. The next workflow run publishes the site at its HTTPS `azurestaticapps.net` address.

## First vertical slice

The initial slice includes 10 questions per difficulty. Game state stays on the device; there is no backend or database. Emojis and browser speech synthesis are temporary stand-ins for licensed artwork and recorded Ukrainian audio.

After an online visit, the service worker caches static same-origin assets for later use. Telegram deployment still requires configuring the Mini App URL and bot.

The initial Azure Static Web Apps MVP intentionally has no backend or database, as specified by the design document.
