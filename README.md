# 安居專業驗樓首頁

按照參考設計製作的響應式單頁公司網站。使用純 HTML、CSS 及少量 JavaScript，無需安裝額外套件。

## GitHub Codespaces 預覽（建議）

在 VS Code 下方的「終端機」輸入：

```bash
cd /workspaces/safehome.inspection
npm run dev
```

看到以下訊息就代表網站已啟動：

```text
Safehome website is running at http://localhost:4173
Codespaces preview: https://你的-codespace-名稱-4173.app.github.dev
```

可以按終端機顯示的 `Codespaces preview` 網址直接開啟網頁。

然後：

1. 按 VS Code 下方的 **連接埠（Ports）** 分頁。
2. 找到 `4173`，按右邊的地球圖示或 **Open in Browser**。
3. 如果沒有自動顯示 `4173`，按 **Forward a Port**，輸入 `4173` 後再開啟。

> 不需要執行 `npm install`。如果曾經看到 `npm error enoent`，是因為舊版本未有 `package.json`；目前版本已經加入，重新執行 `npm run dev` 即可。

## 如果仍然顯示 `npm error ENOENT`

畫面左邊見到 `package.json`，但終端機仍顯示 ENOENT，通常是終端機保留了**上一次執行的舊錯誤訊息**，或者檔案尚未儲存。請依次執行：

```bash
cd /workspaces/safehome.inspection
pwd
ls -l package.json server.js
npm run dev
```

正常情況下，`pwd` 應該顯示 `/workspaces/safehome.inspection`，而 `ls` 應該列出 `package.json` 和 `server.js`。

如果 `ls` 表示檔案不存在：

1. 在 VS Code 按 **檔案 → 全部儲存**（快捷鍵 `Option + Command + S`）。
2. 如果檔案來自 GitHub 更新，先執行 `git pull`，或者在左下角按同步變更。
3. 再次執行上面的四行指令。

亦可以完全繞過 npm：

```bash
cd /workspaces/safehome.inspection
node server.js
```

如 Node 方式仍未能啟動，可以用 Codespaces 預載的 Python：

```bash
cd /workspaces/safehome.inspection
python3 -m http.server 4173 --bind 0.0.0.0
```

啟動後請勿關閉該終端機，然後到 **連接埠（Ports）** 開啟 `4173`。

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
