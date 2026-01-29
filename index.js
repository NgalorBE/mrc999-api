const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

const TMP_DIR = path.join(__dirname, "tmp/downloads");
if (!fs.existsSync(TMP_DIR)) fs.mkdirSync(TMP_DIR, { recursive: true });

app.use("/api/dwlagu", require("./api/dwlagu"));
app.use("/api/dwlagunm", require("./api/dwlagunm"));

app.use("/tmp/downloads", express.static(TMP_DIR));

app.listen(PORT, () => {
  console.log("API running on port", PORT);
});
