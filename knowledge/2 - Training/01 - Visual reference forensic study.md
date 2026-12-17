# Visual reference forensic study

Eight user-supplied screenshots, reviewed in their supplied order on 17 December 2026. The labels identify what is visible, not necessarily the creator or an authenticated product. Image effects and dimensions below are visual estimates unless explicitly called proposals; the images are cropped, scaled and compressed, so they do not establish exact production CSS. The source links point to the user's original references for reinspection.

## Reference matrix

| Ref | Source | Main lesson | Best Fortify use |
|---|---|---|---|
| R1 | [IMG_3267.jpeg](https://chatgpt.com/library?file_id=libfile_e8053001b9408191ae67776517c20371&account_id=personal), SmartShort | Tactile navigation, selected row lighting | App sidebar and active tool |
| R2 | [IMG_3266.jpeg](https://chatgpt.com/library?file_id=libfile_092bc223aac08191a768399a4cd145c1&account_id=personal), tab explorations | Clearly distinct rest/hover/selected states | Workspace view switcher |
| R3 | [IMG_3270.jpeg](https://chatgpt.com/library?file_id=libfile_4b9ad144780c8191b0f6cac788c521db&account_id=personal), Taskplus | Information hierarchy and repeatable cards | Pipeline, missions, planning |
| R4 | [IMG_3269.jpeg](https://chatgpt.com/library?file_id=libfile_c147ccdf286081919d40866aa9c83bfb&account_id=personal), Quantix | Data contrast and localized atmospheric light | Revenue and research dashboard |
| R5 | [IMG_3271.jpeg](https://chatgpt.com/library?file_id=libfile_71f97e0c0f8c8191a032f0e497eb2468&account_id=personal), Stacklane | Three-pane workflow workspace | Workflow builder |
| R6 | [IMG_3272.jpeg](https://chatgpt.com/library?file_id=libfile_2513e4a1525481919288fcbfc03b00e7&account_id=personal), code editor | Translucent utility rail, functional density | Editor/inspector and Halo |
| R7 | [IMG_3273.jpeg](https://chatgpt.com/library?file_id=libfile_ab700cc1a624819196f2f145717e7ba2&account_id=personal), assessment modal | Focus, content rhythm and primary action | Onboarding and consequential dialogs |
| R8 | [IMG_3274.jpeg](https://chatgpt.com/library?file_id=libfile_14f8d1c112088191bdd948155878fe96&account_id=personal), node editor | Connected components and type-aware nodes | Fortify workflows and AI actions |

## R1: SmartShort — quiet dimensional navigation

Observable: large uninterrupted graphite areas; brand and content headers aligned on a common horizontal baseline; a clear vertical boundary between shell and work. The active row is raised by a subtle gradient and top edge, with its icon in a tiny rounded field. A narrow lime mark at the edge and a muted green wash reinforce selection. The inactive rows retain icon alignment but are lower contrast. Section headings are small, tracked and upper-case. Projects use simpler outlined icons and less elaborate treatment. The screen edge is rounded; surrounding gray and lower fade look like a presentation crop.

Why it works: grouping is accomplished through spacing, divisions and consistent alignment. Only one nav item is brightly signaled. A large radius around the screenshot is part of the depicted window, not a reason to round every element. The user can identify active location quickly because text, surface and indicator agree.

Adaptation: create an original Fortify rail with one group for frequent business work and a secondary group for context/settings; keep white/silver selection rather than the green. A proposed 36–42 px row height, 18 px icon, 12 px horizontal gap, 8–10 px radius and a 2 px white selection rail are starting points. Use a local soft light at the active icon or edge, not across every row. Keep inactive text sufficiently legible; large group spaces must not hide the main navigation at laptop height.

Test: selected, hover, focus, collapsed, long labels, mobile drawer, disabled and paid-locked states. Verify current path remains elected after navigation. Do not adopt the original logo, grouping labels or pixel geometry.

## R2: alternate tab strips — interaction craft

Observable: v1 uses capsule selection with icon and label, separate hover pill and a darker bar; v2 treats the active tab as a continuous raised portion of the frame; v3 shows active label and dot while hover receives its own pill. Lighting and inner edges define depth; unselected labels are gray. Cursor in the image is a demonstration of hover, not part of UI.

Why it works: the family separates active state from exploratory hover, establishes a common baseline and avoids surrounding each inactive option with a border. The alternatives demonstrate a design decision must account for the parent surface: attached tabs can connect to the underlying document; pills work for interchangeable views.

Adaptation: for Fortify, use compact segmented controls within a workspace, while route navigation uses links. Start with 32–36 px control height, 12–14 px labels, 6–8 px inner radius, quiet base and selected fill. Selected also has a programmatic state, strong text and shape; focus visually independent. Maintain the same button dimensions across states; no label movement during hover. Responsive strip should scroll with discoverable edges or switch to a labeled selection control, not clip silently.

Avoid: multiple glows, oversized segmented controls, green accents copied from reference, all navigation reduced to icons.

## R3: Taskplus — structure at real density

Observable: navigation has two groups separated by rules; the selected Project row is a small, bordered raised capsule. A workspace title and breadcrumb establish location. Kanban/list/timeline tabs sit under the title; cards repeat priority, type, task name, metadata, progress and avatars. Card depth is modest compared with the separate upgrade panel.

Why it works: hierarchy remains stable as content repeats. Cards' information positions are predictable; color has specific meaning, mostly confined to status, folder and progress. The board has negative space around cards and column titles. The upgrade panel remains at the bottom instead of interrupting main tasks.

Adaptation: a pipeline card should contain prospect name, domain or relevant descriptor, next action, evidence/age and follow-up date. Use status semantics in tags and show a list/table alternative. Preserve a grouping rule and column counts. Ensure no fake priorities, avatars or progress; only show metadata that contributes to a decision. Keep monetisation contextual: explain an actual tier restriction and offer a relevant upgrade action rather than an ever-present large advert.

Potential issue: muted caption contrast and fixed bottom promotion at small height need improvement.

## R4: Quantix — data presentation and controlled atmosphere

Observable: broad black field, muted violet-tinted side material, active dashboard row with narrow bright mark, a highlighted title and metric cards with sparklines. Brand and breadcrumb align; cool muted secondary labels surround large numbers. Colored token icons and trend pills indicate categories and movement. Thin lines control sections.

Why it works: whitespace and typography give numbers salience. Atmospheric light is localized; chart gradients are near the chart, not a giant overlay. Surface borders are quieter than data.

Adaptation: use genuine pipeline counts, dated trend observations, revenue from configured sources and source status. Metric should include name, number, period, comparison basis and freshness. No connection means no invented graph. Use a neutral silver line for primary series; semantic red/green is reserved for actual outcomes, clearly labeled. Keep any neutral background gradient barely perceptible and confined to highlighted viewport areas. Use tabular numerals and readable chart scales.

The supplied version's faded labels, gradient number and extremely low contrast chart lines are risks: measure rather than blindly imitate.

## R5: Stacklane — operational workspace

Observable: dense left rail, top location bar and view toolbar, a dotted canvas with flow nodes and connectors, and a right details/comments panel. A draft banner has paired discard/publish actions. Nodes show trigger, condition or action, followed by readable operation. Live status and credit progress communicate system state. Blue light outside the frame and reflected at the edge is primarily showcase staging.

Why it works: the shell gives orientation while the center is a manipulation area and the right pane is context-sensitive. Draft versus published is visible. A floating bottom toolbar groups canvas controls. The workflow itself is the centerpiece, not dozens of identical cards.

Adaptation: define a node schema, type categories and execution states, with central graph plus side inspector. Put publish/test controls in the header. Support keyboard and list execution view. A trigger, condition, draft email and approved send should have different semantics. Show unresolved configuration and run history. Do not imply a workflow executes when only an editor is implemented.

## R6: editor — translucency, rails and density

Observable: slim tool rail, grouped file tree, horizontal tabs and solid near-black code surface. Left panel appears to let a blurred natural background through, warm lower and cool upper tones. Active icons, text and selected rows remain visible. Secondary lines separate groups; code syntax is colored for comprehension.

Why it works: translucent material distinguishes utility from document surface and gives environmental depth. It has a backing field; it is not a fully transparent text layer. Two-pane/three-pane layout is useful because each pane has a separate information role.

Adaptation: apply a smoky semitransparent material to Halo's floating panel, command menu, or a temporary inspector only. Keep the reading area and dense tables opaque. Blur behind a bounded surface; use a solid fallback. Preserve code editor and tree interaction patterns only when Fortify actually needs editing/navigation hierarchies. No wallpaper behind dense customer data.

## R7: modal — intentional focus

Observable: a dark overlay and blurred workspace dim the background. Rounded modal floats in center, with a photographic header, a title, short explanation, four assessment bullets and two low-profile pill actions; the primary is light and unmistakable. Body is dark, with margin around text rather than cramped edges.

Why it works: the photograph establishes context, the background is visually suppressed, the copy leads to a clear decision. The modal's mass and contrast establish foreground position.

Adaptation: use a centered modal for irreversible actions, tier upgrades with meaningful choices, or onboarding. Do not add a photo to every dialog; only meaningful, original or licensed imagery. For Halo chat, a docked panel may be more appropriate; no background blur if simultaneous reading is desired. Use 24 px desktop padding, 16–20 mobile, title, consequence, one clear primary action and a quiet cancel. Respect maximum available viewport, scroll internally, restore focus and allow cancellation where safe.

## R8: node editor — restrained color in spatial tools

Observable: nearly black dotted workspace, dark rounded nodes, inputs, tiny color-coded ports, curved connections and colored collaborator cursors. A subtle localized color wash appears by one node; central space around the graph remains clear. Floating toolbar is distinct from canvas and creator's laptop framing.

Why it works: connection semantics are readable across nodes; color is used for type and people, not decoration. A workflow grows spatially without covering the command strip.

Adaptation: use a node canvas only for genuine connected processes. Distinguish trigger, data, approval, condition and action. Provide port labels and accessible alternatives; do not rely on color. Zoom/fit/pan and undo must be functional. Keep geometry precise and allow an alternative structured list on small screens.

## Shared composition and production translation

- Core field: nearly black, muted neutral raised surfaces, subtle single borders, varied meaningful elevation. Light mode needs a deliberate equivalent.
- Hierarchy: large titles or metrics only for dominant content; compact comfortable text for tools; muted but accessible support.
- Light: neutral white accent for Fortify primary selection and action; semantic color elsewhere. Gradients live at surface edges, inside selected controls, in relevant visualizations and only where they establish depth.
- Density: align icons, labels, separators, table cells, cards and actions; group by task. Use open rows around repeatable content rather than boxes around every label.
- Geometry: low radius on small controls, larger on cards/dialogs, pills for compact segmented controls and relevant triggers; one optical border per edge.
- Backgrounds: external blur, laptop frames, edge fading and dramatic lighting in showcase crops are visual presentation, not default live layout. A usable workspace should fill its viewport.
- Premium is restraint plus consistency. Inspect actual screenshots at 100% scale and small sizes with real data; compare the same states, not a marketing shot against an unstyled local page.

## Evidence and limitations

No live clicks, fonts, color samples, accessibility validation, or performance measurements were available from these screenshots. The source images demonstrate composition, not usability or how their authors implemented them. The adaptation rules are original proposals for Fortify. Read [[02 - Fortify visual system]] and [[03 - Components and app shell]] to implement them; validate with [[13 - AI build protocol and quality rubric]].
