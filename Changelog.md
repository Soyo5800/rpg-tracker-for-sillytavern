# Changelog - RPG Tracker for SillyTavern

All notable changes and updates to the RPG Tracker extension are documented in this file.

---

## v1.3.3 Update

* Fixed expression-keyword status/profile updates (Mood, Emotion, Expression), exact sprite matching, and manual sprite selection handling.
* Fixed several save, history rollback, snapshot, and editor stability bugs.

---

## v1.3.2 Update

* Added **World Info Triggers** in the World tab (chat-scoped, scan-only trigger keywords that activate lorebook entries without adding tokens to the AI prompt). Both **World Info Triggers** and **World Events** are now collapsible.
* Fixed manual **Update** reliability in Separated/Isolated modes by separating its output enforcer and prompt placement from Merged mode, improving context slicing for quiet updates, and preventing accidental auto-parsing/backups on normal turns.
* Fixed prompt/patch handling bugs: unregistered characters and unrequested status fields are no longer created during normal updates, currency stays at `0` instead of being deleted, resolved world events can be removed, item names with trailing numbers are parsed correctly, and trailing commas/unclosed tracker tags no longer break JSON parsing or delete narrative text.
* Snapshots from manual updates are now saved to the latest real message (and on user message send), so deleting `[RPG Tracker]` system notices no longer rolls back your state.
* Added a **Reset All** button in **Prompt Settings** to easily update existing chats to the latest optimized prompts (including lighter NPC/Player generation prompts).

---

## v1.3.1 Update

* Cleaned up related features to resolve an outlet macro override issue.

---

## v1.3.0 Update

[ Characters ]
* Visual Stage: Click any avatar thumbnail to display a character standee, with real-time expression tracking for sprite folders.
* Unified Presets: Character sheets and field definitions are now managed together in server-synced presets.
* Upgrade Tip: Save or load your preset once in Character List to upgrade existing characters to the new ID system.

[ History ]
* Turn History: Roll back live states to previous messages, edit snapshot data, or pin turns to prevent auto-cleanup.
* Clean Storage: State history is stored invisibly in message metadata with an adjustable auto-prune retention limit (default: 20 turns).

[ Injection ]
* Modular Blocks: Prompts are split into Rules, Status, and Add-ons for custom placement in System, In-Chat depths, or {{outlet}} macros.
* Quick Presets: Apply Optimized or Simple injection layouts with one click.

[ Settings ]
* Dedicated API Model: Assign a lightweight model and OpenRouter provider routing for status updates inside Tracker Settings.

[ Interface ]
* Permanent Update Button: The manual Update button is now permanently docked in the header across all modes.
* Relocated Menus: Prompt Settings and Tracker Settings have moved to the Function tab, with custom model options placed inside Tracker Settings.

---

## v1.2.7 Update

* Fixed an issue in separated mode where un-synced NPCs sent relationship values for one side only; both sides are now properly sent when transmitting the relationship matrix.
* Fixed the relationship value issue in Snapshot as well.

---

## v1.2.6 Update

* Fixed an issue in separated mode where the context limit sent 1 less than configured during update requests. sys outputs are now automatically excluded.
* Added Global Settings to Prompt Editor: saving while the Global switch is enabled bulk-updates matching field names across all characters.
* Cleaned up duplicate components.

---

## v1.2.5 Update

* Fixed an issue related to using custom APIs.

---

## v1.2.4 Update

[ Dedicated Tracker API Model ]
* **Separate Model Selection**: Added an option in the Function tab to select a separate API model specifically for status updates and character generation. Applies to manual status updates in Separated / Isolated modes and background character generation.
* **Seamless API Integration**: Automatically detects and lists available models based on your current SillyTavern API and Chat Completion source.
* **No Extra Key Setup**: Uses your existing SillyTavern connection and API keys directly without requiring separate credentials.

[ Panel Restructuring & Function Tab ]
* **Three-Tab Layout**: Reorganized the main sidebar panel into three main tabs: **Status**, **World**, and **Function**.
* **Function Tab**: Centralized background utilities, generation tools, and model settings for quick access.
* **Context Limit Setting**: Added an option to set the number of recent chat messages sent to the AI during manual status updates (default: 4).
* **Relocated Features**: Moved the Character Generator (Generate NPC / Player) and Active Add-ons (World Events, Dynamic Weather, CYOA Mode) into the Function tab.

[ Relations UI Refinements ]
* **Collapsible Targets**: Relation targets in the sidebar Status section can now be collapsed or expanded individually.
* **Inject Filter**: Relation targets disabled for prompt injection in the Editor are now hidden from the sidebar to keep the display clean.
* **Badge Styling**: Updated the "Synced" status indicator in the sidebar to match the badge design used in the Editor.

---

## v1.2.3 Update

[ Sync Cards & Profile Images ]
* **Card & Persona Synchronization**: Added synchronization for character cards and user personas. Click the gear icon next to the character name in the tracker panel to open the Editor and access the **Sync** button at the top.
* **Persona Sync**: Synchronizes the persona name and updates avatar images automatically when changed within SillyTavern.
* **Character Card Sync**: Stores extension presets directly inside character card PNG metadata. Save edited presets directly to the card without manual JSON import/export by clicking the **Edit Card Preset** button upon syncing.

[ Image Cropping & Management ]
* **Avatar Cropping**: Clicking the avatar image of a synced character card allows you to crop the image display area. *(Note: Cropping high-resolution images down to thumbnail sizes may reduce sharpness; changing the base image on the character card directly is recommended for maximum quality).*
* **Unsynced Characters**: Custom image uploads remain supported for unsynced characters.

---

## v1.2.2 Update

* Fixed minor bugs and typos.

---

## v1.2.1 Update

[ Inventory & Asset Management ]
* **Container Locking**: Added individual container locking controls to prevent AI modifications on specific storage areas.
* **New Item Types**: Introduced dedicated item types for **Currency** (wealth) and **Assets** (properties, land, real estate) to keep them separate from standard general items.

[ Synchronization & Fixes ]
* **Relations Sync**: Fixed an issue where edits in the Relations Editor occasionally reverted; consolidated relation editing into the Editor modal for stable two-way synchronization between characters.
* **Injection Handling**: Fixed manual updates sending disabled (uninjected) statuses or duplicating live status context.
* **Prompt Optimization**: Adjusted background update prompts to prevent the AI from skipping inventory or quest changes during chat turns.

[ Delta Log Renderer ]
* **Enhanced Log Display**: Updated the Delta Log renderer to display full text descriptions for Quests and World Events.

---

## v1.2.0 Update

[ Choice of 3 Update Modes ]
The tracking and prompting logic is divided into three distinct modes in Settings to give users full control over token consumption:
* **Merged**: Standard auto-updating behavior on every turn.
* **Separated (Recommended)**: Injects live status as read-only reference context; updates are triggered manually via the sidebar **Update** button.
* **Isolated**: Disables all automatic prompt injection; updates are handled entirely on-demand via the **Update** button.

[ Message Tracker (Snapshots) ]
* **Message Snapshots**: Attach snapshots of the RPG state (characters, world, or custom notes) directly to individual chat messages.
* **Access**: Click the ID card icon in the message action button group on any chat block.

[ Usability & Performance ]
* Resolved typing input stuttering and text interruptions across UI text fields.
* Added a delete (`×`) button inside the preset dropdown for quick preset removal.
* UI states (active tabs, expanded/collapsed blocks) now persist across page refreshes and panel toggles.

---

## v1.1.0 Update

[ Drag & Drop Inventory System ]
* Added mobile touch polyfill support for dragging and dropping items between storage containers and equipment slots.

[ Custom Themes & Panel Positioning ]
* Added **Custom Theme Mode** in Settings to adjust panel background, text, accent, and border colors.
* Added a toggle setting to dock the sidebar panel on either the **Left** or **Right** side of the screen.

[ Turn Back (Revert) Feature ]
* Added a **Turn Back** button on the main panel header to restore the tracker data to the original state of the current turn.

[ Typing & Parser Improvements ]
* Optimized rendering logic to minimize typing lag in long chat sessions.
* Improved internal JSON parser to detect, repair, and recover from broken or truncated LLM outputs.
