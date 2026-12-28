# Design

**The idea:** a penmanship worksheet that has given up on you. Handwriting practice paper is the one
surface built for this exact job, so its ruled lines do real work: they show where a letter sits.

## Colour
| Token | Value | Use |
|---|---|---|
| yolk | `#FFC629` | the page, edge to edge |
| shell | `#FFFFFF` | paper, the only white thing |
| ink | `#1C2050` | text and pen strokes |
| comb | `#C4261D` | one primary button, nothing else |
| rule | `#9CC3E6` | the practice lines |
| pencil | `#7F85A6` | letters the chicken is still writing for you |

## Type
Andika, one family in two weights, self-hosted. SIL drew it for people learning to read, so its
letterforms are the ones a worksheet would use. The wordmark is written by the app's own stroke
engine. All other handwriting on the page is the product, never decoration.

## Space
4px base. Small gaps inside a group (8), large ones between groups (24 to 40). On a phone the note, the
letters and the pad fit on one screen. On a desk they sit side by side.

## Motion
One thing moves: ink. Notes write themselves stroke by stroke in writing order. Nothing else fades
or slides in. With reduced motion on, the note is simply there.

## Voice
Short and a bit rude about everyone's handwriting, especially the chicken's. Buttons say what they do:
"Rub out", "Send it", "Write back". Errors say what to do next.
