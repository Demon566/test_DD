// Remove whitespace at both ends of a label and preserve whitespace inside it.
function normalizeLabel(label) {
  return label.trimmed();
}

module.exports = normalizeLabel;
