# Kareem Elbana — Developer Portfolio

A responsive portfolio website for **Kareem Elbana**, a fullstack developer based in Mansoura, Egypt. It brings together selected work, services, technical skills, professional experience, and ways to get in touch.

## What’s inside

- Responsive single-page portfolio with light and dark themes
- Project highlights with live demos, source links, and technology details
- About, skills, services, experience, and contact sections
- CV links, social profiles, email, phone, and WhatsApp contact
- Search metadata and structured person data
- Keyboard-friendly navigation, skip link, and reduced-motion support
- Scroll reveals, project image interactions, and a reading progress indicator

## Built with

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite and Tailwind CSS 4
- Radix UI primitives and Lucide icons
- Nitro for server output; the default build target is Cloudflare Workers

## Run locally

### Requirements

- Node.js 20 or newer
- npm (or Bun)

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the project with ESLint |
| `npm run format` | Format project files with Prettier |

## Project layout

```text
src/
  components/       Portfolio sections and shared UI
  data/portfolio.ts Profile, navigation, skills, services, projects, and experience
  lib/              Shared application utilities and error handling
  routes/           TanStack Start routes and application shell
  styles.css        Design tokens, global styles, and animations
public/
  files/            Downloadable CV
  images/           Profile and project images
```

## Update portfolio content

Most site content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts): profile details, contact links, skills, services, projects, and experience. The homepage and its SEO metadata are in [`src/routes/index.tsx`](src/routes/index.tsx); document-level metadata and the application shell are in [`src/routes/__root.tsx`](src/routes/__root.tsx).

Place profile and project images in `public/images/`, and downloadable files in `public/files/`. Reference public assets from the app with paths such as `/images/kareem.webp`.

## Build and deploy

Create and preview a production build with:

```bash
npm run build
npm run preview
```

The Nitro configuration uses the Cloudflare Workers preset by default and switches to Vercel when the `VERCEL` environment variable is set. Choose the matching deployment workflow for your hosting provider.

## Contact

- Email: [Kareemmelbana@gmail.com](mailto:Kareemmelbana@gmail.com)
- WhatsApp: [+20 122 753 2476](https://wa.me/201227532476)
- GitHub: [github.com/kareemmelbana](https://github.com/kareemmelbana)
- LinkedIn: [linkedin.com/in/kareem-elbana-cs](https://linkedin.com/in/kareem-elbana-cs)
- Khamsat: [khamsat.com/user/kareemmelbana](https://khamsat.com/user/kareemmelbana)
