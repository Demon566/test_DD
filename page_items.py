def page_items(items: list[str], page_number: int, page_size: int) -> list[str]:
    """Return up to page_size items from a one-based page number."""
    start = (page_number - 1) * page_size
    return items[start:start + page_size]
