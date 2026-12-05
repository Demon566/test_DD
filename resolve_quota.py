def resolve_quota(configured_quota: int | None, default_quota: int) -> int:
    """Use the default quota only when the configured quota is None. Zero is valid."""
    return default_quota if configured_quota is None else configured_quota
