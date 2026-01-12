const express = require("express");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const path = require("path");

const app = express();

// Parse JSON bodies
app.use(express.json());

// Load OpenAPI spec
// const openapiDocument = YAML.load(path.join(__dirname, "openapi.yaml"));
const openapiDocument = {
  openapi: "3.0.3",
  info: {
    title: "Test API",
    version: "1.0.0",
    description: "Simple Express API documented with OpenAPI"
  },
  servers: [{ url: "https://node-test-api-five.vercel.app/" }],
  paths: {
    "/api/test": {
      get: {
        summary: "Test endpoint",
        responses: {
          "200": {
            description: "Successful test response"
          }
        }
      }
    }
  }
};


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
