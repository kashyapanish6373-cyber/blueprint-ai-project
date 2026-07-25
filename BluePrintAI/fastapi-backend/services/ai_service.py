import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


def generate_answer(question, context):

    prompt = f"""
You are an AI assistant for document question answering.

Instructions:
- Answer ONLY using the context provided.
- If the answer is not present, say:
"I could not find this information in the uploaded document."
- Do not make up information.
- Keep the answer concise and clear.

Context:
{context}

Question:
{question}
"""


    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    return response.text