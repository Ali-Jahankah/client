# Campus Service Desk Client

React, TypeScript, and Vite frontend for the Campus Service Desk. It supports account management and incident reporting, tracking, and resolution.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- The API server running locally, unless `VITE_API_URL` points to another API

## Run locally

```sh
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). To use a non-default API URL, set `VITE_API_URL` in a `.env` file:

```env
VITE_API_URL=http://localhost:5001/api
```

Useful commands: `npm run build`, `npm run lint`, and `npm test`.
