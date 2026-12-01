from main import app
from fastapi.responses import JSONResponse
from pydantic import Field, BaseModel
from typing import Annotated
import pickle, pandas

with open("model/random_forest.pkl", "rb") as f:
    model = pickle.load(f)



class mdata(BaseModel):
    water_source_type: Annotated[int, Field(..., description="Encoded water source type", ge=0, le=5)]
    nitrate_level_mg_l: Annotated[float, Field(..., description="Nitrate level in mg/L", ge=0.0, le=50.0)]
    water_treatment_method: Annotated[int, Field(..., description="Encoded water treatment method", ge=0, le=3)]
    urbanization_rate_pct: Annotated[float, Field(..., description="Urbanization rate (%)", ge=0.0, le=100.0)]
    sanitation_coverage_pct: Annotated[float, Field(..., description="Sanitation coverage (% of population)", ge=0.0, le=100.0)]
    rainfall_mm_per_year: Annotated[float, Field(..., description="Rainfall in mm per year", ge=0.0, le=5000.0)]
    temperature_c: Annotated[float, Field(..., description="Temperature in degree Celsius", ge=-10.0, le=60.0)]
    population_density_per_km2: Annotated[float, Field(..., description="Population density (people per km²)", ge=0.0, le=50000.0)]

@app.post("/water")
def predict(data: mdata):
    input_df = pandas.DataFrame([{
        'Water Source Type': data.water_source_type,
        'Nitrate Level (mg/L)': data.nitrate_level_mg_l,
        'Water Treatment Method': data.water_treatment_method,
        'Urbanization Rate (%)': data.urbanization_rate_pct,
        'Sanitation Coverage (% of Population)': data.sanitation_coverage_pct,
        'Rainfall (mm per year)': data.rainfall_mm_per_year,
        'Temperature (°C)': data.temperature_c,
        'Population Density (people per km²)': data.population_density_per_km2
    }])

    pre = model.predict(input_df.values)[0]

    return JSONResponse(status_code=200, content={"predict": str(pre)})