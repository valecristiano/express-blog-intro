const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Risposta GET");
  console.log("Risposta GET");
});

app.listen(port, () => {
  console.log("Listen sttivo");
});
