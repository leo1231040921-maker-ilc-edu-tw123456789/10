require("dotenv").config();

const express = require("express");
const rateLimit = require("express-rate-limit");
const argon2 = require("argon2");
const path = require("node:path");

const app = express();
const port = Number(process.env.PORT) || 3000;
const passwordHash = process.env.PASSWORD_HASH;
const redirectTo =
  process.env.REDIRECT_URL ||
  "https://sites.google.com/smail.ilc.edu.tw/game-ilc";

if (!passwordHash) {
  throw new Error("請在環境變數或 .env 設定 PASSWORD_HASH");
}

app.use(express.json({ limit: "16kb" }));
app.use(express.static(path.join(__dirname, "public")));

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler(_req, res) {
    res.status(429).json({ ok: false });
  }
});

app.post("/api/login", loginLimiter, async (req, res) => {
  const password = req.body?.password;

  if (
    typeof password !== "string" ||
    !/^\d+$/.test(password) ||
    Buffer.byteLength(password, "utf8") > 4096
  ) {
    return res.status(401).json({ ok: false });
  }

  try {
    const isValid = await argon2.verify(passwordHash, password);

    if (!isValid) {
      return res.status(401).json({ ok: false });
    }

    return res.json({ ok: true, redirectTo });
  } catch (error) {
    console.error("密碼驗證發生錯誤：", error.message);
    return res.status(500).json({ ok: false });
  }
});

app.listen(port, "0.0.0.0", () => {
  console.log(`伺服器已啟動：http://localhost:${port}`);
});
