# Wonder to Build

The website for Wonder to Build: hands-on electronics and code for teenagers, based at Impact Hub Duhok. Next.js, plain CSS, no UI libraries.

## Change things in one place

| File | What it holds |
|---|---|
| `lib/site.js` | Contact email, form service, legal status sentence, next course (date, place, ages), pilot numbers |
| `lib/course.js` | Units, sessions, session timing, methods, kit list |
| `content/blog/*.md` | Blog posts |
| `app/globals.css` | Colours and type at the top; they match the course design system |

**Before launch:** set `email` or `formEndpoint` in `lib/site.js`. Until then the forms tell visitors that messages aren't open.

## Logo

Two jumper wires make a W and hold up an LED. Files are in `public/brand/`. Keep the LED red (`#FF4B4B` on navy, `#C1121F` on light); it is the only part that changes colour.

## Run it

```
npm install
npm run dev
```

Vercel deploys every push. `NEXT_PUBLIC_PREVIEW=1 npx next build` makes an offline copy in `.next-preview`.
