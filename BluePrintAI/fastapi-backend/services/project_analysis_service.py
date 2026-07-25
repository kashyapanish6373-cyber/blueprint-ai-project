import os
import json

from dotenv import load_dotenv
from google import genai

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)


def generate_project_analysis(business_idea, pdf_context, weather, location):

    prompt = f"""
You are an expert AI business feasibility consultant.

Analyze the following information.

Business Idea:
{business_idea}

Project Information:
{pdf_context}

Location:
{location}

Weather:
{weather}

Return ONLY a valid JSON object.

Use this exact format:

{{
    "overall_feasibility": "",
    "success_probability": 0,
    "advantages": [
        "",
        ""
    ],
    "risks": [
        "",
        ""
    ],
    "weather_impact": "",
    "recommendation": "",
    "final_verdict": ""
}}

Rules:

- success_probability must be an INTEGER between 0 and 100.
- Do NOT include the % symbol.
- Do NOT return words like "High", "Medium", or "Low" for success_probability.
- overall_feasibility and success_probability MUST be consistent.

Use these ranges:

90-100 = Excellent feasibility
75-89 = High feasibility
60-74 = Moderate feasibility
40-59 = Low feasibility
0-39 = Very Low feasibility

- Return only JSON.
- Do not use markdown.
- Do not use ```json.
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    try:
        result = json.loads(response.text)

        probability = result.get("success_probability")

        if isinstance(probability, str):

            value = probability.lower().strip()

            mapping = {
                "excellent": 95,
                "high": 85,
                "moderate": 70,
                "medium": 70,
                "low": 50,
                "very low": 30
            }

            if value in mapping:
                result["success_probability"] = mapping[value]

            else:
                cleaned = probability.replace("%", "").strip()

                if cleaned.isdigit():
                    result["success_probability"] = int(cleaned)
                else:
                    result["success_probability"] = 50

        # Keep the probability within valid limits
        result["success_probability"] = max(
            0,
            min(100, int(result["success_probability"]))
        )

        return result

    except Exception:

        return {
            "overall_feasibility": "Unknown",
            "success_probability": 50,
            "advantages": [],
            "risks": [],
            "weather_impact": "Not available",
            "recommendation": response.text,
            "final_verdict": "Unable to generate structured response."
        }