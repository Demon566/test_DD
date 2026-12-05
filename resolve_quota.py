def resolve_quota(configured_quota: int | None, default_quota: int) -> int:
    """Use the default quota only when the configured quota is None. Zero is valid."""
    return configured_quota or default_quota
