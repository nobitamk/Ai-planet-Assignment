import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    # Optional: legacy Postgres (keep if you still need structured storage)
    POSTGRES_URL = os.getenv(
        "POSTGRES_URL",
        "POSTGRES_URL=postgresql://postgres:248600%40Mk@db.jgmtvhyocarymefsizwj.supabase.co:5432/postgres"
    )

    # Ollama LLM settings
    OLLAMA_API_KEY = os.getenv("OLLAMA_API_KEY", "anyvalue")  # Local usage: can be any string
    MODEL_NAME = os.getenv("MODEL_NAME", "phi3:latest")       # Your local model
    LLM_ENDPOINT = os.getenv("LLM_ENDPOINT", "http://localhost:11434")

    # Chroma for embeddings
    CHROMA_DIR = os.getenv("CHROMA_DIR", "./chroma_store")

settings = Settings()
