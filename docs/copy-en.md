# Concise English Copy: HASHTAG English Course Pare

English counterpart of `docs/copy.md`, synced 100% to `program.md` (`7eabb1c`) and trimmed to `docs/tasks/ux-polish-round.md`.
Contact format rule: all UI copy displays ONE WhatsApp format only, **`0857-9024-0414`** (linking to `https://wa.me/6285790240414?text=...`). Intro text directly above `Chat WhatsApp 0857-9024-0414` buttons refers to `WhatsApp admin` without repeating the number.

---

## 0. Language switch, Meta & Floating Button

- Switch control (1 line, in Navbar): `ID | EN`
- Switch aria-label when English is active: `Switch language to Bahasa Indonesia`
- Switch aria-label when Indonesian is active: `Ganti bahasa ke English`
- `<html lang>`: `en`
- Page title: `HASHTAG English Course Pare | Offline English Course`
- Meta description: `Offline English course in Pare, Kediri. Choose Holiday Program, General Package with Camp, or non-boarding General Class.`
- Floating WhatsApp Button (bottom-right, no number): `Chat WhatsApp`
- Floating Button aria-label: `Chat with HASHTAG admin on WhatsApp 0857-9024-0414`

---

## 1. Navbar

- Brand: `HASHTAG`
- Brand subtitle: `English Course Pare`
- Link 1: `Method & Topics` (`#metode`)
- Link 2: `Packages & Pricing` (`#paket`)
- Link 3: `Slots & Flow` (`#jadwal`)
- Link 4: `FAQ` (`#faq`)
- CTA button (1 line, <= 22 chars): `Register on WhatsApp` (`#daftar`)
- Desktop nav aria-label: `Main navigation`
- Mobile nav aria-label: `Mobile navigation`
- Menu button aria-label (closed): `Open navigation menu`
- Menu button aria-label (open): `Close navigation menu`

---

## 2. Hero

- Headline (2 lines max, 38 chars):
  `Learn English offline in Pare, Kediri.`
- Subtext (17 words, limit 20):
  `Pick Holiday, General Package with camp, or non-boarding General Class, then check rates and slots.`
- Primary CTA (1 line): `Register on WhatsApp`
- Secondary CTA (1 line): `View Packages & Rates`
- Hero image alt:
  `A group of students practicing English together in a bright HASHTAG classroom in Pare.`

---

## 3. Method & 7 Core Programs (`#metode`)

- Eyebrow: `OFFLINE CLASSES IN PARE, KEDIRI`
- Title: `Learn face to face toward your goal`
- Intro (1 short sentence):
  `In HASHTAG's offline classrooms in Tulungrejo, Pare, you practice speaking directly with teachers and classmates.`
- Compact metrics in bento card:
  - Card 1: `3 Tracks` / `Holiday, General Package, General Class`
  - Card 2: `Module, Shirt, Camp` / `included in Holiday & Monthly plans`
- Image alt:
  `A teacher and students practicing pronunciation face to face at a discussion table.`

### Four Classroom Learning Pillars (1 short sentence each)
1. Title: `Direct speaking in class`
   Description: `Face-to-face conversation drills so you respond naturally without hesitation.`
2. Title: `Daily Vocabulary & Pronunciation`
   Description: `Daily words memorized together in class alongside clear pronunciation practice.`
3. Title: `Grammar Finger Method`
   Description: `Positive, negative, and question patterns made easy with the Finger Method.`
4. Title: `Grammar for Speaking`
   Description: `Core grammar formulas focused directly on everyday speech.`

### 7 Core Programs & Focus Areas (`#metode`)
- Sub-block title: `7 Core Programs & Topics`
- Sub-block subtitle (1 sentence): `Seven offline subjects and class tracks at HASHTAG English Course Pare.`
1. `Speaking`: `Builds speaking confidence through direct conversation practice with classmates.`
2. `Speaking For Job (Overseas Job Preparation)`: `Prepares learners planning to work abroad with practical communication readiness.`
3. `Vocabulary`: `Daily vocabulary drills in class so words stick faster when speaking.`
4. `Pronunciation`: `Teaches accurate and clear pronunciation of English words.`
5. `Grammar Finger Method`: `Teaches positive, negative, and question grammar formulas using the Finger Method.`
6. `Grammar for Speaking`: `Covers core grammar patterns for speaking without memorizing every rule.`
7. `Private Class`: `Flexible schedule arranged around busy work or daily routines.`

---

## 4. Packages & Cost Calculator (`#paket`)

- Title: `Choose a program track and check rates`
- Subtitle (1 short sentence):
  `Compare Holiday Program, General Package, or non-boarding General Class in Pare.`

### Program Category Tabs (3 Tabs)
1. `Holiday Program` (`1-3 Weeks · +Camp`)
2. `General Package` (`1-3 Months · Speaking`)
3. `General Class (Non-Boarding)` (`7 Programs · 5 Time Slots`)

### Calculator Controls
- Program category label: `1. Choose Program Track`
- Package / program label: `2. Choose Package or Program`
- Participants label: `3. Number of Participants` (`-` / `+` stepper and quick buttons `1`, `2`, `3`, `5 people`)
- Time slot label (General Class tab): `3. Choose Study Slot`
- Inclusion note for Holiday & Monthly packages: `Included: Module, T-shirt, Camp`

### Track 1: Holiday Program
- Track description (only mention in `#paket`): `Start date adjusts to your holiday break. Includes Module, T-shirt, and Camp.`
- Option 1: **1-Week Package**: `Rp 400.000` / person (`Rp 400.000 / week`)
- Option 2: **2-Week Package**: `Rp 750.000` / person (`Rp 375.000 / week`, `Save Rp 50.000`)
- Option 3: **3-Week Package**: `By Inquiry` (`Rates and break dates are confirmed via WhatsApp admin.`)

### Track 2: General Package Program (`Program Paket Umum`)
- Track description: `Monthly plans include Module, T-shirt, and Camp, plus standalone Speaking tracks.`
- Option 1: **1-Month Package**: `Rp 1.050.000` / person (`Rp 1.050.000 / month`)
- Option 2: **2-Month Package**: `Rp 1.900.000` / person (`Rp 950.000 / month`, `Save Rp 200.000`)
- Option 3: **3-Month Package**: `Rp 2.600.000` / person (`Rp 866.667 / month`, `Save Rp 550.000`)
- Option 4: **Speaking Class**: `By Inquiry` (`Confirm schedule and fee via WhatsApp admin.`)
- Option 5: **Speaking for Job**: `By Inquiry` (`Confirm schedule and fee via WhatsApp admin.`)

### Track 3: General Class - Pare, Kediri Area (Non-Boarding)
- Track description: `Daily offline classes without boarding for students around Pare, Kediri.`
- Rate label: `By Inquiry`
- 7 Program Cards: reuse the 1-sentence descriptions from Section 3 (`Speaking`, `Speaking For Job (Overseas Job Preparation)`, `Vocabulary`, `Pronunciation`, `Grammar Finger Method`, `Grammar for Speaking`, `Private Class`) with CTA `Select Program`.

### Calculator Summary Panel
- **When a priced brochure package is active** (`Holiday 1/2 Weeks` or `General Package 1/2/3 Months`):
  - Total label: `Total Package Cost`
  - Per person label: `Rate per participant`
  - Period equivalent label: `Average per week` / `Average per month`
  - Savings label: `Savings vs. 1-week rate` / `Savings vs. 1-month rate` (`Rp 0` or `Save Rp 50.000` / `Save Rp 200.000` / `Save Rp 550.000`)
  - Included label: `Included` -> `Module, T-shirt, Camp`
  - Source note (no number above WA button): `Official HASHTAG brochure rates. Confirm your start date with WhatsApp admin.`
  - Primary CTA (1 line): `Choose This Package`
  - Secondary CTA (1 line): `View 7 Topics`
  - Direct WA CTA (1 line): `Chat WhatsApp 0857-9024-0414`
- **When a By Inquiry option is active** (`Holiday 3 Weeks`, `Speaking Class`, `Speaking for Job`, or `General Class`):
  - Rate label: `By Inquiry`
  - Time slot line (when General Class is active): `Chosen time slot: {selected slot}`
  - Note (no number above WA button): `Rates and schedules for this option are confirmed by WhatsApp admin.`
  - Primary CTA (1 line): `Select & Fill Form`
  - Direct WA CTA (1 line): `Chat WhatsApp 0857-9024-0414`

---

## 5. Study Slots & Registration Flow (`#jadwal`)

- Title:
  `Study slots and registration flow`
- Four steps (9-11 words per description):
  1. Title: `Choose track and package`
     Description: `Pick Holiday, General Package, or General Class in the calculator.`
  2. Title: `Set timing or time slot`
     Description: `Select a package length or one of five Pare time slots.`
  3. Title: `Send to WhatsApp admin`
     Description: `Click Choose This Package to prepare your registration message.`
  4. Title: `Start class in Pare`
     Description: `Confirm your start date and attend class at HASHTAG.`

### 5 General Class Time Slots (Pare, Non-Boarding)
- Panel title: `General Class Study Slots (Pare, Non-Boarding)`
- Panel subtitle (1 sentence): `Pick a daily slot that fits your routine in Pare, Kediri:`
1. `07:30 - 09:00` (`Early morning`)
2. `09:30 - 11:00` (`Late morning`)
3. `13:30 - 15:00` (`Afternoon`)
4. `15:00 - 16:30` (`Elementary School Class (Kelas SD)`)
5. `18:30 - 20:00` (`Evening`)

- Holiday schedule note (1 brief line): `Holiday Program start dates adjust to your break.`
- Official address line: `Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur`
- Image alt: `A tidy face-to-face classroom with natural light.`

---

## 6. FAQ (`#faq`)

- Title: `Frequently asked questions`
- Subtitle (1 short sentence): `Quick answers on inclusions, Elementary School slots, inquiry rates, and our Pare location.`
- Image alt: `A study module and notes in a HASHTAG classroom.`

1. Q: `What is the difference between Holiday Program, General Package, and General Class?`
   A: `Holiday and monthly General Package plans include Module, T-shirt, and Camp. General Class is a daily non-boarding class around Pare, Kediri.`
2. Q: `When does the Holiday Program start?`
   A: `Start dates follow your school or campus holiday schedule. Message WhatsApp 0857-9024-0414 for the 3-Week package or specific break dates.`
3. Q: `Do Holiday and Monthly packages include camp?`
   A: `Yes. Holiday 1-2 Weeks and General Package 1-3 Months include Module, T-shirt, and Camp.`
4. Q: `What are the General Class and Elementary School time slots?`
   A: `Five daily slots run at 07:30 - 09:00, 09:30 - 11:00, 13:30 - 15:00, 15:00 - 16:30 (Elementary School Class / Kelas SD), and 18:30 - 20:00.`
5. Q: `Why are some programs labeled By Inquiry?`
   A: `Holiday 3 Weeks, Speaking Class, Speaking for Job, and non-boarding General Class adapt to your goal and schedule, so rates are confirmed on WhatsApp 0857-9024-0414.`
6. Q: `Where is HASHTAG located, and what are your social accounts?`
   A: `Our classrooms are at Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur. Reach us on WhatsApp 0857-9024-0414, Facebook Hashtag English Course Pare, and Instagram @Hashtag_Englishcourse.`

---

## 7. Registration Form & WhatsApp (`#daftar`)

- Title: `Prepare your WhatsApp registration`
- Intro (1 short sentence, no phone number): `Fill in your details below to prepare your selection for WhatsApp admin.`
- Selected option card title: `Your selected option`
- Sync badge: `From calculator`
- Estimate label: `Estimated cost` (Rupiah figure or `By Inquiry`)
- Address line: `Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur`
- Contact line (single format): `0857-9024-0414` (`https://wa.me/6285790240414`)

### Field labels and placeholders
- Full name: `Full name` / placeholder `Example: Raka Pratama`
- WhatsApp: `Active WhatsApp number` / placeholder `Example: 081234567890`
- Email: `Active email (optional)` / placeholder `Example: name@email.com`
- Request type: `Request type`
  - `Register for Holiday Program`
  - `Register / Inquire on General Package`
  - `Register / Inquire on General Class Pare (Non-Boarding)`
- Program: `Selected program or package`
  - Group 1: `Holiday Program` -> `1-Week Package`, `2-Week Package`, `3-Week Package`
  - Group 2: `General Package Program` -> `1-Month Package`, `2-Month Package`, `3-Month Package`, `Speaking Class`, `Speaking for Job`
  - Group 3: `General Class (Pare, Non-Boarding)` -> `Speaking`, `Speaking For Job (Overseas Job Preparation)`, `Vocabulary`, `Pronunciation`, `Grammar Finger Method`, `Grammar for Speaking`, `Private Class`
- Participants: `Number of participants`
- Preferred study slot: `Preferred study slot`
  - `Confirm with admin`
  - `07:30 - 09:00 (Early morning)`
  - `09:30 - 11:00 (Late morning)`
  - `13:30 - 15:00 (Afternoon)`
  - `15:00 - 16:30 (Elementary School Class)`
  - `18:30 - 20:00 (Evening)`
- Notes: `Additional notes (optional)` / placeholder `For example: preferred start date or schedule question`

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
- Helper text: `Saved locally in your browser before opening WhatsApp.`
- Submit button (1 line): `Prepare WhatsApp Message`
- Success heading: `Summary Ready ({id})`
- Success message (no phone number): `Your summary is saved and ready to send to HASHTAG WhatsApp admin.`
- Preview label (no phone number): `WhatsApp message preview`
- Direct WhatsApp button (1 line): `Chat WhatsApp 0857-9024-0414` (`https://wa.me/6285790240414?text=...`)
- Copy button (1 line): `Copy Summary`
- Copied state (1 line): `Summary Copied`
- Reset button (1 line): `Change Selection`

### WhatsApp message preview (English template)
```text
Hello HASHTAG English Course Pare Admin, I would like to {intent phrase}.

Name: {name}
WhatsApp: {phone}
Program: {program / package name}
Participants: {count}
Estimated cost: {Rupiah total or By Inquiry}
Study slot: {study slot}
Notes: {notes}
```

Example output:
```text
Hello HASHTAG English Course Pare Admin, I would like to register for a General Package Program.

Name: Raka Pratama
WhatsApp: 081234567890
Program: General Package Program - 2-Month Package (Module, T-shirt, Camp)
Participants: 2
Estimated cost: Rp 3.800.000
Study slot: Confirm with admin
Notes: Planning to join next month
```

---

## 8. Footer

- Brand summary (1 sentence): `HASHTAG English Course Pare offers Holiday, General Package (+Camp), and non-boarding General Class in Pare, Kediri.`
- Column 1 heading: `Navigation`
- Column 2 heading: `Address & Contact`
  - `Address`: `Jl. Flamboyan No. 128, Tulungrejo, Pare - Kediri, Jawa Timur`
  - `WhatsApp`: `0857-9024-0414` (`https://wa.me/6285790240414`)
  - `Facebook`: `Hashtag English Course Pare`
  - `Instagram`: `@Hashtag_Englishcourse`
- Copyright: `© 2026 HASHTAG English Course Pare.`

---

## 9. Self-audit (`ux-polish-round.md` + `avoid-ai-writing`)

1. Single WhatsApp format: all UI text displays `0857-9024-0414` only; zero double formats, zero number repeated above `Chat WhatsApp 0857-9024-0414` buttons, and Floating Button uses `Chat WhatsApp`.
2. Copy density: section intros are 1 short sentence, all 7 program descriptions are 1 sentence, `#jadwal` Steps 01-04 are 9-11 words each, and the holiday start-date note appears once in Holiday track and once in `#jadwal`.
3. Punctuation & anti-slop: 0 em-dash (`U+2014`), 0 en-dash (`U+2013`), 0 double hyphens, 0 curly quotes, 0 banned AI-isms.
4. All `program.md` facts preserved 100%.
