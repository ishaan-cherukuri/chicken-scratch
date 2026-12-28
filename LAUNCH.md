# Launch kit

Live: https://chicken-scratch.vercel.app

Two things before you post anywhere:

- **Edit every draft into your own words.** They are starting points, and nothing has been posted.
- **Be straight about how it was made.** An AI agent built the first version overnight from your brief. If anyone asks, say so, and don't
  describe it as hand-coded. Read the code first so you can answer questions.

Reddit blocks automated reading, so I could not open any subreddit's rules page. Those entries are marked **unconfirmed**. Read the sidebar first.

## Where to post

### 1. Hack Club Slack, #ship
https://hackclub.com/slack

**Rules (read 28 Dec 2026):** the [code of conduct](https://hackclub.com/conduct/) bans spam and "Ads without HQ permission". #ship is for finished
projects you made, and a bot [removes posts that have no link or attachment](https://github.com/hackclub/coastguard).

> I made Chicken Scratch! You type a note, scribble the letters it needs with your finger, and it makes a link that writes itself out in your
> handwriting. You can skip letters and a chicken writes them. No account and no backend, the whole note lives in the URL.
> https://chicken-scratch.vercel.app
> Code: https://github.com/ishaan-cherukuri/chicken-scratch
> Send me a note back, I want to see how bad everyone's handwriting is.

### 2. r/InternetIsBeautiful
https://www.reddit.com/r/InternetIsBeautiful/

**Rules: unconfirmed.** One maker says a post was [removed under a 90/10 self-promotion rule](https://www.indiehackers.com/post/353k-views-11-hours-at-the-top-of-subreddit-e8724aaa22).
If your account has little other activity, comment around the site for a few days first.

> Title: I made a site that sends notes in your own handwriting. You only draw the letters the note uses.
>
> Comment: I'm a high school student and I made this. Type something, draw each letter once with your finger, and it gives you a link that
> writes the note out. No sign-up. The note is stored in the link itself, so anyone with the link can read it. Works best on a phone.

### 3. r/SideProject
https://www.reddit.com/r/SideProject/

**Rules: unconfirmed.** A [2026 guide](https://saascity.io/blog/best-subreddits-promote-startup-2026) calls it one of the most welcoming to people
sharing their own work. Stay around to answer comments.

> Title: Chicken Scratch: type a note, scribble its letters, send it in your own terrible handwriting
>
> There are good tools that turn your handwriting into a font. I wanted the bit after that: sending someone a note. You draw only the letters
> your message needs, about ten for a short one, and the link plays it back stroke by stroke. They can write back in theirs.
> No backend. Strokes get simplified until the link fits in a Discord message.
> What would make you send one to someone? https://chicken-scratch.vercel.app

### 4. Penpals, Journaling, and Stationery (Discord)
https://discord.com/servers/penpals-journaling-and-stationery-588241436697427968

**Rules: unconfirmed**, they are only visible inside. Read them and ask a moderator before sharing.

> Hi, is it OK to share something I made? It's a free page where you draw your letters and send a short note in your handwriting as a link. It's
> not a replacement for real post, more for the days between letters. Happy to skip it if it doesn't fit here.

### 5. Hacker News, Show HN (later, not today)
https://news.ycombinator.com/showhn.html

**Rules (read 28 Dec 2026):** it must be something "you've worked on personally and which you're around to discuss", "Don't post
quickly-generated one-offs", no sign-up walls, and never ask friends to upvote. The
[guidelines](https://news.ycombinator.com/newsguidelines.html) also say "Please don't put generated text in HN posts. Write your text yourself."

So there is no draft here on purpose. Put a week of your own work into it first, then write it yourself. Things worth covering:
- why a note and not a font (Ductus got 480 points there in November, so mention it)
- how a note fits in a URL, and what gets thrown away to make it fit
- one thing you changed after watching a real person use it

## Text to 10 friends

Send each of them a **real note** made on the site, not the homepage. Then, if they ask:

> made this. you scribble the letters and it writes your note out. send me one back, i need to see your handwriting

## 20-second video

Film a phone from above with your real finger.

| Time | Shot |
|---|---|
| 0 to 3s | The chicken's "happy new year, nerd" writes itself |
| 3 to 7s | Your finger scribbles an ugly "h". It appears in the note |
| 7 to 12s | Sped up: the rest of the letters, the note turning into yours |
| 12 to 14s | Tap Send it |
| 14 to 19s | A friend's phone: they open the link, the note writes itself, they laugh |
| 19 to 20s | chicken-scratch.vercel.app |

## First 7 days

Vercel dashboard > chicken-scratch > Analytics. It is already on.

- **Visitors to `/`**: people who saw the maker
- **Visitors to `/n`**: people who opened a note. This is the number that matters. Senders checking their own note count too, so read it as a ceiling.
- GitHub issues, and what friends say without being asked

| Result by day 7 | Do this |
|---|---|
| `/n` visitors are at least 30% of `/` visitors, and strangers are sending notes | **Continue.** The loop works. Ask what they'd send next |
| 100+ people on `/` but `/n` is under 10% of that | **Change.** They like the toy but don't send. Watch three people use it and find where they stop |
| Under 50 visitors after three posts and ten texts | **Drop it**, or try one completely different place first |

These cut-offs are my guesses, not industry numbers.
