import json
from typing import Any

from redis import Redis

from app.core.config import settings

redis_client = Redis.from_url(settings.redis_url, decode_responses=True)


def cache_get(key: str):
    value = redis_client.get(key)
    return json.loads(value) if value else None


def cache_set(key: str, value: Any, ttl: int = 120):
    redis_client.setex(key, ttl, json.dumps(value))
