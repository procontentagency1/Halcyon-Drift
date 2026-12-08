# Writing people and words in Halcyon Drift

**Read this before you write any line, letter, scene or event.** It sets how deep the writing goes,
with Stardew Valley as the close reference for depth and structure. Every word is our own: never copy
or closely paraphrase another game's lines, names or characters. Written 8 December 2026 at the owner's
request; the line counts are targets to reach by 1.0, version by version (see "Depth plan" in
`docs/design/depth.md`).

The world, the story and every person are in `docs/DESIGN.md` (Vision to 1.0) and `docs/design/world.md` (World and story, People,
Faith and kindness). This file says **how** to write them.

## What makes the writing deep

Stardew's people feel real because of a few habits. We use the same habits:

1. **Everyone has a private weight.** A worry, a loss, a fear or a regret they do not say on day one.
   It comes out slowly as hearts grow. (For example, proposed: Marisol is afraid the harbor will empty
   out after she is gone.)
2. **Everyone has a voice you could pick out blind.** Word choice, rhythm, a habit of speech, topics
   they always return to. Cover the name: you should still know who said it.
3. **The world changes what they say.** Season, weather, the moon, the hour, where they stand, how
   close you are, what just happened in the story, what you have built or caught.
4. **People talk about each other.** Each person mentions at least three others, with an opinion.
   Families, old friendships, small rivalries and debts tie the town together.
5. **They notice you.** Your Kettle, your garden, your catches, your kindness, how long you have been
   away. Lines that react to the player feel like being seen.
6. **Small lines, rarely repeated.** Most lines are one or two short sentences. Depth comes from the
   number of lines and how well they are aimed, not from long speeches.
7. **Warmth with an edge of melancholy and humour.** Cozy is not sugary. People get tired, grumpy,
   embarrassed and sad, and they laugh.

## Before writing a person: the character sheet

Every person needs a sheet (in `docs/design/world.md`, People, or a sub-heading under it) before any line is
written. Keep it short:

| Field | Example (Marisol; a proposal until the owner confirms it) |
|---|---|
| Role and place | Runs the general store at Lantern Harbor |
| Voice: three traits | Brisk, motherly, teases with a straight face |
| Words she uses / never uses | "sailor", "love", coffee as a measure of time / never swears, never says "awesome" |
| Want (what she says she wants) | A busy harbor again |
| Need (what she really needs) | To let others carry some of the load |
| Private weight | Afraid the harbor dies with her; kept the store open alone through the Quiet |
| Secret (revealed at 8 hearts) | She almost sold the store the year Wren left |
| Ties to others | Wren (oldest friend), Tobi (bickers like siblings), Mira (worries she works too hard), the twins (spoils them) |
| Daily life | Routine per hour; where she is in rain |
| Gift tastes | loved / liked / neutral / disliked items, with a reason that fits her |
| Faith (if shown) | How it shows in behaviour only; see Faith and kindness |
| Arc over 10 hearts | From "I can manage" to asking the player and the town for help |
| Look (the body kit, `docs/design/world.md`) | Age, height, build, hair and headwear, clothes, signature colour, prop, idle action: adult, medium, round; bun with a scarf, apron; teal; the coffee pot; wipes a cup |

## Kinds of lines and how many

Targets per person **by 1.0**. A version builds toward them; "year one complete" (0.7 for the Lantern
Harbor people) is roughly half.

| Kind | Core resident | Town resident | Visitor (Ondo) |
|---|---|---|---|
| First meeting | 2 | 1 | 1 |
| Daily pool: per season × 3 heart bands (0–3, 4–7, 8–10), 4 each | 48 | 24 (2 bands) | 16 |
| Time of day and place chatter (spoken aloud) | 12 | 6 | 6 |
| Weather (rain, fog, storm, heat) | 8 | 4 | 4 |
| Moon (full, new) and their birthday | 6 | 3 | 2 |
| Gift reactions: loved, liked, neutral, disliked, 2 each | 8 | 8 | 8 |
| Festivals, 1 to 2 per festival | 10 | 6 | 4 |
| Story beats, 2 per chapter | 16 | 8 | 4 |
| Noticing the player (Kettle upgrades, homestead, deep caves, rare catches, Collections, a long absence) | 12 | 6 | 6 |
| Thanks for kindness (Faith and kindness) | 6 | 4 | 2 |
| Heart scenes at 2, 4, 6, 8 and 10 hearts, about 10 lines each | 50 | 2 scenes (20) | 3 scenes (30) |
| Letters by Penny | 4 | 2 | 2 |
| Year two variations | 10 | 4 | 4 |
| **Total, about** | **190** | **95** | **85** |

For scale: Marisol has about 30 lines today, Tobi about 25, Pell about 20, Mira, Kiki and Bas about 5.

## How a line is chosen (for the code, proposed for 0.7)

Today `CHATTER` lines carry `t`, `when` and `if`. To hold the pool above, each line gets optional
conditions: `season`, `wx` (weather), `hearts: [min, max]`, `moon`, `place`, `flag` (a story or player
flag), `once` (shown one time only) and `year`. The chooser:

1. Takes every line whose conditions all hold.
2. Prefers the most specific (more conditions met wins), so a "rainy day at 6 hearts in Autumn" line
   beats a generic one.
3. Skips lines shown in the last 7 days; `once` lines never repeat.
4. Falls back to the general pool, so a person is never silent.

Lines live in the data files, one per line of code, so any agent can add more without touching logic.

## Heart scenes

- **Five per core resident** at 2, 4, 6, 8 and 10 hearts; each **reveals one layer**: 2 a habit, 4 a
  joy, 6 a worry, 8 the secret, 10 the arc resolved with a keepsake.
- About 10 lines, in a place that fits the person, at a time of day that fits.
- **One choice** in most scenes, two or three answers. The answer changes one later line or a small
  reaction, never punishes (no friendship lost for an honest answer).
- Other people may appear: scenes are where the town's ties show.
- Friendship only: no romance, ever.

## Letters, events and the world

- **Penny's letters:** recipes from friends after a heart level, thanks after a kindness, invitations
  to festivals, news after a story beat, Wren's letters (his voice is the gentlest in the game).
- **Daily surprises and festivals** each get a few lines from the people present, so the town reacts.
- **After a story beat,** every person who would know gets one line about it within a week.

## Style rules

1. **Short.** One or two sentences, at most about 90 characters per speech bubble so it fits a phone;
   scenes may run to two short sentences per box.
2. **Plain English**, warm, concrete: things, places, smells, weather. No lore dumps; one fact per line.
3. **Show, don't explain.** "I left the lamp on for Wren for a year. Silly." beats "I miss Wren."
4. **Each line could only be said by this person.** If anyone could say it, rewrite it.
5. **Point at the world:** name a fish, a place, a person or the season when it fits.
6. **Humour and sadness** both belong; neither is cruel. Nobody mocks a person, a faith or a body.
7. **Never:** romance, swearing, alcohol, gambling, sermons. Faith is shown in behaviour only and
   follows Faith and kindness in `docs/design/world.md`; the owner reviews every line touching any faith.
8. Game text uses `·` as a separator and no em dashes in short UI text.

## Checklist before a batch is done

- [ ] The person has a character sheet, and the lines match its voice traits.
- [ ] Cover the names: each line still sounds like its speaker.
- [ ] Every season, every heart band and every weather has lines; nobody repeats within a week.
- [ ] At least three other people are mentioned across the batch.
- [ ] At least one line notices something the player did.
- [ ] No line is longer than a phone bubble; no lore dump.
- [ ] Nothing copied or closely paraphrased from another game.
- [ ] Faith lines marked for the owner's review.

## Example: one moment, one voice each

Rain in Autumn, 6 hearts:

- **Marisol:** "Rain again. I put the coffee on twice already. Don't tell Tobi."
- **Tobi:** "Good. Rain shows me every leak you've been hiding from me."
- **Mira:** "The cat found the driest crate on the pier. She always does."
- **Pell:** "Wren liked rain on the lamp glass. Said it sounded like applause."

## How to work

1. Write per person, per version, in batches that match the version (0.7: year one for Lantern Harbor).
2. Run the checklist, then show the owner a sample of 10 lines per person before adding the rest.
3. Put the lines in the data files; add a test that every person has lines for every season and heart
   band the version promises.
