const express = require("express");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const path = require("path");

const app = express();

// Parse JSON bodies
app.use(express.json());

// Load OpenAPI spec
const openapiDocument = YAML.load(path.join(__dirname, "openapi.yaml"));

// Serve OpenAPI UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openapiDocument));

// Simple test endpoint
app.get("/api/test", (req, res) => {
  res.status(200).json({
    message: "Test API is working",
    timestamp: Date.now()
  });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`OpenAPI docs at http://localhost:${PORT}/api-docs`);
});
