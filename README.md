# Character Recaller

> **Status: Work in Progress (WIP)** — Actively being developed and refined. Features, UI layouts, and settings formats may still evolve between updates.

A **read-only** SillyTavern extension that lets you recall character cards and lorebook entries dynamically per chat, per scenario card, or through reusable cast presets—without duplicating cards into separate lorebooks, cluttering group chats, or modifying your chat/character/lorebook files on disk.

---

## Why Character Recaller?

* **Single source of truth:** Keep every character card once in your Character Library and pull them into any chat or RPG scenario dynamically—edits to a card apply everywhere automatically.
* **Group Chat alternative:** Add, remove, or temporarily disable characters per chat without creating bloated group chats or altering shared scenarios.
* **100% Read-Only & Clean Storage:** Never edits `.png` character cards, never writes to `.json` lorebook files, and never injects foreign metadata into `.jsonl` chat files. All extension configs are stored in SillyTavern's `settings.json` and linked per chat via SillyTavern's built-in `chatMetadata.integrity` UUID. Uploaded custom images are stored under `/user/files/` (`character-recaller_*`) with automatic cleanup when replaced or removed.

---

## Requirements

* **SillyTavern 1.15+** *(tested on 1.19.1)* with the Macro Engine enabled.
* **`lazyLoadCharacters: false`** in SillyTavern's `config.yaml` *(recommended; default in ST)*. Active cards are prefetched on-demand into memory if `lazyLoadCharacters: true` is enabled, though inline macros resolve instantly with it disabled.

---

## Installation

1. Open SillyTavern and go to **Extensions → Install Extension**.
2. Paste the repository URL:
   ```text
   https://github.com/Crashmania468/SillyTavern-Character-Recaller
   ```
3. Click **Install** and reload SillyTavern.

---

## Opening the Panel

* **Floating Launcher Button:** Draggable circular button showing a live badge of active characters/entries for the current session.
  * **Click:** Open/close Character Recaller.
  * **Hold (0.5s) or Right-Click:** View a grouped **Active Cast & Lore** quick list (`This Chat`, `This Scenario`, `Preset`).
* **Wand Menu:** Click **Character Recaller** in the chat bar extensions menu.
* **Extensions Panel:** **Extensions → Character Recaller → Open Character Recaller**.
* **Slash Command:** `/recaller` *(supports `open`, `close`, `toggle`)*.

---

## Core Features

### 1. Layered Cast, Presets & Override System
* **`This Scenario`:** Set global baseline characters/lore entries that automatically load whenever you chat using a specific scenario/character card.
* **`This Chat`:** Shows the final merged cast grouped cleanly by source (`Chat` → `Scenario` → each `Preset` grouped together → multi-preset pulsing cards → `Overwritten` → `Disabled`).
  * **Priority order:** `This Chat Override` → `This Scenario` → `Chat-linked Presets` → `Scenario-linked Presets`.
  * **Multi-Preset Color Pulse:** Cards enabled inside 2+ active presets smoothly pulse between all their preset colors (border, glow, dot, `Preset (N)` chip/badge, and popover) and display a scrollable list of every preset activating them.
  * **Clear Selection & Clear All:** Context-aware clear buttons appear next to **Macros** only when there is something to clear on the current page. `This Chat` also offers **Clear All**, which unlinks chat presets and disables inherited Scenario/Scenario-preset entries for the current chat only.
* **Color-Coded Source Badges:** Distinct customizable colors for **Chat** *(green)*, **Scenario** *(blue)*, **Preset** *(purple/custom)*, and **Overwritten** *(amber)*.

### 2. Showcase & Compact Presets (`Presets` Tab)
* Reusable cast sets with random distinct colors, per-preset **Title / Chat Button / Scenario Button colors**, independent **Showcase** (`None` | `Banner` | `Background`) and **Compact** (`None` | `Background`) image modes, adaptive avatar grids, and expandable XSS-safe Markdown descriptions (including fenced code blocks; `Show more` only appears when text actually overflows).
* Top-aligned banner headers match non-banner cards for clean horizontal symmetry.
* Search names/descriptions, filter by included character, and **Export / Import JSON** backups of Presets & Saved Custom Combos inside `⚙ → Appearance & Data`.

### 3. Pinned Read-Only Lorebook Tabs (`+` Button)
* Pin any SillyTavern Lorebook as its own tab with a custom tab emoji (`Tab Icon:`).
* Entries inherit their existing SillyTavern placement settings by default (`Strategy`, `Keywords`, `Position` incl. `Outlet`, `Depth`, `Order`, `Trigger %`) and remain read-only on disk.
* **Active-in-ST Failsafe:** If an entry is already enabled in ST's active Lorebooks for the current chat/scenario, Character Recaller skips duplicate injection and shows a **6-second** warning toast.

### 4. Native Outlets & Smart `Macro Active!` Detection
* Select **`Outlet`** as a card's or lorebook entry's Position to inject through SillyTavern's native `{{outlet::Name}}` slot while keeping full control over `Strategy`, `Keywords`, `Order`, and `Trigger %`. Use the inline **Copy Macro** button to grab `{{outlet::...}}`.
* Any character referenced via `{{card::...}}` or `{{cardfield::...}}` in your Author's Note, active Card, Persona, System Prompt, enabled Prompt Manager entries, or active Lorebooks automatically receives an amber **`⚠ Macro Active!`** badge showing which field(s) it pulls — unless that card is enabled with **`Outlet`** selected.

### 5. Views, Hidden Filter & Settings (`⚙`)
* **Gallery & List modes** with live token budget (`Const: ~X · Key: ~Y tok`), pagination, card size slider, thumbnail/full PNG toggle, Solid Dark Mode (no blur), 4-way drag / 8-way resize, and **Hidden** filter (`All` | `Enabled` | `Disabled` | `Hidden`) to tuck away scenario/utility cards cleanly.

---

## Macros & Custom Combos

* **`{{card::Character Name}}`** — Pulls the default field from `⚙ → Macros & Combos`.
* **`{{cardfield::Character Name::field}}`** — Pulls a specific field, saved Custom Combo name, or inline `+` combo (e.g. `{{cardfield::Amy Rose::pers+scen+examples}}`).
* **`{{outlet::Name}}`** — Places an entry set to **Outlet** position inside Character Recaller.
* Use the exact PNG filename if two cards share a display name (e.g. `{{card::Amy Rose.png}}`).
* Click **Macros** in the panel footer for a live cheatsheet that includes your Saved Custom Combos.

| Field | Alias(es) | Pulls |
|---|---|---|
| `description` | `desc` | Description |
| `personality` | `pers` | Personality |
| `scenario` | `scen` | Scenario |
| `first_mes` | `first`, `greeting` | First Message |
| `mes_example` | `examples`, `dialogue` | Dialogue Examples |
| `creator_notes` | `notes`, `creatorcomment` | Creator's Notes |
| `system_prompt` | `system` | System Prompt |
| `post_history_instructions` | `phi`, `jailbreak` | Post-History Instructions |
| `tags` | — | Comma-separated tags |
| `name` | — | Display name |
| `custom_combo` | `custom` | Default Macro Combo setting |
| `all` | `profile`, `summary` | Name, Description, Personality, Scenario |

---

## Architecture & Storage Notes

* **Z-index stack:** Launcher `9000` < Panel `9010` < Active List Popover `9020` < Card Popover `9030` < Macros Modal `9040` < Lore Picker `9045` < Preset Editor `9050` < Inline Dialog `9060`.
* **Storage:** `extension_settings.character_recaller` inside `settings.json` (`chats`, `scenarios`, `chatLore`, `scenarioLore`, `presets`, `chatPresets`, `scenarioPresets`, `customCombos`, `pinnedLorebooks`, `loreIcons`, `loreImages`, `hiddenCards`, `hiddenLore`, `theme`, layout/behavior prefs).
