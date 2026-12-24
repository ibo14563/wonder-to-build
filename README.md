# Wonder to Build

The website for Wonder to Build: hands-on electronics and code for teenagers, based at Impact Hub Duhok.
Built with Next.js and plain CSS. No UI library.

## Change the content

| To change | Edit |
|---|---|
| Contact email, form service, legal status, next course (date, place, ages) | `lib/site.js` |
| Units, lessons, lesson timing, teaching methods | `lib/course.js` |
| Join page (what each visitor sees) and parents' questions | `lib/join.js` |
| Blog posts | `content/blog/*.md` |
| Photos | add the original to `photos-original/`, then run `python scripts/photos.py` |

**Before launch:** set `email` or `formEndpoint` in `lib/site.js`. Until then the forms tell visitors that messages aren't open.

## Design rules

- **Yellow means the power is on.** It appears on lit LEDs, live wires and the button that plugs one in. Nowhere else.
- **Red is for actions** (buttons, links, sliders) and the LED in the logo.
- **Circuits are drawn accurately.** `components/Kit.js` holds every part at one scale, and `components/Board.js` wires them on the course's own pin map (LEDs 12/11/10, lamp 5, button 2, light sensor A0, buzzer 8, servo 9, distance sensor 7 and 6).
- **Photos are real** and never edited beyond resizing. Characters appear in one place: the street.
- Colors, type sizes and spacing are in `app/styles/tokens.css`.

## Where things are

```
app/            pages, and app/styles for the CSS (one file per part of the site)
components/     Kit, Board and Wire drawings, the hero, the street, the simulator, the passport
lib/            content, plus rope.js: the physics of the hero wire
public/         pictures and logo files
```

## Run it

```
npm install
npm run dev     # http://localhost:3000
npm run lint    # must be clean before you push
npm run build
```

Vercel builds every push. `main` is the public site; other branches get a private preview link.
