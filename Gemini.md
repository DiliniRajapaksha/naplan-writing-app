
# Gemini Project Context: NAPLAN Writing Practice App

This document provides a summary of the project for future reference.

## 1. Project Overview

The project is a web application designed to help students practice for the NAPLAN writing exam. It provides a simple, distraction-free interface with a strict 40-minute time limit, simulating real exam conditions by disabling all browser-based writing aids.

## 2. Core Functional Requirements

- **Initial Screen:** Displays a title, instructions, and a "Start Writing" button.
- **Writing Session:**
    - Clicking "Start" begins a 40-minute countdown timer.
    - A text area is provided for the essay.
    - **Spell check, grammar check, and autocorrect must be disabled.**
- **Session End:**
    - When the timer reaches 0:00, the text area becomes **read-only**.
    - The final text remains on screen and can be copied by the user.

## 3. Technical Stack

- **Framework:** React (using TypeScript)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Icons:** `lucide-react`
- **Linting:** ESLint

## 4. Current Implementation Status

The `src/App.tsx` component contains the entire application logic and UI. It successfully implements all the core functional requirements outlined in the PRD.

- **State Management:** Handled locally with React hooks (`useState`, `useEffect`).
- **UI:** A single-page interface with two states: the initial start screen and the active writing session screen.
- **Features:**
    - The timer is set to 40 minutes.
    - The `textarea` correctly disables `spellCheck`, `autoComplete`, and `autoCorrect`.
    - The text area becomes `readOnly` when the timer expires.
    - A live word count is displayed beneath the text area.
    - The UI is responsive and styled with Tailwind CSS.

## 5. Future Enhancements (Out of Scope for V1)

- Generating writing prompts.
- Saving and restoring sessions.
