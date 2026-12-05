// Remove whitespace at both ends of a label and preserve whitespace inside it.
function normalizeLabel(label) {
  return label.trim();
}

module.exports = normalizeLabel;
