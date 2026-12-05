from catalog_service import CatalogService

service = CatalogService()
print(f"{service.trace_name()}:{service.format_name()}")
