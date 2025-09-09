# backend/core/vectorstore.py
from core.config import settings
import chromadb

# Initialize persistent Chroma client
client = chromadb.PersistentClient(path=settings.CHROMA_DIR)


def get_collection(name: str = "documents"):
    """
    Get or create a Chroma collection that matches 768-dim embeddings.
    Deletes existing collection if it exists to avoid dimension mismatch.
    """
    try:
        # Attempt to get existing collection
        collection = client.get_collection(name)
        # Reset collection to avoid dimension mismatch errors
        client.delete_collection(name)
        collection = client.create_collection(name)
        return collection
    except Exception:
        # If collection does not exist, create it
        return client.create_collection(name)
