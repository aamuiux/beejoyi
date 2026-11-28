# New pages and flows: strategy notes (28 Nov 2026)

One note per page, kept short. Each page has one job.

## Menu
Contests · Games · Showcase · Pricing. "Results" left the menu (results live on each contest page and in Showcase). "For institutions" opens Pricing on the Institutions tab.

## Showcase: `/showcase`
**Job:** show what winning looks like, so a student thinks "I could do that".
- One bold idea: a slider of the month's first-place entries, each in a big frame with its score and the judge's note (swipe, arrows, dots; no auto-play).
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

## Out of scope
Real authentication, payment verification, playable games, the parent dashboard `/me`.
