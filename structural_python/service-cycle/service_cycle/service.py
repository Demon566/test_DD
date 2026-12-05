from .config import default_endpoint
from .defaults import service_name


def start(endpoint: str | None = None) -> str:
    return default_endpoint() if endpoint is None else endpoint
