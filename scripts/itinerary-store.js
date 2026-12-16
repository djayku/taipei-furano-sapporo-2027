// ItineraryStore: Client-side reactive persistence & sharing for Hokkaido 2027 trip planner
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ItineraryStore = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  const STORAGE_KEY = 'hokkaido_2027_itinerary_v1';
  let _defaults = null;
  let _state = null;
  const _listeners = new Set();

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function emit() {
    _listeners.forEach(fn => {
      try { fn(_state); } catch (e) { console.error('Listener error:', e); }
    });
  }

  function save() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(_state));
      }
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
    emit();
  }

  function init(defaultData) {
    _defaults = clone(defaultData);
    let loaded = null;
    try {
      if (typeof localStorage !== 'undefined') {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          loaded = JSON.parse(stored);
        }
      }
    } catch (e) {
      console.warn('Failed reading localStorage, using defaults:', e);
    }

    _state = loaded || clone(_defaults);
    // Ensure days and items structure
    normalizeState();
    return _state;
  }

  function normalizeState() {
    if (!_state || !_state.days) return;
    _state.days.forEach(day => {
      if (!day.notes) day.notes = '';
      if (!day.items) day.items = [];
      day.items.forEach(item => {
        if (!item.reactions) item.reactions = {};
      });
    });
  }

  function getState() {
    return clone(_state);
  }

  function subscribe(fn) {
    _listeners.add(fn);
    return () => _listeners.delete(fn);
  }

  function findItem(dayId, itemId) {
    if (!_state || !_state.days) return null;
    const day = _state.days.find(d => d.id === dayId);
    if (!day) return null;
    const item = day.items.find(i => i.id === itemId);
    return { day, item };
  }

  function updateItem(dayId, itemId, patch) {
    const target = findItem(dayId, itemId);
    if (!target) return false;
    Object.assign(target.item, patch);
    save();
    return true;
  }

  function toggleReaction(dayId, itemId, reactionType) {
    const target = findItem(dayId, itemId);
    if (!target) return false;
    if (!target.item.reactions) target.item.reactions = {};
    const cur = target.item.reactions[reactionType] || 0;
    target.item.reactions[reactionType] = cur > 0 ? 0 : 1;
    save();
    return true;
  }

  function setDayNotes(dayId, notes) {
    if (!_state || !_state.days) return false;
    const day = _state.days.find(d => d.id === dayId);
    if (!day) return false;
    day.notes = notes;
    save();
    return true;
  }

  function addItem(dayId, itemData) {
    if (!_state || !_state.days) return null;
    const day = _state.days.find(d => d.id === dayId);
    if (!day) return null;
    const newItem = Object.assign({
      id: 'custom-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
      name: 'New Activity',
      time: '12:00',
      note: '',
      reactions: {}
    }, itemData);
    day.items.push(newItem);
    save();
    return newItem;
  }

  function deleteItem(dayId, itemId) {
    if (!_state || !_state.days) return false;
    const day = _state.days.find(d => d.id === dayId);
    if (!day) return false;
    const idx = day.items.findIndex(i => i.id === itemId);
    if (idx === -1) return false;
    day.items.splice(idx, 1);
    save();
    return true;
  }

  function reset() {
    if (_defaults) {
      _state = clone(_defaults);
      normalizeState();
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.removeItem(STORAGE_KEY);
        }
      } catch (e) {}
      emit();
    }
    return _state;
  }

  function exportShareHash() {
    try {
      const json = JSON.stringify(_state);
      if (typeof Buffer !== 'undefined') {
        return Buffer.from(json, 'utf8').toString('base64');
      } else {
        return btoa(unescape(encodeURIComponent(json)));
      }
    } catch (e) {
      console.error('Export failed:', e);
      return '';
    }
  }

  function importShareHash(hashStr) {
    try {
      let json = '';
      if (typeof Buffer !== 'undefined') {
        json = Buffer.from(hashStr, 'base64').toString('utf8');
      } else {
        json = decodeURIComponent(escape(atob(hashStr)));
      }
      const data = JSON.parse(json);
      if (data && data.days && Array.isArray(data.days)) {
        _state = data;
        normalizeState();
        save();
        return true;
      }
      return false;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  }

  return {
    init,
    getState,
    subscribe,
    updateItem,
    toggleReaction,
    setDayNotes,
    addItem,
    deleteItem,
    reset,
    exportShareHash,
    importShareHash
  };
}));
