// Tiny external store without extra deps — hand-rolled to avoid a
// zustand dependency. Provides cursor state + setter.
function makeStore() {
  let state = 'default';
  const listeners = new Set();
  return {
    get: () => state,
    set: (next) => {
      state = next;
      listeners.forEach((l) => l(state));
    },
    subscribe: (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
  };
}

export const cursorStore = makeStore();

// Helper props to attach to any hoverable element.
export const cursorHover = (label = 'link') => ({
  onMouseEnter: () => cursorStore.set(label),
  onMouseLeave: () => cursorStore.set('default'),
});
