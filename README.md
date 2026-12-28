# kevin0531.github.io 個人 Vibe Coding 作品集首頁

這個資料夾包含可直接部署至 `https://kevin0531.github.io/` 的靜態作品集首頁檔案（無需建置工具、純 HTML / CSS / JS）。

## 檔案清單

- `index.html`：主頁面（線上小平台 5 件含 SignCaption、Apple Watch 輔助小工具 2 件、不公開信箱的好主意表單）
- `styles.css`：清爽明亮日間主題與響應式排版
- `script.js`：導覽列區塊高亮與 Google 表單背景送出
- `assets/`：全部 7 個作品的 16:10 實機畫面預覽圖（1024×640）

## 「寫信給我」收信說明（已串接 Google 表單，不公開信箱）

- 首頁底部表單已直接串接 Google 表單「小凱的 Vibe Coding 好主意信箱」，並已開啟「有新回應時透過電子郵件通知我」。
- 網頁原始碼裡不含任何個人信箱；管理回覆與通知設定可前往 Google 表單後台查看。

## 上線至 GitHub Pages 步驟

1. 在 GitHub 帳號 `kevin0531` 下建立一個名為 **`kevin0531.github.io`** 的 **Public（公開）** 儲存庫。
2. 將本資料夾內的所有檔案（`index.html`、`styles.css`、`script.js` 與 `assets/` 資料夾）上傳到該儲存庫根目錄。
3. 到該儲存庫的 **Settings → Pages**，將 Source 設為 **Deploy from a branch**、分支選 `main`（`/ (root)`）並儲存。
4. 等待約 1–2 分鐘後，開啟 `https://kevin0531.github.io/` 即可看到作品集首頁；原有子專案網址（`/bible-study-fun/`、`/SignCaptionPWA/` 等）完全不受影響。

> 備註：`聲感手錶 SoundWatch`、`譯聽手錶 CaptionWatch`（需綁定個人 Apple 開發帳號並每 7 天重簽）僅呈現實機畫面與說明，不提供外部連結；`手語放大字幕通 SignCaption` 已開放體驗並附「不穩定翻譯、不保證翻譯品質」提醒。
