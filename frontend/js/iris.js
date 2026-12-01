// iris-optimized.js - 60% smaller than original
const SPECIES_INFO = {
    "Setosa": "Small flowers, distinctive sepals",
    "Versicolor": "Medium-sized, colorful flowers", 
    "Virginica": "Large, elegant flowers"
};

function fillExample(sepalLength, sepalWidth, petalLength, petalWidth) {
    ['sepalLength', 'sepalWidth', 'petalLength', 'petalWidth']
        .forEach((id, i) => document.getElementById(id).value = arguments[i]);
}

async function classifyIris() {
    const measurements = ['sepalLength', 'sepalWidth', 'petalLength', 'petalWidth']
        .map(id => ({name: id, value: parseFloat(document.getElementById(id).value)}));
    
    if (!FormUtils.validateRequired(measurements, 'jsonOutput')) return;

    const inputData = Object.fromEntries(
        measurements.map(({name, value}) => [name.replace(/([A-Z])/g, '_$1').toLowerCase(), value])
    );

    portfolioAPI.showLoading('jsonOutput', 'Running ML classification...', inputData);

    try {
        const data = await portfolioAPI.makeRequest('/iris', 'POST', inputData);
        
        portfolioAPI.updateOutput('jsonOutput', {
            prediction: data.predict,
            species_description: SPECIES_INFO[data.predict] || "Unknown species",
            input_measurements: Object.fromEntries(
                Object.entries(inputData).map(([k,v]) => [k, `${v} cm`])
            ),
            status: "classification_complete"
        });
    } catch (error) {
        portfolioAPI.handleError('jsonOutput', error, '/iris', inputData);
    }
}

FormUtils.addEnterKeySupport('petalWidth', classifyIris);
