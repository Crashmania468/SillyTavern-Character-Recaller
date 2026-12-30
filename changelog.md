# Changelog

All notable changes to **Character Recaller** (a SillyTavern 1.15+ / 1.19.1+ third-party extension) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## v3.2.0

### Added
- **Context-Aware `Clear Selection` & `Clear All` Buttons:** Appear next to `Macros` in the footer only when the current page has active selections (`This Chat`, `This Scenario`, `Presets` overview, Preset `Cards` editor, and pinned Lorebook tabs). `This Chat` also includes **`Clear All`**, unlinking chat presets and disabling inherited Scenario / Scenario-preset entries for the current chat only without touching global baselines.
- **Native `Outlet` Placement + Copy Macro Button:** Added **`Outlet`** (`position: 7`) to the Position dropdown for both characters and lorebook entries. Includes an **Outlet Name** input and **Copy Macro** button (`{{outlet::Name}}`) while keeping `Strategy`, `Keywords`, `Order`, and `Trigger %` active via SillyTavern's native Outlet engine.
- **Smart Amber `Macro Active!` Warning Tag:** Scans Author's Note, active Card fields, Persona, System Prompt, enabled Prompt Manager blocks, and cached active Lorebooks for `{{card::...}}` and `{{cardfield::...}}` macros. Tags referenced cards with the exact field(s) being pulled (including Saved Custom Combos and `+` combos) unless the card is enabled with **`Outlet`** selected.
- **Multi-Preset Color Cycling & Adaptive Popover:** Cards enabled in 2+ active presets now smoothly pulse through all their preset colors (border, glow, corner dot, `Preset (N)` chip/badge, and popover in exact sync via `@property --cr-item-color`) and display a scrollable **`Active in N Presets:`** pill list that scales cleanly for 5–10+ presets.
- **`Hidden` Filter & Hide/Unhide Controls:** Added a **`Hidden`** filter button (`Hidden (N)`) in the toolbar, eye-slash / eye toggle buttons in List rows and Gallery popovers, and an **`Unhide All`** banner inside the `Hidden` view (`hiddenCards` / `hiddenLore`, automatically cleaned up for deleted items).
- **Updated Live Macros Cheatsheet:** Now includes **`{{outlet::Name}}`**, the **`Macro Active!`** note, and dynamically lists your live **Saved Custom Combos** with one-click copy buttons.

### Changed
- **Grouped Preset Sorting in `This Chat`:** Preset-sourced cards are now grouped by preset (keeping each preset's color block contiguous) with multi-preset pulsing cards grouped right after single-preset blocks.
- **Top-Aligned Preset Banner Headers:** Banner-mode preset cards now align their title and card count badge with non-banner cards across the same row.
- **Accurate `Show more` / `Show less` Overflow Detection:** Replaced character/line count heuristics with real `scrollHeight > clientHeight` measurement after render and resize so `Show more` (and the bottom fade mask) only appear when text genuinely overflows.
- **Full Native Lorebook Config Inheritance:** Improved `loreRawToConfig()` to copy `Outlet` (`position: 7` + `outletName`), `useProbability: false` → `100%`, `keys`, `insertion_order`, and V2 `extensions.*` placement fallbacks.
- **Cleaned & Deduplicated `style.css`:** Consolidated duplicate legacy version blocks into a single clean stylesheet without altering layout or mobile fixes.
- **Updated `manifest.json` & `README.md`:** Synced `homePage` / install URL to `SillyTavern-Character-Recaller` (keeping `"display_name": "Character Recaller"` in ST) and updated documentation for v3.2.0.

### Fixed
- Prevented **`Clear All`** from rendering on `This Chat` when no chat is open (or when only an empty 0-card preset is linked).
- Scoped **`Unhide All`** strictly to items visible on the active tab so unhiding from character tabs no longer clears hidden entries inside pinned Lorebook tabs that aren't displayed there.
- Cached `detectActiveCardMacros()` results (`lastMacroMap`) so typing inside `Outlet Name`, `Keywords`, `Depth`, `Order`, or `Trigger %` skips redundant regex scans while preserving existing **`Macro Active!`** tags.

## v3.1.0

### Added
- **Adaptive Preset Avatar Grids:** Showcase presets without a description now dynamically scale portraits and expand up to 2 balanced rows (1–3 big portraits, 2×2 for 4 cards, 2×3 for 5–6, 2×4 for 7–8 / 7 + `+N` for 9+) to eliminate empty space.
- **Per-Preset Color Controls:** Customize **Title Color**, **Chat Button Color**, and **Scenario Button Color** individually inside `Edit Preset` (`✎`), plus a global **Preset Title Color (default)** inside `⚙ → Appearance & Data` for light-theme users.
- **Separate Showcase & Compact Image Modes:** Configure **Showcase** (`None` | `Banner` | `Background`) and **Compact** (`None` | `Background`) independently per preset inside `Edit Preset`.
- **Fenced Code Blocks (` ``` `):** Added multi-line code block support to Markdown preset descriptions alongside inline backtick code.

### Changed
- **Color-Coded Strategy + Position Chips:** Replaced `•` / `K` with **`🔵 ↓ Char`** (blue chip for **Constant**) and **`🟢 ↓ Char`** (green chip for **Keyword**).
- **Full-Word Source Badges:** Added green **`Chat`** badges on Chat-enabled cards and renamed **`Scen` → `Scenario`**, **`Prs` → `Preset`**, and **`Ovr` → `Overwritten`**.
- **Two-Row Preset Card Footer:** Separated management (`Cards` | `✎` | `🗑`) from activation (`Activate: Chat | Scenario`), with `Chat` defaulting to a lighter shade and `Scenario` to a darker shade of the preset's own color so buttons harmonize instead of clashing.
- **Cleaner Labels:** Renamed to **`Solid Dark Mode (no blur)`**, **`Lorebook Quick Access | Read Only`**, **`Final Active Mix`**, **`Global Baseline`**, and **`Live Sync`**.
- **Tab-Only Lorebook Icon:** Custom Lorebook emojis now stay strictly on the tab bar / picker / `Tab Icon:` button rather than repeating on every entry card, list placeholder, or active-cast row.

## v3.0.0

### Added
- **Live Token Budget Visibility:** Displays an approximate token total split by **`Const: ~X · Key: ~Y tok`** in the top bar (cached for instant updates), plus per-item `~Xt` chips in List view and Popovers.
- **Strategy Indicators on Cards:** Position chips now show `•` for **Constant** and `K` for **Keyword** so you can tell which cards inject every turn without opening `⚙`.
- **Sub-Tabbed Settings (`General` | `Macros & Combos` | `Appearance & Data`):** Eliminates the long vertical scroll inside `⚙ Settings`.
- **Solid Dark / No Blur Mode:** One-click readability & performance toggle inside `Appearance & Data` that eliminates background chat text bleeding through panels and descriptions when blur is disabled.
- **Showcase Presets Overhaul:** Uniform card heights with bottom-aligned buttons, optional `16:6` banner headers with gradient fade and title/count overlay, single-row avatar strips with `+N` overflow pills, crisp readable expandable Markdown descriptions (**`Show more` / `Show less`**), **`Compact | Showcase`** density toggle, and explicit link/unlink hover tooltips.
- **Export / Import Backup (JSON):** Export and safely import **Presets** and **Saved Custom Combos** (with automatic duplicate-name deduplication) independently of `settings.json`.
- **Read-Only On-Demand `lazyLoadCharacters` Support:** Automatically prefetches stubbed cards via `/api/characters/get` into an in-memory cache before prompt generation (never mutates files or `ctx.characters`), with a subtle warning banner if unloaded stubs remain.

### Changed
- Renamed **`Card Selection`** on preset cards to non-wrapping **`Cards`**.
- Image-less Lorebook entries in Gallery view now render as **compact horizontal tiles** with a keyword/snippet preview instead of tall empty portrait boxes.
- Pressing **`Esc`** inside `⚙ Settings` now returns to your active tab first before closing the panel.

### Fixed
- Built in the `<html>` mount + `visualViewport` fixed-panel positioning fix for mobile/UI-shell compatibility (e.g. RedBird Tools).
- Prevented long inline combo macros inside the **Macros Cheatsheet** from wrapping awkwardly mid-macro.

## v2.5.0

### Added
- **Custom Lorebook Tab Icons:** Assign any emoji or symbol to each pinned Lorebook tab (with quick-pick emojis) inside the Lorebook tab bar. Updates the tab, gallery tile, card badge, list placeholder, Lorebook picker, and Active Cast popup.
- **Random Preset Colors:** Newly created presets now automatically pick a distinct color from a curated dark-theme palette (preferring unused colors) instead of always defaulting to purple.
- **Server File Storage for Uploaded Images:** Newly uploaded Preset cover images and Lorebook entry images now upload to SillyTavern's `/user/files/` (`character-recaller_*.jpg`) instead of embedding large base64 strings inside `settings.json`, keeping settings saves fast and synced across desktop and mobile. Owned files are automatically deleted when replaced, removed, or cleared. *(Fallback to compressed Data URL if upload fails. Note: exclude `character-recaller_*` if running ST's Clean-Up tool.)*
- **Orphaned Data Cleanup:** Added a **Clean Up Orphaned Data** button under `⚙ → Reset & Data Management` (also runs safely on `APP_READY` once characters finish loading) to remove stale records for deleted/renamed character PNGs, deleted lorebook entry UIDs (for loaded books), and removed Custom Combo references.
- **Tab Removal Warning:** Unpinning a Lorebook tab now clearly warns that saved selections, overrides, custom images, and icon settings for that lorebook will be cleared across all chats and scenarios (without touching your actual SillyTavern lorebook file).

### Changed
- Renamed **`Custom (On the Fly)`** / **`Custom (Inline)`** to **`Custom`** for cleaner labeling.
- Extended the **"already active in ST's Lorebooks"** warning toast from **3 seconds** to **6 seconds**.

### Fixed
- Fixed deleted/renamed pinned Lorebooks getting stuck on *"Loading lorebook entries..."* — now displays a clear *"Lorebook Not Found"* state with a remove button.
- Fixed deleted Saved Combo references falling back cleanly to `description` instead of logging unknown field warnings.
- Fixed jQuery `.data()` auto-casting numeric/boolean-like IDs/names by switching internal key lookups to `.attr()`.
- Fixed white `<optgroup>` dropdown popups in Firefox (`color-scheme: dark` + explicit `optgroup` styling).
- Removed duplicate entry title on text-only Lorebook gallery cards and moved *"Content read-only"* to its own centered footer line in the Lorebook popover so it doesn't clip the border.

### Performance
- Added an `O(1)` cached character `Map` lookup (replacing repeated linear scans across cast resolution, badge counts, and rendering).
- Added a `120ms` debounce on character and preset search inputs.
- Added `decoding="async"` to all gallery, list, and preset images for smoother scrolling.

## [2.4.0]

### Added
- **Named Custom Combos (up to 10) in `⚙` Settings:** Create up to **10 named Custom Combos** inside **`⚙ → Saved Custom Combos`** (auto-numbered cleanly like `Custom Combo`, `Custom Combo (2)` if duplicated, with inline rename, delete, and field toggle pills). Pick any saved combo by name from the **`Default field for {{card::Name}}`**, **`Default Character Placement → Field`**, or any individual **character's `Field` dropdown**—and **`Custom (On the Fly)`** remains available for ad-hoc combos. Also works inline in macros (e.g. `{{cardfield::Amy Rose::Pers + Scen}}` or `{{cardfield::Amy Rose::pers+scen}}`).
- **Read-Only Lorebook Tabs via `+` Button:** Pin any SillyTavern Lorebook as its own tab (`📖 Book Name`), switch **`Target: [This Chat | This Scenario]`** to toggle/override entries with `↺ Reset` and `Overriding:` chips, optionally attach custom portrait images, and see active entries alongside characters in **`This Chat`**, **`This Scenario`**, the floating badge, and the Active Cast popup.
  - **Active-in-ST failsafe:** If an entry is turned on (`!disable`) in a Lorebook currently active in ST for this chat/scenario (Global, Chat-bound, Scenario primary/extra, or Persona), Character Recaller skips double-injecting it and shows a **3-second warning** *(later extended to 6s in v2.5.0)*.

### Fixed
- **Silenced `"Valid World Info file name is required"` warnings:** Hooked `WORLD_INFO_ACTIVATED` at index `0` to strip `_crVirtual` character-card entries (which have `world: ''` and aren't from a real `.json` lorebook) before downstream listeners try to look up their non-existent filename. Prompt injection still runs identically across all 9 positions.

## [2.3.0] - 2026-12-20

### Added
- **`Custom Combo` field option** across per-character `Field` dropdowns, `Default Character Placement → Field`, and `Default field for {{card::Name}} macro`.
- Expandable compact toggle-pill tray (`.cr-combo-tray`, `.cr-combo-pill`) supporting 10 fields in canonical order: `name`, `description`, `personality`, `scenario`, `mes_example`, `first_mes`, `system_prompt`, `post_history_instructions`, `creator_notes`, and `tags`.
- **Inline `+` macro combos:** `{{cardfield::Name::pers+scen+examples}}` combines arbitrary fields dynamically, and `{{cardfield::Name::custom}}` evaluates `settings.defaultMacroCombo`.
- `clampPopoverInBounds()` to keep the Gallery popover inside the viewport when expanding `Custom Combo` or `Keywords` near screen edges.
- Auto-sync between Gallery cards and an already-open `#cr_card_popover` (`syncPopoverUi`) when clicking the same card; clicking a different card dismisses the previous popover.

### Changed
- **Deprecated `Desc + Pers` (`description_personality`):** Removed from UI buttons/dropdowns and replaced by `Custom Combo` (defaulting to `['description', 'personality']`), with one-time migration and legacy macro alias compatibility.
- Updated `configsEqual()` to normalize and compare `customCombo` arrays so `This Chat` auto-revert works on custom combos.
- Removed the `→` prefix arrow from `Overriding:` source chips inside `buildOverridingSourcesHtml()`.

## [2.2.0] - 2026-12-20

### Added
- **Gallery Card Size** setting (`settings.galleryCardSize`, slider `84–240px` + manual number box `60–400px`, default `126px`) driving CSS `--cr-card-size`.
- **Popup Animations** setting (`settings.animationsEnabled`, default `true`) using `crPopCenter` / `crPopFree` keyframes and `.cr-no-anim` disable class.
- **Multi-source `Overriding:` display:** Overridden cards in `This Chat` show a compact scrollable `.cr-overriding-box` listing every underlying active Scenario/Preset source in its respective color (supporting 1–10+ sources).
- **Smart auto-revert (`configsEqual()`):** Editing or re-enabling a `This Chat` override so it identically matches its highest-priority underlying Scenario/Preset config automatically removes the chat override and restores the base source's color/state.
- **Preset Overhaul:** Instant auto-numbered creation, **`Scenario`** toggle button on Preset cards, custom per-preset colors, preset search + character filter toolbar (`#cr_preset_toolbar`), **2×4 mini-avatar grid** or custom cover image, bottom-fading Markdown description preview, and **Preset Details Submenu (`#cr_preset_editor_modal`)** with canvas image compression and XSS-safe Markdown (`renderSafeMarkdown()`).

### Changed
- Merged pagination controls into `.cr-footer` alongside the `Macros` pill button; removed the bottom disclaimer text.
- Shortened `This Chat` status text from `Final active mix · rename-safe ID` to `Final active mix`.

## [2.1.1] - 2026-12-20

### Added
- **4-way Drag & Resize mode (`settings.dragMode`):** `Enabled`, `Desktop only`, `Mobile only`, `Disabled` (default), with automatic responsive switching via `isMobileDevice()` / `isDragEnabledNow()`.
- **Custom 8-way border & corner resize handles** (`.cr-resize-handle` for `n`, `s`, `e`, `w`, `nw`, `ne`, `sw`, `se`) replacing native bottom-right-only `resize: both`, with larger touch targets on `@media (pointer: coarse)`.

### Fixed
- Fixed panel jumping half off-screen into the bottom-right quadrant when toggling draggable mode on/off (`applyPanelLayout({ recenter: true })` measures centered dimensions before clearing CSS `translate(-50%, -50%)`).

## [2.1.0] - 2026-12-20

### Added
- **Image Quality** setting (`settings.imageQuality`: `Thumbnails` default vs `Full PNG`) with single-shot `onerror` fallback (`data-fallback`) from ST thumbnails to raw `/characters/<avatar>` PNGs.
- **Cards Per Page pagination** (`settings.pageSizeMode`: `25` default, `50`, `100`, `200`, `All`, `Custom` with custom numeric box).
- **Custom circular toggles** (`<button role="checkbox" class="cr-check-row">` with `.cr-circle-check`) inside the extension panel, replacing native `<input type="checkbox">` to avoid duplicate checkmarks from ST themes/extensions.

## [2.0.3] - 2026-12-20

### Added
- **Panel Size** buttons (`Default` vs `Expanded`, using `dvh` with `vh` fallback) and responsive mobile layout (`@media (max-width: 640px)`).
- Fixed/centered default panel behavior (`allowPanelDrag: false` initially, later expanded to `dragMode` in `2.1.1`).

### Changed
- Removed `Presets:` toggle strip from `This Scenario` tab so it appears only in `This Chat`.
- Switched virtual World Info `entry.world` from `'__character_recaller__'` to `''` with internal `_crVirtual: true` marker to avoid triggering invalid filename lookups.

## [2.0.2] - 2026-12-20

### Changed
- Enforced strict tab separation: `This Scenario` and `Presets → Edit` show only their own explicitly enabled entries; `This Chat` is the sole merged final view.
- Added `pruneLegacyEntries()` on startup to purge stale `{ enabled: false }` ghost records in `scenarios` and `presets` and prevent saving dead disabled entries without an underlying active base.
- Implemented deterministic 6-tier sorting (`getSortRank()`) in `This Chat`: `Chat` → `Scenario` → `Preset` → `Overridden Enabled` → `Overridden Disabled` → `Disabled`.

## [2.0.1] - 2026-12-20

### Added
- Instant right-click (`contextmenu`) support on Gallery cards to open `#cr_card_popover` alongside 500ms hold and corner gear button.

### Fixed
- Applied amber border, glow, and corner dot to disabled `.src-override` cards.
- Pinned overridden cards into the top sort tier alongside enabled cards.
- Adjusted Preset card grid/button sizing so action buttons stay on a single row.

## [2.0.0] - 2026-12-20

### Added
- Live **Presets** system (`chatPresets`, `scenarioPresets`, quick toggle strip in `This Chat`, live sync to linked chats).
- 4 customizable source colors (`srcChat`, `srcScenario`, `srcPreset`, `srcOverride`) applied to cards, dots, tags, popovers, and Active Characters headers.
- Zoom- and viewport-safe edge anchoring for `#cr_floating_launcher` listening to `window.resize` and `visualViewport.resize`.

---

## Pre-Alpha / Early Development Archive (Pre-Functioning UI)

*Historical milestones from before the extension had a complete working floating UI and live layered cast system.*

### [2.0.0-alpha.5] - 2026-12-20 (Pre-Alpha — Phase 3)
- Live **`This Scenario`** baseline persistence keyed by active card `avatar` filename (`settings.scenarios[avatar]`).
- Per-chat override detection, cloning from Scenario baseline on first edit, and `↺ Reset` buttons in List view and Gallery popover.
- Pill button groups replacing dropdowns for Default View Mode and Default Macro Field.

### [2.0.0-alpha.4] - 2026-12-20 (Pre-Alpha — Phase 2)
- Live **`This Chat`** prompt injection via `WORLDINFO_ENTRIES_LOADED` (mutating `data.chatLore` in-place via `.splice()` + `.push(...)`) supporting all 9 Lorebook positions (`↑Char`, `↓Char`, `↑EM`, `↓EM`, `↑AN`, `↓AN`, `@D System/User/Assistant`), `Strategy` (`Constant`/`Keyword`), `Depth`, `Order`, and `Trigger %`.
- Rename-safe chat persistence keyed by `chatMetadata.integrity` UUID (`integrity:<uuid>`, stored strictly in `extensionSettings` outside `.jsonl` chat files).
- Floating launcher active cast count badge + 500ms hold / right-click `#cr_active_list_popover` grouped by source, plus 1-second hover tooltip delay.
- `Default Character Placement` settings block, `closeOnOutsideClick` (default `false`), high `z-index` layering + bounds clamping, 4 Reset / Clear Data actions with double-confirmation dialogs, and streamlined ST Extensions drawer.

### [2.0.0-alpha.3] - 2026-12-20 (Pre-Alpha — UI Shell Polish)
- Layered outside-click and `Escape` dismissal for modals/popovers.
- In-UI `#cr_inline_dialog` modal replacing native browser `window.prompt()` / `window.confirm()`.
- Stay-in-place QoL when toggling cards inside `Enabled` / `Disabled` filters.
- `Default View Mode` (`Remember last`, `List`, `Gallery`) and glowing footer `Macros` pill button opening `#cr_macros_modal`.

### [2.0.0-alpha.2] - 2026-12-19 (Pre-Alpha — Rename & UI Prototype)
- Renamed extension from **Character Card Macros** (`card_macros`) to **Character Recaller** (`character_recaller`) with automatic settings migration.
- ST-Copilot-inspired translucent dark glass aesthetic + live Theme Editor under `⚙`, **Gallery view**, blank-first `Presets` empty state, canvas-measured `<select class="cr-autosize">` inputs, draggable launcher button, and `/recaller [open|close|toggle]` slash command.

### [2.0.0-alpha.1] - 2026-12-19 (Pre-Alpha — Phase 1 UI Shell)
- Initial **Character Recaller** floating panel UI shell (`This Chat`, `This Scenario`, `Presets` tabs, List view rows with Lorebook-style controls, search/filter bar, Wand menu entry).

### [1.0.0] - 2026-12-18 (Pre-Alpha — Character Card Macros Prototype)
- Read-only `{{card::Name}}` and `{{cardfield::Name::field}}` macros using SillyTavern's `macros.register()` API (`SillyTavern.getContext().characters`).
- Automatic `{{char}}` → pulled character name and `{{user}}` → active persona replacement, plus recursion guard (`activeStack`).
- SillyTavern Extensions drawer configuration panel (`defaultField`, `missingMode`, `replaceCharMacro`, `replaceUserMacro`).

---

## Architecture & Invariants (Developer / AI Reference — v3.2.0)

### File Structure
- `manifest.json` — Extension metadata (`display_name: "Character Recaller"`, `version: "3.2.0"`, `js: "index.js"`, `css: "style.css"`, `homePage: "https://github.com/Crashmania468/SillyTavern-Character-Recaller"`).
- `index.js` — Single-file vanilla JS + jQuery module using `SillyTavern.getContext()`. No build step required.
- `style.css` — Scoped stylesheet driven by CSS custom properties (`--cr-*`) injected onto top-level containers via `applyTheme()`, plus `@property --cr-item-color` for multi-preset pulsing.

### Hard Constraints & Rules
1. **Strictly Read-Only to Character Cards & Lorebooks:** Never mutate objects inside `SillyTavern.getContext().characters` or write to `.png` / `.json` files on disk.
2. **Zero Chat File Contamination:** Never write properties into chat `.jsonl` files or `chatMetadata`. Persist exclusively in `extensionSettings.character_recaller` (`data/<user>/settings.json`). Uploaded custom images live in `/user/files/` (`character-recaller_*`) with Data URL fallback.
3. **`lazyLoadCharacters` Support:** `lazyLoadCharacters: false` in `config.yaml` is recommended for instant inline macros; when `true`, active cards are prefetched read-only into the in-memory `lazyCharCache` via `/api/characters/get` before prompt generation.
4. **In-Place `data.chatLore` Mutation & Guard:** `WORLDINFO_ENTRIES_LOADED` must modify `data.chatLore` in-place (`.splice()` / `.push()`). `installActivatedEntriesGuard()` sits at index `0` of `WORLD_INFO_ACTIVATED` to strip `_crStripActivated` virtual character entries (`world: ''`) so downstream listeners don't throw invalid World Info filename warnings, while native `Outlet` (`position: 7`, `outletName`) entries inject through ST's built-in Outlet pipeline.
5. **Resolution Precedence (`This Chat`):**
   1. `settings.chats[chatKey][avatar]` (`chat` if no base, `override` if base exists and differs via `configsEqual()`)
   2. `settings.scenarios[scenarioAvatar][avatar]` (only when `enabled === true`)
   3. `settings.chatPresets[chatKey]` (in link order; 2+ active presets collect into `presetSources` and pulse together)
   4. `settings.scenarioPresets[scenarioAvatar]` (in link order)
6. **UI / Dialog Rules:**
   - Never use native `window.alert`, `window.prompt`, or `window.confirm`; always use `#cr_inline_dialog`.
   - Never use `<input type="checkbox">` inside `#cr_floating_panel` (use `.cr-check-row` circular button toggles).
   - Use `.attr()` instead of `.data()` for internal key lookups (avoids jQuery auto-casting).
   - Top-level containers mount on `<html>` with `z-index` ordered: Launcher `9000` < Panel `9010` < Active List Popover `9020` < Card Popover `9030` < Macros Modal `9040` < Lore Picker `9045` < Preset Editor Modal `9050` < Inline Dialog `9060`.

### `extensionSettings.character_recaller` Data Schema (v3.2.0)
```jsonc
{
  "enabled": true,
  "showFloatingButton": true,
  "floatingButtonPos": { "anchorX": "right", "anchorY": "bottom", "left": 0, "top": 0, "right": 16, "bottom": 260 },
  "missingMode": "empty",            // "empty" | "placeholder"
  "defaultField": "description",
  "defaultMacroCombo": ["description", "personality"],
  "replaceCharMacro": true,
  "replaceUserMacro": true,
  "defaultViewMode": "remember",     // "remember" | "list" | "gallery"
  "lastViewMode": "list",            // "list" | "gallery"
  "imageQuality": "thumbnail",       // "thumbnail" | "full"
  "galleryCardSize": 126,
  "animationsEnabled": true,
  "solidNoBlur": false,
  "presetDensity": "showcase",       // "showcase" | "compact"
  "pageSizeMode": "25",              // "25" | "50" | "100" | "200" | "all" | "custom"
  "pageSizeCustom": 25,
  "panelSize": "default",            // "default" | "expanded"
  "dragMode": "disabled",            // "enabled" | "desktop" | "mobile" | "disabled"
  "closeOnOutsideClick": false,
  "defaultPlacement": {
    "strategy": "constant",          // "constant" | "keyword"
    "position": "before_char",       // before_char | after_char | before_em | after_em | before_an | after_an | at_depth_system | at_depth_user | at_depth_assistant | outlet
    "depth": 4,
    "order": 100,
    "trigger": 100,
    "outletName": "",
    "field": "description",
    "customCombo": ["description", "personality"]
  },
  "customCombos": [
    { "id": "combo_<timestamp>", "name": "Custom Combo", "fields": ["description", "personality"] }
  ],
  "pinnedLorebooks": ["Book Name"],
  "loreIcons": { "Book Name": "⚔️" },
  "loreImages": { "wi::Book Name::<uid>": "/user/files/character-recaller_lore_....jpg" },
  "hiddenCards": ["<avatar.png>"],
  "hiddenLore": ["wi::Book Name::<uid>"],
  "chats": { "integrity:<uuid>": { "<avatar.png>": { /* EntryConfig */ } } },
  "scenarios": { "<scenarioAvatar.png>": { "<avatar.png>": { /* EntryConfig */ } } },
  "chatLore": { "integrity:<uuid>": { "wi::Book Name::<uid>": { /* LoreEntryConfig */ } } },
  "scenarioLore": { "<scenarioAvatar.png>": { "wi::Book Name::<uid>": { /* LoreEntryConfig */ } } },
  "presets": [
    {
      "id": "preset_<timestamp>",
      "name": "Group Preset",
      "color": "#b06cff",
      "titleColor": "",
      "chatBtnColor": "",
      "scenBtnColor": "",
      "showcaseImageMode": "banner",     // "none" | "banner" | "background"
      "compactImageMode": "background",  // "none" | "background"
      "description": "",
      "customImage": "",
      "entries": { "<avatar.png>": { /* EntryConfig */ } }
    }
  ],
  "chatPresets": { "integrity:<uuid>": ["preset_id"] },
  "scenarioPresets": { "<scenarioAvatar.png>": ["preset_id"] },
  "theme": {
    "srcChat": "#4caf7d",
    "srcScenario": "#4d9eff",
    "srcPreset": "#b06cff",
    "srcOverride": "#f5b041",
    "presetTitle": "#eef0f7",
    "bg": "rgba(10, 10, 14, 0.96)",
    "text": "#e8eaf0",
    "muted": "rgb(176, 176, 176)",
    "accent": "rgb(24, 71, 255)",
    "accentDim": "rgba(0, 51, 255, 0.4)",
    "accentBg": "rgba(98, 160, 234, 0.08)",
    "headerBg": "rgba(255, 255, 255, 0.04)",
    "inputBg": "rgba(0, 0, 0, 0.35)",
    "danger": "#ff5c5c",
    "border": "2px solid rgba(255, 255, 255, 0.09)",
    "radius": "10px",
    "blur": "blur(14px)",
    "font": "system-ui, sans-serif"
  }
}# Changelog

All notable changes to **Character Recaller** (a SillyTavern 1.15+ / 1.19.1+ third-party extension) are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## v3.2.0

### Added
- **Context-Aware `Clear Selection` & `Clear All` Buttons:** Appear next to `Macros` in the footer only when the current page has active selections (`This Chat`, `This Scenario`, `Presets` overview, Preset `Cards` editor, and pinned Lorebook tabs). `This Chat` also includes **`Clear All`**, unlinking chat presets and disabling inherited Scenario / Scenario-preset entries for the current chat only without touching global baselines.
- **Native `Outlet` Placement + Copy Macro Button:** Added **`Outlet`** (`position: 7`) to the Position dropdown for both characters and lorebook entries. Includes an **Outlet Name** input and **Copy Macro** button (`{{outlet::Name}}`) while keeping `Strategy`, `Keywords`, `Order`, and `Trigger %` active via SillyTavern's native Outlet engine.
- **Smart Amber `Macro Active!` Warning Tag:** Scans Author's Note, active Card fields, Persona, System Prompt, enabled Prompt Manager blocks, and active Lorebooks for `{{card::...}}` and `{{cardfield::...}}` macros. Tags referenced cards with the exact field(s) being pulled (including Saved Custom Combos and `+` combos) unless the card is enabled with **`Outlet`** selected.
- **Multi-Preset Color Cycling & Adaptive Popover:** Cards enabled in 2+ active presets now smoothly pulse through all their preset colors (border, glow, corner dot, `Preset (N)` chip/badge, and popover in exact sync via `@property --cr-item-color`) and display a scrollable **`Active in N Presets:`** pill list that scales cleanly for 5–10+ presets.
- **`Hidden` Filter & Hide/Unhide Controls:** Added a **`Hidden`** filter button (`Hidden (N)`) in the toolbar, eye-slash / eye toggle buttons in List rows and Gallery popovers, and an **`Unhide All`** banner inside the `Hidden` view (`hiddenCards` / `hiddenLore`, automatically cleaned up for deleted items).
- **Updated Live Macros Cheatsheet:** Now includes **`{{outlet::Name}}`**, the **`Macro Active!`** note, and dynamically lists your live **Saved Custom Combos** with one-click copy buttons.

### Changed
- **Grouped Preset Sorting in `This Chat`:** Preset-sourced cards are now grouped by preset (keeping each preset's color block contiguous) with multi-preset pulsing cards grouped right after single-preset blocks.
- **Top-Aligned Preset Banner Headers:** Banner-mode preset cards now align their title and card count badge with non-banner cards across the same row.
- **Accurate `Show more` / `Show less` Overflow Detection:** Replaced character/line count heuristics with real `scrollHeight > clientHeight` measurement after render and resize so `Show more` (and the bottom fade mask) only appear when text genuinely overflows.
- **Full Native Lorebook Config Inheritance:** Improved `loreRawToConfig()` to copy `Outlet` (`position: 7` + `outletName`), `useProbability: false` → `100%`, `keys`, `insertion_order`, and V2 `extensions.*` placement fallbacks.
- **Cleaned & Deduplicated `style.css`:** Consolidated duplicate legacy version blocks into a single clean stylesheet without altering layout or mobile fixes.
- **Updated `manifest.json` & `README.md`:** Synced `homePage` / install URL to `SillyTavern-Character-Recaller` (keeping `"display_name": "Character Recaller"` in ST) and updated documentation for v3.2.0.

## v3.1.0

### Added
- **Adaptive Preset Avatar Grids:** Showcase presets without a description now dynamically scale portraits and expand up to 2 balanced rows (1–3 big portraits, 2×2 for 4 cards, 2×3 for 5–6, 2×4 for 7–8 / 7 + `+N` for 9+) to eliminate empty space.
- **Per-Preset Color Controls:** Customize **Title Color**, **Chat Button Color**, and **Scenario Button Color** individually inside `Edit Preset` (`✎`), plus a global **Preset Title Color (default)** inside `⚙ → Appearance & Data` for light-theme users.
- **Separate Showcase & Compact Image Modes:** Configure **Showcase** (`None` | `Banner` | `Background`) and **Compact** (`None` | `Background`) independently per preset inside `Edit Preset`.
- **Fenced Code Blocks (` ``` `):** Added multi-line code block support to Markdown preset descriptions alongside inline backtick code.

### Changed
- **Color-Coded Strategy + Position Chips:** Replaced `•` / `K` with **`🔵 ↓ Char`** (blue chip for **Constant**) and **`🟢 ↓ Char`** (green chip for **Keyword**).
- **Full-Word Source Badges:** Added green **`Chat`** badges on Chat-enabled cards and renamed **`Scen` → `Scenario`**, **`Prs` → `Preset`**, and **`Ovr` → `Overwritten`**.
- **Two-Row Preset Card Footer:** Separated management (`Cards` | `✎` | `🗑`) from activation (`Activate: Chat | Scenario`), with `Chat` defaulting to a lighter shade and `Scenario` to a darker shade of the preset's own color so buttons harmonize instead of clashing.
- **Cleaner Labels:** Renamed to **`Solid Dark Mode (no blur)`**, **`Lorebook Quick Access | Read Only`**, **`Final Active Mix`**, **`Global Baseline`**, and **`Live Sync`**.
- **Tab-Only Lorebook Icon:** Custom Lorebook emojis now stay strictly on the tab bar / picker / `Tab Icon:` button rather than repeating on every entry card, list placeholder, or active-cast row.

## v3.0.0

### Added
- **Live Token Budget Visibility:** Displays an approximate token total split by **`Const: ~X · Key: ~Y tok`** in the top bar (cached for instant updates), plus per-item `~Xt` chips in List view and Popovers.
- **Strategy Indicators on Cards:** Position chips now show `•` for **Constant** and `K` for **Keyword** so you can tell which cards inject every turn without opening `⚙`.
- **Sub-Tabbed Settings (`General` | `Macros & Combos` | `Appearance & Data`):** Eliminates the long vertical scroll inside `⚙ Settings`.
- **Solid Dark / No Blur Mode:** One-click readability & performance toggle inside `Appearance & Data` that eliminates background chat text bleeding through panels and descriptions when blur is disabled.
- **Showcase Presets Overhaul:** Uniform card heights with bottom-aligned buttons, optional `16:6` banner headers with gradient fade and title/count overlay, single-row avatar strips with `+N` overflow pills, crisp readable expandable Markdown descriptions (**`Show more` / `Show less`**), **`Compact | Showcase`** density toggle, and explicit link/unlink hover tooltips.
- **Export / Import Backup (JSON):** Export and safely import **Presets** and **Saved Custom Combos** (with automatic duplicate-name deduplication) independently of `settings.json`.
- **Read-Only On-Demand `lazyLoadCharacters` Support:** Automatically prefetches stubbed cards via `/api/characters/get` into an in-memory cache before prompt generation (never mutates files or `ctx.characters`), with a subtle warning banner if unloaded stubs remain.

### Changed
- Renamed **`Card Selection`** on preset cards to non-wrapping **`Cards`**.
- Image-less Lorebook entries in Gallery view now render as **compact horizontal tiles** with a keyword/snippet preview instead of tall empty portrait boxes.
- Pressing **`Esc`** inside `⚙ Settings` now returns to your active tab first before closing the panel.

### Fixed
- Built in the `<html>` mount + `visualViewport` fixed-panel positioning fix for mobile/UI-shell compatibility (e.g. RedBird Tools).
- Prevented long inline combo macros inside the **Macros Cheatsheet** from wrapping awkwardly mid-macro.

## v2.5.0

### Added
- **Custom Lorebook Tab Icons:** Assign any emoji or symbol to each pinned Lorebook tab (with quick-pick emojis) inside the Lorebook tab bar. Updates the tab, gallery tile, card badge, list placeholder, Lorebook picker, and Active Cast popup.
- **Random Preset Colors:** Newly created presets now automatically pick a distinct color from a curated dark-theme palette (preferring unused colors) instead of always defaulting to purple.
- **Server File Storage for Uploaded Images:** Newly uploaded Preset cover images and Lorebook entry images now upload to SillyTavern's `/user/files/` (`character-recaller_*.jpg`) instead of embedding large base64 strings inside `settings.json`, keeping settings saves fast and synced across desktop and mobile. Owned files are automatically deleted when replaced, removed, or cleared. *(Fallback to compressed Data URL if upload fails. Note: exclude `character-recaller_*` if running ST's Clean-Up tool.)*
- **Orphaned Data Cleanup:** Added a **Clean Up Orphaned Data** button under `⚙ → Reset & Data Management` (also runs safely on `APP_READY` once characters finish loading) to remove stale records for deleted/renamed character PNGs, deleted lorebook entry UIDs (for loaded books), and removed Custom Combo references.
- **Tab Removal Warning:** Unpinning a Lorebook tab now clearly warns that saved selections, overrides, custom images, and icon settings for that lorebook will be cleared across all chats and scenarios (without touching your actual SillyTavern lorebook file).

### Changed
- Renamed **`Custom (On the Fly)`** / **`Custom (Inline)`** to **`Custom`** for cleaner labeling.
- Extended the **"already active in ST's Lorebooks"** warning toast from **3 seconds** to **6 seconds**.

### Fixed
- Fixed deleted/renamed pinned Lorebooks getting stuck on *"Loading lorebook entries..."* — now displays a clear *"Lorebook Not Found"* state with a remove button.
- Fixed deleted Saved Combo references falling back cleanly to `description` instead of logging unknown field warnings.
- Fixed jQuery `.data()` auto-casting numeric/boolean-like IDs/names by switching internal key lookups to `.attr()`.
- Fixed white `<optgroup>` dropdown popups in Firefox (`color-scheme: dark` + explicit `optgroup` styling).
- Removed duplicate entry title on text-only Lorebook gallery cards and moved *"Content read-only"* to its own centered footer line in the Lorebook popover so it doesn't clip the border.

### Performance
- Added an `O(1)` cached character `Map` lookup (replacing repeated linear scans across cast resolution, badge counts, and rendering).
- Added a `120ms` debounce on character and preset search inputs.
- Added `decoding="async"` to all gallery, list, and preset images for smoother scrolling.

---

### What's included in `v2.4.0`
1. **Named Custom Combos (up to 10) in `⚙` Settings:**
   * Create up to **10 named Custom Combos** inside **`⚙ → Saved Custom Combos`** (auto-numbered cleanly like `Custom Combo`, `Custom Combo (2)` if duplicated, with inline rename, delete, and field toggle pills).
   * Pick any saved combo by name from the **`Default field for {{card::Name}}`**, **`Default Character Placement → Field`**, or any individual **character's `Field` dropdown**—and **`Custom (On the Fly)`** is still right there in the dropdown if you want an ad-hoc combo for a single card.
   * Also works inline in macros (e.g. `{{cardfield::Amy Rose::Pers + Scen}}` by saved combo name, or `{{cardfield::Amy Rose::pers+scen}}`).
2. **Silenced `"Valid World Info file name is required"` warnings:**
   * Hooked `WORLD_INFO_ACTIVATED` at index `0` to strip `_crVirtual` character-card entries (which have `world: ''` and aren't from a real `.json` lorebook) right before third-party message-badge / STscript listeners try to look up their non-existent filename. Prompt injection still runs identically across all 9 positions.
3. **Read-Only Lorebook Tabs via `+` Button:**
   * Click **`+`** next to `This Chat | This Scenario | Presets` to pin any SillyTavern Lorebook as its own tab (`📖 Book Name`).
   * Inside a pinned Lorebook tab, switch **`Target: [This Chat | This Scenario]`** to toggle individual entries for either this chat or the current scenario card (and override in `This Chat` with `↺ Reset` and `Overriding:` source chips, just like character cards!).
   * Entries show clean title cards by default, or let you attach/upload a **custom portrait image** (and tweak Position/Order/Strategy/Trigger % without modifying your real lorebook file).
   * Enabled/overridden Lorebook entries also show right alongside active characters in **`This Chat`**, **`This Scenario`**, the **floating badge**, and the **`Active Characters`** popup.
   * **Active-in-ST failsafe:** If an entry is turned on (`!disable`) in a Lorebook currently active in ST for this chat/scenario (Global, Chat-bound, Scenario primary/extra, or Persona), Character Recaller skips double-injecting it and shows a **3-second warning** telling you to disable it in ST's Lorebooks panel first.

---

## [2.3.0] - 2026-12-20

### Added
- **`Custom Combo` field option** across all field selectors:
  - Per-character `Field` dropdown in List view and Gallery popover (`custom_combo`).
  - `⚙ Settings → Default Character Placement → Field`.
  - `⚙ Settings → General & Behavior → Default field for {{card::Name}} macro`.
- Expandable compact toggle-pill tray (`.cr-combo-tray`, `.cr-combo-pill`) supporting 10 fields in canonical order: `name`, `description`, `personality`, `scenario`, `mes_example`, `first_mes`, `system_prompt`, `post_history_instructions`, `creator_notes`, and `tags`.
- **Inline `+` macro combos:** `{{cardfield::Name::pers+scen+examples}}` combines arbitrary fields dynamically, and `{{cardfield::Name::custom}}` evaluates `settings.defaultMacroCombo`.
- `clampPopoverInBounds()` to keep the Gallery popover inside the viewport when expanding `Custom Combo` or `Keywords` near screen edges.
- Auto-sync between Gallery cards and an already-open `#cr_card_popover` (`syncPopoverUi`) when clicking the same card; clicking a different card dismisses the previous popover.

### Changed
- **Deprecated `Desc + Pers` (`description_personality`):** Removed from all UI buttons/dropdowns and replaced by `Custom Combo` (defaulting to `['description', 'personality']`).
- Added automatic one-time migration in `pruneLegacyEntries()` converting saved `description_personality` entries/defaults into `field: 'custom_combo'` + `customCombo: ['description', 'personality']` (while keeping `description_personality` / `desc_pers` functional as legacy macro aliases).
- Updated `configsEqual()` to normalize and compare `customCombo` arrays so `This Chat` auto-revert works on custom combos.
- Removed the `→` prefix arrow from `Overriding:` source chips inside `buildOverridingSourcesHtml()`.

---

## [2.2.0] - 2026-12-20

### Added
- **Gallery Card Size** setting (`settings.galleryCardSize`, slider `84–240px` + manual number box `60–400px`, default `126px`) driving CSS `--cr-card-size`.
- **Popup Animations** setting (`settings.animationsEnabled`, default `true`) using `crPopCenter` / `crPopFree` keyframes and `.cr-no-anim` disable class.
- **Multi-source `Overriding:` display:** Overridden cards in `This Chat` show a compact scrollable `.cr-overriding-box` listing every underlying active Scenario/Preset source in its respective color (supporting 1–10+ sources).
- **Smart auto-revert (`configsEqual()`):** Editing or re-enabling a `This Chat` override so it identically matches its highest-priority underlying Scenario/Preset config automatically removes the chat override and restores the base source's color/state.
- **Preset Overhaul:**
  - Instant preset creation without a prompt modal, using `getUniquePresetName()` (`Group Preset`, `Group Preset (2)`, etc.) and duplicate-safe renaming (`Power Girls (2)`).
  - Re-added **`Scenario`** preset toggle button on Preset cards in the `Presets` tab (while keeping the `Presets:` strip hidden inside `This Scenario` tab).
  - Custom per-preset colors (`preset.color`) reflected across Preset cards, `Presets:` strip pills, Gallery/List cards, `Overriding:` pills, popovers, and Active Characters headers.
  - Preset search input + character inclusion filter dropdown (`#cr_preset_toolbar`) placed outside `#cr_body` to preserve typing focus.
  - Redesigned Preset overview cards with a **2×4 mini-avatar grid** (up to 8 portraits) or a **custom cover image**, plus an optional bottom-fading **Markdown description preview** (hidden when empty).
  - **Preset Details Submenu (`#cr_preset_editor_modal`):** Edit name, custom color, uploaded custom cover image (auto-resized/compressed on `<canvas>` up to `640px` JPEG 0.84 via `compressImageFile()`) or image URL, and XSS-safe Markdown description (`renderSafeMarkdown()`) with an `Edit` / `Preview` toggle.

### Changed
- Merged pagination controls into `.cr-footer` alongside the `Macros` pill button; removed the bottom disclaimer text.
- Shortened `This Chat` status text from `Final active mix · rename-safe ID` to `Final active mix`.

---

## [2.1.1] - 2026-12-20

### Added
- **4-way Drag & Resize mode (`settings.dragMode`):** `Enabled`, `Desktop only`, `Mobile only`, `Disabled` (default), with automatic responsive switching via `isMobileDevice()` / `isDragEnabledNow()`.
- **Custom 8-way border & corner resize handles** (`.cr-resize-handle` for `n`, `s`, `e`, `w`, `nw`, `ne`, `sw`, `se`) replacing native bottom-right-only `resize: both`, with larger touch targets on `@media (pointer: coarse)`.

### Fixed
- Fixed panel jumping half off-screen into the bottom-right quadrant when toggling draggable mode on/off (`applyPanelLayout({ recenter: true })` now measures centered dimensions before clearing CSS `translate(-50%, -50%)`).

---

## [2.1.0] - 2026-12-20

### Added
- **Image Quality** setting (`settings.imageQuality`: `Thumbnails` default vs `Full PNG`) in `⚙ Settings`, with single-shot `onerror` fallback (`data-fallback`) from ST thumbnails to raw `/characters/<avatar>` PNGs.
- **Cards Per Page pagination** (`settings.pageSizeMode`: `25` default, `50`, `100`, `200`, `All`, `Custom` with custom numeric box).
- **Custom circular toggles** (`<button role="checkbox" class="cr-check-row">` with `.cr-circle-check`) inside the extension panel, completely replacing native `<input type="checkbox">` to prevent SillyTavern themes/extensions from rendering duplicate checkmarks.

---

## [2.0.3] - 2026-12-20

### Added
- **Panel Size** buttons (`Default` vs `Expanded`, using `dvh` with `vh` fallback) and responsive mobile layout (`@media (max-width: 640px)`).
- Fixed/centered default panel behavior (`allowPanelDrag: false` initially, later expanded to `dragMode` in `2.1.1`).

### Changed
- Removed `Presets:` toggle strip from `This Scenario` tab so it appears only in `This Chat`.
- Switched virtual World Info `entry.world` from `'__character_recaller__'` to `''` with internal `_crVirtual: true` marker to avoid triggering invalid filename lookups.

---

## [2.0.2] - 2026-12-20

### Changed
- Enforced strict tab separation: `This Scenario` and `Presets → Edit` show only their own explicitly enabled entries; `This Chat` is the sole merged final view.
- Added `pruneLegacyEntries()` on startup to purge stale `{ enabled: false }` ghost records in `scenarios` and `presets` and prevent saving dead disabled entries without an underlying active base.
- Implemented deterministic 6-tier sorting (`getSortRank()`) in `This Chat`: `Chat` → `Scenario` → `Preset` → `Overridden Enabled` → `Overridden Disabled` → `Disabled`.

---

## [2.0.1] - 2026-12-20

### Added
- Instant right-click (`contextmenu`) support on Gallery cards to open `#cr_card_popover` alongside 500ms hold and corner gear button.

### Fixed
- Applied amber border, glow, and corner dot to disabled `.src-override` cards.
- Pinned overridden cards into the top sort tier alongside enabled cards.
- Adjusted Preset card grid/button sizing so action buttons stay on a single row.

---

## [2.0.0] - 2026-12-20

### Added
- Live **Presets** system (`chatPresets`, `scenarioPresets`, quick toggle strip in `This Chat`, live sync to linked chats).
- 4 customizable source colors (`srcChat`, `srcScenario`, `srcPreset`, `srcOverride`) applied to cards, dots, tags, popovers, and Active Characters headers.
- Zoom- and viewport-safe edge anchoring for `#cr_floating_launcher` listening to `window.resize` and `visualViewport.resize`.

---

## [2.0.0-alpha.5] - 2026-12-20 (Phase 3)

### Added
- Live **`This Scenario`** baseline persistence keyed by active card `avatar` filename (`settings.scenarios[avatar]`).
- Per-chat override detection, cloning from Scenario baseline on first edit, and `↺ Reset` buttons in List view and Gallery popover.
- Pill button groups replacing dropdowns for Default View Mode and Default Macro Field.

---

## [2.0.0-alpha.4] - 2026-12-20 (Phase 2)

### Added
- Live **`This Chat`** prompt injection via `WORLDINFO_ENTRIES_LOADED` (mutating `data.chatLore` in-place via `.splice()` + `.push(...)`) supporting all 9 Lorebook positions (`↑Char`, `↓Char`, `↑EM`, `↓EM`, `↑AN`, `↓AN`, `@D System/User/Assistant`), `Strategy` (`Constant`/`Keyword`), `Depth`, `Order`, and `Trigger %`.
- Rename-safe chat persistence keyed by `chatMetadata.integrity` UUID (`integrity:<uuid>`, stored strictly in `extensionSettings` outside `.jsonl` chat files).
- Floating launcher active cast count badge + 500ms hold / right-click `#cr_active_list_popover` grouped by source.
- 1-second hover delay on the floating launcher tooltip.
- `Default Character Placement` settings block in `⚙ Settings`.
- `closeOnOutsideClick` setting (default `false`).
- High `z-index` layering (`9000–9060`) + bounds clamping so the panel never hides under SillyTavern's topbar.
- 4 Reset / Clear Data actions with 2-step in-UI double-confirmations (`Reset Settings`, `Clear Chats`, `Clear Scenarios`, `Clear Presets`).
- Streamlined ST Extensions drawer to `Open Character Recaller`, `Enable Character Recaller`, `Show floating quick-open button`, and `When character or field is missing`.

---

## [2.0.0-alpha.3] - 2026-12-20

### Added
- Layered outside-click and `Escape` dismissal for modals/popovers.
- In-UI `#cr_inline_dialog` modal replacing native browser `window.prompt()` / `window.confirm()`.
- Stay-in-place QoL when toggling cards inside `Enabled` / `Disabled` filters.
- `Default View Mode` (`Remember last`, `List`, `Gallery`).
- Glowing footer `Macros` pill button opening a copy-friendly `#cr_macros_modal` cheatsheet.

---

## [2.0.0-alpha.2] - 2026-12-19

### Changed
- Renamed extension from **Character Card Macros** (`card_macros`) to **Character Recaller** (`character_recaller`) with automatic settings migration.

### Added
- ST-Copilot-inspired translucent dark glass aesthetic + live Theme Editor under `⚙`.
- **Gallery view** with grayscale disabled cards, tap-to-toggle, 500ms long-press popover, and hover gear icon.
- Blank-first `Presets` empty state (`No Presets Created`).
- Canvas-measured dynamic width `<select class="cr-autosize">` inputs.
- Draggable circular floating launcher button + `/recaller [open|close|toggle]` slash command.

---

## [2.0.0-alpha.1] - 2026-12-19 (Phase 1)

### Added
- Initial **Character Recaller** floating panel UI shell (`This Chat`, `This Scenario`, `Presets` tabs, List view rows with Lorebook-style controls, search/filter bar, Wand menu entry).

---

## [1.0.0] - 2026-12-18 (Initial Release — Character Card Macros)

### Added
- Read-only `{{card::Name}}` and `{{cardfield::Name::field}}` macros using SillyTavern's `macros.register()` API (`SillyTavern.getContext().characters`).
- Automatic `{{char}}` → pulled character name and `{{user}}` → active persona replacement, plus recursion guard (`activeStack`).
- SillyTavern Extensions drawer configuration panel (`defaultField`, `missingMode`, `replaceCharMacro`, `replaceUserMacro`).

---

## Architecture & Invariants (Developer / AI Reference)

### File Structure
- `manifest.json` — Extension metadata (`display_name: "Character Recaller"`, `js: "index.js"`, `css: "style.css"`).
- `index.js` — Single-file vanilla JS + jQuery module using `SillyTavern.getContext()`. No build step required.
- `style.css` — Scoped styles driven by CSS custom properties (`--cr-*`) injected onto top-level containers via `applyTheme()`.

### Hard Constraints & Rules
1. **Strictly Read-Only to Character Cards:** Never mutate objects inside `SillyTavern.getContext().characters` or write to card files on disk.
2. **Zero Chat File Contamination:** Never write properties into chat `.jsonl` files or `chatMetadata`. Persist exclusively in `extensionSettings.character_recaller` (`data/<user>/settings.json`).
3. **SillyTavern Config Requirement:** `performance.lazyLoadCharacters` in SillyTavern's `config.yaml` must be `false` (or cards must already be loaded in `ctx.characters`) so macros and World Info entries can read fields without opening each card first.
4. **In-Place `data.chatLore` Mutation:** `WORLDINFO_ENTRIES_LOADED` must modify `data.chatLore` in-place (`.splice()` / `.push()`); reassigning `data.chatLore` breaks SillyTavern's array reference.
5. **Resolution Precedence (`This Chat`):**
   1. `settings.chats[chatKey][avatar]` (`chat` if no base, `override` if base exists and differs via `configsEqual()`)
   2. `settings.scenarios[scenarioAvatar][avatar]` (only when `enabled === true`)
   3. `settings.chatPresets[chatKey]` (in link order, first enabled match)
   4. `settings.scenarioPresets[scenarioAvatar]` (in link order, first enabled match)
6. **UI / Dialog Rules:**
   - Never use native `window.alert`, `window.prompt`, or `window.confirm`; always use `#cr_inline_dialog`.
   - Never use `<input type="checkbox">` inside `#cr_floating_panel` (use `.cr-check-row` circular button toggles).
   - Keep `z-index` layering ordered: Launcher `9000` < Panel `9010` < Active List Popover `9020` < Card Popover `9030` < Macros Modal `9040` < Preset Editor Modal `9050` < Inline Dialog `9060`.

### `extensionSettings.character_recaller` Data Schema
```jsonc
{
  "enabled": true,
  "showFloatingButton": true,
  "floatingButtonPos": { "anchorX": "right", "anchorY": "bottom", "left": 0, "top": 0, "right": 16, "bottom": 260 },
  "missingMode": "empty",            // "empty" | "placeholder"
  "defaultField": "description",
  "defaultMacroCombo": ["description", "personality"],
  "replaceCharMacro": true,
  "replaceUserMacro": true,
  "defaultViewMode": "remember",     // "remember" | "list" | "gallery"
  "lastViewMode": "list",            // "list" | "gallery"
  "imageQuality": "thumbnail",       // "thumbnail" | "full"
  "galleryCardSize": 126,
  "animationsEnabled": true,
  "pageSizeMode": "25",              // "25" | "50" | "100" | "200" | "all" | "custom"
  "pageSizeCustom": 25,
  "panelSize": "default",            // "default" | "expanded"
  "dragMode": "disabled",            // "enabled" | "desktop" | "mobile" | "disabled"
  "closeOnOutsideClick": false,
  "defaultPlacement": {
    "strategy": "constant",          // "constant" | "keyword"
    "position": "before_char",       // before_char | after_char | before_em | after_em | before_an | after_an | at_depth_system | at_depth_user | at_depth_assistant
    "depth": 4,
    "order": 100,
    "trigger": 100,
    "field": "description",
    "customCombo": ["description", "personality"]
  },
  "chats": {
    "integrity:<uuid>": { "<avatar.png>": { /* EntryConfig */ } }
  },
  "scenarios": {
    "<scenarioAvatar.png>": { "<avatar.png>": { /* EntryConfig */ } }
  },
  "presets": [
    {
      "id": "preset_<timestamp>",
      "name": "Group Preset",
      "color": "",
      "description": "",
      "customImage": "",
      "entries": { "<avatar.png>": { /* EntryConfig */ } }
    }
  ],
  "chatPresets": { "integrity:<uuid>": ["preset_id"] },
  "scenarioPresets": { "<scenarioAvatar.png>": ["preset_id"] },
  "theme": {
    "srcChat": "#4caf7d",
    "srcScenario": "#4d9eff",
    "srcPreset": "#b06cff",
    "srcOverride": "#f5b041",
    "bg": "rgba(10, 10, 14, 0.94)",
    "text": "#e2e2e6",
    "muted": "rgb(176, 176, 176)",
    "accent": "rgb(24, 71, 255)",
    "accentDim": "rgba(0, 51, 255, 0.4)",
    "accentBg": "rgba(98, 160, 234, 0.08)",
    "headerBg": "rgba(255, 255, 255, 0.04)",
    "inputBg": "rgba(0, 0, 0, 0.30)",
    "danger": "#ff5c5c",
    "border": "2px solid rgba(255, 255, 255, 0.09)",
    "radius": "10px",
    "blur": "blur(14px)",
    "font": "system-ui, sans-serif"
  }
}
