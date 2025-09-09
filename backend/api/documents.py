# backend/api/documents.py
from fastapi import APIRouter, UploadFile, Depends
import fitz  # PyMuPDF
import os
from sqlalchemy.orm import Session
from core.db import get_db
from core.vectorstore import client  # directly import Chroma client
from core.llm import get_embeddings
from models.document import Document

router = APIRouter(prefix="/documents", tags=["documents"])

CHUNK_SIZE = 500  # characters per chunk


def chunk_text(text: str, chunk_size: int = CHUNK_SIZE):
    """
    Split text into smaller chunks for embeddings.
    """
    return [text[i:i + chunk_size] for i in range(0, len(text), chunk_size)]


def get_collection(name: str = "documents"):
    """
    Get or create a Chroma collection that matches 768-dim embeddings.
    Deletes existing collection if it exists (to avoid dimension errors).
    """
    try:
        # Attempt to get existing collection
        collection = client.get_collection(name)
        # Delete and recreate to avoid embedding dimension mismatch
        client.delete_collection(name)
        collection = client.create_collection(name)
        return collection
    except Exception:
        return client.create_collection(name)


@router.post("/upload")
async def upload_document(file: UploadFile, db: Session = Depends(get_db)):
    # Ensure uploads folder exists
    os.makedirs("uploads", exist_ok=True)
    filepath = os.path.join("uploads", file.filename)

    # Save uploaded file
    with open(filepath, "wb") as f:
        f.write(await file.read())

    # Extract text from PDF
    doc = fitz.open(filepath)
    text = ""
    for page in doc:
        text += page.get_text()
    doc.close()

    # Split into chunks
    chunks = chunk_text(text)

    # Get Chroma collection
    collection = get_collection()

    # Store chunks with embeddings
    for i, chunk in enumerate(chunks):
        embedding = await get_embeddings(chunk)
        collection.add(
            documents=[chunk],
            embeddings=[embedding],
            ids=[f"{file.filename}_chunk{i}"],
            metadatas=[{"filename": file.filename, "chunk": i}]
        )

    # Save file metadata to database
    db_doc = Document(filename=file.filename, filepath=filepath)
    db.add(db_doc)
    db.commit()
    db.refresh(db_doc)

    return {
        "message": f"Document '{file.filename}' uploaded and processed successfully",
        "id": db_doc.id,
        "chunks": len(chunks)
    }
