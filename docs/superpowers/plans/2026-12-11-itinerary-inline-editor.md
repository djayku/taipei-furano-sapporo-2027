# Itinerary Inline Editor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Hokkaido 2027 PWA with client-side reactive state, inline card editing, emoji feedback tags, custom stop additions, day notes, and URL-hash/JSON sharing for GitHub Pages.

**Architecture:** Single-page PWA enhancement modifying `index.html` / `app.html` with vanilla modern JS reactive store module (`localStorage` + LZ/base64 URL hash serialization), responsive UI components with clean Tailwind/modern CSS styles, and full offline support.

**Tech Stack:** HTML5, Modern Vanilla JS (ES6+), LocalStorage, CSS3 / Tailwind utility styles, PWA Service Worker.

**Spec:** `docs/superpowers/specs/2026-12-11-itinerary-inline-editor-design.md`

## Global Constraints
- Must run 100% statically on GitHub Pages without backend or database servers.
- Must preserve existing curated data, weather widgets, and media assets in `taipei-hokkaido-2027`.
- Must remain fully mobile responsive (iPhone Safari friendly for Nikki and Jay).
- Changes must auto-save instantly to `localStorage`.

## Review Focus
1. First-time visit vs returning visit: cleanly fallback to `venues.json` if localStorage is empty.
2. URL state sharing: importing a shared link must prompt/merge cleanly without wiping unsaved local notes unexpectedly.
3. Offline service worker: cache update so edits don't get clobbered by stale service worker caches.
4. Mobile keyboard handling: inline text inputs shouldn't disrupt card layout or hide buttons.
5. Export/Backup JSON file download works across mobile and desktop.

---

### Task 1: State Store & Persistence Module
**Files:**
- Create/Modify: `scripts/itinerary-store.js`
- Test: `tests/test-store.html` or inline test harness script

**Interfaces:**
- Produces: `ItineraryStore` object with `load()`, `save()`, `updateItem(dayId, itemId, patch)`, `addItem(dayId, item)`, `deleteItem(dayId, itemId)`, `toggleReaction(dayId, itemId, reactionType)`, `addDayNote(dayId, note)`, `exportUrl()`, `importFromUrl()`, `reset()`.

- [ ] **Step 1: Create `scripts/itinerary-store.js`**
Implement the store with localStorage fallback, reactive listeners, and base64 state encoder/decoder for URL sharing.
- [ ] **Step 2: Create simple unit verification script**
Verify load, update, reaction toggle, and encode/decode routines.
- [ ] **Step 3: Run verification and confirm all test cases pass**

---

### Task 2: Inline Editing & Feedback UI Components
**Files:**
- Modify: `index.html` and `app.html`

- [ ] **Step 1: Add Edit Mode & Share controls to the sticky header**
Toggle switch ("✏️ Edit Mode"), "📤 Share / Export", "🔄 Reset".
- [ ] **Step 2: Upgrade Day & Venue card rendering to reactive templates**
When in Edit Mode:
  - Editable title, time slot, and description.
  - Quick emoji reaction chips: `⭐ Must Go`, `👍 Fun`, `🤔 Discuss`, `❌ Skip`.
  - Add Venue / Stop button at the bottom of each day.
  - Day Notes / Nikki's Feedback text box at the top/bottom of each day.
- [ ] **Step 3: Wire reactive store events to DOM updates**

---

### Task 3: URL State Sharing & Backup/Restore Modal
**Files:**
- Modify: `index.html` and `app.html`

- [ ] **Step 1: Build Share & Sync Modal**
Includes "Copy Shareable Link", "Download JSON Backup", and "Import Itinerary" file drop.
- [ ] **Step 2: Handle URL hash import on page load**
If `#shared=...` detected on load, show banner: "Shared itinerary loaded. [Save to my device] [Keep my local version]".

---

### Task 4: Service Worker & Asset Verification
**Files:**
- Modify: `sw.js` (bump cache version to ensure new JS/assets load fresh)

- [ ] **Step 1: Bump SW cache version in `sw.js`**
- [ ] **Step 2: Verify in browser that app loads cleanly, edits persist, and share link works**

---

### Task 5: Git Commit & GitHub Sync
**Files:**
- Workspace repository

- [ ] **Step 1: Run `git status` and `git diff`**
- [ ] **Step 2: Commit changes with descriptive commit message**
- [ ] **Step 3: Push to remote origin `main` so GitHub Pages updates**
