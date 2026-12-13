# Clinic Website — 5-Branch Client Intake & AI Handoff Brief

> **How to use this file:** Paste the client's details and Google Drive link into the sections below, then hand this file to an AI coding agent to convert the single-branch demo in `demo/clinic/` into the live 5-branch clinic website.

---

## Current Site Context (For AI Implementation)

- **Location:** `demo/clinic/`
  - `index.html` — Landing page (utility strip, sticky header, mobile quick bar, hero + credentials, services, on-site technology/diagnostics, specialists, first-visit steps & fee table + payment methods, legacy/about, gallery preview, Google reviews, timings & location, appointment booking form, FAQ accordion, footer, mobile sticky bar, lightbox).
  - `gallery.html` — Filterable photo gallery (`All spaces`, `Entrance & Waiting`, `Diagnostics & Lab`, `Consultation & Physician`) with lightbox.
  - `styles.css` — Styling and responsive layout.
  - `main.js` — Live `Asia/Kolkata` Open/Closed badge (`computeClinicStatus`), scroll reveals, service-to-booking reason pre-fill, Web3Forms/Formspree + WhatsApp appointment handoff, FAQ accordion, gallery filter & lightbox.
  - `assets/images/` — Current demo photos (`doctor-portrait.jpg`, `clinic-exterior.jpg`, `clinic-reception.jpg`, `clinic-consultation.jpg`, `clinic-diagnostics.jpg`, `clinic-lab-counter.jpg`, `clinic-corridor.jpg`).
- **Required Architectural Shift (1 Branch → 5 Branches):**
  - Replace all fictional `Raghavan Medical Clinic` / `Dr. Arvind Raghavan` demo copy, KMC numbers, addresses, phone/WhatsApp links (`+91 74799 10333`), and Web3Forms/Formspree placeholders with the client's real data below.
  - Support **5 distinct branches**: branch selector / cards with branch-specific address, landmark, Google Maps link, phone/WhatsApp, OPD timings, live open/closed status per branch in `main.js`, branch doctors/specialists, branch selection in the booking form (routing WhatsApp/form submission to the right branch), and branch-separated photos in `gallery.html` and `index.html`.
  - Keep strict branch photo separation: never reuse or mix photos from one branch under another branch.

---

## 1. General Clinic Details (Common Across All Branches)

- **Official Clinic / Brand Name:**
- **Tagline / Primary Specialty Focus:**
- **Clinic Logo (file path or URL, PNG/SVG):**
- **Year Founded:**
- **Short About / Legacy Story (2–3 sentences on history, founder background, care philosophy):**
- **Services Offered** (name + 1-line description; specify if any service is limited to certain branches):
  1.
  2.
  3.
  4.
  5.
- **On-Site Technology / Diagnostics & Equipment** (e.g., ECG, blood lab/phlebotomy, spirometry, ultrasound, X-ray — specify which branches have each):
  -
- **Consultation & Procedure Fees** (leave blank if fees should not be shown publicly; note if fees differ by branch):
  - New Consultation Fee:
  - Follow-up Fee & Validity Window (e.g., within 14 days):
  - Diagnostic / Procedure Fees:
  - Visiting Specialist Fee:
- **Accepted Payment Methods** (UPI, Cards, Cash, insurance/GST receipts, advance required or pay at desk):
- **Appointment Form Email Destination(s)** (Web3Forms/Formspree inbox — single common email or per-branch emails):
- **FAQ / Clinic Policies:**
  - Walk-in vs. prior appointment rules:
  - Morning lab / fasting sample collection hours:
  - Sharing lab reports via WhatsApp for follow-up (allowed or not, and rules):
  - What patients should bring on their first visit:
  - Emergency disclaimer text (if different from standard nearest-ER note):

---

## 2. Branch-Wise Details (Fill Separately for Branches 1–5)

### Branch 1
- **Branch Name / Area:**
- **Full Postal Address + Pincode:**
- **Nearest Landmark:**
- **Google Maps Link (exact pin / Google Business Profile URL):**
- **Google Rating & Review Count:**
- **Featured Patient Reviews (2–3 real reviews or permission to pull from Google Maps link):**
- **Reception Phone Number:**
- **WhatsApp Number (if different):**
- **Branch Email (if branch-specific):**
- **OPD Timings:**
  - Mon–Sat Morning:
  - Mon–Sat Evening:
  - Sunday (open/closed & hours):
  - Lab / Blood Collection Hours (if different):
- **Accessibility & Parking (ground floor / lift / wheelchair ramp / parking):**
- **Doctors & Visiting Specialists at Branch 1:**
  - **Doctor 1:** Name | Role (Lead / Resident / Visiting) | Qualifications & College/Past Hospital | Medical Council Reg. No. | Years of Experience | Languages | Days & Timings
  - **Doctor 2:**

### Branch 2
- **Branch Name / Area:**
- **Full Postal Address + Pincode:**
- **Nearest Landmark:**
- **Google Maps Link (exact pin / Google Business Profile URL):**
- **Google Rating & Review Count:**
- **Featured Patient Reviews:**
- **Reception Phone Number:**
- **WhatsApp Number (if different):**
- **Branch Email (if branch-specific):**
- **OPD Timings:**
  - Mon–Sat Morning:
  - Mon–Sat Evening:
  - Sunday (open/closed & hours):
  - Lab / Blood Collection Hours (if different):
- **Accessibility & Parking:**
- **Doctors & Visiting Specialists at Branch 2:**
  - **Doctor 1:** Name | Role | Qualifications & College/Past Hospital | Medical Council Reg. No. | Years of Experience | Languages | Days & Timings
  - **Doctor 2:**

### Branch 3
- **Branch Name / Area:**
- **Full Postal Address + Pincode:**
- **Nearest Landmark:**
- **Google Maps Link (exact pin / Google Business Profile URL):**
- **Google Rating & Review Count:**
- **Featured Patient Reviews:**
- **Reception Phone Number:**
- **WhatsApp Number (if different):**
- **Branch Email (if branch-specific):**
- **OPD Timings:**
  - Mon–Sat Morning:
  - Mon–Sat Evening:
  - Sunday (open/closed & hours):
  - Lab / Blood Collection Hours (if different):
- **Accessibility & Parking:**
- **Doctors & Visiting Specialists at Branch 3:**
  - **Doctor 1:** Name | Role | Qualifications & College/Past Hospital | Medical Council Reg. No. | Years of Experience | Languages | Days & Timings
  - **Doctor 2:**

### Branch 4
- **Branch Name / Area:**
- **Full Postal Address + Pincode:**
- **Nearest Landmark:**
- **Google Maps Link (exact pin / Google Business Profile URL):**
- **Google Rating & Review Count:**
- **Featured Patient Reviews:**
- **Reception Phone Number:**
- **WhatsApp Number (if different):**
- **Branch Email (if branch-specific):**
- **OPD Timings:**
  - Mon–Sat Morning:
  - Mon–Sat Evening:
  - Sunday (open/closed & hours):
  - Lab / Blood Collection Hours (if different):
- **Accessibility & Parking:**
- **Doctors & Visiting Specialists at Branch 4:**
  - **Doctor 1:** Name | Role | Qualifications & College/Past Hospital | Medical Council Reg. No. | Years of Experience | Languages | Days & Timings
  - **Doctor 2:**

### Branch 5
- **Branch Name / Area:**
- **Full Postal Address + Pincode:**
- **Nearest Landmark:**
- **Google Maps Link (exact pin / Google Business Profile URL):**
- **Google Rating & Review Count:**
- **Featured Patient Reviews:**
- **Reception Phone Number:**
- **WhatsApp Number (if different):**
- **Branch Email (if branch-specific):**
- **OPD Timings:**
  - Mon–Sat Morning:
  - Mon–Sat Evening:
  - Sunday (open/closed & hours):
  - Lab / Blood Collection Hours (if different):
- **Accessibility & Parking:**
- **Doctors & Visiting Specialists at Branch 5:**
  - **Doctor 1:** Name | Role | Qualifications & College/Past Hospital | Medical Council Reg. No. | Years of Experience | Languages | Days & Timings
  - **Doctor 2:**

---

## 3. Photos via Google Drive (Strict Branch Separation)

- **Main Google Drive Link (View/Download enabled):**
- **Required Subfolder Structure inside Drive:**
  - `Branch 1 - <Name>/` (ONLY photos of Branch 1)
  - `Branch 2 - <Name>/` (ONLY photos of Branch 2)
  - `Branch 3 - <Name>/` (ONLY photos of Branch 3)
  - `Branch 4 - <Name>/` (ONLY photos of Branch 4)
  - `Branch 5 - <Name>/` (ONLY photos of Branch 5)
  - `Doctors/` *(optional if doctors rotate across branches; filename = doctor's full name)*
- **Photo Checklist per Branch Folder (high-resolution originals, no WhatsApp compression):**
  1. Exterior / entrance & signboard
  2. Reception desk & patient waiting area
  3. Consultation room(s)
  4. Diagnostics / ECG / lab / procedure room(s)
  5. Corridor / facility interior (optional)
  6. Doctor portrait(s) (if branch-specific, named with the doctor's full name)
