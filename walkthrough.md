# Walkthrough: The Anti-Recommendation Engine

I have implemented the static website for **The Anti-Recommendation Engine**.

## Implementation Details

The project consists of three files:
- **[index.html](file:///Users/apple/.gemini/antigravity/brain/a215f396-1d4c-4d3c-84f8-9a1afdc23abf/index.html)**: The semantic HTML5 structure.
- **[style.css](file:///Users/apple/.gemini/antigravity/brain/a215f396-1d4c-4d3c-84f8-9a1afdc23abf/style.css)**: The minimal, editorial styling engine.
- **[script.js](file:///Users/apple/.gemini/antigravity/brain/a215f396-1d4c-4d3c-84f8-9a1afdc23abf/script.js)**: The recommendation logic and interactions.

## How to Verify (Live Demo)

1.  Open **[index.html](file:///Users/apple/.gemini/antigravity/brain/a215f396-1d4c-4d3c-84f8-9a1afdc23abf/index.html)** in your web browser.
2.  You will see the **Input Interface**.
3.  **Test the specific scenario** from the concept:
    *   **I Avoid**: Write "Math, Long books, Serious movies"
    *   **Why**: (Optional, the logic keys off the avoidance)
4.  Click **[ DIAGNOSE ]**.
5.  The system will present the 3 specific exceptions (Moneyball, Count of Monte Cristo, Parasite) with the reasoning logic.

## Logic Overview

The logical engine (`script.js`) contains a `database` of exception patterns.
- It scans the user input for trigger keywords (e.g., "math", "fantasy", "history").
- If a match is found, it serves the specific "Anti-Recommendation" for that category.
- If no match is found, it provides a philosophical "Fallback" (Tetris) to ensure the experience is always complete.

## Design Notes

- **Aesthetics**: Strictly monochrome with high-contrast typography (Helvetica/Georgia mix) to maintain the "Editorial" tone.
- **Transitions**: Subtle fade-ins for the results to match the "calm, intelligent" persona.
