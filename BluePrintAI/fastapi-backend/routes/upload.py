from fastapi import APIRouter, UploadFile, File

from services.upload_service import save_uploaded_file
from services.pdf_service import extract_text
from services.text_service import clean_text
from services.text_service import chunk_text
from services.embedding_service import generate_embedding
from services.db_service import save_chunk

router = APIRouter()


@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):

    file_path = save_uploaded_file(file)

    extracted_text = extract_text(file_path)

    cleaned_text = clean_text(extracted_text)

    chunks = chunk_text(cleaned_text)

    embeddings = []

    for index, chunk in enumerate(chunks):

        vector = generate_embedding(chunk)

        embeddings.append(vector)

        save_chunk(
            filename=file.filename,
            chunk_number=index,
            text=chunk,
            embedding=vector
        )

    return {
        "message": "Upload Successful",
        "filename": file.filename,
        "chunks": len(chunks),
        "embeddings_generated": len(embeddings),
        "stored_in_database": True
    }