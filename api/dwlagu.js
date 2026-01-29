const ytdlp = require("yt-dlp-exec");
const path = require("path");
const fs = require("fs");

module.exports = async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) return res.json({ status:false, msg:"URL kosong" });

    const dir = path.join(__dirname, "../tmp/downloads");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive:true });

    const file = `lagu-${Date.now()}.mp3`;
    const out = path.join(dir, file);

    await ytdlp(url, {
      extractAudio: true,
      audioFormat: "mp3",
      audioQuality: 0,
      output: out
    });

    res.json({
      status:true,
      file,
      download:`/tmp/downloads/${file}`
    });

  } catch (e) {
    console.error(e);
    res.json({ status:false, msg:"Gagal download audio" });
  }
};
