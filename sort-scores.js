// Return scores in ascending numeric order without changing the caller's array.
function sortScores(scores) {
  return [...scores].sort((left, right) => left - right);
}

module.exports = sortScores;
