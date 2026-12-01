# unit13.in: Portfolio Website with a FastAPI + ML Backend

This is my personal portfolio site, [unit13.in](https://unit13.in), together with its full-stack backend. The site is a static HTML/CSS/JavaScript front end. It calls a Python **FastAPI** backend that serves machine-learning models and a weather lookup as REST APIs. The backend ran on an **AWS EC2** instance.

## Features

| Page | What it does | Backend endpoint |
|---|---|---|
| Water Disease Classification | Predicts the waterborne-disease risk from water-quality and environment data | `POST /water` (Random Forest, scikit-learn) |
| Iris Classification | Classifies an iris flower from its sepal and petal measurements | `POST /iris` (scikit-learn model) |
| Weather Forecast | Shows the live temperature and conditions for a city | `GET /weather/{city}` (OpenWeatherMap API) |
| Certificates | Viewer for my IBM, Infosys and Samatrix certificates | static |

## Tech stack

- **Backend:** Python, FastAPI, Pydantic (input validation with value ranges), scikit-learn, pandas, python-dotenv, CORS middleware
- **Frontend:** HTML, CSS, JavaScript (Fetch API calls through a shared `PortfolioAPI` helper in `js/api-utils.js`)
- **Deployment:** AWS EC2 for the API, with the API key and CORS origins read from environment variables

## Project structure

```
backend/
  main.py              FastAPI app, CORS setup, router imports
  project/weather.py   /weather/{city}: OpenWeatherMap call with timeout and error handling
  project/iris.py      /iris: iris classifier
  project/random.py    /water: Random Forest water-disease classifier
  project/database.py  MongoDB certificate endpoints (currently disabled)
  model/               trained scikit-learn models (iris.pkl, random_forest.zip)
frontend/
  index.html, iris.html, waterpre.html, weather.html, certificates.html, about.html
  css/, js/, image/, certificate/
```

## Run locally

```bash
cd backend
unzip model/random_forest.zip -d model/   # the water model is stored zipped (GitHub upload size)
pip install -r requirements.txt
cp .env.example .env        # then set WEATHER_API_KEY to your OpenWeatherMap key
uvicorn main:app --reload   # API docs at http://127.0.0.1:8000/docs
```

Open the HTML files in `frontend/` in a browser. By default they call the local API at `http://127.0.0.1:8000`. To use a deployed API instead, set `window.API_BASE_URL = "https://your-api-host"` in a script that loads before `js/api-utils.js`.

## Notes

- Secrets are never stored in the code. `.env` is git-ignored, and `.env.example` shows the variables you need.
- The site's background music file is not included in this repository because it is copyrighted.

Author: Aman Arun Mishra, MCA student at PES University, Bengaluru
