const { normalizeLabel } = require("./normalize.cjs");

function formatLabel(label) {
  return "[" + normalizeLabel(label) + "]";
}

module.exports = { formatLabel };
