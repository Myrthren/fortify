# Fortify screen blueprints

Design original screens using existing data and routes. These are target compositions for future feature briefs, not confirmation of implemented changes. First determine what each screen is for; avoid turning every page into a dashboard of cards.

## A. Overview / dashboard

User question: What should I do next to grow my business? Show active business context; heading and one recommended actionable next step based on actual setup, follow-ups or workspace records. On a returning account, surface due follow-ups, recent work and any required provider reconnection. On a new account, explain what to do first and allow exploration; offer business setup if appropriate. No synthetic revenue, growth or completed tasks.

Desktop layout:
- Narrow rail with logical task groups; 48–56 px page location header.
- Main title plus compact next action, current business and date range where relevant.
- A broad active-work section (pipeline next actions or mission) with supporting evidence. Optional slim adjacent column for recent work, if meaningful.
- Under it: real count summary (saved leads, due follow-ups, recent output) using quiet typography, then a concise list of activity.
- Lower priority directory/search helps discovery without a giant catalogue dominating. Halo launcher visible but not competing with main action.

Do not start with massive greeting banners, oversized quote prompts, decorative numbered sections, repeated AI labels, dozens of identical feature boxes or fake performance metrics. Keep meaningful content above fold at common laptop height. Use a calm active state with localized silver sheen. Small screens stack next action then relevant work; no fixed-width charts or duplicated navigation.

Repo starting points: dashboard/page.tsx, components/dashboard-home.tsx, dashboard-priority.ts, workspace-activity.ts, tools.ts.

## B. Leads / research

Question: Which real business should I contact and why? Lead discovery form has company profile/search query or target market, relevant filters, usage cost before run, and an action. Results table with company, relevant URL or source, fit reasoning, next action and saved status; detail panel with evidence and draft. Clear distinctions between externally sourced facts, model interpretation, verified contact, user notes and estimated score. Results need actual source links. Empty/low-quality result is not chargeable under valid-result design. Search progress, cancel/retry, provider limit and no-access states. If partial results, say exact scope; preserve valid prior work. Use source dates and dedupe. A saved lead goes to pipeline; don't imply email was sent.

## C. Pipeline

Question: Who needs action, and what is the status? Use table default for scanning and optional board for stage management. Location/title, selected business, filter/search and Add lead as primary. Columns: company, stage, next action, due date, owner (only if supported), last activity. Visible details on selection; notes and message drafts are actual linked records. Board cards are compact and align consistent data. A change in status should save and update counts; failure rolls back with retry. Keyboard alternatives for moves; route state preserves filters and selection. Do not show a revenue forecast unless a real model, assumptions and input exist.

## D. Content and brand studio

Question: What should I create next for this audience? Use a task-based editor: context (brand voice/business), content type/platform, input goal, generated draft and editable result. On desktop a small form/context rail and large content canvas; on mobile one flow. Provide clear draft/version distinction, saved outputs, copy/export where functional, and source context. Mark model suggestions as generated. Show generation progress and cancellation. No generic text-only landing page for all tools. No auto-post without configured connection and explicit action/authority. Brand studio should visibly reuse saved brand context, not ask for the same facts repeatedly.

## E. Halo

Question: Can I ask for help without losing my work? Compact assistant with brand mark, conversation, context indicator (active business and current page when safely supplied), transcript, clear composer and optional relevant starter actions for empty state. Keep chat controls unobtrusive; history accessible, source citations visible, error and rate-limit messages recoverable. Distinguish suggestion, draft, pending approval, action completed, tool failure, stale facts. Do not show made-up tool actions or send without appropriate authorization. Use docked or modal behavior as specified in module 3; test panel at desktop, mobile keyboard, small laptop, with cookie banner/announcements.

## F. Workflows

Question: What process will run, under which conditions, and what will happen? Build a task canvas with a location bar, edit/run tabs, draft/published indicator, Test and Publish when implemented, central nodes and a right inspector. Each node exposes type, summary, configured status, input/output mapping. Connection line accessible via alternate list. Toggle only when actual persisted enabled state changes. Draft and published versions distinct, validate graph references and cycles per engine semantics, show permissions, limits and last run. Run timeline with attempt, errors, output and retry policy. Approval step for consequential external effects. Use color sparingly for port types and status; label them. Never demonstrate a publish button if no execution service exists.

## G. Analytics and revenue

Question: What changed, and what evidence explains it? Date and comparison controls, source health, primary real metric, trend graph if genuine time series, then actionable breakdown rows and data timestamps. Currency formatted with locale and currency code when mixed; rate denominator shown. Card sparklines need meaningful scale, chart axes and accessible alternatives. Mark unavailable, estimated, stale and disconnected data. Account switching must never flash previous account's data. Use deterministic empty cases, not zero implying measured absence.

## H. Settings/billing/integrations

Question: What can I access, what is charged, and what is connected? Settings grouped by concern: profile/login, business, plans/usage, connections, preferences. Plan information from actual server entitlement, current price/currency/period, next renewal if available, manage/cancel path, spend and reset timing, explanatory limits. Integrations list with provider, scope, state and sync age; connect, reconnect or disconnect with consequence; credentials never exposed. Ensure disabled features communicate why with relevant upgrade or setup path, no dead ends. Separate destructive account actions and require explicit intent and secure server handling. Do not invent upcoming renewal or price based on marketing copy.

## I. Marketing site

Question: What is Fortify and why try it? Use a clear product promise anchored on supported outcomes, one practical CTA, authentic product preview, concise examples of specific workflows, relevant evidence, transparent plan and FAQ. Mobile reading order is benefit, concrete example, next action. Design premium photographs/abstracts only where they serve meaning; use authentic UI previews for product. See module 8.

## Screen design acceptance

For each screen, document user job, primary action, source of truth, page regions, current routes, states, keyboard path, responsive rules and success evidence. Sketch three variants when fundamental geometry is in question. Review one with real data and one with empty data before broad implementation. When deciding what to remove, ask whether the element enables user action or understanding; remove decorative labels and duplicate content. In screenshots and previews, label synthetic fixtures as examples. Reference modules 1–3 rather than copying an external screen.
