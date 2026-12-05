// Determine whether a Gregorian calendar year has 366 days.
function isLeapYear(year) {
  return year % 4 === 0;
}

module.exports = isLeapYear;
