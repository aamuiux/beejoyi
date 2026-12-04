# Beejoyi redesign roadmap

Last updated: 4 Dec 2026

## Page check fixes (4 Dec 2026)
- Homepage game cards now open /games (they pointed at sections that did not exist).
- Partner report and Studio figures stay on one line on phones.
- `html/` snapshot regenerated: tab highlights fit any width; /mentors captured logged out.

## Account menu and homepage games (4 Dec 2026)
- Studio removed from the account menu on signed-in pages; it stays in the avatar menu.
- Homepage game cards are full width on phones (art beside the words); tablet and desktop unchanged.

## Profile menus (4 Dec 2026)
- Account menu: five equal items in one white bar (icons over short names on phones, full names on desktop), Profile first. Used on all signed-in pages.
- Profile sections on phones: the same filled buttons as the desktop sidebar, two per row (founder preferred this over underlined tabs). No sideways scrolling.

## Join without "Who is joining?" (4 Dec 2026)
- The profile picker is gone from the join dialog: the logged-in account joins. Free contests confirm at once, paid ones open payment, debates still register a team.
- Nothing checks the entrant's age at join time any more.

## Winners, rounds, showcase share, quiz form (4 Dec 2026)
- Contest winners are compact cards side by side (2 on phones, 3–4 on desktop) so a long list fits; the thinking behind the work folds open. Samples now include 4th, 5th and a special mention.
- Rounds are three columns side by side (founder chose this over the vertical timeline); phones swipe sideways, starting on the running round.
- Showcase cards and monthly picks have a share button (phone share sheet, else copy link).
- Quiz contests: step 2 of the form is the quiz (start, 20-minute clock, one question at a time, question map). Five sample questions per subject; no scoring, payment check or set-time lock yet. State in `bj-quiz-<id>`.

## Brands, education, 404, simpler sign-up (4 Dec 2026)
- `/brands` and `/education` follow the live site's pages section by section, in the new design, bilingual. Contest cards, 1,000s of UGC, 92% sentiment, dashboard bars and "500+ institutions" are samples.
- Changed from the live copy: "universities" dropped (audience stops at HSC), "voting or judging-based events" is now "judged events", the unfinished "Guess Price" line is now "ask about launch discounts".
- Linked from the footer and the homepage institutions band.
- Branded 404 page (`app/not-found.tsx`): drawn art, contest search, home button, quick links.
- Register: parent role and child-profile step removed; student or institution only. Child profiles still appear in the join dialog and pricing copy.

## Contest details write-up (4 Dec 2026)
- The Details section is now one tinted "About this contest" card: opening lines, then headed blocks (registration, guidelines, submission, prizes, schedule, venue), folded behind Read more.
- Text is built from each contest's data (`contestAbout`); c1 also shows sample special attractions and media coverage. Organisers will write their own in the Studio.
- The reference's People's Choice voting prize was not added: judging is never by votes.

## Nine games on /games (4 Dec 2026)
- Added Chess, Connect Four, Memory Match, Sudoku and Tic-Tac-Toe, each with a drawn moving preview. All Games lists nine; the homepage keeps its row of four.
- New games offer vs bot (Sudoku and 2048 are solo). Minutes and "played today" counts are samples. Game screens are still not built.

## Contest details and submission form (4 Dec 2026)
- Finished contests: no side card or bottom bar; results use the full width.
- Winner cards show two scores, public and total. Places follow the judges' total; the public score never adds to it (sample numbers).
- Sticky tabs: Overview, Eligibility, Rounds, Details, Rules, Judging (finished contests add Winners first). The marked tab follows the scroll.
- Overview: rounds completed, users enrolled, submissions, competition duration, enrollment period, and How to submit with a Submit button. Logged out goes to `/login?next=…`; logged in opens the form. Quiz and debate keep the join button. Dates and counts are samples (`contestFacts`).
- Submission form follows the attached layout: title band, title, description, upload, Save draft and Publish for review, with a "Contest and round info" card. The learning card and guided prompts stay.
- The "Whose entry?" step was removed; the form starts at the learning card. It no longer asks which child profile an entry is for.
- Not built: rich-text toolbar in the description; real public voting; a payment check before the form on paid contests.

## Done ✅

| # | Page | Route | Strategy doc |
|---|---|---|---|
| 1 | Homepage | `/` | [homepage-strategy.md](homepage-strategy.md) |
| 2 | Contest listing | `/contests` | [contests-page-strategy.md](contests-page-strategy.md) |
| 3 | Contest detail + join flow | `/contests/[id]` | [contest-detail-strategy.md](contest-detail-strategy.md) |
| 4 | Entry submission | `/contests/[id]/submit` | [submission-strategy.md](submission-strategy.md) |
| 5 | Showcase | `/showcase` | [new-pages-strategy.md](new-pages-strategy.md) |
| 6 | Games (page; game screens still to build) | `/games` | [new-pages-strategy.md](new-pages-strategy.md) |
| 7 | Pricing (families + institutions) | `/pricing` | [new-pages-strategy.md](new-pages-strategy.md) |
| 8 | Become a partner | `/partners` | [new-pages-strategy.md](new-pages-strategy.md) |
| 9 | Sign up / log in (phone + code) | `/signup`, `/login` | [new-pages-strategy.md](new-pages-strategy.md) |
| 10 | Student profile | `/me` | [new-pages-strategy.md](new-pages-strategy.md) |
| 11 | Avatar menu, My Activities, My Submissions, Invitations | `/me/activities`, `/me/submissions`, `/me/invitations` | [new-pages-strategy.md](new-pages-strategy.md) |
| 12 | Beejoyi Studio dashboard (wizard still to build) | `/studio` | [new-pages-strategy.md](new-pages-strategy.md) |

The student journey works end to end: **discover → filter → read → join (pay) → submit → receipt.**

Since then (26 Nov 2026):
- **Audience is preschool to HSC.** The university age group was removed.
- **Five contest formats:** quiz, photo, video, audio and debate. Each format has its own rules, uploads, join flow and winner cards. Debate teams of three register together and win as a team.
- **Contest cards:** every card has a full-width action button.
- **Winners:** they sit side by side and show the winning photo, video or audio.
- **Homepage:** set in Anek Bangla, with a picture for each step of "কীভাবে কাজ করে".
- **Blueprint alignment.** We applied the founder's UX blueprint; see [blueprint-alignment.md](blueprint-alignment.md) and [../PRODUCT.md](../PRODUCT.md).
  - The submit page has a 3-minute learning card first, then three guided prompts, a reflection log in round 2, and photos shrunk on the phone.
  - Rubrics are scored 1–7, and each criterion says what earns a 7.
  - Multi-round contests show their rounds and the question they explore.
  - Every finisher gets a Skill Scorecard.
  - Free contests name their CSR sponsor.
  - Emoji icons are replaced with drawn SVG icons.

Since then (28 Nov 2026):
- **Menu:** Contests · Games · Showcase · Pricing ("Results" removed).
- **Join flow:** log in first, then pick who's joining, then (paid) bKash or Nagad Send Money + TrxID, then "waiting for approval".
- **Multi-round contests:** a round stepper with a full panel per round (timeline, who moves on, resources, judges).
- **Homepage:** a winner illustration in the final call to action; FAQ questions as cards with the open one highlighted and a sticky heading.

Since then (4 Dec 2026):
- **Menu:** Contests · Games · Showcase ("Pricing" removed; the "For institutions" button still opens `/pricing?for=institutions`).
- **Hero:** the age chips under search are replaced by "Running now" plus the four most-joined subjects.
- **Mission section:** drawn "Nurture · Compete · Grow" steps on the left, text and a "Learn by Doing" button on the right. The number cards are removed.
- **Homepage contests:** tabs are All · Ongoing · Upcoming. "First time? Start here" is now a Level 1 block with three starter contests; `/contests?level=1` lists them all.
- **Showcase:** search, type tabs and a filter drawer (age, subject, award), kept in the URL. Shared controls live in `src/components/filter-bits.tsx`.

Also 4 Dec 2026:
- **Homepage contests:** every tab is a two-row grid; the "Coming soon" row is gone. Five more upcoming sample contests added.
- **For parents:** the sample account card is removed; the button reads "সাইন আপ করুন".
- **Games:** "All Games" lists one wide card per game with a looping SVG preview (pausable). The leaderboard is sticky, with your own stats and vs Bot / PvP tabs (sample data).

- **Showcase:** type tabs now sit above the gallery (replacing the entry count). Every entry has its own page, `/showcase/[id]`, with the work, creator, judge's note, contest and round info, cheer and share, and related entries (sample data in `showcaseDetails`).
- **For parents:** the "several children" and bKash/Nagad/card sentences are removed.

## Next, in this order ⏭️

Each step closes a loop the previous pages already point to. Placeholder buttons in the prototype mark where they connect.

### 5. "My Beejoyi": `/me` ✅ student profile done (profile, certificates, academic, account); **parent view with child profiles still to build** ← start here
Why next: "নতুন প্রোফাইল যোগ করো", "পরে জমা দেব" and the mobile tab bar's **Profile** all lead here, and it's where a parent sees value after joining.
- Child profiles: switch, add, edit (name, class, school).
- Per child: **joined contests**, each with a status (needs submission ⏳ / submitted ✓ / feedback ready / results out 🏆), the **current round** ("রাউন্ড ২/৩") and the deadline.
- **Round feedback view:** the 1–7 score per criterion with comments, then "improve for the next round".
- **Scorecard wallet:** reuse `src/components/contests/scorecard.tsx` (download / share / verify link).
- Payments and receipts (bKash/Nagad), reminders set.
- Empty state for a brand-new parent: "প্রথম কনটেস্ট খুঁজুন".

### 6. ~~Sign up / log in~~ ✅ done 28 Nov (real OTP + accounts still needed)
- Phone number + OTP first (most parents don't use email), Google as an option.
- Ask "who is this account for?" → **parent** (then add the first child) or **student (13+)**.
- Ask for as little as possible; everything else is collected later (**Tesler's law**).

### 7. Results and certificate: `/contests/[id]/results` + `/certificates/[code]`
- Winners, scores, the child's own score and rubric feedback.
- A public certificate verification page (schools and parents verify by link or QR).

### 8. Games: `/games` page ✅ done 28 Nov; **one playable game screen still to build**
- Game tiles, weekly leaderboard, the "save your score → sign up" moment, and the end screen that leads to a real contest.

### 9. Pricing ✅ done 28 Nov (`/pricing?for=institutions`); a fuller B2B landing can follow
**Move this up to #5 if an investor or brand pitch is soon.**
- Built from the brochure: the problem (Google Forms + spreadsheets chaos), how it works in 4 steps, benefits, pricing tiers, a "Try free, approved in 24 h" call to action, and a demo request.
- Proof: verified numbers, school logos, a case study.

### 10. ~~Brands and sponsors: `/partners`~~ ✅ done 28 Nov
- Sponsorship packages, reach numbers, CSR impact report sample, contact form.

### 11. Organiser Studio (B2B app): `/studio` (dashboard ✅ done 28 Nov; create-contest wizard, entries and judging screens still to build)
- Create-contest wizard (template → rules → judging rubric → fee → publish).
- Dashboard: entries, judges, scoring, results, certificates in bulk.

### 12. Supporting pages
Showcase gallery, About, Impact & investors, FAQ, Contact, 404.

## Open items for the founder
- [ ] Verified numbers for the homepage stats strip
- [ ] 6–10 real winning entries (with parent consent)
- [ ] Partner school and brand logos we may show
- [ ] Final contest categories
- [ ] Copy the real logo into `/public` (it currently loads from preview.beejoyi.com)
- [ ] Consented photos of real students (the blueprint asks for photography; the drawn placeholders stay until then)
- [ ] Real CSR sponsors and which contests they fund (the sponsors are samples)

## How to resume on a new computer
1. Install Node.js 20+ and Git.
2. `git clone https://github.com/aamuiux/beejoyi.git`, then `cd beejoyi`, then `npm install`.
3. `npm run dev` → http://localhost:3000
4. Open the folder in Claude Code and say: **"Read docs/ROADMAP.md and design the next page."**
