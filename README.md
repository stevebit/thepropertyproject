# The Property Project demo

A mobile-first Next.js demo of the Perth agency site. Listings are samples. Forms are not emailed. There is no database.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

Production mode:

```bash
npm run build
npm start
```

`npm start` listens on `PORT` (default 3000) and hostname `0.0.0.0`.

## Azure demo

Demo only. Linux App Service, Basic B1, Node 20. No database.

| Item | Value |
| --- | --- |
| Resource group | `rg-tpp-demo` |
| App Service plan | `tpp-demo-plan` |
| Web app | `tpp-demo-leederville` |
| Region | `australiaeast` |
| Runtime | `NODE:22-lts` (`NODE:20-lts` is not offered on this subscription) |
| SKU | B1 |
| Subscription | Northstar Med Subscription (`6e47af1d-847b-4ff9-a3a4-81917a76c12a`) |
| Account | `General@northstarmed.ca` |

Startup command: `node azure-start.cjs`

The client account `s-to-xano@protonmail.com` was not signed in on this machine. The demo uses the default subscription already logged in.
