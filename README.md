# Basalt — AI Agent Landing Page

A premium, dark-themed landing page for **Basalt**, a fictional AI agent for business operations and customer-support teams. Built as a portfolio piece to showcase modern landing-page design and front-end development.

**Live demo:** https://ruslan-belov.github.io/basalt-landing/

## Features

- **Hero section** with an animated, live-updating ticket-queue preview ("Resolved today" counter and feed)
- **Customer logo wall** with custom SVG marks
- **Features / product section** with a bento-style grid (context awareness, human handoff, integrations, auditability)
- **Security section** with controls list and an animated audit-log panel
- **Integrations section** showing the tools the product connects to
- **How it works** step-by-step section
- **Testimonial** and **case studies** sections
- **FAQ accordion** with animated open/close
- **Book-a-demo form** built with React `useActionState` and a Next.js Server Action that validates input, includes a honeypot spam trap, and sends notifications through [Resend](https://resend.com)
- Scroll-reveal animations that respect `prefers-reduced-motion`
- Responsive layout for mobile, tablet, and desktop
- SEO metadata, Open Graph image generated with `next/og`, `sitemap.xml`, and `robots.txt`

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Server Actions)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Motion](https://motion.dev) for animations
- [Phosphor Icons](https://phosphoricons.com)
- [Resend](https://resend.com) for demo-request emails

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To enable email delivery from the demo form, copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `DEMO_REQUEST_TO_EMAIL`.

```bash
npm run build   # production build
npm run lint    # lint
```

## Deployment

The live demo is a static export of this site hosted on GitHub Pages (the `gh-pages` branch). Because GitHub Pages cannot run server code, the demo form on that copy validates input but does not send email.

## Project structure

```
src/
  app/          # layout, page, server action, SEO routes, OG image
  components/   # page sections (hero, features, security, FAQ, form, ...)
public/         # static assets
```
