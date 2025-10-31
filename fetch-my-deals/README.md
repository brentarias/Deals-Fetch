This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app). More broadly, an attempt was made to create this
app from scratch using Kilo Code and Github "Spec Kit". Thus the
presence of the `speckit.constitution` at repo root. Nevertheless 
Kilo Code, in "architect" prompt mode, somehow pre-empted Spec Kit 
during the `/speckkit.specify` command and generated
the whole app on its own. Face palm? Regardless, there are two 
specs that were separately craeted to represent backend interfaces, 
these are:

| File | Type |
|-----------|-----------|
| hownd-api.yaml   | OpenAPI Spec    |
| hownd-mobile-api.graphql   | SDL    |

The `hownd-api.yaml` file was critical for enabling the AI to generate the app in one swoop.  The other spec isn't needed, as it represents the Hownd
mobile GraphQL schema. However, it is here for completeness.  Also, at this
time, it is not proven that the SDL file is correct (though it very likely is).

The app uses client-side rendering (CSR), and styling is based
on Tailwind.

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
