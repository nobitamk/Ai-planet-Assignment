# core/llm.py
from core.config import settings
from ollama import chat, embeddings
import chromadb
import asyncio

# Initialize Chroma client
client = chromadb.PersistentClient(path=settings.CHROMA_DIR)

async def get_embeddings(text: str) -> list[float]:
    """
    Generate embeddings for text using Ollama's embedding models.
    """
    response = embeddings(
        model="nomic-embed-text",  # 768-dim
        prompt=text
    )
    return response["embedding"]

def get_or_reset_collection(name: str = "documents"):
    """
    Get or create a Chroma collection that matches the embedding dimension.
    If the dimension is wrong, delete and recreate.
    """
    # Compute expected dimension by generating one test embedding
    test_embedding = asyncio.run(get_embeddings("dimension check"))
    expected_dim = len(test_embedding)

    try:
        col = client.get_collection(name)
        # Some collections store dimension in metadata (not always)
        dim = col.metadata.get("dimension") if col.metadata else None
        if dim is not None and dim != expected_dim:
            # Wrong dimension → reset
            client.delete_collection(name)
            col = client.create_collection(name, metadata={"dimension": expected_dim})
        return col
    except Exception:
        # If not found or invalid → recreate
        return client.create_collection(name, metadata={"dimension": expected_dim})

async def ask_llm(prompt: str, context: str = "") -> str:
    """
    Ask your local Ollama model for a response.
    """
    messages = [{"role": "system", "content": "You are a helpful assistant."}]
    if context:
        messages.append({"role": "system", "content": f"Context: {context}"})
    messages.append({"role": "user", "content": prompt})

    response = chat(
        model=settings.MODEL_NAME,
        messages=messages
    )
    return response["message"]["content"]
