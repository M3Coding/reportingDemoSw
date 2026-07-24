# SignalWire Messaging Charges Report

A small Express/EJS app that pulls messaging logs and brand data from the SignalWire API and renders them as an HTML report of message charges and totals.

## How it works

- `index.js` starts an Express server and, on request to `/`, fetches:
  - Brand data from the SignalWire Relay REST Registry API (`/api/relay/rest/registry/beta/brands`)
  - Messaging logs from the SignalWire Messaging API (`/api/messaging/logs`)
- Charge details are extracted per message, summed into a total, and passed to the `views/report.ejs` template.
- The template renders a table of message descriptions and charges, with running and final totals formatted as currency.

## Requirements

- Node.js (with support for ES modules / top-level `await`)
- A SignalWire account with API credentials

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root with the following variables:

   ```env
   SW_SPACE=your-space.signalwire.com
   SW_TOKEN=your-api-token
   SW_PROJECT=your-project-id
   SW_NUMBER=your-signalwire-number
   PERSONAL_NUMBER=your-personal-number
   TZ=America/New_York
   ```

   | Variable | Description |
   | --- | --- |
   | `SW_SPACE` | Your SignalWire Space URL (e.g. `example.signalwire.com`) |
   | `SW_TOKEN` | SignalWire API token |
   | `SW_PROJECT` | SignalWire Project ID |
   | `SW_NUMBER` | SignalWire phone number used for messaging |
   | `PERSONAL_NUMBER` | Personal phone number (used for reference/testing) |
   | `TZ` | Timezone for the app/environment |

   `.env` is already listed in `.gitignore` — never commit real credentials.

## Running locally

Start the server:

```bash
node index.js
```

Or, for auto-restart on file changes during development (via `nodemon`, already in `devDependencies`):

```bash
npx nodemon index.js
```

The app listens on port `3000` by default. Visit [http://localhost:3000](http://localhost:3000) to view the report.

## Deployment

This is a standard Node/Express app and can be deployed to any Node-capable host (VPS, container platform, PaaS, etc.). General steps:
