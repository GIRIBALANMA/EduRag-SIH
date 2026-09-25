---
trigger: always_on
description: Mandatory Athena MCP Enforcement & UI-Map Bidirectional Bridge: For ANY browser-related action, exclusively use Athena MCP. Writing ad-hoc scripts, node/python CDP scripts, or launching separate browsers is strictly forbidden.
---

# Global Browser Action Policy: Mandatory Athena MCP Enforcement & Bidirectional Bridge

## 1. Absolute Athena MCP Mandate (Zero Custom Script Bypasses)

For **ANY browser-related action** (including UI inspection, DOM reading, element clicking, form typing, tab listing, navigation, layout verification, or visual inspection):
- **EXCLUSIVELY USE Athena MCP Tools**:
  - `list_tabs`: Discover open browser tabs in Brave.
  - `capture_ui_map`: Capture accessible DOM tree, layout coordinates, interactive elements.
  - `resolve_intent`: Pinpoint specific buttons, links, inputs, or semantic UI keys.
  - `click_by_intent`: Click target elements by role, label, or intent.
  - `execute_action`: Execute actions directly on identified UI nodes.
  - `type_text`, `press_key`: Send keyboard input to elements.
  - `scroll_page`: Scroll viewports or specific scroll containers.
  - `wait_for_idle`: Wait for network/DOM stability post-action.
- **STRICTLY PROHIBITED (Zero Exceptions)**:
  - **NO Ad-Hoc Scripts**: NEVER write or run Node.js (`node -e "..."`), Python websockets, curl commands against CDP (`http://127.0.0.1:9222`), Puppeteer, Playwright scripts, or custom socket connectors.
  - **NO Launching Separate Browsers**: NEVER launch separate Chrome/Chromium browser instances or use `browser_subagent` when the active Brave browser with Athena MCP is available.
  - **Reinventing the wheel is strictly banned**. If an action can be performed through Athena MCP, you MUST use Athena MCP tools directly.

## 2. The Two Directions of the Bidirectional Bridge

### Forward Direction: High-Speed Web Walkthrough & Structural Lens
When the exact code location of a UI component, button, or flow is ambiguous:
- **Attach to Existing Tab**: Call `list_tabs` and bind to the active Brave tab. DO NOT launch separate Chrome instances or heavy screenshot pipelines.
- **Fast Flow Traversal**: Use `click_by_intent(tabId, labelContains, role)` or `find_path` to navigate through multi-page flows at lightning speed using accessibility tree state transitions.
- **Element Pinpointing**: Call `resolve_intent` or `capture_ui_map` to extract the target element's concrete identity (`elementId`, `data-testid`, semantic key, or unique text label).

### Reverse Direction: Direct Code Grounding (Zero Exploratory Reads)
- Take the extracted element ID, `data-testid`, or unique label directly to Graphify:
  `graphify query "where is element id '<elementId>' or '<label>' rendered?"`
- Jump directly to the file and line returned by Graphify.
- Apply modifications using `replace_file_content` within a bounded slice (±15 lines max).

### Verification Direction: Grounded State Check
- After applying code edits, perform a single verification step in Brave using Athena MCP (`resolve_intent` or `capture_ui_map`) to confirm the element updated.

---

## 3. Strict Loop Prevention & Anti-Inspection Bloat (Zero Redundant Inspections)

To prevent the agent from getting caught in repetitive inspection loops, token burn, or ping-ponging:

1. **Trigger Condition (No Unnecessary Inspection)**:
   - If the user specifies the component or file, or if Graphify already gives clear coordinates, **DO NOT inspect the UI**. Jump directly to the code.
   - UI inspection is ONLY permitted when the target element's location is genuinely ambiguous or when explicit post-edit visual verification is requested.

2. **Single-Pass Resolution (No Re-Inspecting Past Elements)**:
   - Once an element's ID, role, or coordinates have been captured, that element is considered **resolved**.
   - NEVER call `resolve_intent` or `capture_ui_map` multiple times for the same element in the pre-edit phase. Reuse the cached identity from the initial map.
   - Always keep `recapture: false` on `click_by_intent` and `execute_action` unless the subsequent step strictly requires a newly loaded page state.

3. **Circuit Breaker on Mapping (Anti-Ping-Pong)**:
   - If an element ID returned from UI-Map does not immediately resolve in Graphify, do NOT re-capture the DOM. Instead, fallback immediately to searching the visible text label or parent component name in Graphify.
   - Maximum 1 attempt to match the element ID before falling back to label search.

4. **Strict Max-1-Pass Verification**:
   - Verification inspection is strictly limited to **one single pass** (`resolve_intent` or single `capture_ui_map`).
   - If the element reflects the change, conclude the task immediately.
   - If the change did not reflect, check dev server / reload status or report findings directly to the user—**NEVER loop back into exploratory UI clicking or repeated recaptures.**
