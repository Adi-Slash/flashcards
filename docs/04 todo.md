---
\# ✅ Spanish Flashcards Web App – Phased TODO List
---

\## 🟢 Phase 0: Project Foundation (Very Easy)
\### ⬜ Initialize Project

\*\*Tasks\*\*
\* ⬜ Create Vite + React + TypeScript project
\* ⬜ Set up basic folder structure
\* ⬜ Add CSS reset / base styles
\* ⬜ Configure Vitest and React Testing Library

\*\*Acceptance Criteria\*\*
\* App runs locally with `npm run dev`
\* A simple “Hello World” renders
\* Test runner executes at least one passing test

---

\### ⬜ Define Core Data Models

\*\*Tasks\*\*
\* ⬜ Create TypeScript interfaces for `User`, `Flashcard`, `SessionStats`
\* ⬜ Add example flashcard dataset

\*\*Acceptance Criteria\*\*
\* Interfaces match the specification exactly
\* Example data can be imported and logged without type errors

---

\## 🟢 Phase 1: Static UI \& Navigation (Easy)
\### ✅ Create Basic Page Structure

\*\*Tasks\*\*
\* ✅ Create placeholder pages:
&nbsp; \* Login / Register
&nbsp; \* Flashcard Study
&nbsp; \* Review Incorrect
&nbsp; \* Quiz
&nbsp; \* Session Statistics

\* ✅ Add basic navigation (buttons or simple routing)

\*\*Acceptance Criteria\*\*
\* ✅ All pages are reachable
\* ✅ Navigation works without page reloads
\* ✅ Pages render on mobile and desktop screen sizes

---

\### ✅ Flashcard UI (Static)

\*\*Tasks\*\*
\* ✅ Create `Flashcard` component
\* ✅ Display Spanish on front, English on back
\* ✅ Click/tap flips the card
\* ✅ Show \*\*Correct / Incorrect\*\* buttons after flip

\*\*Acceptance Criteria\*\*
\* ✅ Card flips reliably on click/tap
\* ✅ Buttons only appear after flipping
\* ✅ UI works on mobile touch input

---

\## 🟡 Phase 2: Local Storage \& User Accounts (Medium)
\### ✅ LocalStorage Utility Layer

\*\*Tasks\*\*
\* ✅ Create helper functions for reading/writing LocalStorage
\* ✅ Add namespaced keys per user

\*\*Acceptance Criteria\*\*
\* ✅ Data persists across page refresh
\* ✅ Corrupt or missing data does not crash the app

---

\### ✅ User Registration

\*\*Tasks\*\*
\* ✅ Create account with username + password
\* ✅ Store users in LocalStorage
\* ✅ Prevent duplicate usernames

\*\*Acceptance Criteria\*\*
\* ✅ New users persist after refresh
\* ✅ Duplicate usernames are rejected with feedback

---

\### ⬜ User Login / Logout

\*\*Tasks\*\*
\* ⬜ Authenticate against stored credentials
\* ⬜ Store logged-in user state
\* ⬜ Clear session on logout

\*\*Acceptance Criteria\*\*
\* Logged-in user persists until logout
\* Logout clears user-specific state
\* Each user sees only their own data

---

\## 🟡 Phase 3: Learning Progress Tracking (Medium)
\### ⬜ Track Flashcard Results

\*\*Tasks\*\*
\* ⬜ Increment `correctCount` when marked correct
\* ⬜ Increment `incorrectCount` when marked incorrect
\* ⬜ Persist updates per user

\*\*Acceptance Criteria\*\*
\* Counts update correctly per card
\* Data persists after refresh
\* Other users’ stats are unaffected

---

\### ⬜ Flashcard Study Session Logic

\*\*Tasks\*\*
\* ⬜ Cycle through flashcards
\* ⬜ Prevent skipping answer buttons
\* ⬜ Track studied card count

\*\*Acceptance Criteria\*\*
\* Each card requires an answer
\* Studied count matches interactions
\* No crashes when reaching end of deck

---

\## 🟡 Phase 4: Review Incorrect Cards (Medium–Hard)
\### ⬜ Incorrect Cards Filter

\*\*Tasks\*\*
\* ⬜ Identify cards with `incorrectCount > correctCount`
\* ⬜ Build filtered study deck

\*\*Acceptance Criteria\*\*
\* Only incorrect cards appear
\* Cards leave the review pool once answered correctly

---

\### ⬜ Review Incorrect Cards Page

\*\*Tasks\*\*
\* ⬜ Reuse flashcard UI
\* ⬜ Update stats the same way as normal study

\*\*Acceptance Criteria\*\*
\* Review session behaves like normal study
\* Progress updates correctly

---

\## 🔵 Phase 5: Quiz Mode (Hard)
\### ⬜ Quiz Question Generator

\*\*Tasks\*\*
\* ⬜ Randomize flashcards
\* ⬜ Support multiple-choice and fill-in-the-blank modes

\*\*Acceptance Criteria\*\*
\* Question order is randomized each session
\* Mode selection works correctly

---

\### ⬜ Multiple Choice Questions

\*\*Tasks\*\*
\* ⬜ Generate 1 correct + 3 incorrect answers
\* ⬜ Prevent duplicate options
\* ⬜ Handle user selection

\*\*Acceptance Criteria\*\*
\* Exactly 4 options shown
\* Correct answer always included
\* Selection updates card statistics

---

\### ⬜ Fill-in-the-Blank Questions

\*\*Tasks\*\*
\* ⬜ Input-based answer
\* ⬜ Case-insensitive comparison
\* ⬜ Exact spelling required

\*\*Acceptance Criteria\*\*
\* Case differences do not affect correctness
\* Misspellings are marked incorrect
\* Stats update properly

---

\## 🔵 Phase 6: Session Statistics (Hard)
\### ⬜ Session Tracking

\*\*Tasks\*\*
\* ⬜ Track studied, correct, incorrect counts
\* ⬜ Reset stats at session start

\*\*Acceptance Criteria\*\*
\* Stats reflect only the current session
\* Counts match user actions exactly

---

\### ⬜ Statistics Summary Page

\*\*Tasks\*\*
\* ⬜ Display:
&nbsp; \* Cards studied
&nbsp; \* Correct count
&nbsp; \* Incorrect count
&nbsp; \* Accuracy %
\* ⬜ Navigate to summary at session end

\*\*Acceptance Criteria\*\*
\* Accuracy is calculated correctly
\* UI clearly presents results
\* Page loads even if stats are zero

---

\## 🟣 Phase 7: Testing \& Polish (Hardest)
\### ⬜ Unit Tests

\*\*Tasks\*\*
\* ⬜ Flashcard correctness logic
\* ⬜ Quiz generation logic
\* ⬜ Statistics calculations

\*\*Acceptance Criteria\*\*
\* Tests cover happy paths and edge cases
\* All tests pass consistently

---

\### ⬜ UX \& Performance Improvements

\*\*Tasks\*\*
\* ⬜ Add loading and empty states
\* ⬜ Improve touch targets
\* ⬜ Ensure smooth animations

\*\*Acceptance Criteria\*\*
\* App feels responsive on mobile
\* No obvious UI glitches
\* Handles hundreds of flashcards smoothly

---

If you want, next I can:
\* Turn this into \*\*GitHub Issues\*\*
\* Convert each phase into \*\*weekly milestones\*\*
\* Generate a \*\*task-by-task implementation guide\*\*
\* Or start \*\*coding Phase 1 step by step\*\*
