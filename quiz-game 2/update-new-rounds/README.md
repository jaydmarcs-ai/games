# Guess the Quiz (Netlify)

Live quiz for events: 100 questions in 4 rounds, one phone per team, and a host/projector screen.
The pages are static files; the game runs as a Netlify Function with the live state kept in Netlify Blobs.
Screens ask for updates about once a second (much slower during the break).

## Deploy
1. Put this folder in a Git repo and connect it to Netlify (or run `npm install` then `netlify deploy --prod`).
2. In Netlify: Site configuration > Environment variables, add `ADMIN_PIN` (required, the host's PIN) and
   optionally `ADMIN_NAME` (defaults to Ibrahim). Redeploy after adding them.
3. Addresses (replace YOUR-SITE):
   - Teams (one phone per team): `https://YOUR-SITE.netlify.app`
   - Host / projector: `https://YOUR-SITE.netlify.app/host`
   - Edit the questions: `https://YOUR-SITE.netlify.app/questions`
   - Add the pictures: `https://YOUR-SITE.netlify.app/images`

## The four rounds
1. **General knowledge** (30 questions). Every team answers every question.
2. **Claim your category** (10 categories: Sports, History, JW, Entertainment, Science, Geography, Music, Kenya, Mathematics, Think Hard).
   A team is drawn at random and chooses a category on its phone (15 seconds, then a free one is assigned; the host
   can also choose for it). It then plays that category straight away, alone: 4 of its questions, one after another,
   and no other team can answer them (their phones show a watch screen). When it is done, the next team is drawn
   from those who have not played yet. A category that has been chosen is taken, so no other team can choose it.
   Only the team that is playing scores. With 8 teams that is 32 questions. Change the 4 with "Questions each
   team plays" on the Questions page. **A 30 minute break follows this round.**
3. **Guess the place** (20 questions). A famous building or landmark in Kenya is shown; teams pick its name.
4. **Guess your artist** (18 questions). Painters, composers and musicians from the 1800s to today. Only part of
   the face is shown (the eyes, the smile, or half the face); the full picture appears with the answer.

Between rounds the projector shows the standings and what each team gained that round.

## The break
After round 2 the projector and every phone show a 30:00 countdown. Nothing starts by itself when it hits zero:
the host presses "Start round 3". The host bar also has "Add 5 minutes". During the break phones download the
round 3 pictures, so the first one appears instantly. Change the break on the Questions page.

## Question kinds
- **Multiple choice:** 2 to 4 answers, one right.
- **Typed number:** players type digits, for example "How many books are in the Bible?". Exact by default; "counts
  if within" accepts near answers.
- **Typed words:** players type a word or a name, for example "Who built the ark?". You list every spelling that
  counts (capital letters, accents and punctuation are ignored when answers are checked).
- **No saved answer:** leave the answer blank (typed number) or the accepted answers empty (typed words) and you
  settle it live. When the question closes the host screen shows what each team typed. For a typed number, type
  the correct number and press **Confirm answer**. For typed words, tick the teams whose answer was right and press
  **Confirm**. Points are awarded then (the speed bonus still counts). **No points for this one** skips scoring,
  and the host cannot move on until one of the two is done. The host's lobby lists these questions as a reminder.
  The four "Njakai" questions and "Name three of the twelve apostles" work this way.

## Editing the questions (the easy way)
Open the Questions page (there is also a button in the host's lobby) and enter the admin PIN. Nothing changes in
the game until you press **Save changes**.
- **Pick a round** with the tabs. Round 1 is a list of questions; round 2 has categories, each with its own questions;
  rounds 3 and 4 are lists of pictures with the name that goes with each.
- **Edit** the wording, the answers (tap the round button next to the right one), or the seconds. **Delete** removes a
  question. **Add a question** adds a blank one; choose its kind at the top of the card.
- **Categories:** rename, add or delete them. Each team that picks a category plays "Questions each team plays" of
  its questions (a warning appears if a category has fewer than that).
- **Pictures:** adding a picture adds a slot for it, then upload its image on the Pictures page. The wrong options
  come from the other names (and the "extra wrong answers" list at the bottom of the round), preferring the same group.
- **Round settings:** title, intro text, seconds per question, and the break after the round (in minutes).
- If something cannot be saved, a red message says exactly which question to fix, and nothing is changed.
- **Between games only:** while a game is running, saving is locked (End game or clear it first).
- **Download a backup** saves your questions to a file; **Load from a file** brings them back (then press Save changes).
- **Back to the original questions** throws your edits away and returns to the questions that shipped with the game.
- Once you have saved edits, they are what the game uses. A newer `questions/quiz.json` uploaded to GitHub will not
  replace them unless you press "Back to the original questions" first, or load it with "Load from a file".

## Adding the pictures (the easy way)
Open the Pictures page and enter the admin PIN. It lists every picture with the name it must show, in a section
for each picture round.
- **One at a time:** press **Choose picture** on a card and pick the file from your computer or phone.
- **Many at once:** press **Choose many pictures at once** and select all the files together. Name them by number
  (`01.jpg`, `02.png`, `place-3.png`): each goes to the slot with that number. Files without a number are skipped
  and listed.
- Big pictures are shrunk automatically. PNG, JPG, WEBP and SVG all work.
- For the artist round use a normal portrait (head and shoulders, face in the middle, upright). The card shows a
  preview of how it will be cropped during the question; if the face is not where the crop expects it, use a
  different picture.
- **Replace** swaps a picture, **Remove** puts the grey placeholder back. Changes are live straight away.
- A slot with no upload falls back to the placeholder (or to a file in `public/img/<folder>/` if you add one in GitHub).

### Round 3: places
| No. | Name |
|---|---|
| 01 | KICC |
| 02 | Times Tower |
| 03 | Britam Tower |
| 04 | Parliament Buildings |
| 05 | State House |
| 06 | Nyayo House |
| 07 | Fort Jesus |
| 08 | Gedi Ruins |
| 09 | Bomas of Kenya |
| 10 | Karen Blixen Museum |
| 11 | Nairobi National Museum |
| 12 | Holy Family Basilica |
| 13 | Jamia Mosque |
| 14 | All Saints Cathedral |
| 15 | Kasarani Stadium |
| 16 | Nyayo National Stadium |
| 17 | SGR Nairobi Terminus |
| 18 | Mombasa Tusks |
| 19 | Uhuru Gardens |
| 20 | Kenya National Theatre |

### Round 4: artists
| No. | Name |
|---|---|
| 01 | Ludwig van Beethoven |
| 02 | Frédéric Chopin |
| 03 | Vincent van Gogh |
| 04 | Claude Monet |
| 05 | Pablo Picasso |
| 06 | Frida Kahlo |
| 07 | Louis Armstrong |
| 08 | Elvis Presley |
| 09 | Bob Marley |
| 10 | Michael Jackson |
| 11 | Freddie Mercury |
| 12 | Whitney Houston |
| 13 | Miriam Makeba |
| 14 | Fela Kuti |
| 15 | Lucky Dube |
| 16 | Tupac Shakur |
| 17 | Beyoncé |
| 18 | Nyashinski |

Check that each picture really matches its name. The pictures themselves are not included.

## Other rules
- Up to 8 teams, up to 4 members each. The team's phone enters the team name and the member names.
- The host can start with any number of teams (at least 1). After the start, no new teams can join.
- Before answering, the phone picks which member is answering (it starts on whoever has answered the fewest
  times). The first answer locks in the team's answer. The projector shows who answered.
- A question closes after its time limit, or once every team that can answer has answered.
- Score: 10 points for a correct answer plus up to 5 speed bonus (shrinks as the clock runs down).
- Ties: the team with the faster total time on correct answers wins. If still level, teams share the title.
- If a team's phone dies, a new phone types the exact team name and confirms to take over.
- The final leaderboard stays up until the host picks "Play again" or "Clear teams".

## Host controls (bottom bar)
Start game, Close question now, Next question, Draw the next team, Finish round, Start round N, Add 5 minutes,
Pick (for the team choosing), Confirm answer / Confirm / No points for this one, End game, Play again with the same
teams, Clear teams and start over. In the lobby, "Remove" kicks a team.

## Test without Netlify
`npm test` plays full simulated games against the same server code, including the editor, the pictures and the
typed answers.

## Cost note
About one function call per second per screen while a question is open: roughly 10 per second with 8 teams
plus the host, around 36,000 an hour. During the 30 minute break it drops to about 2 per second. Change the
numbers in `pollDelay()` in `public/shared.js` to trade speed for fewer calls.
