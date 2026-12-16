from fastapi import FastAPI

app = FastAPI(title="Emarat Shooter Server", version="0.1.0")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
