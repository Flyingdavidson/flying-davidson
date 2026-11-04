This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Lint dependency security

The scoped `minimatch` override patches the TypeScript parser's modern matcher to 11.0.4. Keep ESLint's legacy matcher on its compatible v3 API; a global override to v11 breaks existing lint consumers. Run `npm run test:lint-tooling` after dependency updates to verify parser project services, lint rules and file ignores.

The [upstream advisory GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) was corrected on 4 November 2026 to affect `>=7.0.0 <11.0.1`. At verification time, npm's advisory feed still incorrectly reported all versions below 11.0.1, including the unaffected v3 dependency. No audit suppression or forced ESLint downgrade is used. Recheck the feed when updating dependencies; remove the scoped override once the TypeScript parser declares a patched matcher itself.
