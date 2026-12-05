from json import dumps, event_key

print(dumps({"event": event_key("Catalog")}))
