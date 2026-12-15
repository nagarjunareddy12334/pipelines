
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Day 11 - GitHub Actions Security Pipeline is Running!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    application: "day-11-security-demo"
  });
});

app.listen(PORT, () => {
  console.log(`Application running on port ${PORT}`);
});
