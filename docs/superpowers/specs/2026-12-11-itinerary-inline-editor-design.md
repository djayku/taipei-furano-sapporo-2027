# Itinerary Interactive Rebuild Spec: Option A (Inline Editing & Visual Collaboration)

## 1. Intent & Purpose
Rebuild the Sapporo / Hokkaido 2027 trip web app (`taipei-hokkaido-2027`) into an interactive, visually rich itinerary planner where Jay and his wife Nikki can:
- Review day-by-day activities with venue details, images, timings, and map links.
- Edit details inline (times, activity titles, notes, tips).
- React & vote on items (Thumbs up / Must-go / Skip / Question).
- Add new custom stops/venues or reorder existing ones.
- Add personal feedback, comments, and wishlist notes per day.
- Persist state locally instantly (`localStorage`), with one-click export/import and URL-encoded sharing to easily send changes between devices.
- Remain 100% compatible with GitHub Pages hosting (zero backend/database dependency).

## 2. Approach: Option A (Client-side State + URL Share + LocalStorage)
- **Baseline Data:** Seeded from `venues.json`.
- **State Store:** `localStorage['hokkaido_2027_itinerary_v1']`.
- **Merge Logic:** Merges default itinerary with local user overrides.
- **Sharing Mechanism:** "Share Itinerary" serializes diff/state into a compressed URL hash (`#state=...`) or a downloaded `.json` backup file that can be dropped/imported on another device.
- **GitHub Integration:** Clean static site assets (`index.html`, `app.html`, `sw.js`, `venues.json`) committed to `main` and pushed to GitHub Pages.

## 3. UI / UX Features
- **Toggle "Edit Mode":** Subtle toggle switch in header.
- **Inline Editing:** When in edit mode, tapping a card title, time, or note turns it into an editable field with immediate auto-save.
- **Nikki & Jay Feedback Reactions:** Quick emoji chip buttons (`⭐ Must Go`, `👍 Sounds Fun`, `🤔 Maybe / Discuss`, `❌ Skip`) with reaction counts or badges.
- **Day Wishlist / Notes Drawer:** A collapsible section on each day for freeform notes and ideas.
- **New Venue Card:** Button to add a custom venue/spot to any day with title, category, time, and notes.
- **Reset to Original:** Quick reset button to restore the base itinerary if needed.
