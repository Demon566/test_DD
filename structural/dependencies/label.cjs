const { normalizeLabel } = require("./normalize.cjs");

function createLabel(label) {
  const { formatLabel } = require("./format.cjs");
  return formatLabel(label);
}

module.exports = { createLabel, normalizeLabel };
