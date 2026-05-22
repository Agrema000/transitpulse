const express = require("express");
const ussdRoute = require("./index"); // Imports the router from index.js
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});

// The exact form encoders from her video
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

// Bypass tunnel warning flags automatically
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    res.setHeader('bypass-tunnel-reminder', 'true');
    res.setHeader('X-Tunnel-Skip-Anti-Phishing-Page', 'true'); 
    res.setHeader('user-agent', 'Bypass-Screen');
    next();
});

// Mount the route exactly like her line 13
app.use("/", ussdRoute);

app.listen(PORT, () => {
    console.log(`🚀 TransitPulse Backend running on port ${PORT}`);
});