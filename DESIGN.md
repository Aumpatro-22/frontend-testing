```markdown
# The Design System: Editorial Empathy & Tonal Depth

## 1. Overview & Creative North Star: "The Ascending Sanctuary"
This design system is built on the concept of **The Ascending Sanctuary**. It rejects the cold, sterile grid of traditional medical software in favor of a high-end editorial experience that mirrors the therapeutic journey: moving from the "shadow" of internal struggle toward the "light" of clarity.

The system breaks the "template" look through **Intentional Asymmetry**. We utilize generous white space (negative space) and overlapping elements to create a sense of breathing room. By avoiding rigid boxes and 1px borders, we allow content to flow organically, suggesting that mental health is a journey, not a series of checkboxes. The "North Star" is to provide a UI that feels held, professional, and transformative.

---

## 2. Colors: Tonal Atmosphere
The palette is rooted in deep, clinical blues for authority, balanced by warm, skin-toned neutrals that provide a compassionate embrace.

*   **Primary (#0a2254):** The anchor. Used for high-level branding and deep "shadow" sections.
*   **Secondary (#ac3326):** Our "Warm Amber/Sunset" surrogate. Used sparingly for moments of transformation and critical CTAs.
*   **Surface Tones (#fff8f5 to #e6d7ce):** These are the "breath" of the system. We move from the deep `primary` in the hero sections to these light surfaces as the user progresses down a page.

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are prohibited for sectioning. Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section sitting on a `surface` background provides all the separation needed.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine, heavy-weight paper.
*   **Deepest Level:** `surface-dim` or `primary` (The foundation).
*   **Elevated Content:** Use `surface-container-lowest` for cards to create a soft, natural lift against a `surface-container-low` background.

### The "Glass & Gradient" Rule
To avoid a flat, "out-of-the-box" feel, use **Glassmorphism** for floating headers or navigation bars. Use `surface` colors at 80% opacity with a `backdrop-blur` of 20px. 
*   **Signature Texture:** Use subtle linear gradients (e.g., `primary` to `primary_container`) for hero backgrounds to provide "soul" and depth that static hex codes cannot achieve.

---

## 3. Typography: Editorial Authority
Our typography pairs the intellectual weight of a serif with the modern clarity of a sans-serif.

*   **Display & Headlines (Newsreader):** Use these for high-impact statements. The serif conveys clinical authority and human history.
    *   *Scale:* `display-lg` (3.5rem) should be used for core transformative mantras.
*   **Body & Labels (Inter):** Used for all functional data and long-form reading. Inter provides a neutral, "modern-clinical" feel that doesn't distract from the message.
    *   *Scale:* `body-lg` (1rem) for general reading; `label-md` (0.75rem) for metadata.

The contrast between the "Old World" authority of Newsreader and the "New World" efficiency of Inter creates a "Professional Compassion" brand voice.

---

## 4. Elevation & Depth: Tonal Layering
We do not use shadows to show "power"; we use them to show "focus."

*   **The Layering Principle:** Stacking `surface-container` tiers (Lowest to Highest) creates depth. An input field should feel "carved" into a surface using `surface-container-high` rather than outlined.
*   **Ambient Shadows:** If an element must float (e.g., a floating action button), use an extra-diffused shadow: `blur: 40px`, `spread: -5px`, `opacity: 6%`. The shadow color must be a tinted version of `on-surface` (#211a14), never pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke, use the `outline-variant` token at **15% opacity**. High-contrast borders are strictly forbidden as they create visual "noise" for sensitive users.

---

## 5. Components: Softness and Scale

### Buttons
*   **Primary:** `primary` background, `on-primary` text. Use `rounded-full` for a soft, approachable feel.
*   **Secondary:** `surface-container-highest` background with `primary` text. No border.
*   **Sizing:** Horizontal padding should be exactly double the vertical padding (e.g., `py-3 px-6`).

### Cards & Lists
*   **The "No-Divider" Rule:** Forbid 1px dividers between list items. Use vertical white space (`spacing-6`) or alternating `surface-container` shifts to separate content.
*   **Interaction:** Cards should subtly scale (1.02x) on hover, rather than gaining a heavy shadow.

### Input Fields
*   **Visual Style:** Use `surface-container-lowest` as the fill. The label (`label-md`) should sit comfortably above the field, never inside. Error states use the `error` token (#ba1a1a) but should be accompanied by a soft `error_container` background glow.

### Specialized Component: The "Reflection Bridge"
A unique component for this system: A full-width quote block using `display-md` (Newsreader) set in `on-primary-fixed` against a `primary-fixed` background. This acts as a visual "cleanser" between heavy data sections.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical layouts. Place text on the left and imagery slightly offset to the right.
*   **Do** use the "Shadow to Light" scroll. Start the landing page with `primary` and transition into `surface-bright` as the user finds solutions.
*   **Do** lean into the `Newsreader` typeface for any text that is meant to be "felt."

### Don't:
*   **Don’t** use 1px solid borders. They create a "boxed-in" feeling that is counter-therapeutic.
*   **Don’t** use pure black (#000000) for text. Use `on-surface` (#211a14) to maintain a soft, premium look.
*   **Don’t** crowd the interface. If in doubt, double the `spacing` token value.
*   **Don't** use "vibrant" or "neon" colors. Even our highlight (Amber/Teal) must feel grounded and muted, like natural light at dusk.

---

## 7. Spacing & Rhythm
Consistency is the key to psychological safety.
*   **Standard Section Gap:** `spacing-24` (6rem).
*   **Component Internal Gap:** `spacing-4` (1rem).
*   **Corner Radius:** Stick to `md` (0.75rem) for cards and `full` for buttons. This creates a rhythm of "contained thought" and "fluid action."```