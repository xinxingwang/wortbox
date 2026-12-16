# Wortbox · GitHub Pages 版本

## 一次性安裝

1. 在 GitHub 建立一個新的 Repository，建議名稱 `wortbox`。
2. 將 `index.html`、`data/lessons.json` 和 `.nojekyll` 上傳到 Repository 根目錄；保持 `data` 資料夾結構。
3. Repository → Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save。
4. 開啟 GitHub 顯示的 Pages 網址，通常是 `https://你的帳號.github.io/wortbox/`。

> 如使用公開 Repository，**課程及提交的檔案對所有人可見**。請勿在網站原始碼或課程 JSON 中放入孩子姓名、個人紀錄或帳戶密碼。個人測驗分數在此版只存在使用者當前瀏覽器的 localStorage，不上傳至 GitHub。

## 每天更新

維持 `index.html` 不動，只修改 `data/lessons.json`，新增每日課程後提交至 `main`；GitHub Pages 部署完成後，瀏覽器重新整理即可讀取最新課程。

**重要：已成功連接 GitHub，網站資料已上傳；每日自動提交仍需另行驗證，因此本專案尚未能承諾由 ChatGPT 自動每日提交。** 必須先連接 GitHub，確認有相應 Repository 的寫入權限，實際測試提交和 Pages 部署成功，再宣稱已全自動。

## 已有內容與限制

- 已收入 2026-12-13 至 12-16 的重製版第五單元第 1–5 天，共 50 詞（其中第 2、3 天都在 12-14，因為課程提前推送）。
- 10詞各有獨立的符號圖像作為臨時視覺提示；**尚非獨立實物照片**。可後續替換為正式圖片。
- 每日複習與後測是完整德語填空，提交後展示正確答案與解析；用精確文字比對，若遇到可接受的替代表達，仍需人工覆核。
- 原 Wortbox 的 `lessons.js`、`day503.js`、`illustrations.js`、`review.js` 不在已提供檔案中，因此原第1–4單元舊課程、原複習櫃歷史資料目前未能遷入。需另外取得來源才可完整移轉。
- 第五單元 50 詞大考應在 2026-12-17 添加；當前版本未預先顯示答案或虛構成績。