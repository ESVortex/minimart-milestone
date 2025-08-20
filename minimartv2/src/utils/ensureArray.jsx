export const ensureArray = (v) =>
  Array.isArray(v) ? v : Array.isArray(v?.rows) ? v.rows : [];
