# Plan

## Core action
Draw a letter, and every copy of that letter in the note becomes yours.

## First 30 seconds
- 0s: a sheet writes "happy new year, nerd" in the chicken's handwriting. Under it, a practice pad asks for "h".
- 5s: you scribble an h. Both h's in the note change to yours.
- 10 to 30s: a, p, y, n, e, w... with the note turning into your handwriting as you go.
- Any time: **Send it**. Letters you skipped stay in the chicken's handwriting.

## Sharing loop
Send gives a link. It opens straight on the note, which writes itself out stroke by stroke.
Under it: **Write back**. Letters are kept on the device, so a second note takes less drawing.

## In
- Edit the words, draw letters, rub out, skip
- Any character: accents, other alphabets, emoji you draw yourself
- Link that contains the whole note, kept under 1,900 characters so it fits in a Discord message
- Reader page with replay and reply
- Save as a picture

## Cut
Font export (well served already), pen colours, stationery themes, accounts, short links, galleries,
photo upload, cursive joining.

## Stack
Vite and plain TypeScript, no framework and no backend. Static files on Vercel.
The note lives in the URL fragment, which browsers do not send to servers.
Letters live in local storage. Vitest for the logic, Playwright for the browser.
