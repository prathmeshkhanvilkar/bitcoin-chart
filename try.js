// 1. Connect to the Binance WebSocket (Bitcoin Trade Stream)
const socket = new WebSocket('wss://stream.binance.com:9443/ws/btcusdt@trade');

const statusEl = document.getElementById('status');
const priceEl = document.getElementById('price');
const logEl = document.getElementById('log');

// 2. Handle Connection Open
socket.onopen = () => {
    statusEl.innerText = "CONNECTED";
    statusEl.style.color = "#4caf50";
    console.log("WebSocket is open now.");
};

// 3. Handle Incoming Messages (The Data Pipeline)
socket.onmessage = (event) => {
    const data = JSON.parse(event.data);
    
    // In Binance's stream: 'p' = Price, 's' = Symbol
    const price = parseFloat(data.p).toFixed(2);
    
    // Update the UI
    priceEl.innerText = `$${price}`;
    
    // Log the raw JSON to the screen
    const logEntry = document.createElement('div');
    logEntry.innerText = `Tick: ${data.p}`;
    logEl.prepend(logEntry); // Shows newest on top

    // Optional: Keep log small for performance on older Macs
    if (logEl.childNodes.length > 10) {
        logEl.removeChild(logEl.lastChild);
    }
};

// 4. Handle Disconnection
socket.onclose = () => {
    statusEl.innerText = "DISCONNECTED";
    statusEl.style.color = "#f44336";
};

// 5. Handle Errors
socket.onerror = (error) => {
    console.error("WebSocket Error: ", error);
};

