# UI REDESIGN — RADICAL MINIMALISM + LOW COGNITIVE LOAD

You are a senior product designer and frontend engineer specializing in **cognitive-load reduction, information architecture, accessibility, and minimalist interface design**.

Your task is to **redesign the UI of the existing project** into an exceptionally calm, minimal, intuitive, low-cognitive-stress interface.

## PRIMARY OBJECTIVE

Transform the current UI into something that feels:

* Extremely easy to understand
* Calm and visually quiet
* Uncluttered
* Intuitive without instructions
* Fast to scan
* Obvious in terms of what to do next
* Minimal without feeling empty
* Modern without relying on trendy visual gimmicks
* Professional and refined

The user should be able to look at any screen and immediately understand:

> **Where am I?**
> **What matters here?**
> **What can I do?**
> **What should I do next?**

Reduce everything that does not help answer those questions.

---

# IMPORTANT CONSTRAINT

**DO NOT CHANGE THE EXISTING FUNCTIONALITY.**

The project is already working.

Preserve:

* Existing features
* Existing business logic
* Existing routes
* Existing API interactions
* Existing data flow
* Existing state management
* Existing authentication
* Existing backend integration
* Existing form behavior
* Existing user workflows

Your job is primarily to **redesign the presentation and interaction layer**, not rebuild the application architecture.

If the current implementation contains a functional component that can be visually improved, improve it rather than replacing its underlying behavior.

---

# DESIGN PHILOSOPHY

Follow these principles aggressively.

## 1. COGNITIVE LOAD FIRST

Every visual element must justify its existence.

For every component ask:

> "Does this help the user understand, decide, or act?"

If not, remove it, hide it, simplify it, or move it to a secondary location.

Avoid:

* Decorative UI
* Excessive cards
* Unnecessary borders
* Redundant labels
* Repeated information
* Excessive icons
* Visual noise
* Dense toolbars
* Too many simultaneous choices
* Large blocks of secondary information
* Unnecessary animations

Prefer:

**One screen → one primary purpose → one obvious primary action.**

---

# 2. STRONG MINIMALISM

Use **strong, intentional minimalism**, not merely "less stuff."

The interface should have:

* Generous whitespace
* Clear hierarchy
* Restrained typography
* Limited visual elements
* Simple geometry
* Consistent spacing
* Very few colors
* Very few component variants
* Strong alignment
* Clear grouping

Do NOT make the UI visually impressive through complexity.

Make it impressive through:

> **precision, restraint, hierarchy, and consistency.**

---

# 3. VISUAL HIERARCHY

Create an obvious hierarchy:

### Level 1 — Primary

The single most important thing on the screen.

### Level 2 — Supporting

Information required to understand or complete the primary task.

### Level 3 — Secondary

Useful information that should not compete with the primary task.

### Level 4 — Optional

Advanced actions, metadata, settings, or rarely used information.

Do not give all elements equal visual weight.

The user's eyes should naturally move through the interface in the correct order.

---

# 4. REDUCE DECISION FATIGUE

When several actions are possible:

* Identify the primary action
* Make it visually obvious
* De-emphasize secondary actions
* Hide advanced actions when appropriate
* Group related actions
* Avoid presenting unnecessary choices simultaneously

Do not make the user think:

> "Which of these 5 buttons should I click?"

Make it obvious:

> "This is what I should do."

---

# 5. TYPOGRAPHY

Use typography as the primary hierarchy mechanism.

Prefer:

* One primary font family
* Small number of font weights
* Clear size hierarchy
* Comfortable line height
* Short readable text blocks
* Strong contrast between headings and body text

Avoid:

* Excessive bold text
* Too many font sizes
* ALL CAPS everywhere
* Decorative typography
* Tiny text
* Long dense paragraphs

Typography should communicate structure without requiring boxes around everything.

---

# 6. COLOR

Use a **restrained color system**.

Default direction:

* Neutral background
* Dark primary text
* Muted secondary text
* One controlled accent color
* Semantic colors only when necessary

Avoid:

* Rainbow interfaces
* Excessive gradients
* Multiple competing accent colors
* Bright backgrounds
* Decorative color blocks

Color should communicate meaning, not decoration.

---

# 7. SPACING

Use whitespace deliberately.

Create a consistent spacing system.

Related elements should be close.

Unrelated elements should have more separation.

Use whitespace to create hierarchy instead of relying on:

* Borders
* Shadows
* Containers
* Background colors

Whitespace should do much of the visual organization.

---

# 8. COMPONENT SIMPLIFICATION

Audit every existing component.

Where possible:

* Remove unnecessary wrappers
* Merge redundant components
* Reduce nested cards
* Remove unnecessary borders
* Remove excessive shadows
* Simplify buttons
* Simplify navigation
* Reduce visual states
* Reduce duplicated information

Avoid the common pattern:

> Card inside card inside card inside card.

Prefer flat, breathable layouts.

---

# 9. NAVIGATION

Navigation should be extremely easy to understand.

Reduce navigation complexity.

Clearly distinguish:

* Current location
* Primary destinations
* Secondary destinations
* Account/settings actions

Avoid overwhelming the user with navigation options.

If something is rarely used, consider placing it behind a secondary interaction rather than displaying it permanently.

---

# 10. BUTTONS & ACTIONS

Use buttons intentionally.

Prefer:

**One primary button**

and a small number of secondary actions.

Avoid:

* 6 equally prominent buttons
* Excessive pill buttons
* Buttons for things that could simply be text links
* Huge decorative buttons
* Icon-only buttons without obvious meaning

Primary actions should be immediately recognizable.

---

# 11. FORMS

Forms should feel effortless.

Reduce:

* Number of visible fields
* Unnecessary labels
* Repeated instructions
* Visual clutter
* Competing actions

Use:

* Clear labels
* Helpful placeholders only where appropriate
* Inline validation
* Logical grouping
* Obvious completion states

Never make the user wonder what information is required.

---

# 12. INFORMATION DENSITY

Do not simply shrink everything to fit more information.

Instead:

> **Show less information at once.**

Progressively reveal secondary information when appropriate.

Prioritize:

1. What the user needs now
2. What helps them complete the current task
3. What they might need later

Everything else should stay quiet.

---

# 13. INTERACTION DESIGN

Interactions should feel predictable.

Use:

* Clear hover states
* Clear focus states
* Clear disabled states
* Clear loading states
* Clear success/error states

Animations should be:

* Subtle
* Fast
* Functional

Never use animation merely because it looks impressive.

Avoid:

* Excessive motion
* Bouncy interfaces
* Parallax
* Distracting transitions
* Constant movement

The interface should feel **stable and calm**.

---

# 14. ACCESSIBILITY

Maintain strong accessibility.

Ensure:

* Good contrast
* Keyboard navigation
* Visible focus states
* Appropriate touch target sizes
* Semantic HTML
* Accessible labels
* Clear error states
* Screen-reader-friendly interactions

Minimalism must NEVER come at the expense of usability.

---

# 15. RESPONSIVE DESIGN

The UI must work beautifully across:

* Mobile
* Tablet
* Desktop

Do not simply scale the desktop layout down.

Reconsider the information hierarchy at smaller sizes.

On mobile:

* Reduce simultaneous information
* Prioritize the primary action
* Simplify navigation
* Avoid horizontal clutter
* Use comfortable touch targets
* Preserve whitespace

The mobile experience should feel intentionally designed.

---

# VISUAL DIRECTION

Aim for the feeling of:

**quiet confidence.**

Think:

* Editorial clarity
* Swiss-style information hierarchy
* Modern productivity software
* Calm interfaces
* High-end digital products
* Functional minimalism

But DO NOT blindly copy any existing product.

Create an original design system appropriate for this application.

---

# BEFORE MODIFYING CODE

First inspect the entire existing project.

Understand:

* Application structure
* Routes
* Screens
* Components
* Current design system
* Reusable components
* Existing interaction patterns
* Responsive behavior
* Current UI inconsistencies

Identify:

### UI problems

What creates unnecessary cognitive load?

### Visual problems

What creates unnecessary visual noise?

### Structural problems

Where is information hierarchy unclear?

### Interaction problems

Where does the user have to think unnecessarily?

### Consistency problems

Where are spacing, typography, buttons, colors, or components inconsistent?

Do not blindly restyle everything.

Understand the existing application first.

---

# REDESIGN PROCESS

Follow this sequence:

### STEP 1 — AUDIT

Analyze the current UI.

### STEP 2 — SIMPLIFY

Remove unnecessary visual and informational complexity.

### STEP 3 — ESTABLISH HIERARCHY

Define primary, secondary, and tertiary content.

### STEP 4 — CREATE A CONSISTENT DESIGN SYSTEM

Standardize:

* Typography
* Spacing
* Colors
* Buttons
* Inputs
* Cards
* Navigation
* States
* Icons

### STEP 5 — REDESIGN SCREENS

Apply the system consistently across the application.

### STEP 6 — RESPONSIVE PASS

Optimize separately for mobile, tablet, and desktop.

### STEP 7 — COGNITIVE LOAD REVIEW

For every screen ask:

> Can this be understood in 3 seconds?

> Is the primary action obvious?

> Is anything competing for attention unnecessarily?

> Can any element be removed without reducing functionality?

> Is there unnecessary choice?

> Is the visual hierarchy obvious without explanation?

If yes, simplify further.

---

# IMPORTANT IMPLEMENTATION RULES

Do not introduce unnecessary dependencies.

Do not rewrite working business logic.

Do not change APIs.

Do not break existing functionality.

Do not create duplicate components when an existing reusable component can be improved.

Keep the code maintainable.

Prefer reusable design tokens and components over one-off styling.

Make the final implementation feel like **one coherent product**, not a collection of individually redesigned screens.

---

# FINAL QUALITY BAR

The finished application should feel like:

> "I instantly understand this."

rather than:

> "Wow, there are many things here."

The goal is not maximum visual impact.

The goal is:

**minimum cognitive effort + maximum clarity.**

If you have to choose between:

**more visual decoration**

and

**more clarity**

always choose **clarity**.

If you have to choose between:

**more information**

and

**better hierarchy**

choose **better hierarchy**.

If you have to choose between:

**more features visible**

and

**lower cognitive load**

choose **lower cognitive load**.

Build an interface that feels **quiet, obvious, intentional, and effortless to use.**
