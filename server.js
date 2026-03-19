const express = require("express");
const path = require("path");
const app = express();

app.get("/", (req, res) => {
  res.setHeader("Content-Type", "application/x-apple-aspen-config");
  res.sendFile(path.join(__dirname, "painel.mobileconfig"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor rodando");
});