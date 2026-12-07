# 密碼鍵盤

使用 Node.js、Express 與 Argon2 驗證數字密碼的簡易網頁。登入成功後跳轉至指定網址；錯誤時不顯示訊息並清空輸入。數字鍵盤每次點擊數字後重新洗牌。

## 功能

- 螢幕數字鍵盤初次載入及每次按數字後重新排列。
- 可顯示或隱藏密碼。
- 密碼只在伺服器端以 Argon2 雜湊驗證，不在前端儲存正確密碼。
- 每個 IP 15 分鐘內最多 5 次失敗嘗試（成功請求不計入）。
- 驗證成功後跳轉至 `REDIRECT_URL`。
- 前端不限制密碼長度；伺服器拒絕超過 4096 位元組的密碼請求，以限制資源消耗。

## 需求

Node.js 20 或更新版本。

## 安裝與設定

```bash
npm install
npm run hash-password
```

依提示輸入新數字密碼，將輸出的 Argon2 雜湊值填入 `.env`：

```dotenv
PASSWORD_HASH=貼上產生的雜湊值
REDIRECT_URL=https://sites.google.com/smail.ilc.edu.tw/game-ilc
PORT=3000
```

可先複製範例檔：

```bash
cp .env.example .env
```

啟動伺服器：

```bash
npm start
```

開啟 <http://localhost:3000>。

## 部署注意

在部署平台設定 `PASSWORD_HASH`、`REDIRECT_URL` 與（可選）`PORT` 環境變數；不要提交 `.env`。此範例的速率限制使用記憶體儲存，單一伺服器程序有效；多實例部署時應改用共享儲存（例如 Redis）。請在 HTTPS 環境部署。此登入頁只驗證並跳轉，並不會替目標 Google Sites 設定存取控制。
