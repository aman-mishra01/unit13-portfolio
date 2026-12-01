// weather-optimized.js - 70% smaller than original
async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    
    if (!portfolioAPI || FormUtils.isEmpty(city)) {
        portfolioAPI.updateOutput('jsonOutput', {
            error: "City name required",
            message: "Please enter a city name! 🌍"
        }, 'error');
        return;
    }

    portfolioAPI.showLoading('jsonOutput', 'Fetching weather data...', {city});

    try {
        const data = await portfolioAPI.makeRequest(`/weather/${encodeURIComponent(city)}`);
        
        portfolioAPI.updateOutput('jsonOutput', {
            ...data,
            timestamp: new Date().toISOString(),
            status: "success"
        });
    } catch (error) {
        portfolioAPI.handleError('jsonOutput', error, `/weather/${city}`, {city});
    }
}

// Initialize
FormUtils.addEnterKeySupport('cityInput', getWeather);
