/** Shuffle without replacement; half day uses the half-day collection. */
export function createPicker(items, random = Math.random) {
  const seen = new Set();
  let last;
  return (mode) => {
    const eligible = items.filter(item => mode === 'full' ? !item.halfDay : item.halfDay);
    if (!eligible.length) return null;
    let pool = eligible.filter(item => !seen.has(item.id));
    if (!pool.length) {
      eligible.forEach(item => seen.delete(item.id));
      pool = eligible;
    }
    if (pool.length > 1) pool = pool.filter(item => item.id !== last);
    const chosen = pool[Math.floor(random() * pool.length)];
    seen.add(chosen.id);
    last = chosen.id;
    return chosen;
  };
}
