from fastapi import APIRouter
from pydantic import BaseModel

from services.embedding_service import generate_embedding
from services.search_service import search_chunks
from services.ai_service import generate_answer

router = APIRouter()


class Question(BaseModel):
    question: str


@router.post("/ask")
def ask_question(data: Question):

    question_embedding = generate_embedding(data.question)

    chunks = search_chunks(question_embedding)
    
    if not chunks:
        return {
        "question": data.question,
        "answer": "No relevant information found.",
        "chunks_used": 0,
        "sources": []
    }

    context = "\n\n".join(chunk["text"] for chunk in chunks)

    answer = generate_answer(data.question, context)

    return {
    "question": data.question,
    "answer": answer,
    "chunks_used": len(chunks),
    "sources": [
        {
            "filename": chunk["filename"],
            "chunk_number": chunk["chunk_number"]
        }
        for chunk in chunks
    ]
}