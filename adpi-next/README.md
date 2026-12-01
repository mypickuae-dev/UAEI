# ADPI portal

The Abu Dhabi Property Intelligence portal uses the same focused frontend stack as MyPickUAE: Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4.

Marketplace-only MyPick modules such as PostgreSQL, Stripe, Azure storage, vendor onboarding and email were deliberately excluded. The ADPI demo keeps its own navy, ivory and reflective-gold visual system, Abu Dhabi content, and browser-persisted demo journey.

## Build

```bash
npm install
npm run typecheck
npm run build
```

The build creates a static export and publishes it to `dist/emirates/abu-dhabi`, preserving `/emirates/abu-dhabi/app.html` on Render.
