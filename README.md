# Haikal Adityo

My portfolio website: [haikal-adityo.github.io](https://haikal-adityo.github.io)

[![Haikal Adityo, full-stack developer](app/opengraph-image.jpg)](https://haikal-adityo.github.io)

One page, built with Next.js, React and TypeScript, and published as plain files on GitHub Pages.

The project screens are redrawn with made-up data, because most of the systems are internal.

## Good to know

- All content is in the HTML, so the page can be read without JavaScript.
- With reduced motion switched on, the page stays still and shows the same content.
- The name is a small font of its own, so it is still real text.
- The contact form sends through EmailJS. Without its keys the page still works, and offers the email address instead.

## Run it

Needs Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

| Command             | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Starts the site and reloads it on every change  |
| `npm run build`     | Writes the finished site to `out/`              |
| `npm run lint`      | Checks the code style                           |
| `npm run typecheck` | Checks the types                                |

To make the contact form send, copy `.env.example` to `.env.local` and fill in the three EmailJS values.

## Where things are

| Folder        | What is in it                                              |
| ------------- | ---------------------------------------------------------- |
| `app/`        | The page, fonts, colours, icons and share image            |
| `components/` | One file per part of the page, with its styles next to it  |
| `data/`       | The words: profile, projects and stack                     |
| `lib/`        | Motion, measuring and mail helpers                         |
| `public/`     | Project pictures                                           |
| `scripts/`    | Makes the small copies of the pictures before every build  |

A push to `main` builds the site and publishes it, see `.github/workflows/deploy.yml`.

## Made with

- [Next.js](https://nextjs.org) and [React](https://react.dev)
- [GSAP](https://gsap.com) and [Matter.js](https://brm.io/matter-js/) for motion
- [React Bits](https://reactbits.dev) for the outlined name and the unfolding titles, see `components/react-bits/LICENSE.md`
- [Mona Sans](https://github.com/github/mona-sans) and [Geist Mono](https://vercel.com/font). The name is a changed Mona Sans, see `app/logo/LICENSE.txt`
