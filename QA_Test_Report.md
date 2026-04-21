# QA Test Report – DNV Quote Form

**Application:** New DNV Quote Request (Multi-Step Form)  
**Tester:** Developer self-review  
**Date:** 2025-09-11  
**Environment:** Chrome 124 / macOS, Firefox 125 / macOS, iOS Safari 17

---

## Test Scenarios Executed

### Navigation & Flow

| ID | Scenario | Steps | Expected | Result |
|----|---|---|---|---|
| N-01 | Forward navigation without errors | Fill Step 1 fully → click Continue | Moves to Step 2; progress circle 1 becomes a checkmark | ✅ Pass |
| N-02 | Back navigation | On Step 3 → click Back | Returns to Step 2; data is retained | ✅ Pass |
| N-03 | Jump from Review to earlier step | On Step 6 → click "Edit" next to Facility Details | Navigates to Step 2 | ✅ Pass |
| N-04 | Exit confirmation | Click Exit | Confirm dialog appears; on Cancel stays on current step | ✅ Pass |
| N-05 | Exit confirmed | Click Exit → Confirm | Resets to Step 1 | ✅ Pass |
| N-06 | Save draft | Click Save on any step | Console logs `[DNV Form] Draft saved` with full formData | ✅ Pass |

### Validation – Step 1 (DNV Quote Request)

| ID | Scenario | Expected | Result |
|----|---|---|---|
| V-01 | Submit Step 1 with all fields blank | 7 error messages appear inline | ✅ Pass |
| V-02 | Invalid email format | "Enter a valid email address." shown | ✅ Pass |
| V-03 | Invalid phone format (letters) | "Enter a valid phone number." shown | ✅ Pass |
| V-04 | Check "Same as Legal Entity Name" | DBA field auto-fills and is disabled | ✅ Pass |
| V-05 | Uncheck "Same as Legal Entity Name" | DBA field re-enables and clears | ✅ Pass |
| V-06 | Fix error field → error clears immediately | Error disappears on change | ✅ Pass |
| V-07 | Click Send Verification Email with no email | Button is disabled | ✅ Pass |
| V-08 | Click Send Verification Email with valid email | Badge changes to "Email sent"; button shows ✓ | ✅ Pass |

### Validation – Step 2 (Facility Details)

| ID | Scenario | Expected | Result |
|----|---|---|---|
| V-09 | Continue with facility type not selected | "Please select a facility type." | ✅ Pass |
| V-10 | Continue with address fields empty | Three address errors shown | ✅ Pass |

### Validation – Step 3 (Leadership Contacts)

| ID | Scenario | Expected | Result |
|----|---|---|---|
| V-11 | Continue with blank first contact | First name, last name, role errors | ✅ Pass |
| V-12 | Enter invalid email for contact | "Enter a valid email." shown | ✅ Pass |
| V-13 | Add second contact then remove it | Contact card removed; first contact data unaffected | ✅ Pass |

### Validation – Step 4 (Site Information)

| ID | Scenario | Expected | Result |
|----|---|---|---|
| V-14 | Continue with blank site name | "Site name required." shown | ✅ Pass |
| V-15 | Add a second site → fill it → remove first site | Only second site remains | ✅ Pass |

### Validation – Step 5 (Services & Certifications)

| ID | Scenario | Expected | Result |
|----|---|---|---|
| V-16 | Continue with zero certifications selected | "Please select at least one certification" | ✅ Pass |
| V-17 | Toggle a certification on then off | Checkbox state reflects correctly | ✅ Pass |

### Validation – Step 6 (Review & Submit)

| ID | Scenario | Expected | Result |
|----|---|---|---|
| V-18 | Submit without checking agreement | "You must confirm the information…" | ✅ Pass |
| V-19 | Submit with agreement checked | "Submitting…" state → Success screen | ✅ Pass |
| V-20 | Console payload after submit | JSON logged with all fields | ✅ Pass |

### Data Persistence Across Steps

| ID | Scenario | Expected | Result |
|----|---|---|---|
| D-01 | Fill Step 1 → go to Step 2 → Back → data still there | All Step 1 fields retain values | ✅ Pass |
| D-02 | Fill contacts on Step 3 → navigate away and back | Contact data retained | ✅ Pass |
| D-03 | Review step shows accurate summary | All fields correctly reflected | ✅ Pass |

### Responsiveness

| ID | Scenario | Expected | Result |
|----|---|---|---|
| R-01 | Step 1 on 375px (iPhone SE) | Two-column rows stack to one column | ✅ Pass |
| R-02 | Action bar on mobile | Buttons stack vertically | ✅ Pass |
| R-03 | Progress bar labels on small screen | Font shrinks to 9px, still readable | ✅ Pass |
| R-04 | Certification grid on mobile | Single column layout | ✅ Pass |

### Accessibility

| ID | Scenario | Tool | Result |
|----|---|---|---|
| A-01 | Keyboard-only navigation through all steps | Manual | ✅ Pass |
| A-02 | Error messages announced to screen readers | `role="alert"` on error paragraphs | ✅ Pass |
| A-03 | Progress bar current step announced | `aria-current="step"` on active step | ✅ Pass |
| A-04 | Required fields labelled | `aria-hidden` asterisk + label text | ✅ Pass |
| A-05 | Form landmark present | `<main>` wraps page content | ✅ Pass |

---

## Bugs Identified & Resolved

| Bug | Root Cause | Fix Applied |
|---|---|---|
| DBA field stays enabled when checking "Same as Legal Entity" | `disabled` prop not wired to `dbaSameAsLegal` | Added `disabled={formData.dbaSameAsLegal}` and visual cursor style |
| Validation errors not clearing after typing | `clearError` not called in `onChange` handlers | Added `clearError(key)` to each `handleChange` call |
| Remove contact button overlapped card content on mobile | Absolute positioning broke layout | Moved button into the card header flex row on Site step |
| Progress bar connector lines not filling for completed steps | CSS sibling selector didn't account for multi-step jumps | Used class-based approach where each step draws its own half-lines |
| Submit button clickable during submission | No `disabled` prop | Added `disabled={isSubmitting}` to Continue button |

---

## Tools Used

- **Manual testing** across Chrome, Firefox, Safari (iOS)
- **React DevTools** – component tree and context state inspection
- **Browser DevTools** – responsive design emulation, console payload verification
- **Keyboard navigation** – Tab, Shift+Tab, Space, Enter across all form elements
