def normalize_label(label: str) -> str:
    """Remove whitespace at both ends of a label and preserve whitespace inside it."""
    return label.strip()
