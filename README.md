# Chicken Scratch

Type a note, scribble the letters it needs, and send a link that writes itself out in your handwriting.

**[chicken-scratch.vercel.app](https://chicken-scratch.vercel.app)** · free, no account

![A note reading "happy new year, nerd" in someone's handwriting, next to a practice pad where they are drawing the letter d](docs/screenshot.png)

## How it works

- You only draw the letters your note uses. Each one changes every copy of itself in the note.
- Skip any letter and the chicken writes it for you.
- Any character works, including accents and emoji, because you draw whatever you typed.
- The person who opens your link watches the note being written, and can write back in their own hand.
- Your letters stay on your device, so the next note takes less drawing.

## Privacy

The whole note is packed into the part of the link after the `#`, which browsers don't send to servers. Anyone who has the
link can read the note and see the letters you drew for it, so treat it like a note on paper. Vercel Web Analytics counts page
views without cookies, and everything after the `#` is removed first.

## Run it

```sh
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Type check and production build |
| `npm run lint` | ESLint |
| `npm test` | Logic tests |
| `npm run test:browser` | Browser tests against the build (`npx playwright install chromium webkit` first) |
| `LIVE=https://chicken-scratch.vercel.app npm run test:browser` | The same tests against the live site |

It is plain TypeScript and Vite with no backend. `src/strokes.ts` smooths drawing, `src/note.ts` packs notes into links,
`src/layout.ts` places letters on the page and `src/sheet.ts` draws them.

## Credits

The chicken's handwriting is converted from EMS Casual Hand by Sheldon B. Michaels and Windell H. Oskay, based on Covered By
Your Grace by Kimberly Geswein, under the [SIL Open Font License](src/chicken-OFL.txt). Interface type is Andika by SIL.
Everything else is [MIT](LICENSE).

Found a bug or want something? [Open an issue](https://github.com/ishaan-cherukuri/chicken-scratch/issues/new).
