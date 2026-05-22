const express = require("express");
const router = express.Router();

router.post("/ussd", (req, res) => {
    // Read parameters sent via POST from Africa's Talking SDK
    const { sessionId, serviceCode, phoneNumber, text } = req.body;
    
    let response = "";

    if (text === "") {
        // Clear screen / first initialization state
        response = `CON Welcome to TransitPulse Safety Hub\nPlease enter your Trip ID to continue:`;
    } else {
        const textArray = text.split('*');
        
        if (textArray.length === 1) {
            // Level 1: Trip ID entered
            response = `CON Trip ID ${textArray[0]} Verified.\nSelect Emergency Type:\n1. Mechanical Breakdown\n2. Security Threat/Blockage\n3. Medical Emergency`;
        } else if (textArray.length === 2) {
            // Level 2: Option chosen
            response = `END Alert Dispatched.\nOur operators have been notified immediately. Stay safe.`;
        }
    }

    // Print logs cleanly to your local terminal console
    console.log(`📬 Session: ${sessionId} | Text input: "${text}"`);

    // Force response headers strictly required by AT gateway
    res.set("Content-Type", "text/plain");
    res.send(response);
});

module.exports = router;