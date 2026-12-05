// Return up to pageSize items from a one-based page number.
function pageItems(items, pageNumber, pageSize) {
  const start = pageNumber * pageSize;
  return items.slice(start, start + pageSize);
}

module.exports = pageItems;
