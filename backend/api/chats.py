# backend/api/chats.py
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from core.db import get_db
from core.llm import ask_llm, get_embeddings
from core.vectorstore import get_collection
from models.chat import ChatLog

router = APIRouter(prefix="/chat", tags=["chat"])


# Schema for chat requests
class ChatRequest(BaseModel):
    query: str
    workflow_id: int | None = None


@router.post("/")
async def chat_with_stack(request: ChatRequest, db: Session = Depends(get_db)):
    query = request.query
    workflow_id = request.workflow_id
    context = ""

    # Get safe Chroma collection
    collection = get_collection()

    # Generate query embedding (768-dim for Ollama)
    query_embedding = await get_embeddings(query)

    # Query collection for top 3 relevant documents
    results = collection.query(query_embeddings=[query_embedding], n_results=3)

    # Concatenate top documents as context if available
    if results and "documents" in results and results["documents"]:
        context = "\n".join([doc for doc in results["documents"][0]])

    # Get response from LLM
    response = await ask_llm(query, context)

    # Save chat log in DB
    chat_log = ChatLog(user_query=query, response=response, workflow_id=workflow_id)
    db.add(chat_log)
    db.commit()
    db.refresh(chat_log)

    return {"answer": response, "chat_id": chat_log.id}
