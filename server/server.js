const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Pokemon Backend API Running");
});

app.get("/api/pokemon", (req, res) => {
  res.json({
    success: true,
    message: "Pokemon API is working",
    data: []
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});