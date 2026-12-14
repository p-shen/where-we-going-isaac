/** Shuffle without replacement within the selected duration and categories. */
export function createPicker(items, random = Math.random) {
  const seen = new Set();
  let last;
  return (mode, categories = []) => {
    const selected = Array.isArray(categories) ? categories : categories ? [categories] : [];
    const eligible = items.filter(item =>
      (mode === 'full' ? !item.halfDay : item.halfDay) &&
      (!selected.length || selected.includes(item.category)));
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
