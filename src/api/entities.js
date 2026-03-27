// Standalone PromptVote using localStorage (no backend needed)
const STORAGE_KEY = "promptery_votes";

function getStore() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}
function saveStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export const PromptVote = {
  list: async () => getStore(),
  create: async (data) => {
    const store = getStore();
    const record = { ...data, id: Date.now().toString(), created_date: new Date().toISOString() };
    store.push(record);
    saveStore(store);
    return record;
  },
  update: async (id, data) => {
    const store = getStore();
    const idx = store.findIndex(r => r.id === id);
    if (idx !== -1) { store[idx] = { ...store[idx], ...data }; saveStore(store); return store[idx]; }
    return null;
  },
  filter: async (params) => {
    const store = getStore();
    return store.filter(r => Object.entries(params).every(([k, v]) => r[k] === v));
  },
};
