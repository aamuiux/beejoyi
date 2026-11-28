# New pages and flows: strategy notes (28 Nov 2026)

One note per page, kept short. Each page has one job.

## Menu
Contests · Games · Showcase · Pricing. "Results" left the menu (results live on each contest page and in Showcase). "For institutions" opens Pricing on the Institutions tab.

## Showcase: `/showcase`
**Job:** show what winning looks like, so a student thinks "I could do that".
- One bold idea: a slider of the month's first-place entries, each in a big frame with its score and the judge's note (swipe, arrows, dots; auto-advances every 5 s, pauses on hover, focus or touch, has a pause button, and stays still with reduced motion).
- Below, an even gallery with a subject filter (counts on each chip). Cards are shared with the homepage (`WinnerCard`).
- Audio and video entries carry a format icon. Every entry is shown with parent consent.
- Empty state names the problem and offers "show all".

## Games: `/games`
**Job:** a no-sign-up break that leads back to contests.
- This week's challenge first (one game in the spotlight), then all games with skill, length and today's plays.
- Weekly leaderboard with the one reason to sign up (save your score). The play screens aren't built yet, so Play opens an honest "coming soon" dialog.
- A bridge band at the end: "enjoy playing? win real prizes" → contests.

## Pricing: `/pricing` (+ `?for=institutions`)
**Job:** answer "what does it cost me?" for families and for institutions.
- Two tabs: Students & parents (free account; per-contest fees by bKash/Nagad) and Institutions (Starter free, School monthly, Enterprise custom). The middle plan is highlighted (anchoring).
- Prices are samples until the founder confirms.
- A short pricing FAQ.

## Become a partner: `/partners`
**Job:** turn a brand or CSR team into a call.
- Dark hero with the promise and a sample CSR report as proof (numbers and district bars).
- Three ways to partner, what you get, four numbered steps (a real sequence), then a short form. Errors sit next to their fields; success says when we'll call.

## Sign up and log in: `/signup`, `/login`
**Job:** get in with as little as possible (Tesler's law).
- Phone number + one-time code, no password. Google as an option.
- Sign up asks "who is this for?": parent, student (Class 6+) or institution. Parents then add a first child (name + class), which they can skip.
- Bangla digits and +880 are accepted in phone numbers (Postel's law). Prototype: any 6 digits verify; the session lives in localStorage.

## Student profile: `/me`
**Job:** let a student find anything about their account in one or two taps.
- Header card: photo or initial, name, class and school, and a completion ring (the one number that asks for action).
- Five sections, a sticky sidebar on desktop and a scrolling row on phones, deep-linkable with `?tab=`: Overview, Certificates, Personal info, Academic, Account & security.
- Overview: completion bar plus "still to add" shortcuts that open the right form with the cursor in the right field; four stats; the two latest certificates.
- Certificates: one per finished contest, filter by result (winner, finalist, participation) with counts, score, verify code, download, copy link and the Skill Scorecard in a dialog.
- Personal and Academic: read first, "Edit" for a form; errors next to fields; a "Saved" confirmation. Group only appears from Class 9.
- Account & security: change phone (by code), set or change a password with live rule checks and show/hide, notification switches, language, log out, and a separated delete-account zone confirmed by typing.
- Signed out: a short prompt to log in that returns to `/me`.

## Signed-in area: avatar menu and account pages
**Job:** after sign-in, everything about *my* contests is one tap from the avatar.
- **Avatar menu** (Base UI Menu, keyboard friendly): name and phone, Beejoyi Studio as the one highlighted entry, then My Activities, My Submissions, Invitations (badge for new ones), Profile, Sign out. A honey dot on the avatar means an invitation is waiting.
- **Account links row** at the top of every account page, so each page is a tap from the others.
- **My Activities** `/me/activities`: the most urgent task first in a big card, then Ongoing / Upcoming / Completed tabs. Each contest shows its status (payment being verified, submission due, submitted, quiz scheduled, not started, finished) and the one next action.
- **My Submissions** `/me/submissions`: filter by status (feedback ready, being judged, scored). Each entry shows round, file and date; feedback opens with a 1–7 bar per criterion, the total and the judge's comment; "replace entry" until the deadline; "submit next round" for multi-round contests.
- **Invitations** `/me/invitations`: team, school and invite-only contest invitations with Accept / Decline; a few seconds to undo; earlier invitations below; a safety note about invites from strangers.
- **Beejoyi Studio** `/studio`: the organiser workspace. Four numbers, payment verification (approve or reject each bKash/Nagad TrxID, the other half of the join flow), judges' progress, the organiser's contests with one action each, and a two-question "New contest" dialog that creates a draft.

## Sign-in details
- The one-time code is six separate boxes: typing moves forward, Backspace moves back, paste or SMS autofill fills all six, Bangla digits work, and the sixth digit submits by itself.
- Google and Facebook sit side by side under the phone form on Log in and Sign up.

## Join flow (dialog on contest cards and pages)
1. Log in, if not already (same phone + code).
2. Who is joining (child profiles, ineligible ones disabled with the reason), or the debate team.
3. Paid contests only: choose bKash or Nagad, follow three numbered steps (Send Money to the shown number, copy button), enter the sending number and the TrxID.
4. Paid: "Waiting for approval" with a summary and status; the place is confirmed after verification, by SMS. Free: straight to "You're in".

## Homepage changes
- "The next winner could be you": a winner illustration on the left (a schoolgirl on the top step raising a trophy, friends cheering), with the honey panel, three reasons and the sign-up button on the right.
- FAQ: each question is its own card; the open one is highlighted, and the first starts open. The heading stays in view (sticky) while you scroll the questions on desktop.

## Multi-round contests (contest page)
Modelled on the live competition page: a round stepper (progress line, state on each round), and a panel per round with what to submit, who moves on, the timeline (submission, judging, results), learning resources and judges. Opens on the round running now. Dates and judges are samples.

## Homepage additions (29 Nov 2026)
- **Judges and mentors:** four drawn-portrait cards (subject, education, roles) with a profile dialog (contests judged, years, bio, subjects) and a "see all" link to `/mentors`, which filters by subject. Samples until real, consented photos.
- **Why trust Beejoyi + parents' stories:** an indigo panel with four reasons (names-hidden judging, a certificate for everyone, safe with parents in control, most contests free); a white story card overlaps it with a short quote and a video-style cover (the video is a "coming soon" dialog for now). Arrows on the card's edges, dots below, auto-advance every 8 s that pauses on hover or focus.
- **Games:** every game says how it's played (solo, vs bot, with friends); the Games page explains the two ways to play, and Play asks which mode first.

## Out of scope
Real authentication, payment verification, playable games, the parent dashboard `/me`.
