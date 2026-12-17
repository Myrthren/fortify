# Components and app shell

This module turns the reference analysis into stable, reusable Fortify components. A premium shell is a navigation and information architecture system. It does not depend on a collection of attractive isolated cards.

## 1. Structural grammar

Three levels: global app chrome (business/workspace selector, major navigation, account, search and Halo); page location (breadcrumb/title, related actions); view controls/content (filters, tab view, active task, results). Do not repeat the page title inside another hero. Do not add a second navigation list that competes with the rail. Use a single persistent workspace shell; route-level boundaries handle content loading independently. On desktop, a rail, main workspace and optional inspector are sufficient. Only allocate the inspector when a selected task or object needs it. A panel in a blank state should collapse or provide a purposeful starting action.

Use CSS grid or flex with min-width:0 on the main and min-height:0 on scroll children. One primary vertical scroll container per view, except intentional board columns or editor regions. Sticky headers must not cover focused items or underlap content. Large tables should scroll within their own labeled region. Sidebars and toolbars should have predictable heights and fit long content and short viewports. Avoid hard-coded viewport multiples or a body with overflow hidden except when a modal truly traps the background.

Current Fortify: web/app/dashboard/layout.tsx defines the workspace shell and authenticated navigation, web/components/dashboard-nav.tsx defines nav, and dashboard-home.tsx handles the overview. Root app/layout.tsx supplies theme and site atmosphere. Multiple CSS layers already exist. Use them carefully; do not build a second independent app shell.

## 2. Navigation

Group routes according to the job a member wants done, then hide less common tools behind logical groups or a searchable directory. Example proposed groups: Workspace (Overview, Activity); Grow (Prospects, Pipeline, Outreach, Missions); Create (Content, Brand); Intelligence (Research, Competitors, Analytics); Automations (Workflows, Connections); bottom Settings/support. These are information architecture examples; validate the existing route maps, plan restrictions and naming before changing any label. Do not remove routes when merely reorganizing the nav.

Selected row: stronger material, solid secondary border or a narrow white indicator, 13–14 px label, icon aligned in a consistent slot. Hover: subtle local raise; focus: independent outline; collapsed: tooltip plus accessible name, active marker remains. Current page via aria-current="page". Expand/collapse group uses an actual button and aria-expanded. Keyboard navigation is ordinary links; do not misuse role=menu. Search result list and command palette may use combobox/listbox patterns only when implemented fully. Never depend solely on hover to reveal major actions.

## 3. Buttons, inputs and select controls

| Element | Structure | Required state details |
|---|---|---|
| Primary | one clear filled action, neutral silver/graphite | default, hover, press, focus, loading, disabled; same dimensions |
| Secondary | muted surface or border | quieter than primary; explicit label |
| Ghost | text or icon only | hit area, hover/focus background, accessible name |
| Destructive | red meaning, short consequence in dialog if irreversible | confirm or undo when appropriate |
| Input | visible label, hint if needed, current value | default, focus, invalid, disabled, saving, success; preserve input on failure |
| Select | chosen value and disclosure | keyboard, clear only if valid, long labels |
| Tabs | track + labels + selected surface | aria-selected, keyboard, distinct hover, proper tabpanels |

Use native buttons, links, form elements first. An icon button needs discernible name; decorative icons aria-hidden. Never turn a div into an inaccessible button. No icon-only save or delete with ambiguous meaning. Preserve label/action width during spinner; communicate progress without resetting layouts. Prevent accidental duplicate submission. For validation, identify exact field and how to correct it; use programmatically associated messages and error summary for complex forms. Keep helper copy near relevant input.

## 4. Cards, lists, tables, detail panes

Cards exist to group an object or decision, not every fragment. Use a clear object title, one primary fact and secondary context; provide one obvious action/link. Keep card header/action alignments stable in grids. Open rows with separators are best for frequent records. Table: sortable headers as buttons with aria-sort; use table semantics for genuine tabular data, consistent currency/time formatting, meaningful row identity, pagination or controlled virtualization, responsive horizontal scroll. Row menus are supplemental; preserve an explicit accessible way to open details. Charts need title, units, period, legend or direct label, source/freshness, and an accessible table or textual summary. Do not make random red/green chart graphics or count animations that suggest fake data.

Inspector: show selected entity, current context, edit and save status, evidence and actions. Draft controls preserve edits when tab changes or warn before loss. Docked inspector should not trap focus; modal inspector should. Keep position stable when results refresh.

Kanban: columns with title, count and optional add action; cards explain next action. If drag and drop exists, provide keyboard action to move a card. Persist updates with a clear optimistic rollback on error. Provide a list/table alternative. Status reflects actual state; not a decorative badge on every row.

## 5. Menus, dialogs, popovers and Halo

Separate three patterns:
- Anchored popover follows its trigger; position is computed, flips or shifts near boundaries, dismisses on escape/outside interaction as appropriate, returns focus.
- Modal uses dialog semantics with a backdrop and controlled focus, only when background interaction should pause.
- Docked/nonmodal assistant panel allows reading underlying context while chatting; should not block the whole document with an invisible layer.

For Halo, inspect web/components/fortify-ai-launcher.tsx and fortify-ai.tsx. Existing launcher lazy-loads chat and restores focus when closed. Existing panel uses a fixed container and hard height; this is a starting point to verify, not a proven live bug diagnosis. For a global floating panel, use a stable root portal or supported dialog primitive outside transformed/filtered ancestors; confirm stacking with nav, banners, cookie UI, dialogs. Prefer width min(420px, viewport - margins) and max-height calculated from dynamic viewport; display flex column with scrollable messages, sticky composer and safe-area padding. Desktop dock or corner panel, mobile full-height sheet. Opening must not scroll the entire page or reposition the rail. Use transparent material from module 2 with an opaque fallback; it must remain readable behind both black and light content. If nonmodal, no aria-modal or focus trap; if modal, trap focus, inert background and label it.

## 6. State completeness

Every surface must have loading, populated, new/empty, filtered-empty, error, reconnect/unavailable, no-access, stale and partial-data states when applicable. Each should keep the core layout and avoid shifting the header. Empty states should explain what the user can accomplish and give a single relevant action: no prospects -> source/add a lead; no connection -> connect provider; results unavailable -> retry or inspect. Never invent completed work. Skeleton matches the real layout and is not read as fake values. When a fetch fails, keep valid existing content with stale indication if safe, and provide recovery. Show completion in-place; accessible status announcement for async results.

## 7. Build contract

Before introducing a component: search for an existing primitive or variants, define usage and state table, pick tokens, implement without page-specific one-off CSS, test with realistic and adversarial content, document a reusable example. Prefer component props and semantic roles over arbitrary variant strings. Keep icon system consistent (repo uses lucide-react). Add component-level visual checks for complex states; don't add snapshot tests that simply reproduce implementation.

Sources: [Linear redesign](https://linear.app/now/how-we-redesigned-the-linear-ui), [Linear 2026 refresh](https://linear.app/now/behind-the-latest-design-refresh), [WAI dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), [GOV.UK validation](https://design-system.service.gov.uk/patterns/validation/), [Raycast navigation](https://manual.raycast.com/navigation). References R1–R8 in module 1.
