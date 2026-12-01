import os

import requests
from fastapi import HTTPException
from main import app


def get_weather_data(city_name: str):
    api_key = os.getenv("WEATHER_API_KEY")
    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="Weather service is not configured",
        )

    try:
        response = requests.get(
            "https://api.openweathermap.org/data/2.5/weather",
            params={"q": city_name, "appid": api_key, "units": "metric"},
            timeout=10,
        )
    except requests.Timeout as exc:
        raise HTTPException(
            status_code=504,
            detail="Weather provider timed out",
        ) from exc
    except requests.RequestException as exc:
        raise HTTPException(
            status_code=502,
            detail="Could not reach weather provider",
        ) from exc

    if response.status_code == 404:
        raise HTTPException(status_code=404, detail="City not found")
    if response.status_code == 429:
        raise HTTPException(status_code=503, detail="Weather provider rate limit reached")
    if not response.ok:
        raise HTTPException(status_code=502, detail="Weather provider returned an error")

    try:
        return response.json()
    except ValueError as exc:
        raise HTTPException(
            status_code=502,
            detail="Weather provider returned invalid data",
        ) from exc


@app.get("/weather/{city}")
def weathers(city: str):
    weather_data = get_weather_data(city)

    try:
        return {
            "city": weather_data["name"],
            "temperature_celsius": weather_data["main"]["temp"],
            "description": weather_data["weather"][0]["description"],
        }
    except (KeyError, IndexError, TypeError) as exc:
        raise HTTPException(
            status_code=502,
            detail="Weather provider returned invalid data",
        ) from exc
