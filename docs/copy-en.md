# English Copy: HASHTAG (Offline English Course)

English counterpart of `docs/copy.md`, synced 100% to the official HASHTAG brochure (`docs/tasks/brochure-sync.md`). It covers every UI section, calculator label, core material, program description, validation message, and WhatsApp template for the `ID | EN` switch.

Conventions used in this file:
- Currency stays in Indonesian Rupiah formatting (`Rp 1.050.000`) in both languages.
- Official contact is `+62 857-9024-0414` (`https://wa.me/6285790240414`).
- Branch address is not listed on the brochure, so `[Branch address to be announced]` stays unchanged.
- Zero em-dashes, zero en-dashes, zero double hyphens, zero AI filler.

---

## 0. Language switch and meta

- Switch control (1 line, in Navbar): `ID | EN`
- Switch aria-label when English is active: `Switch language to Bahasa Indonesia`
- Switch aria-label when Indonesian is active: `Ganti bahasa ke English`
- `<html lang>`: `en`
- Page title: `HASHTAG | Offline English Course`
- Meta description: `Offline English course with Holiday and Monthly Programs, 9 core materials, and Module, T-shirt, and Camp included. Contact +62 857-9024-0414.`

---

## 1. Navbar

- Brand: `HASHTAG`
- Brand subtitle: `Offline English Course`
- Link 1: `Method & Materials` (`#metode`)
- Link 2: `Packages & Pricing` (`#paket`)
- Link 3: `Flow & Info` (`#jadwal`)
- Link 4: `FAQ` (`#faq`)
- CTA button (1 line, <= 22 chars): `Register on WhatsApp` (`#daftar`)
- Desktop nav aria-label: `Main navigation`
- Mobile nav aria-label: `Mobile navigation`
- Menu button aria-label (closed): `Open navigation menu`
- Menu button aria-label (open): `Close navigation menu`

---

## 2. Hero

- Headline (2 lines max):
  `Learn English offline in class and camp.`
- Subtext (19 words, limit 20):
  `Pick a Holiday or Monthly Program with module, T-shirt, and camp included. Check official pricing before messaging WhatsApp.`
- Primary CTA (1 line): `Register on WhatsApp`
- Secondary CTA (1 line): `Calculate Package Cost`
- Hero image alt:
  `A group of students practicing English together in a bright HASHTAG classroom.`

---

## 3. Method & 9 Core Materials (`#metode`)

- Eyebrow: `OFFLINE CLASSES & CAMP`
- Title: `Why learning in class and camp sticks faster`
- Intro:
  `Many people memorize vocabulary from apps and still freeze mid-sentence when someone talks to them. In HASHTAG's offline classes and camp, you practice directly with teachers and classmates, with no mute button.`
- Compact metrics in bento card:
  - Card 1: `9 Materials` / `core subjects covered`
  - Card 2: `Module, Shirt, Camp` / `included in main packages`
- Image alt:
  `A teacher and students practicing pronunciation face to face at a discussion table.`

### Four Offline Learning Pillars
1. Title: `Speaking and direct practice`
   Description: `Teachers hear your pronunciation and sentence structure in class and correct mistakes on the spot.`
2. Title: `Study Club and camp environment`
   Description: `Outside main class hours, you keep practicing with peers through Study Club and the camp environment in Holiday and Monthly Programs.`
3. Title: `Grammar For Speaking and Finger Method`
   Description: `Grammar is practiced through spoken examples and the visual Finger Method so sentence patterns are easier to recall.`
4. Title: `Printed module and package gear`
   Description: `Both Holiday and Monthly Programs include your study Module, HASHTAG T-shirt, and Camp access with no extra gear fee.`

### 9 Core Materials
- Sub-block title: `9 Core Materials at HASHTAG`
- Sub-block subtitle: `Core subjects taught in our regular classes to build vocabulary, speaking habits, and TOEFL readiness.`
1. `Vocabulary`: `Expanding active vocabulary for daily conversation, reading, and work situations.`
2. `Memorizing`: `Memory practice for core words and expressions so they come out faster when you speak.`
3. `Speaking`: `Face-to-face speaking drills to build fluency and quick responses.`
4. `Practicing`: `Pair and group drills to turn classroom material into everyday conversation habits.`
5. `Study Club`: `Group practice and discussion sessions with classmates outside main lessons.`
6. `Grammar For Speaking`: `Practical grammar applied directly in spoken sentences.`
7. `Writing`: `Guided practice for writing clear sentences and well-structured paragraphs.`
8. `TOEFL`: `Question pattern work, test strategies, and practice drills for TOEFL preparation.`
9. `Finger Method`: `A visual finger-guided technique for practicing sentence order, tenses, and pronunciation.`

---

## 4. Packages & Dynamic Pricing Calculator (`#paket`)

- Title: `Official HASHTAG packages and cost calculator`
- Subtitle:
  `Compare Holiday Program (1 or 2 weeks) and Monthly Program (1, 2, or 3 months), calculate the total for your group size, or pick an Other Program for admin consultation.`

### Program Category Tabs
1. `Holiday Program` (`1 & 2 Weeks · Module, T-shirt, Camp`)
2. `Monthly Program` (`1, 2 & 3 Months · Module, T-shirt, Camp`)
3. `Other Programs` (`4 Special Programs · By Inquiry`)

### Calculator Controls
- Category label: `1. Choose Program Category`
- Duration label: `2. Choose Package Length`
- Participants label: `3. Number of Participants` (`-` / `+` stepper and quick buttons `1`, `2`, `3`, `5 people`)
- Main package inclusion badge: `Included: Module, T-shirt, Camp`

### Official Holiday Program Options
- Category description: `Short intensive program during school or holiday breaks. Module, T-shirt, and Camp are included.`
- Option 1: **1-Week Package** (`Paket 1 Minggu`) / Official price: `Rp 400.000` per person (`Rp 400.000 / week`)
- Option 2: **2-Week Package** (`Paket 2 Minggu`) / Official price: `Rp 750.000` per person (`Rp 375.000 / week`, `Save Rp 50.000`)

### Official Monthly Program Options
- Category description: `Monthly offline study with longer guided practice. Module, T-shirt, and Camp are included.`
- Option 1: **1-Month Package** (`Paket 1 Bulan`) / Official price: `Rp 1.050.000` per person (`Rp 1.050.000 / month`)
- Option 2: **2-Month Package** (`Paket 2 Bulan`) / Official price: `Rp 1.900.000` per person (`Rp 950.000 / month`, `Save Rp 200.000`)
- Option 3: **3-Month Package** (`Paket 3 Bulan`) / Official price: `Rp 2.600.000` per person (`Rp 866.667 / month`, `Save Rp 550.000`)

### Official Other Programs
- Category description: `These four specialized classes adapt to each student's goal and schedule. Pricing is confirmed directly with our admin.`
- Price label: `By Inquiry`
- Card action button: `Inquire About This Program`
1. **Speaking For Job**: `Targeted speaking practice for job interviews, workplace updates, and professional communication.`
2. **English For Kid**: `English introduction and speaking practice designed for young learners step by step.`
3. **Private Class**: `One-on-one or custom offline tutoring arranged around your target and schedule.`
4. **Micro Teaching Class**: `English teaching practice with lesson delivery drills and direct feedback.`

### Calculator Summary Panel (Holiday & Monthly)
- Total label: `Total Package Cost`
- Per person label: `Rate per participant`
- Equivalent rate label: `Average per week` (Holiday) / `Average per month` (Monthly)
- Savings label: `Savings vs. 1-week rate` (Holiday) / `Savings vs. 1-month rate` (Monthly) -> `Rp 0` or `Save Rp 50.000` / `Save Rp 200.000` / `Save Rp 550.000` per participant (or multiplied total)
- Included label: `Included` -> `Module, T-shirt, Camp`
- Pricing note: `Prices match the official HASHTAG brochure. Confirm class intake dates and seat availability on WhatsApp +62 857-9024-0414.`
- Primary CTA (1 line): `Choose This Package`
- Secondary CTA (1 line): `View 9 Core Materials`

### Summary Panel for Other Programs
- Rate label: `By Inquiry`
- Note: `Fees for Speaking For Job, English For Kid, Private Class, and Micro Teaching Class depend on your learning goal and schedule. Send your choice below or message +62 857-9024-0414.`
- Primary CTA (1 line): `Inquire on This Program`

---

## 5. Registration Flow & Classroom Info (`#jadwal`)

- Title:
  `From choosing a package to your first class`
- Four steps:
  1. Title: `Pick a package or special program`
     Description: `Choose Holiday Program, Monthly Program, or one of the 4 Other Programs in the calculator.`
  2. Title: `Fill the form or message WhatsApp`
     Description: `Send your name and chosen package to HASHTAG's official Contact Person at +62 857-9024-0414.`
  3. Title: `Confirm intake dates and slot`
     Description: `Our admin confirms available class intakes, daily hours, and branch directions.`
  4. Title: `Pick up your gear and start`
     Description: `Arrive at the HASHTAG classroom, collect your Module and T-shirt for main packages, and start practicing.`

- Honest schedule & address notes:
  - Schedule note: `Class times and intake dates follow admin confirmation on +62 857-9024-0414.`
  - Location note: `Exact classroom and camp directions are shared upon registration confirmation. [Branch address to be announced].`
- Info panel title: `Classroom & Registration Info`
- Image alt: `A tidy face-to-face classroom with natural light.`

---

## 6. FAQ (`#faq`)

- Title: `Frequently asked questions`
- Subtitle: `Short answers about what Holiday and Monthly packages include, the 9 core materials, Other Programs, and official contact.`
- Image alt: `A study module and notes in a HASHTAG classroom.`

1. Q: `What is included in the Holiday Program and Monthly Program fees?`
   A: `Both Holiday Program (1 and 2 weeks) and Monthly Program (1, 2, and 3 months) already include your study Module, HASHTAG T-shirt, and Camp.`
2. Q: `What subjects are taught at HASHTAG?`
   A: `Classes cover 9 core materials: Vocabulary, Memorizing, Speaking, Practicing, Study Club, Grammar For Speaking, Writing, TOEFL, and Finger Method.`
3. Q: `How much do I save on longer Holiday or Monthly packages?`
   A: `The 2-Week Holiday package (Rp 750.000) saves Rp 50.000 compared to two 1-Week packages. Monthly 2 Months (Rp 1.900.000) saves Rp 200.000, and Monthly 3 Months (Rp 2.600.000) saves Rp 550.000 compared to paying month by month.`
4. Q: `How much are Speaking For Job, English For Kid, Private Class, and Micro Teaching Class?`
   A: `Prices for those four Other Programs are set by inquiry because they depend on your goal and schedule. Message our admin on WhatsApp at +62 857-9024-0414 for the exact rate.`
5. Q: `Can I register more than one participant at once?`
   A: `Yes. Adjust the Number of Participants control in the calculator to see the combined total, then submit your group request or send it directly to WhatsApp.`
6. Q: `Where is the HASHTAG branch, and how do I contact the admin?`
   A: `Reach our official Contact Person by phone or WhatsApp at +62 857-9024-0414. The detailed street address is still being updated ([Branch address to be announced]) and will be sent by our admin when confirming your slot.`

---

## 7. Registration Form & WhatsApp Contact (`#daftar`)

- Title: `Register or ask about a program on WhatsApp`
- Intro: `Fill in your details below so your package summary is ready. Send it straight to +62 857-9024-0414 on WhatsApp or copy the text.`
- Selected package card title: `Your selected option`
- Sync badge: `Synced from calculator`
- Estimate label: `Estimated cost` (or `By Inquiry` for Other Programs)
- Address line: `[Branch address to be announced]`
- Contact line: `+62 857-9024-0414` (`https://wa.me/6285790240414`)

### Field labels and placeholders
- Full name: `Full name` / placeholder `Example: Raka Pratama`
- WhatsApp: `Active WhatsApp number` / placeholder `Example: 081234567890`
- Email: `Active email (optional)` / placeholder `Example: name@email.com`
- Request type: `Request type`
  - `Register for Holiday / Monthly Program`
  - `Inquire about Other Programs (Job / Kid / Private / Micro Teaching)`
  - `Ask about Class Schedule & Branch Location`
- Program: `Selected program or package`
- Participants: `Number of participants`
- Preferred study time: `Preferred study time`
  - `Flexible (follow admin schedule)`, `Morning`, `Afternoon`, `Evening`, `Weekend`
- Notes: `Notes or learning goal (optional)` / placeholder `For example: Monthly 2 Months for 2 people, or asking about Speaking For Job schedule`

### Validation messages
- Name empty: `Full name is required.`
- Name too short: `Name must be at least 2 characters.`
- Name too long: `Name must be 80 characters or fewer.`
- Phone empty: `An active WhatsApp number is required.`
- Phone invalid: `Use a valid Indonesian mobile number (example: 081234567890). The +62 format also works.`
- Email invalid: `This email format looks invalid.`
- Program empty: `Please choose a program first.`
- Notes too long: `Notes must be 400 characters or fewer.`
- Save failure: `We could not save your summary on this device. Please try again.`

### Actions and states
- Helper text: `A copy is saved on this device before you continue to WhatsApp.`
- Submit button (1 line): `Prepare WhatsApp Message`
- Success heading: `Registration Summary Ready ({id})`
- Success message: `Your summary is saved in this browser and ready to send to HASHTAG's official Contact Person (+62 857-9024-0414).`
- Preview label: `Message ready for WhatsApp +62 857-9024-0414`
- Direct WhatsApp button (1 line): `Send via WhatsApp` (`https://wa.me/6285790240414?text=...`)
- Copy button (1 line): `Copy Summary`
- Copied state (1 line): `Summary Copied`
- Reset button (1 line): `Edit or Start a New Request`

### WhatsApp message preview (English template)
```text
Hello HASHTAG Admin (+62 857-9024-0414), I would like to {intent phrase}.

Name: {name}
WhatsApp: {phone}
Program: {program / package name}
Participants: {count}
Estimated cost: {Rupiah total or By Inquiry}
Preferred time: {time preference}
Notes: {notes}
```

Example output:
```text
Hello HASHTAG Admin (+62 857-9024-0414), I would like to register for a Holiday / Monthly Program.

Name: Raka Pratama
WhatsApp: 081234567890
Program: Monthly Program - 2-Month Package (Module, T-shirt, Camp)
Participants: 2
Estimated cost: Rp 3.800.000
Preferred time: Flexible (follow admin schedule)
Notes: Planning to join next month
```

---

## 8. Footer

- Brand summary: `HASHTAG is an offline English course offering Holiday Programs, Monthly Programs, and specialized classes, with Module, T-shirt, and Camp included on main packages.`
- Column 1 heading: `Navigation`
- Column 2 heading: `Branch & Contact`
  - `Classroom address`: `[Branch address to be announced]`
  - `Contact Person (WA)`: `+62 857-9024-0414` (`https://wa.me/6285790240414`)
  - `Opening hours`: `Follows class schedule (confirmed by admin)`
- Copyright: `© 2026 HASHTAG. Package details and rates follow the official HASHTAG brochure.`

---

## 9. Self-audit (`avoid-ai-writing` + `humanizer`)

1. Dash check: zero em dashes (U+2014), zero en dashes (U+2013), zero double hyphens.
2. Hero: headline is 8 words (fits 2 lines cleanly); subtext is 19 words (limit 20).
3. Anti-slop check: zero banned words (`elevate`, `seamless`, `revolutionary`, `unlock`, `empower`, `journey`, `world-class`, `comprehensive`, `holistic`, `robust`, `leverage`, `tailored experience`, `no fluff`) and zero scroll-cue cliches.
4. Official brochure check: Holiday 1/2 Weeks (`Rp 400.000` / `Rp 750.000`), Monthly 1/2/3 Months (`Rp 1.050.000` / `Rp 1.900.000` / `Rp 2.600.000`) with Module, T-shirt, and Camp included; 4 Other Programs (`Speaking For Job`, `English For Kid`, `Private Class`, `Micro Teaching Class`) with `By Inquiry` and no invented prices; 9 Core Materials; official WhatsApp `+62 857-9024-0414`; honest placeholder `[Branch address to be announced]`.
