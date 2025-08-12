# **Product Requirements Document (PRD)**

## NAPLAN Writing Practice Web App

---

## **1. Overview**

The NAPLAN Writing Practice web app provides students with a distraction-free environment to practice writing essays under exam-like conditions. The app enforces a strict **40-minute time limit** and disables all spell check, grammar check, and autocorrect functionalities to simulate real exam constraints.

---

## **2. Goals**

* Provide an online tool for students to practice timed NAPLAN writing.
* Simulate real exam conditions by removing writing assistance tools.
* Create a clean, minimal, and responsive interface suitable for all devices.

---

## **3. Target Users**

* **Primary:** Students preparing for NAPLAN writing exams.
* **Secondary:** Teachers and parents who wish to facilitate practice sessions.

---

## **4. User Flow**

### **Initial Screen**

1. Landing page displays:

   * Application title and brief instructions.
   * A **Start Writing** button (primary action).

### **Start Session**

2. On clicking **Start Writing**:

   * The Start button and instructions disappear.
   * A **countdown timer** (40:00) and **essay text area** appear.
   * Timer starts immediately.

### **During Session**

3. While writing:

   * **Spell check, grammar check, and autocorrect are disabled**.
   * No formatting toolbar or distractions.
   * Timer is clearly visible above the text area.

### **Timer Expiry**

4. When timer reaches **0:00**:

   * Text area becomes **read-only** (no further typing allowed).
   * Text remains visible and **copiable**.
   * Timer shows “Time’s up”.

---

## **5. Functional Requirements**

| Feature                   | Description                                                                   | Priority |
| ------------------------- | ----------------------------------------------------------------------------- | -------- |
| **Start Button**          | Triggers the writing session.                                                 | High     |
| **Countdown Timer**       | Starts from 40:00 and counts down. Stops at 0:00.                             | High     |
| **Text Area**             | Large, multiline input; disables spell check, grammar check, and autocorrect. | High     |
| **Timer Expiry Handling** | Locks text area at 0:00, allows copying text.                                 | High     |
| **Responsive Layout**     | Works on desktop, tablet, and mobile.                                         | High     |

---

## **6. Non-Functional Requirements**

* **UI Style:** Modern, minimal, distraction-free.
* **Performance:** Instant load, minimal dependencies.
* **Accessibility:** High-contrast colors, legible fonts, accessible for screen readers.
* **Compatibility:** Supports latest versions of Chrome, Firefox, Safari, and Edge.

---

## **7. Future Enhancements (Not in Scope)**

* Writing prompt generation (Persuasive/Narrative).
* Local save & restore for in-progress sessions.