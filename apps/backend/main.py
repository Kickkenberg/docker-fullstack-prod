from fastapi import FastAPI
from redis import Redis
import os

app = FastAPI(title="Docker Demo API")

@app.get("/")
def read_root():
    return {"message": "Hello from Dockerized Backend!"}

@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/redis")
def test_redis():
    try:
        r = Redis(host='redis', port=6379, password='secretredis', decode_responses=True)
        r.incr("counter")
        return {"redis_counter": r.get("counter")}
    except Exception as e:
        return {"error": str(e)}