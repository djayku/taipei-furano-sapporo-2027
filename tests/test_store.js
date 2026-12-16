// Test ItineraryStore
const assert = require('assert');

// Mock localStorage
const storage = {};
global.localStorage = {
  getItem: (k) => storage[k] || null,
  setItem: (k, v) => { storage[k] = String(v); },
  removeItem: (k) => { delete storage[k]; }
};

const ItineraryStore = require('../scripts/itinerary-store.js');

async function runTests() {
  console.log("Running ItineraryStore tests...");
  
  // 1. Initial empty state loads defaults
  const defaults = { days: [{ id: 'day-1', title: 'Arrival', items: [{ id: 'item-1', name: 'Airport' }] }] };
  ItineraryStore.init(defaults);
  let state = ItineraryStore.getState();
  assert.strictEqual(state.days.length, 1);
  assert.strictEqual(state.days[0].items[0].name, 'Airport');
  
  // 2. Update item inline
  ItineraryStore.updateItem('day-1', 'item-1', { name: 'New Chitose Airport', time: '14:30' });
  state = ItineraryStore.getState();
  assert.strictEqual(state.days[0].items[0].name, 'New Chitose Airport');
  assert.strictEqual(state.days[0].items[0].time, '14:30');

  // 3. Toggle reaction (Must Go / Skip / etc)
  ItineraryStore.toggleReaction('day-1', 'item-1', 'must_go');
  state = ItineraryStore.getState();
  assert.strictEqual(state.days[0].items[0].reactions.must_go, 1);
  ItineraryStore.toggleReaction('day-1', 'item-1', 'must_go'); // toggle off
  state = ItineraryStore.getState();
  assert.strictEqual(state.days[0].items[0].reactions.must_go, 0);

  // 4. Add day note
  ItineraryStore.setDayNotes('day-1', 'Nikki wants to pick up Royce chocolate here');
  state = ItineraryStore.getState();
  assert.strictEqual(state.days[0].notes, 'Nikki wants to pick up Royce chocolate here');

  // 5. Add custom venue / stop
  ItineraryStore.addItem('day-1', { name: 'Kinotoya Bake', time: '15:15', note: 'Cheese tarts' });
  state = ItineraryStore.getState();
  assert.strictEqual(state.days[0].items.length, 2);
  assert.strictEqual(state.days[0].items[1].name, 'Kinotoya Bake');

  // 6. URL Share export & import
  const shareHash = ItineraryStore.exportShareHash();
  assert(typeof shareHash === 'string' && shareHash.length > 10);
  
  // Reset and import from hash
  ItineraryStore.reset();
  assert.strictEqual(ItineraryStore.getState().days[0].items.length, 1);
  
  const imported = ItineraryStore.importShareHash(shareHash);
  assert.strictEqual(imported, true);
  state = ItineraryStore.getState();
  assert.strictEqual(state.days[0].items.length, 2);
  assert.strictEqual(state.days[0].items[1].name, 'Kinotoya Bake');
  assert.strictEqual(state.days[0].notes, 'Nikki wants to pick up Royce chocolate here');

  console.log("All ItineraryStore tests passed!");
}

runTests().catch(err => {
  console.error("Test failed:", err);
  process.exit(1);
});
