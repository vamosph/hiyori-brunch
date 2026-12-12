# 日和食室｜Hiyori Brunch & Coffee

極簡奶油白 × 淺橡木風格的文青早午餐與精品咖啡廳靜態網站，採用純 HTML / CSS / JavaScript 開發，無須任何建置步驟，可直接部署至 **GitHub Pages** 瀏覽。

## 網站特色與功能

- **Hero 主視覺與今日推薦**：明亮晨光氛圍設計，搭配主廚與咖啡師精選三道招牌餐點卡片。
- **品牌故事與空間理念**：介紹食材堅持（小農契作放牧蛋、48 小時酸種發酵、自家淺中焙）。
- **互動式電子菜單**：
  - 分類頁籤切換：`全部餐點`、`早午餐盤`、`手作甜點`、`義式咖啡`、`茶飲`
  - 多重標籤篩選：`★ 招牌推薦`、`🌿 蛋奶素`、`🌙 無咖啡因`
  - 關鍵字即時搜尋（支援餐點名稱與食材）
  - 餐點詳情彈窗：點擊任一餐點可查看詳細風味敘述、主要食材、過敏原標示與搭配建議
- **純前端線上訂位展示**：選擇日期、用餐人數、時段與座位偏好後，送出即顯示預約編號與確認卡。
- **GitHub Pages 完整相容**：全站使用相對路徑（`./assets/images/...`）並附 `.nojekyll`，無論掛載於根目錄或專案子路徑都能正常顯示。

## 檔案結構

```text
.
├── index.html          # 網站主頁結構與彈窗標記
├── styles.css          # 奶油白極簡風格與響應式排版樣式
├── menu-data.js        # 菜單資料、分類與標籤設定
├── app.js              # 菜單篩選、搜尋與訂位互動邏輯
├── .nojekyll           # 略過 GitHub Pages 的 Jekyll 編譯
├── README.md           # 專案與部署說明
└── assets/
    └── images/         # 專屬餐點與咖啡廳空間圖片（本地靜態資源）
```

## 部署到 GitHub Pages 步驟

1. 在 GitHub 建立一個新的 Repository（例如 `hiyori-brunch`），設為 **Public**。
2. 將本資料夾所有檔案推送到該 Repository 的 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "feat: initial Hiyori brunch website"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/<你的Repository名稱>.git
   git push -u origin main
   ```
3. 前往 GitHub Repository 頁面 → **Settings** → 左側選單 **Pages**。
4. 在 **Build and deployment** → **Source** 選擇 `Deploy from a branch`，Branch 選擇 `main` 與 `/ (root)`，點擊 **Save**。
5. 等待約 1–2 分鐘後重新整理頁面，即可透過 `https://<你的帳號>.github.io/<你的Repository名稱>/` 瀏覽網站。

## 本地預覽方式

直接雙擊 `index.html` 即可於瀏覽器開啟，或使用任意靜態伺服器預覽：

```bash
python -m http.server 8080
```

接著開啟 `http://localhost:8080` 即可瀏覽。
