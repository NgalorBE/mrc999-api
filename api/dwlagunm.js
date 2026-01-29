const { execFile } = require("child_process");
const path = require("path");

module.exports = async (req, res) => {
  const url = req.query.url;
  if (!url) return res.json({ status: false, msg: "URL kosong" });

  const file = `video-${Date.now()}.mp4`;
  const out = path.join(__dirname, "../tmp/downloads", file);

  execFile("yt-dlp", [
    "-f", "best",
    "-o", out,
    url
  ], err => {
    if (err) return res.json({ status: false, msg: "Gagal download" });
    res.json({ status: true, file, download: `/tmp/downloads/${file}` });
  });
};
