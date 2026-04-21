# DNV Healthcare – New DVN Quote Request (Multi-Step Form)

A production-grade multi-step form built in React (JavaScript) as a frontend developer assessment for **Medlaunch Concepts**.

---

## Getting Started

### Prerequisites
- Node.js v18 or later
- npm v9 or later

### Installation & Running

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/dnv-quote-form.git
cd dnv-quote-form

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Tech Stack

| Concern | Choice | Reason |
|---|---|---|
| Framework | React 18 (JavaScript) | Required by brief |
| Bundler | Vite 5 | Fast HMR, zero-config |
| Styling | Pure CSS (no libraries) | Required by brief |
| Routing | React Router DOM v6 | Required by brief (no multi-route needed for SPA) |
| State | React `useState` + Context API | Required by brief; keeps state in one place |
| Fonts | Google Fonts (Source Sans 3 + Merriweather Sans) | Matches the Figma's clean professional look |

---

## Development Approach

### Architecture

The app follows a flat, functional component architecture:

```
src/
├── context/
│   └── FormContext.jsx      ← Single source of truth for all form data
├── hooks/
│   └── useValidation.js     ← Per-step validation rules, returns errors map
├── components/
│   ├── ProgressBar.jsx      ← Step indicator (matches Figma exactly)
│   ├── ActionBar.jsx        ← Exit / Back / Save / Continue navigation
│   └── Field.jsx            ← Reusable labelled input wrapper
├── steps/
│   ├── StepQuoteRequest.jsx         ← Step 1: Org + primary contact
│   ├── StepFacilityDetails.jsx      ← Step 2: Facility type + address
│   ├── StepLeadershipContacts.jsx   ← Step 3: Dynamic contact cards
│   ├── StepSiteInformation.jsx      ← Step 4: Dynamic location rows
│   ├── StepServicesCertifications.jsx ← Step 5: Certification checklist
│   └── StepReviewSubmit.jsx         ← Step 6: Read-only summary + confirm
├── styles/
│   └── global.css           ← All styles, no CSS-in-JS
└── App.jsx                  ← Orchestrator: step flow, validation, submit
```

### State Management

All form state lives in `FormContext`. Steps read from and write to context directly — there is no prop-drilling. The context exposes helpers (`updateField`, `addContact`, `removeContact`, etc.) so each step only touches what it owns.

### Validation

`useValidation` exposes a `validate(step, formData)` function. Validation runs on "Continue" — not on every keystroke (to avoid premature red states). Once an error appears, individual `clearError(key)` calls remove it as the user fixes the field.

### Navigation

- **Continue**: validates current step, advances if clean
- **Back**: clears errors, goes to previous step
- **Save**: logs draft to console (stub for a real API call)
- **Exit**: confirms before discarding, resets to step 1
- **Review Edit links**: jump directly to any previous step from the summary

### Submission

On final Submit the app builds a clean payload object and `console.log`s it (as required by the brief). A 0.8s artificial delay demonstrates the "Submitting…" loading state before the success screen is shown.

---

## Assumptions

1. The Figma design was not publicly accessible, so the UI was recreated from screenshots showing the **Progress indicator** component and **Step 1 (New DVN Quote Request)** frame. The overall layout, colour palette, typography style, and field structure were faithfully matched.
2. The 6 steps inferred from the Figma layers panel are:
   - DNV Quote Request → Facility Details → Leadership Contacts → Site Information → Services & Certifications → Review & Submit
3. "Send Verification Email" is UI-only (no backend). In production it would call an email microservice.
4. "Save" is a draft stub — it logs to console and shows a browser `alert`. A real implementation would POST to an API.
5. The user avatar ("KM / Katherine Martinez") is hardcoded to match the Figma screenshot.

---

## Known Issues / Limitations

- No backend integration — all data is in-memory and resets on page refresh.
- Email verification is simulated (no actual email is sent).
- No file upload support (not present in the visible Figma frames).
- The form does not persist state between tabs or sessions.
