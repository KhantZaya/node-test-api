// file: server.js

const express = require("express");
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());


// Simple test API endpoint
app.get("/api/test", (req, res) => {
  res.status(200).json({
    message: "Test API is working",
    timestamp: Date.now()
  });
});



// Start the HTTP server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
