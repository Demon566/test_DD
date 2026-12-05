class TraceMixin:
    def trace_name(self) -> str:
        return "catalog"


class SerializerMixin:
    def format_name(self) -> str:
        return "json"


class TracedService(TraceMixin, SerializerMixin):
    pass
