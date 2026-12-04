export function createHistoryState(present) {
  return { past: [], present, future: [] };
}

export function pushHistory(state, nextPresent) {
  return {
    past: [...state.past.slice(-24), state.present],
    present: nextPresent,
    future: []
  };
}

export function undoHistory(state) {
  if (state.past.length === 0) return state;
  const previous = state.past[state.past.length - 1];
  return {
    past: state.past.slice(0, -1),
    present: previous,
    future: [state.present, ...state.future]
  };
}

export function redoHistory(state) {
  if (state.future.length === 0) return state;
  const next = state.future[0];
  return {
    past: [...state.past, state.present],
    present: next,
    future: state.future.slice(1)
  };
}
