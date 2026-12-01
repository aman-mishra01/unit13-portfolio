function fillWaterExample(source, nitrate, treatment, urban, sanitation, rainfall, temp, density) {
    document.getElementById("waterSourceType").value = source;
    document.getElementById("nitrateLevel").value = nitrate;
    document.getElementById("waterTreatmentMethod").value = treatment;
    document.getElementById("urbanizationRate").value = urban;
    document.getElementById("sanitationCoverage").value = sanitation;
    document.getElementById("rainfall").value = rainfall;
    document.getElementById("temperature").value = temp;
    document.getElementById("populationDensity").value = density;
}

async function predictWaterDisease() {
    const output = document.getElementById("jsonOutput");

    const payload = {
        water_source_type: parseInt(document.getElementById("waterSourceType").value),
        nitrate_level_mg_l: parseFloat(document.getElementById("nitrateLevel").value),
        water_treatment_method: parseInt(document.getElementById("waterTreatmentMethod").value),
        urbanization_rate_pct: parseFloat(document.getElementById("urbanizationRate").value),
        sanitation_coverage_pct: parseFloat(document.getElementById("sanitationCoverage").value),
        rainfall_mm_per_year: parseFloat(document.getElementById("rainfall").value),
        temperature_c: parseFloat(document.getElementById("temperature").value),
        population_density_per_km2: parseFloat(document.getElementById("populationDensity").value)
    };

    if (Object.values(payload).some(value => Number.isNaN(value))) {
        output.textContent = JSON.stringify({
            error: "Please fill in all fields correctly.",
            status: "invalid_input"
        }, null, 2);
        return;
    }

    output.textContent = JSON.stringify({
        message: "Running Random Forest prediction...",
        status: "loading",
        payload: payload
    }, null, 2);

    try {
        const data = await portfolioAPI.makeRequest("/water", "POST", payload);

        output.textContent = JSON.stringify({
            status: "success",
            prediction: data.predict ?? data.prediction ?? data.result,
            full_response: data
        }, null, 2);
    } catch (error) {
        output.textContent = JSON.stringify({
            status: "error",
            message: error.message
        }, null, 2);
    }
}
