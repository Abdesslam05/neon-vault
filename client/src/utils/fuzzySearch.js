import Fuse from 'fuse.js';

const fuzzySearch = (items, query, keys) => {
  if (!query) return items;
  const fuse = new Fuse(items, {
    keys,
    threshold: 0.35,
  });
  return fuse.search(query).map((r) => r.item);
};

export default fuzzySearch;
