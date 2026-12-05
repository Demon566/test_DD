const { normalizeLabel } = require("./label.cjs");

function formatLabel(label) {
  return "[" + normalizeLabel(label) + "]";
}

module.exports = { formatLabel };
