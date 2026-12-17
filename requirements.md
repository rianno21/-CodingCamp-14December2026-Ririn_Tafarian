# Requirements

## Project
**Name:** New Tab Dashboard  
**Repo:** revo (bootcamp revo)  
**Created with:** [Kiro IDE](https://kiro.dev)

---

## Technical Constraints

### TC-1 — Technology Stack
- HTML for structure
- CSS for styling
- Vanilla JavaScript (no frameworks — no React, Vue, etc.)
- No backend server required

### TC-2 — Data Storage
- Use browser `localStorage` API
- All data stored client-side only

### TC-3 — Browser Compatibility
- Must work in modern browsers: Chrome, Firefox, Edge, Safari
- Can be used as a standalone web app or browser extension

### TC-4 — Folder Rules
- Only 1 CSS file inside `css/`
- Only 1 JavaScript file inside `js/`
- Code must be clean and readable

---

## Non-Functional Requirements

### NFR-1 — Simplicity
- Clean, minimal interface
- Easy to understand and use
- No complex setup required
- No test setup required

### NFR-2 — Performance
- Fast load time
- Responsive UI interactions
- No noticeable lag when updating data

### NFR-3 — Visual Design
- User-friendly aesthetic
- Clear visual hierarchy
- Readable typography

---

## Functional Requirements (MVP)

### FR-1 — Greeting
- Show current time (HH:MM:SS), updated every second
- Show current date in "Day, DD Month YYYY" format
- Show a greeting based on the time of day:
  - 05:00–11:59 → Good Morning ☀️
  - 12:00–16:59 → Good Afternoon 🌤️
  - 17:00–20:59 → Good Evening 🌆
  - 21:00–04:59 → Good Night 🌙

### FR-2 — Focus Timer
- 25-minute countdown timer
- Start, Stop (pause), and Reset buttons
- Show current state label: READY / FOCUS / PAUSED / DONE 🎉

### FR-3 — To-Do List
- Add tasks via text input (Enter or Add button)
- Edit tasks inline (pencil button)
- Mark tasks as done via checkbox (strikethrough when done)
- Delete tasks
- Sort tasks: A→Z, Z→A, Done-last (toggle on/off)
- Prevent duplicate task names (case-insensitive) — show toast + shake animation
- Persist tasks in `localStorage`

### FR-4 — Quick Links
- Add a named link (name + URL fields)
- URL auto-prefixed with `https://` if no protocol present
- Display links as pill chips with favicon, name, and ✕ remove button
- Sort links: A→Z, Z→A (toggle on/off)
- Prevent duplicate URLs — show toast + shake animation
- Persist links in `localStorage`

### FR-5 — Theme
- Light / Dark mode toggle button (top-right, fixed)
- Default to system preference (`prefers-color-scheme`)
- Persist user choice in `localStorage`

### FR-6 — User Feedback
- Toast notifications at bottom-center for validation errors
- Input shake animation on invalid or duplicate submission
