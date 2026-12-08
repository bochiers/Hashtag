# English Copy: HASHTAG (Offline English Course)

English counterpart of `docs/copy.md`, written for the language switch (ID / EN). It mirrors the Indonesian structure section by section, plus every string that lives outside `docs/copy.md` today (form validation, WhatsApp preview, syllabus drawer, calculator micro-labels, footer headings, aria labels). Facts and numbers come from `docs/product-spec.md` and are identical in both languages.

Conventions used in this file:
- Each string is the final UI text. Nothing here is a draft.
- Placeholders stay honest: `[Branch address to be announced]` and `[Admin contact to be announced]`. Never replace them with invented data.
- Currency stays in Rupiah with Indonesian digit grouping (`Rp 2.160.000`) in both languages. See "Implementation notes for fullstack" at the end.

---

## 0. Language switch and meta

- Switch control (1 line, in Navbar and mobile drawer): `ID | EN`
- Switch aria-label when English is active: `Switch language to Bahasa Indonesia`
- Switch aria-label when Indonesian is active: `Ganti bahasa ke English`
- `<html lang>`: `en` when English is active, `id` otherwise
- Page title: `HASHTAG | Offline English Course`
- Meta description: `Face-to-face English classes in small groups. Choose a program, class format, and schedule, and see the full price before you register.`

---

## 1. Navbar

- Brand: `HASHTAG`
- Brand subtitle: `Offline English Course`
- Link 1: `Offline Method` (`#metode`)
- Link 2: `Packages & Pricing` (`#paket`)
- Link 3: `Schedule & Flow` (`#jadwal`)
- Link 4: `FAQ` (`#faq`)
- CTA button (1 line): `Book an Offline Trial` (`#daftar`)
- Desktop nav aria-label: `Main navigation`
- Mobile nav aria-label: `Mobile navigation`
- Menu button aria-label (closed): `Open navigation menu`
- Menu button aria-label (open): `Close navigation menu`

---

## 2. Hero

- Headline (2 lines max):
  `Learn English face to face, in a small class.`
- Subtext (19 words, limit 20):
  `Practice pronunciation and conversation with a teacher in the HASHTAG classroom. See your package price before you sign up.`
- Primary CTA (1 line): `Book an Offline Trial`
- Secondary CTA (1 line): `Estimate Package Cost`
- Hero image alt:
  `A small group practicing English together in a bright HASHTAG classroom.`

---

## 3. Offline Method (`#metode`)

- Eyebrow: `FACE-TO-FACE CLASSES`
- Title: `Why learning in a classroom is still hard to replace`
- Intro:
  `Many people have memorized vocabulary from apps and still stop mid-sentence when someone talks to them. In an offline class there is no mute button to hide behind when it is your turn to speak.`
- Image alt:
  `A teacher and students practicing pronunciation face to face at a discussion table.`

Four points (modular layout, not three equal cards):

1. Title: `Pronunciation corrected on the spot`
   Description: `Your teacher hears exactly how you say the sounds you tend to mix up, and fixes them right there, before the habit sticks.`
2. Title: `Even speaking turns in a small class`
   Description: `Regular classes have at most 6 students. In a 90-minute session, everyone still gets enough time to practice.`
3. Title: `Conversation practice with no audio lag`
   Description: `You practice answering a real person, with eye contact, body language, and the pace of an ordinary conversation at the office or in public.`
4. Title: `Printed module and paper notes`
   Description: `Every program comes with a printed workbook, already included in the package price, so you can write notes by hand without phone notifications pulling your attention.`

---

## 4. Packages and Dynamic Pricing Calculator (`#paket`)

- Title: `Choose a package and work out the price yourself`
- Subtitle:
  `The price depends on class format, course length, and how many sessions you take each week. The figures shown are the official base rates, and the admin team can update them through the configuration.`

### Control labels
- Program: `1. Course program`
- Format: `2. Offline class format`
- Duration: `3. Package length`
- Frequency: `4. Sessions per week`

### Class formats
- `Small Group` / capacity `Max. 6 people` / summary: `Learn with classmates at your level, with an even share of speaking practice.`
- `Semi-Private` / capacity `2-3 people` / summary: `A good fit if you sign up with a coworker, partner, or close friend.`
- `Private 1-on-1` / capacity `1 person` / summary: `One teacher dedicated to one student, with a more flexible schedule.`

### Package length
- `1 Month` / note: `No long commitment` / short label: `1 mo`
- `3 Months` / note: `Save 10%` / short label: `3 mo`
- `6 Months` / note: `Save 15%` / short label: `6 mo`

### Sessions per week
- `2x / week`: `8 sessions per month (90 minutes each)` / short label: `2x/wk`
- `3x / week`: `12 sessions per month (90 minutes each)` / short label: `3x/wk`
- Inline helper under each option: `{n} sessions / month`

### Summary panel
- Total: `Estimated total`
- Monthly: `Monthly equivalent`
- Per session: `Rate per session (90 minutes)`
- Total sessions: `Total sessions` / value format: `{n} sessions ({h} hours)`
- Duration discount: `Duration discount` / value format: `-{amount} (Save {percent})` or `0%`
- Included: `Included`
- Included value: `Printed module + placement test (Rp 0)`
- Included note: `The printed module and the initial placement test are included. No extra registration fee.`
- Baseline note: `The rates above are baseline estimates. The HASHTAG team can adjust them at any time.`
- Select CTA (1 line): `Choose This Package`
- Syllabus CTA (1 line): `View Syllabus`
- Private-only lock note: `This program is available only as Private 1-on-1.`
- Program card price line: `From {price} / session`

### Syllabus drawer
- Title: `{course name} Syllabus`
- Description: `{level} · {minutes} minutes per face-to-face session`
- Footer rate label: `Small Group base rate`
- Footer rate value: `{price} / session`
- Footer CTA (1 line): `Choose This Package`
- Outcome box title: `Learning Outcome`
- Module list title: `Module Overview`
- Module session count: `{n} sessions`
- Module outcome prefix: `Outcome:`

### Program 1: Daily Conversation
- Tagline: `Speak and listen more fluently in everyday conversation.`
- Description: `Builds fluent speaking and listening for daily conversation, travel, and casual chat.`
- Level: `Beginner to Intermediate (A1-B1)`
- Skills: `Speaking`, `Listening`, `Pronunciation`, `Situational vocabulary`
- Outcome: `You can start a conversation, ask questions, and respond without translating word by word in your head.`
- Modules (8 sessions):
  1. `Sessions 1-2: Word sounds and basic intonation`
     Focus: `Vowel and consonant sounds that are often confused`, `Question intonation`, `Natural introductions`
     Outcome: `More aware of the sounds you tend to mix up when opening a conversation.`
  2. `Sessions 3-4: Everyday service conversations`
     Focus: `Situations at cafes and on public transport`, `Making appointments`, `Politely asking someone to repeat or explain`
     Outcome: `Ask about service details and answer back without hesitating.`
  3. `Sessions 5-6: Telling a story in order`
     Focus: `Daily routines`, `Past experiences`, `Future plans`
     Outcome: `Tell a short story with a clear timeline.`
  4. `Sessions 7-8: Light discussion and review`
     Focus: `Simulated small-group discussion on easy topics`, `Individual pronunciation review with the teacher`
     Outcome: `Leave with personal improvement notes for the next sessions or level.`

### Program 2: General English Foundation
- Tagline: `A balanced base in grammar, reading, writing, and speaking.`
- Description: `Strengthens grammar, vocabulary, reading, writing, and speaking from the ground up.`
- Level: `Beginner to Upper Intermediate (A1-B2)`
- Skills: `Grammar in context`, `Reading`, `Writing`, `Listening & Speaking`
- Outcome: `You understand core sentence patterns in real contexts and can write a short paragraph with correct structure.`
- Modules (8 sessions):
  1. `Sessions 1-2: Basic sentence patterns and core tenses`
     Focus: `Core sentence structure`, `Using tenses in real conversation`, `Everyday work vocabulary`
     Outcome: `Use sentence patterns without memorizing rigid formulas.`
  2. `Sessions 3-4: Reading texts and active Q&A`
     Focus: `Finding the main idea of short texts`, `Active question-and-answer practice in class`
     Outcome: `Understand short readings faster and comment on them out loud.`
  3. `Sessions 5-6: Writing short paragraphs`
     Focus: `Choosing the right linking words`, `Building a short paragraph`, `Correcting common writing mistakes`
     Outcome: `Produce short pieces of writing that are tidy and easy to read.`
  4. `Sessions 7-8: Combined practice and level review`
     Focus: `Reading a text, then discussing it aloud`, `Feedback on your level progress`
     Outcome: `Know whether you are ready for the next level or a specialized program.`

### Program 3: Career & Business English
- Tagline: `Work meetings, office email, presentations, and interviews.`
- Description: `Focused practice for office meetings, email correspondence, short presentations, and job interviews.`
- Level: `Pre-Intermediate and above (A2+)`
- Skills: `Office meetings`, `Professional email`, `5-minute presentation`, `Job interviews`
- Outcome: `You speak up in meetings more calmly, write clear work emails, and feel ready for an interview in English.`
- Modules (8 sessions):
  1. `Sessions 1-2: Writing emails and meeting summaries`
     Focus: `Request and follow-up emails`, `Polite refusals`, `Summaries of meeting results`
     Outcome: `Write concise, professional office correspondence.`
  2. `Sessions 3-4: Communicating in work meetings`
     Focus: `Meeting language, in person and online`, `Interrupting politely`, `Expressing disagreement`
     Outcome: `Stay active in team discussions without sounding stiff or too blunt.`
  3. `Sessions 5-6: Short presentations and Q&A`
     Focus: `Building a 5-minute presentation`, `Reading simple figures aloud`, `Handling audience questions`
     Outcome: `Deliver the main points of a presentation in a clear structure.`
  4. `Sessions 7-8: Interview or negotiation simulation`
     Focus: `Job interview simulation`, `Client negotiation based on each student's field`
     Outcome: `Better prepared to answer tough questions in realistic work scenarios.`

### Program 4: IELTS & TOEFL Preparation
- Tagline: `Strategies for all four test sections, essay feedback, and mock tests.`
- Description: `Deeper work on strategies for the four test sections, question pattern analysis, essay feedback, and timed simulations.`
- Level: `Intermediate and above (B1+)`
- Skills: `Listening`, `Reading`, `Writing Task 1 & 2`, `Speaking / Structure`
- Outcome: `You understand how examiners score and get used to managing your time in Listening, Reading, Writing, and Speaking.`
- Modules (8 sessions):
  1. `Sessions 1-2: Score mapping and Reading techniques`
     Focus: `Baseline score mapping`, `Introduction to the test format`, `Skimming and scanning techniques for Reading`
     Outcome: `Find key information in long passages faster, within the time limit.`
  2. `Sessions 3-4: Listening distractor patterns and exam grammar`
     Focus: `Listening distractor patterns`, `Strengthening exam sentence structure`
     Outcome: `Lose fewer points when information changes in the audio.`
  3. `Sessions 5-6: Writing Task 1 and Task 2 frameworks`
     Focus: `Essay structure for Task 1 and Task 2`, `Sentence-by-sentence grammar checks`
     Outcome: `Build arguments and data summaries that match the scoring criteria.`
  4. `Sessions 7-8: 1-on-1 Speaking simulation and mini mock test`
     Focus: `1-on-1 Speaking interview simulation`, `Timed mini mock test practice`
     Outcome: `Get used to the pace and time pressure of the official exam.`

### Program 5: Custom Private Intensive
- Tagline: `A 1-on-1 program built around your deadline and your materials.`
- Description: `Face-to-face 1-on-1 classes with content and schedule built around your target deadline.`
- Level: `All levels (initial assessment)`
- Skills: `Custom curriculum`, `1-on-1 speaking`, `Your real documents`, `Flexible schedule`
- Outcome: `Focused progress for urgent needs such as a scholarship interview, a presentation to leadership, or a work relocation.`
- Format note: `This program is available only as Private 1-on-1.`
- Modules:
  1. `Stage 1: Initial assessment and target mapping`
     Focus: `1-on-1 assessment`, `Mapping skill gaps`, `Setting weekly targets with the teacher`
     Outcome: `A written study plan that fits your deadline.`
  2. `Stage 2: Practice with your own materials`
     Focus: `Scholarship essay drafts`, `Office presentation decks`, `Interview or meeting scenarios tailored to you`
     Outcome: `Practice material you can use right away for real needs outside class.`
  3. `Stage 3: Weekly evaluation`
     Focus: `Weekly progress evaluation`, `Adjusting practice focus and a final simulation`
     Outcome: `Your specific target is reached within the agreed timeframe.`

---

## 5. Flow and Schedule (`#jadwal`)

- Title: `From level test to your first class`

Four steps:
1. Title: `Send your trial request`
   Description: `Fill in the short form below with the program and study time you want.`
2. Title: `15-minute placement test`
   Description: `A teacher chats with you briefly and gives you a few easy questions, so you join a group at a similar level.`
3. Title: `Pick a fixed schedule slot`
   Description: `Match the class time to your lecture or work hours.`
4. Title: `Start your first class`
   Description: `Come to the HASHTAG classroom, pick up your printed module, and start practicing with a small group.`

Schedule slots:
- `Morning Slot` / `09:00 - 10:30` / day summary `Mon - Fri` / audience: `For students with afternoon classes, freelancers, and intensive learners`
- `Afternoon Slot` / `16:00 - 17:30` / day summary `Mon - Fri` / audience: `For school and university students after class`
- `Evening Slot` / `19:00 - 20:30` / day summary `Mon - Fri` / audience: `For employees after work`
- `Weekend Slot` / `Saturday, 10:00 - 11:30 or 13:30 - 15:00` / day summary `Saturday` / audience: `For extra classes, Semi-Private, and Private`

- Location note: `Seat availability per intake and the classroom layout follow the branch opening schedule. [Branch address to be announced].`
- Info panel label: `Offline Classroom Information`
- Image alt: `A tidy face-to-face classroom with natural light for a small group.`

---

## 6. FAQ (`#faq`)

- Title: `Frequently asked questions`
- Subtitle: `Short answers on level placement, class size, make-up sessions, and what the package includes.`
- Image alt: `A printed module and a student's study notes in a HASHTAG classroom.`

1. Q: `What if my English is still at the very beginning?`
   A: `Every new student takes a short placement test before classes start. It is not a pass-or-fail exam. We use it to place you with people who are starting from a similar point, so the class stays comfortable.`
2. Q: `How many students are in one offline class?`
   A: `Regular Small Group classes have at most 6 students. If you want fewer, choose Semi-Private (2 to 3 students) or Private 1-on-1.`
3. Q: `What if I can't attend because of overtime or a sudden university schedule?`
   A: `If you tell us at least one day before class, you can book a make-up session in another slot during the same week, depending on availability. Private 1-on-1 students can move the schedule directly with their teacher.`
4. Q: `Does the price in the calculator include books and the placement test?`
   A: `Yes. The printed module and the initial placement test are included in the package estimate. There are no hidden registration fees.`
5. Q: `Can I pay in installments for the 3-month or 6-month package?`
   A: `Our admin team will confirm the payment scheme for 3-month and 6-month packages, including installment options, before classes begin.`
6. Q: `Where is the HASHTAG branch, and which WhatsApp number can I contact?`
   A: `The classroom address and the official admin number are still being finalized ([Branch address to be announced] and [Admin contact to be announced]). You can still build a package estimate and save your trial request through the form on this page.`

---

## 7. Trial Form (`#daftar`)

- Title: `Book a trial session and a level check`
- Intro: `Save your package and schedule choices first. Once the official contact is live, our team will confirm the class slot and meeting location.`
- Selected package card title: `Selected package`
- Sync badge: `Synced from calculator`
- Estimate label: `Package estimate`
- Address line: `[Branch address to be announced]`
- Contact line: `[Admin contact to be announced]`

### Field labels and placeholders
- Full name: `Full name` / placeholder `Example: Raka Pratama`
- WhatsApp: `Active WhatsApp number` / placeholder `Example: 081234567890`
- Email: `Active email (optional)` / placeholder `Example: name@email.com`
- Request type: `Request type`
- Program: `Program you are interested in`
- Class format: `Class format`
- Package length: `Package length`
- Sessions per week: `Sessions per week`
- Study time: `Preferred study time`
- Level: `Estimated current level`
- Notes: `Notes or learning goal (optional)` / placeholder `For example: preparing for a job interview next month, or starting from the basics`

### Select options
- Request type:
  - `Book an Offline Trial Class (Free)`
  - `Schedule a 15-Minute Placement Test`
  - `Program Selection Consultation`
- Study time placeholder option: `Choose your preferred study time`
- Study time options: `Morning Slot (09:00 - 10:30)`, `Afternoon Slot (16:00 - 17:30)`, `Evening Slot (19:00 - 20:30)`, `Weekend Slot (Saturday, 10:00 - 11:30 / 13:30 - 15:00)`
- Level:
  - `Not sure yet (take the placement test)`
  - `Beginner (starting from zero)`
  - `Upper beginner (elementary)`
  - `Intermediate`
  - `Advanced`

### Validation messages
- Name empty: `Full name is required.`
- Name too short: `Name must be at least 2 characters.`
- Name too long: `Name must be 80 characters or fewer.`
- Phone empty: `An active WhatsApp number is required.`
- Phone invalid: `Use a valid Indonesian mobile number (example: 081234567890). The +62 format also works.`
- Email invalid: `This email format looks invalid.`
- Program empty: `Please choose a course program first.`
- Notes too long: `Notes must be 400 characters or fewer.`
- Save failure: `We could not save your request on this device. Please try again.`

### Actions and states
- Helper text next to submit: `Stored on this device until the official admin contact is live.`
- Submit button (1 line): `Save Trial Request`
- Success heading: `Trial Request Saved ({id})`
- Success message: `Your trial request is saved in this browser. Because [Admin contact to be announced], you can copy the package summary below and send it to the admin once the official number opens.`
- Preview label: `Summary ready to send to admin`
- Copy button (1 line): `Copy Package Summary`
- Copied state (1 line): `Summary Copied`
- Reset button (1 line): `Edit or Start a New Request`

### WhatsApp message preview (English template)
Intent phrases used inside the first sentence:
- trial-class: `book an offline trial class`
- placement-test: `schedule an offline placement test`
- consultation: `get advice on the right program and level`

Template (lines with an empty value are omitted, same rules as the Indonesian version):
```text
Hello HASHTAG Admin, I would like to {intent phrase}.

Name: {name or -}
WhatsApp: {phone or -}
Program: {program name}
Class preference: {format}, {package length}, {sessions per week}
Current level: {level label}
Package estimate: {Rupiah amount}
Preferred slot: {slot label}
Notes: {notes}
```

Example output:
```text
Hello HASHTAG Admin, I would like to book an offline trial class.

Name: Raka Pratama
WhatsApp: 081234567890
Program: General English Foundation
Class preference: Small Group, 3 Months, 2x / week
Current level: Not sure yet (take the placement test)
Package estimate: Rp 2.160.000
Preferred slot: Evening Slot
Notes: Starting from the basics
```

---

## 8. Footer

- Brand summary: `HASHTAG is an English course built around face-to-face classes, small groups, and open pricing.`
- Column 1 heading: `Navigation` (links reuse the Navbar labels, then `Book an Offline Trial`)
- Column 2 heading: `Branch & Contact`
  - `Classroom address`: `[Branch address to be announced]`
  - `Admin contact`: `[Admin contact to be announced]`
  - `Opening hours`: `Follows the class slots (details to be announced)`
- Copyright: `© 2026 HASHTAG. Official location and contact details will be updated on this page.`

---

## 9. Implementation notes for fullstack

1. Keys: mirror the existing exports (`SITE_INFO`, `NAV_LINKS`, `HERO_CONTENT`, `OFFLINE_METHOD_CONTENT`, `PRICING_SECTION_CONTENT`, `SCHEDULE_FLOW_CONTENT`, `FAQ_SECTION_CONTENT`, `BOOKING_SECTION_CONTENT`) and the course fields in `src/data/courses.ts` (`tagline`, `description`, `levelLabel`, `skills`, `outcomes`, `syllabus[].title/focus/outcome`). One dictionary per locale keeps both languages in step.
2. Currency: keep the Indonesian format (`id-ID`, for example `Rp 2.160.000`) in both languages, as decided in the uiux entry in `docs/comms.md` (01:18). One formatter, no locale branching, and the numbers match what the admin team will quote on WhatsApp. Compact form stays `Rp2,2 jt` style or is dropped from the English UI if it looks odd next to English text.
3. Time: Indonesian uses dots (`09.00`), English uses colons (`09:00`). Slot data should store `HH:mm` and format per locale.
4. Phone: the validator accepts `08...` and `+62...` only. Keep the Indonesian placeholder number in English, since the audience is still local.
5. Day names and `Mon - Fri` come from `daySummary`. Store both strings in the slot data.
6. WhatsApp text follows the active site language. If the admin team prefers to receive Indonesian only, say so and keep the Indonesian template for the message while the rest of the UI is English.
7. The Indonesian phrase "Tersimpan aman di perangkat ini" claims security the app does not provide (data sits in `localStorage`). The English helper text says `Stored on this device` instead. Consider softening the Indonesian line to match.
8. The language preference persists in `localStorage` under `hashtag.lang` (already implemented in `src/context/language-store.ts`) and falls back to `navigator.language`, then `id`.

---

## 10. Self-audit (`avoid-ai-writing` + `humanizer`)

Run against this file and against the English strings in `docs/product-spec.md` terminology.

1. Dash check: zero em dashes (U+2014), zero en dashes (U+2013), zero double hyphens. Ranges use `to`, `-`, or a comma. Verified by script before commit.
2. Hero: headline is one sentence that fits two lines. Subtext is 19 words.
3. Banned vocabulary from the brief and the pattern catalog (`elevate`, `seamless`, `revolutionary`, `unlock`, `empower`, `tailored experience`, `journey`, `world-class`, `comprehensive`, `holistic`, `cutting-edge`, `leverage`, `robust`, `in today's fast-paced world`, `no fluff`): none present.
4. Patterns rewritten during the pass:
   - Hedged or padded openers ("Whether you are...", "It is important to note...") removed.
   - "Not just X, but Y" constructions: none. The offline-method intro states the problem and the consequence directly.
   - Rule-of-three padding: lists with three items only where the source has exactly three (for example, daily routines, past experiences, future plans).
   - Reassurance kickers ("and that's okay") not used. The beginner FAQ answer says what the test is for and stops.
   - Title Case headings: sentence case used for section titles and FAQ questions. Button labels keep Title Case as UI convention.
5. Facts: no invented statistics, alumni numbers, testimonials, addresses, phone numbers, or social accounts. Every number matches `docs/product-spec.md` (6 students, 90 minutes, 10% and 15% discounts, 2x and 3x per week, 15-minute placement test).
6. Honest placeholders appear exactly as `[Branch address to be announced]` and `[Admin contact to be announced]`.
7. Voice: second person ("you") throughout, plain verbs, concrete classroom details (mute button, speaking turns, paper notes). Nothing added that is not in the Indonesian source except the WhatsApp intent phrases and locale-specific formatting notes.
