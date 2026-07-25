import os
import requests
from dotenv import load_dotenv

load_dotenv()

API_KEY = os.getenv("OPENWEATHER_API_KEY")


def get_weather(latitude: float, longitude: float):

    url = (
        f"https://api.openweathermap.org/data/2.5/weather"
        f"?lat={latitude}"
        f"&lon={longitude}"
        f"&appid={API_KEY}"
        f"&units=metric"
    )

    response = requests.get(url)

    if response.status_code != 200:
        return {
            "error": "Unable to fetch weather data."
        }

    data = response.json()

    return {
        "temperature": data["main"]["temp"],
        "feels_like": data["main"]["feels_like"],
        "humidity": data["main"]["humidity"],
        "pressure": data["main"]["pressure"],
        "weather": data["weather"][0]["main"],
        "description": data["weather"][0]["description"],
        "wind_speed": data["wind"]["speed"],
        "clouds": data["clouds"]["all"]
    }

def analyze_weather(weather):

    analysis = {
        "construction_risk": "Low",
        "heavy_rain_expected": False,
        "high_temperature": False,
        "recommendation": ""
    }

    # Heavy rain / thunderstorm

    if weather["weather"] in ["Rain", "Thunderstorm"]:

        analysis["construction_risk"] = "High"
        analysis["heavy_rain_expected"] = True
        analysis["recommendation"] = (
            "Current weather indicates rainfall. "
            "Outdoor construction activities may face delays."
        )

    # Very hot weather

    elif weather["temperature"] > 38:

        analysis["construction_risk"] = "Medium"
        analysis["high_temperature"] = True
        analysis["recommendation"] = (
            "High temperatures may affect labour productivity "
            "and increase cooling requirements."
        )

    else:

        analysis["recommendation"] = (
            "Current weather conditions are suitable "
            "for normal construction activities."
        )

    return analysis    