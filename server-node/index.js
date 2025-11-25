const express = require("express");
const cors = require("cors");
const { translate } = require("./models/api");
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

app.get("/", (req, res) => {
  res.send("Health");
});

app.post("/translate", async (req, res) => {
  const textEng = req.body["text"];
  // const textEng = "Hello, how are you?";
  console.log("Text do translate: " + textEng);

  const textPtBr = await translate(textEng);
  console.log("Translated text: " + textPtBr[0]["translation_text"]);

  res.send(textPtBr);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
