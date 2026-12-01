// trans-optimized.js - 65% smaller than original
function fillExample(text, source, target) {
    document.getElementById('textInput').value = text;
    document.getElementById('sourceLanguage').value = source;
    document.getElementById('targetLanguage').value = target;
}

async function translateText() {
    const text = document.getElementById('textInput').value.trim();
    const source = document.getElementById('sourceLanguage').value;
    const target = document.getElementById('targetLanguage').value;
    
    if (FormUtils.isEmpty(text)) {
        portfolioAPI.updateOutput('jsonOutput', {
            error: "Text required",
            message: "Please enter text to translate! 📝"
        }, 'error');
        return;
    }

    if (source === target) {
        portfolioAPI.updateOutput('jsonOutput', {
            error: "Same languages selected",
            message: "Please select different source and target languages! 🔄"
        }, 'error');
        return;
    }

    portfolioAPI.showLoading('jsonOutput', 'Translating text...', {text, source, target});

    try {
        const data = await portfolioAPI.makeRequest('/translate', 'POST', {text, source, target});
        
        portfolioAPI.updateOutput('jsonOutput', {
            translated_text: data.translated,
            original_text: text,
            translation_details: {
                from: source,
                to: target,
                character_count: text.length,
                word_count: text.split(/\s+/).length
            },
            status: "translation_complete"
        });
    } catch (error) {
        portfolioAPI.handleError('jsonOutput', error, '/translate', {text, source, target});
    }
}

FormUtils.addCtrlEnterSupport('textInput', translateText);
