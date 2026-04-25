# Design System Strategy: The Civic Curator

## 1. Overview & Creative North Star
**Creative North Star: The Civic Curator**
Neighborhood management is often bogged down by bureaucratic friction and cluttered interfaces. This design system rejects the "admin dashboard" trope in favor of a **High-End Editorial** experience. We are not building a database; we are building a digital town square.

The "Civic Curator" aesthetic uses **intentional asymmetry** and **tonal depth** to guide the eye. By moving away from rigid, boxed-in grids and embracing "breathing room," we create a sense of calm and authority. We utilize overlapping elements and a sophisticated scale of blues and neutrals to establish trust—ensuring the application feels like a premium service provided by the community leadership, accessible to the youngest tech-savvy resident and the eldest community elder alike.

---

## 2. Colors & Surface Architecture
Our palette is rooted in deep, authoritative blues (`primary`) and soft, architectural neutrals.

### The "No-Line" Rule
**Borders are a relic of the past.** In this design system, 1px solid borders are strictly prohibited for sectioning. Boundaries must be defined solely through:
- **Background Shifts:** Placing a `surface-container-low` card against a `surface` background.
- **Tonal Transitions:** Using depth to imply containment.

### Surface Hierarchy & Nesting
Think of the UI as a series of physical layers—like stacked sheets of fine, heavy-weight paper.
- **Level 0 (Base):** `surface` or `surface-bright`.
- **Level 1 (Sectioning):** `surface-container-low` for large content areas.
- **Level 2 (Interaction):** `surface-container` or `surface-container-highest` for active cards or floating panels.
- **Level 3 (Elevated):** `surface-container-lowest` (pure white) used sparingly to make critical information "pop" against darker containers.

### The Glass & Gradient Rule
To prevent the UI from feeling "flat" or "cheap":
- **Glassmorphism:** Use semi-transparent `surface` colors with a `backdrop-blur` (20px+) for navigation bars and floating action menus. This allows the neighborhood's content to bleed through, softening the interface.
- **Signature Gradients:** For primary CTAs and hero headers, use a subtle linear gradient from `primary` (#00408b) to `primary_container` (#0057b7). This adds "soul" and a professional sheen that flat fills cannot replicate.

---

## 3. Typography: The Editorial Voice
We use **Public Sans**—a typeface that balances neutrality with a friendly, open character.

- **Display & Headlines (`display-lg` to `headline-sm`):** These are your "Anchor Elements." Use them with generous leading and wide margins. They should feel like newspaper headers—authoritative and clear.
- **Title & Body (`title-lg` to `body-sm`):** Reserved for information density. We prioritize legibility over styling. 
- **The Hierarchy Strategy:** Use `title-md` for form labels rather than `label-md` to increase accessibility for older users. Save `label` tokens for metadata (e.g., timestamps, status tags).

---

## 4. Elevation & Depth
We convey importance through **Tonal Layering**, not structural lines.

- **The Layering Principle:** Depth is achieved by "stacking." A `surface-container-lowest` card sitting on a `surface-container-low` section creates a natural, soft lift.
- **Ambient Shadows:** When an element must float (e.g., a modal), use an ultra-diffused shadow. 
    - *Formula:* `y-offset: 12px, blur: 40px, color: rgba(25, 28, 29, 0.06)` (a tinted version of `on-surface`).
- **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` token at **15% opacity**. Never use a 100% opaque border.
- **Tactile Softness:** Use the `xl` (0.75rem) roundedness for cards and `full` (9999px) for buttons to make the administrative tasks feel approachable and modern.

---

## 5. Components

### Buttons
- **Primary:** Gradient fill (`primary` to `primary_container`), `full` roundedness, `on_primary` text. High-contrast and undeniable.
- **Secondary:** `surface-container-highest` background with `on_surface` text. No border.
- **Tertiary:** Pure text with `primary` color, used for low-priority actions like "Cancel."

### Input Fields
- **Aesthetic:** Use "Filled" style with `surface-container-high` backgrounds and a bottom "active" bar of 2px (using `primary`) only on focus.
- **Accessibility:** Labels must never disappear. Use `title-sm` for labels to ensure readability.
- **Errors:** Use `error` text and a `error_container` subtle background shift for the entire input field.

### Cards & Lists
- **The Divider Ban:** Never use a horizontal line to separate list items. Use **vertical white space** (minimum 16px) or a subtle background toggle (zebra striping using `surface` and `surface-container-low`).
- **Administrative Cards:** Use `surface-container-lowest` for cards to make them feel like "documents" being handled by the administrator.

### Neighborhood-Specific Components
- **Status Chips:** Use `secondary_container` for "Pending" and `primary_fixed` for "Completed." Use the `sm` (0.125rem) roundedness for a more "official" stamp-like feel.
- **Announcement Banners:** Use `tertiary_container` with `on_tertiary_container` text for high-priority neighborhood alerts (e.g., water shutoffs).

---

## 6. Do's and Don'ts

### Do
- **DO** use white space as a structural element. If a layout feels cluttered, increase the padding, don't add a border.
- **DO** use `surface-tint` sparingly to highlight active navigation states.
- **DO** ensure all touch targets are at least 44px, keeping the "accessible for all ages" mandate.

### Don't
- **DON'T** use pure black (#000000) for text. Use `on_surface` (#191c1d) to maintain a premium, softer look.
- **DON'T** use 1px dividers to separate content. Use tonal shifts or 24px+ gaps.
- **DON'T** use standard "drop shadows." If it looks like a default shadow, it’s wrong. It should look like an ambient glow.
- **DON'T** crowd the display. If the admin dashboard has 20 stats, group them into three high-level "Editorial" stories.