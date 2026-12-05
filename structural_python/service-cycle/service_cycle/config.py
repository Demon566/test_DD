from .defaults import service_name


def default_endpoint() -> str:
    return f"{service_name}.local"
