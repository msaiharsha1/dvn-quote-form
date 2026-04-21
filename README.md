# 🏥 DVN Healthcare – Multi-Step Quote Request Form

A production-style **6-step healthcare form** built in React for Medlaunch Concepts.
It simulates how hospitals submit information to request DVN accreditation quotes.

---

## 🚀 Features

* Multi-step form with 6 stages
* Global state using React Context API
* Step-based validation with inline errors
* Dynamic sections (contacts, services, locations)
* Review & Submit with full data preview
* Responsive design (mobile-friendly)

---

## 🛠️ Tech Stack

* React 18 (JavaScript)
* Vite 5
* Pure CSS (no frameworks)
* React Context API + useState
* React Router DOM v6

---

## ⚙️ Setup

```bash
git clone https://github.com/msaiharsha1/dvn-quote-form.git
cd dvn-quote-form
npm install
npm run dev
```

Open: http://localhost:5173

---

## 🧠 Architecture

* Centralized state via `FormContext`
* Reusable components (`Field`, `ProgressBar`, `ActionBar`)
* Step-based modular structure
* Custom validation hook (`useValidation`)

---

## 📦 Submission Behavior

Final submission logs a structured JSON payload to the console (as required by the assessment).

---

## ⚠️ Limitations

* No backend (data resets on refresh)
* Email verification is simulated
* File upload stores metadata only
* No persistence across sessions

---

## 👨‍💻 Author

Sai Harsha

