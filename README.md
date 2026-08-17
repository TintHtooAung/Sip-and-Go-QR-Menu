# Sip & Go QR Menu

Burmese-language coffee shop menu for a table QR code. Built with Vite and TypeScript, ready to deploy on Vercel.

## Local development

```bash
npm install
npm run dev
```

## Edit the menu

Shop name, hours, and item prices live in [`src/menu.ts`](src/menu.ts). Change a number, save, and refresh.

Hot / iced drinks use two prices:

```ts
prices: [
  { label: 'ပူ', amount: 5500 },
  { label: 'အေး', amount: 6000 },
]
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Vercel detects Vite. Build command is `npm run build`, output directory is `dist`.
4. After deploy, print the live URL as a QR code and place it on tables.

Or from the CLI:

```bash
npm i -g vercel
vercel
```
