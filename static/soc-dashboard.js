// CyberGuard ML SOC Dashboard

console.log("🚀 CyberGuard SOC Dashboard initialized");

// Load threats on startup
document.addEventListener('DOMContentLoaded', function() {
    loadThreats();
    loadMetrics();
    setInterval(loadThreats, 10000); // Refresh every 10s
});

function analyzePacket() {
    const input = document.getElementById('packet-input').value.trim();

    if (!input) {
        alert('❌ Please enter packet JSON data');
        return;
    }

    let packet;
    try {
        packet = JSON.parse(input);
        console.log('✅ Valid JSON parsed:', packet);
    } catch (e) {
        alert('❌ Invalid JSON format!\n\nExample:\n{\n  "duration": 0,\n  "src_bytes": 181,\n  "dst_bytes": 545,\n  "count": 8,\n  "srv_count": 5\n}');
        console.error('JSON Parse Error:', e);
        return;
    }

    console.log('🔄 Sending to ML API...');

    // Show result div
    document.getElementById('scan-result').classList.remove('hidden');
    document.getElementById('pred-label').textContent = 'Analyzing...';

    fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ packet: packet })
        })
        .then(res => {
            console.log('Response status:', res.status);
            return res.json();
        })
        .then(data => {
            console.log('✅ ML Response:', data);

            if (data.success === false) {
                alert('❌ Analysis Error: ' + data.error);
                return;
            }

            displayResult(data);
            addConsoleLine(`[SCAN] Analyzed - Prediction: ${data.prediction} (${data.confidence})`);
        })
        .catch(err => {
            console.error('❌ Fetch Error:', err);
            alert('❌ Connection Error: ' + err.message);
            addConsoleLine(`[ERROR] ${err.message}`, 'error');
        });
}

function displayResult(data) {
    const resultDiv = document.getElementById('scan-result');
    resultDiv.classList.remove('hidden');

    // Update prediction label
    const predLabel = document.getElementById('pred-label');
    predLabel.textContent = `${data.prediction} - ${data.confidence}`;

    // Update confidence bar
    const confidence = parseFloat(data.confidence);
    const fill = document.getElementById('confidence-fill');
    fill.style.width = confidence + '%';

    // Color based on risk
    if (data.risk_level === 'CRITICAL') {
        fill.style.background = 'linear-gradient(90deg, #ef4444, #dc2626)';
        fill.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.8)';
    } else if (data.risk_level === 'HIGH') {
        fill.style.background = 'linear-gradient(90deg, #f97316, #ea580c)';
        fill.style.boxShadow = '0 0 20px rgba(249, 115, 22, 0.8)';
    } else if (data.risk_level === 'MEDIUM') {
        fill.style.background = 'linear-gradient(90deg, #eab308, #ca8a04)';
        fill.style.boxShadow = '0 0 20px rgba(234, 179, 8, 0.8)';
    } else {
        fill.style.background = 'linear-gradient(90deg, #22c55e, #16a34a)';
        fill.style.boxShadow = '0 0 20px rgba(34, 197, 94, 0.8)';
    }

    // Show probabilities
    const probsDiv = document.getElementById('probs-display') || createProbsDisplay();
    probsDiv.innerHTML = '';

    for (const [key, val] of Object.entries(data.probabilities)) {
        const probItem = document.createElement('div');
        probItem.style.cssText = 'padding: 8px; background: rgba(0,0,0,0.3); border-radius: 4px; text-align: center;';
        probItem.innerHTML = `
            <div style="font-size: 0.85rem; color: #9ca3af; margin-bottom: 4px;">${key.toUpperCase()}</div>
            <div style="font-size: 1.1rem; color: #22c55e; font-weight: bold;">${val}</div>
        `;
        probsDiv.appendChild(probItem);
    }
}

function createProbsDisplay() {
    const resultDiv = document.getElementById('scan-result');
    const probsDiv = document.createElement('div');
    probsDiv.id = 'probs-display';
    probsDiv.style.cssText = 'display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; margin-top: 15px;';
    resultDiv.appendChild(probsDiv);
    return probsDiv;
}

function addConsoleLine(message, type = 'info') {
    const console = document.getElementById('threat-feed');
    if (console) {
        const line = document.createElement('div');
        line.className = `console-line ${type}`;
        line.textContent = message;
        console.insertBefore(line, console.firstChild);
        if (console.children.length > 20) console.removeChild(console.lastChild);
    }
}