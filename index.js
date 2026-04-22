const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Sportsnap API running 🚀");
});

app.get("/scores", async (req, res) => {
  const sport = req.query.sport || "Soccer";

  try {
    const response = await axios.get(
      "https://www.thesportsdb.com/api/v1/json/3/livescore.php?s=" + sport
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "Error fetching data" });
  }
});

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
