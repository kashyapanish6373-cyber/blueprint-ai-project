from fastapi import APIRouter
from pydantic import BaseModel

from services.weather_service import get_weather
from services.weather_service import analyze_weather

from services.embedding_service import generate_embedding
from services.search_service import search_chunks

from services.project_analysis_service import generate_project_analysis

router = APIRouter()


class AnalyzeRequest(BaseModel):
    project_name: str
    business_idea: str
    location: str
    latitude: float
    longitude: float


@router.post("/analyze")
def analyze_project_route(data: AnalyzeRequest):

    # Get live weather
    weather = get_weather(
        data.latitude,
        data.longitude
    )

    # Analyze weather
    weather_analysis = analyze_weather(weather)

    # Generate embedding for the business idea
    query_embedding = generate_embedding(data.business_idea)

    # Search relevant chunks from MongoDB
    results = search_chunks(query_embedding)

    # Combine all retrieved chunks into one string
    pdf_context = ""

    for chunk in results:
        pdf_context += chunk["text"] + "\n"

    # Ask Gemini to analyze the project
    ai_analysis = generate_project_analysis(
    business_idea=data.business_idea,
    pdf_context=pdf_context,
    weather=weather,
    location=data.location
)

    # Return response
    return {
        "message": "Project analyzed successfully",

        "project_name": data.project_name,

        "business_idea": data.business_idea,

        "location": data.location,

        "latitude": data.latitude,

        "longitude": data.longitude,

        "weather": weather,

        "weather_analysis": weather_analysis,

        "ai_analysis": ai_analysis
    }