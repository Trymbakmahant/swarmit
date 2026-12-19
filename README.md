# Yearmark

A PromptWars warm-up prototype of a year in review you can correct. Explore a fictional team lead's year, challenge the explanation for a difficult September, and see how the recommendation changes.

## Run locally

Use Node.js 22.12+ and npm. No account, environment file, API key or database is required.

```sh
npm ci
npm run dev
```

Open <http://localhost:3000>. Scroll, swipe, use the chapter buttons or press the up/down arrow keys.

## Try the demo

1. Open **Turning point** and compare the meeting totals with the journal entries.
2. Choose **It was the late handoffs**. Open **Next year** to see the revised experiment.
3. Open **Share story**. Select only the goal and copy the preview. The app never publishes a link.
4. Reopen sharing to verify selections reset. Return to **Turning point** to undo the correction.

This version uses fixed sample data and a predefined correction, not live AI analysis. Refreshing resets the session. Sign-in, data import, GitHub sync and persistence are outside this prototype.

## Development

The Next.js App Router page renders static chapters. `app/_recap/` contains the interactive deck, navigation hook, sample data, sharing dialog and feature styles. The dialog uses UI SDK. Photos are served locally from `public/`; fonts are bundled through Fontsource.

| Command | Purpose |
| --- | --- |
| `npm run check` | Strict TypeScript, ESLint and Prettier checks |
| `npm run format` | Format source and tests |
| `npm run build` | Compile the production app |
| `npm start` | Serve the production build |
| `npm test` | Test the running app in desktop and mobile Chrome viewports |

For browser tests, install Google Chrome and run the app in another terminal first. Set `BASE_URL` if using a different port, e.g. `BASE_URL=http://localhost:3126 npm test`. Tests use Playwright Core and mock clipboard writes.

## Photo sources

Sample imagery from Unsplash: [mountains](https://images.unsplash.com/photo-1464822759023-fed622ff2c3b), [city](https://images.unsplash.com/photo-1519501025264-65ba15a82390), [concert](https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3), [team](https://images.unsplash.com/photo-1522071820081-009f0129c71c), [running](https://images.unsplash.com/photo-1552674605-db6ffd4facb5).
