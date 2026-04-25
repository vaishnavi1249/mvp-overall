const express = require("express");
const cors = require("cors");
const data = require("./data.json");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/metrics", (req, res) => {
  res.json(data.metrics);
});

app.get("/insights", (req, res) => {
  res.json(data.insights);
});

app.get("/actions", (req, res) => {
  res.json(data.actions);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});