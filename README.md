# Portfolio

A Next.js (App Router) portfolio site. Start it with:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Make it yours

All text, links and image paths are in `content/`. You don't need to touch the components.

| File | What it holds |
| --- | --- |
| `content/site.ts` | Name, role, city and time zone, email, socials, site address |
| `content/home.ts` | Home photo, hover greeting, About line, projects on the Portfolio card, corner card link, logos in the Stack card |
| `content/about.ts` | Bio, portrait, services, testimonials (hidden while empty), work history |
| `content/projects.ts` | Projects. Each entry gets a card, a page and Prev / Next links |
| `content/contact.ts` | Contact page title, project types, availability note |

Images are in `public/images/`. A project's images go in `public/images/projects/<slug>/` as
`cover.jpg`, then `01.jpg` up to `06.jpg` if you have them. The browser tab icon is `app/icon.png`.

Colours are at the top of `app/globals.css`. The site opens in the dark theme; the switch in the nav changes to light.

Your resume is `public/files/ebubechukwu-ugbor-cv.pdf`. Replace the file to update it.

When you replace an image, give the new file a new name and update its path in `content/`. With the same name, the old picture can keep showing for a few hours.

## Going live

The site is at https://3bube.vercel.app. Every push to `main` goes live by itself in about a minute.
Vercel fills in the address used for social previews.

Visitor numbers are in the Analytics tab of the project on Vercel. Only the live site is counted.

## Contact form

Submitting opens the visitor's email app with their answers filled in, addressed to the email in
`content/site.ts`. To collect messages another way, change `sendByEmail` in
`components/contact/contact-form.tsx`.

## Structure

- `app/`: one folder per route. `portfolio/[slug]` builds every project page.
- `lib`: plays the background music. The track and its credit are in `content/music.ts`.
- `hooks`: `use-play-music.ts` starts the music when a home card is clicked.
- `components/layout`: nav, music button, footer, theme toggle, clock and page frame.
- `components/ui`: shared pieces such as tickers, text effects and parallax images.
- `components/home`, `about`, `contact`, `portfolio`: sections of each page.
- `app/globals.css`: colours, type sizes and breakpoints as CSS variables.

`.reframer/` is not part of the site and git ignores it. It holds Reframer's comparison images and
`raw-clone/`, the generated code this site was rebuilt from. Delete it whenever you like.
`REFRAMER_REPORT.md` and `reframer-report.json` describe that raw clone, not the current code.
