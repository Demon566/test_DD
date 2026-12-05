def is_leap_year(year: int) -> bool:
    """Determine whether a Gregorian calendar year has 366 days."""
    return year % 4 == 0
