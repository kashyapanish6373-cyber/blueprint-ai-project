import os
import certifi
from dotenv import load_dotenv
from pymongo import MongoClient

load_dotenv()

client = MongoClient(
    os.getenv("MONGODB_URI"),
    tlsCAFile=certifi.where()
)

db = client["blueprint_ai"]

collection = db["documents"]


def save_chunk(filename, chunk_number, text, embedding):

    document = {
        "filename": filename,
        "chunk_number": chunk_number,
        "text": text,
        "embedding": embedding
    }

    collection.insert_one(document)