# Research

Done on 27 December 2026. Reddit refuses automated reads (HTTP 403), so I did not
read any Reddit threads and quote none. Evidence comes from Hacker News (public
search API), the App Store search API, product pages and web search. Anything
without a link is marked as an assumption.

## Pick

**Chicken Scratch**: type a note, scribble the letters it needs, and send a link
that writes itself out in your real handwriting.

**Target user:** someone texting a friend a thank-you, birthday or New Year note who
wants it to feel like more than a text, and is on their phone.

## Ideas scored (1 to 5)

D = evidence of demand, T = time to first value, S = built-in sharing,
R = reachability, N = difference from what exists, F = feasible tonight at quality,
A = useful alone.

| Idea | Category | D | T | S | R | N | F | A | Total |
|---|---|---|---|---|---|---|---|---|---|
| **Notes that write themselves in your handwriting** | creative toy | 4 | 5 | 5 | 4 | 3 | 5 | 3 | **29** |
| Temperature blanket planner | craft tool | 4 | 4 | 4 | 5 | 1 | 4 | 5 | 27 |
| Sealed predictions that cannot open early | community tool | 3 | 3 | 5 | 4 | 2 | 5 | 2 | 24 |
| 2027 goal bingo card | web tool | 4 | 5 | 4 | 4 | 1 | 5 | 4 | 27 |
| Handwriting to installable font | web tool | 5 | 4 | 2 | 4 | 1 | 4 | 5 | 25 |
| Daily estimation game | game | 3 | 5 | 4 | 4 | 1 | 4 | 4 | 25 |
| Class schedule overlap by link | student utility | 2 | 2 | 4 | 3 | 2 | 4 | 1 | 18 |
| Bell schedule countdown | student utility | 2 | 3 | 2 | 3 | 2 | 4 | 4 | 20 |
| Reading ruler extension | accessibility | 2 | 3 | 1 | 3 | 1 | 5 | 5 | 20 |
| Colour-blind check for game screenshots | accessibility | 2 | 4 | 2 | 3 | 2 | 4 | 5 | 22 |
| Group availability grid that works on phones | community tool | 4 | 3 | 5 | 3 | 1 | 2 | 1 | 19 |

Scores are my judgment. The links below are what they rest on.

## Evidence

**Handwriting**
- "Handwriting, as a Font" (Ductus): [480 points, 78 comments, 15 Nov 2026](https://news.ycombinator.com/item?id=50509972).
  Comments from people using it on a phone: ["did it on my phone in 4 minutes"](https://news.ycombinator.com/item?id=50521241),
  ["then I could not stop till I finished all the letters"](https://news.ycombinator.com/item?id=50512196).
- One person wanted to use it for exactly this: ["Now I can write my illegible Christmas cards without cramping my hand!"](https://news.ycombinator.com/item?id=50513458)
- ["Terrible Sans"](https://news.ycombinator.com/item?id=50512315) and ["a worse font than comic sans, quite a feat"](https://news.ycombinator.com/item?id=50519019):
  bad handwriting is the joke people enjoy, which is where the name comes from.
- Complaints about the incumbent, Calligraphr: ["What a bummer the website is a subscription model"](https://news.ycombinator.com/item?id=45146810).
- People asked Ductus for [accented letters](https://news.ycombinator.com/item?id=50512811).
  Here any character works, because you draw whatever you typed.
- People pay for animated letters in preset handwriting: [LetterWow](https://letterwow.com/), $2.99 a letter according to search results.

**Runners-up**
- Timelock: [timelock.dev, 224 points in 2024](https://news.ycombinator.com/item?id=39661482).
- When2meet is reported as hard to use on phones, mostly by vendors selling alternatives.
- Bingo cards for goals: [Bustle](https://www.bustle.com/wellness/bingo-vision-board-new-years-resolutions-tiktok).

## Top 3, and trying to kill each

Bingo cards tied for second on score but were cut before this stage: [Kapwing](https://www.kapwing.com/explore/2027-new-year-bingo-card-template)
and others already have free 2027 templates. Sealed predictions took its place because it shares better.

**1. Handwritten notes.**
Competitors: [Ductus](https://ductus.sorenblank.com) and [Handwriting to Font](https://www.handtofont.com) (free, but they give you a font file, not a note),
[Calligraphr](https://www.calligraphr.com/en/) (account and paid tiers), [LetterWow](https://letterwow.com/) (someone else's handwriting, paid),
[Handwritten Cards](https://www.handwritten-cards.de/) (needs a scan or photo), Lettre and Kindly Ink (iPad apps).
Why people might ignore it: drawing letters is effort; iMessage already has a handwriting mode; a phone photo of a paper note works.
Answer: you draw only the letters in your note (10 for the starter note), any letter can be skipped, and letters are remembered for next time.
Risk: [handwriting is personal](https://news.ycombinator.com/item?id=50518948). A link carries the strokes of the letters it uses. The product says so.
Cost and API: none. Everything is in the link.
**Verdict: survives.** The font half is crowded. I found no product where the drawing is limited to the note and the reader can answer in their own hand. That is a search result, not proof that none exists.

**2. Sealed predictions.** [timelock.dev](https://timelock.dev/) already seals a message to a date with the same public network I would use, and
[TinyWishBox](https://tinywishbox.com) already does group New Year boxes free with no account. The payoff arrives months later, so there is little to learn in week one. **Killed.**

**3. Temperature blanket planner.** Perfect timing (projects start on 1 January), but [temperature-blanket.com](https://github.com/jdvlpr/Temperature-Blanket-Web-App)
is free, open source, has a gallery and was still being updated in June 2026. **Killed.** I would be worse than the thing people already love.

## Assumptions to test
- People will draw about ten letters to send one note.
- People who receive a note will write back. This is the growth loop and the main thing to measure.
- Teenagers and penpal communities find bad handwriting charming rather than embarrassing.
