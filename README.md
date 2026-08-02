# 安居專業驗樓首頁

按照參考設計製作的響應式單頁公司網站。使用純 HTML、CSS 及少量 JavaScript，無需安裝額外套件。

## GitHub Codespaces 預覽（建議）

在 VS Code 下方的「終端機」輸入：

```bash
npm run dev
```

看到以下訊息就代表網站已啟動：

```text
Safehome website is running at http://localhost:4173
```

然後：

1. 按 VS Code 下方的 **連接埠（Ports）** 分頁。
2. 找到 `4173`，按右邊的地球圖示或 **Open in Browser**。
3. 如果沒有自動顯示 `4173`，按 **Forward a Port**，輸入 `4173` 後再開啟。

> 不需要執行 `npm install`。如果曾經看到 `npm error enoent`，是因為舊版本未有 `package.json`；目前版本已經加入，重新執行 `npm run dev` 即可。

## 本機電腦預覽

在專案資料夾執行：

```bash
npm run dev
```

然後用 Chrome 開啟 `http://localhost:4173`。

亦可以不用 npm，直接執行：

```bash
python3 -m http.server 4173
```
