// api-utils.js - Shared utilities for all tool pages
class PortfolioAPI {
    // API server address: set window.API_BASE_URL before this script loads,
    // otherwise the local development server is used.
    constructor(baseURL = window.API_BASE_URL || 'http://127.0.0.1:8000') {
        this.baseURL = baseURL;
    }

    // Common JSON output handler
    updateOutput(elementId, data, status = 'success') {
        const output = document.getElementById(elementId);
        output.innerHTML = JSON.stringify(data, null, 2);
        output.className = `json-output ${status}`;
    }

    // Common loading state
    showLoading(elementId, message, inputData) {
        this.updateOutput(elementId, {
            status: "processing",
            message: message,
            input_data: inputData,
            note: "Backend magic in progress! 🌟"
        }, 'loading');
    }

    // Common error handler
    handleError(elementId, error, endpoint, inputData) {
        this.updateOutput(elementId, {
            error: "Connection failed",
            message: error.message,
            input_data: inputData,
            endpoint: endpoint,
            troubleshooting: [
                "Ensure FastAPI server is running",
                "Check CORS configuration",
                "Verify input data format"
            ],
            status: "connection_error",
            timestamp: new Date().toISOString()
        }, 'error');
    }

    // Generic API call
    async makeRequest(endpoint, method = 'GET', data = null) {
        const config = {
            method,
            headers: { 'Content-Type': 'application/json' }
        };
        
        if (data) config.body = JSON.stringify(data);
        
        const response = await fetch(`${this.baseURL}${endpoint}`, config);
        const result = await response.json();
        
        if (!response.ok) throw new Error(JSON.stringify(result));
        return result;
    }
}

// Form validation utilities
const FormUtils = {
    isEmpty: (value) => !value || value.toString().trim() === '',
    
    validateRequired(fields, outputId) {
        const missing = fields.filter(({value}) => this.isEmpty(value));
        if (missing.length > 0) {
            new PortfolioAPI().updateOutput(outputId, {
                error: "Missing required fields",
                message: "Please fill in all required fields! 📝",
                missing_fields: missing.map(f => f.name),
                status: "validation_error"
            }, 'error');
            return false;
        }
        return true;
    },

    addEnterKeySupport(elementId, callback) {
        document.getElementById(elementId).addEventListener('keypress', (e) => {
            if (e.key === 'Enter') callback();
        });
    },

    addCtrlEnterSupport(elementId, callback) {
        document.getElementById(elementId).addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                e.preventDefault();
                callback();
            }
        });
    }
};

// Initialize API instance
window.portfolioAPI = new PortfolioAPI();
