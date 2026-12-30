const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server chal raha hai");
});

app.listen(5000, () => {
  console.log("Server on port 5000");
});