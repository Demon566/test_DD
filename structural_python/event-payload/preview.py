from json import dumps
from json_helpers import event_key

print(dumps({"event": event_key("Catalog")}))
