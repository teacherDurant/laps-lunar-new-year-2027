# 羊羊得意・龍安寄福（LAPS Lunar New Year 2027）

> 讓每一句祝福，都有自己的溫度。

專為台灣國小學生（龍安國小）設計的 **2027 丁未羊年** 互動式新年賀卡數位學習平台。結合新春文化認識、成語／賀詞白話理解、書信稱謂禮儀、語文表達創作與正確數位書信習慣，採用 **純靜態 HTML5 + CSS3 + 原生 ES Modules** 前端（免建置即可部署至 GitHub Pages）與 **Google Apps Script（GAS）** 後端。

> [!IMPORTANT]
> **目前專案狀態說明**：
> - 所有尚未提供的外部資源（Spreadsheet ID、Drive Folder ID、GAS Web App 網址、寄件別名、正式圖片素材）皆以明確**占位設定值**保留，絕無捏造真實帳號或部署網址。
> - `assets/` 內目前提供的是**可替換的現代中式風格 SVG 占位視覺與紅包圖示**；正式部署前請替換為校方美編／正式素材（詳見 [docs/deployment.md](./docs/deployment.md)）。
> - 前端在尚未填入正式 `GAS_WEB_APP_URL` 時，會自動進入並明確標示 **「本機預覽模式」**（僅供老師檢視互動與排版，不會寫入雲端或假裝寄信成功）。

## 專案架構

```text
laps-lunar-new-year/
├── index.html                  # 主入口（含 Meta、Favicon、OG、Apple Touch Icon）
├── README.md
├── favicon.png                 # 占位：紅包造型 64×64 PNG 圖示
├── longan-logo.png             # 占位：龍安國小 Logo（替換為正式圖檔）
├── assets/
│   ├── cards/
│   │   ├── backgrounds/        # 6 款 4:3（1600×1200）賀卡背景（可替換 SVG 占位）
│   │   └── thumbnails/         # 6 款壓縮縮圖（可替換 SVG 占位）
│   ├── illustrations/          # 羊年主視覺、旋轉平板提醒、完成印章
│   ├── knowledge/              # 新春知識小卡插畫
│   └── icons/                  # 介面功能圖示
├── css/
│   ├── variables.css           # 品牌色票、字體、間距、觸控尺寸
│   ├── base.css                # Reset、宣紙紋理、注音 ruby、reduced-motion
│   ├── layout.css              # 橫式視窗配置、頂欄、印章步驟條
│   ├── components.css          # 按鈕、知識抽屜、強制橫式遮罩、雙燈號
│   ├── card-editor.css         # 雙欄編輯器、填空槽位、賀詞解釋面板
│   └── responsive.css          # 4:3 / 16:10 / 16:9 適配與虛擬鍵盤防護
├── js/
│   ├── app.js                  # 8 步驟狀態機與全域事件協調
│   ├── config.js               # 前後端版本、占位 GAS URL、公開預設值
│   ├── api.js                  # GitHub Pages ↔ GAS 跨來源 GET / text/plain POST
│   ├── state.js                # sessionStorage 工作階段草稿與更換學生清除
│   ├── validation.js           # 班級/座號/姓名/學號/其他姓氏驗證
│   ├── orientation.js          # 強制橫式遮罩與虛擬鍵盤防誤判
│   ├── surname-picker.js       # 常見前20、筆畫分組、複姓、搜尋與其他姓氏
│   ├── word-bank.js            # 題庫過濾、槽位字數約束與快取
│   ├── card-editor.js          # 左預覽右選詞雙欄互動編輯器
│   ├── card-renderer.js        # 1600×1200 Canvas 2D 高解析 PNG 生成與防溢出檢查
│   ├── speech.js               # Web Speech API 雙風格朗讀與降級提示
│   ├── knowledge.js            # 新春知識小卡抽屜與語音朗讀
│   ├── submission.js           # submissionId、防連點、重試與雙燈號狀態
│   ├── download.js             # 跨平台直接下載與 Safari 備案
│   └── demo-data.js            # 本機預覽用資料（正式環境僅使用 GAS 回傳資料）
├── gas/
│   ├── Code.gs                 # doGet / doPost 路由入口
│   ├── Config.gs               # 公開設定白名單與 PropertiesService
│   ├── Api.gs                  # 統一 JSON 信封與 11 個 Action 分發
│   ├── Database.gs             # 批次讀寫 Google Sheets 與 CacheService
│   ├── Student.gs              # 格式驗證、STUDENTS 名冊查詢、信箱重組
│   ├── Card.gs                 # Drive 分級/班級資料夾與 PNG 封存
│   ├── Mail.gs                 # 寄送學生本人校園信箱（HTML + 純文字 + PNG 附件）
│   ├── Queue.gs                # 寄信配額檢查、佇列與時間觸發器補寄
│   ├── Security.gs             # 節流、PNG Magic Header、大小與輸入消毒
│   ├── Setup.gs                # 一鍵建表、RAW_BANK 清洗轉換與觸發器設定
│   ├── SeedData.gs             # 預設 6 款卡片、句型、複姓、知識小卡與低年級草稿
│   └── Tests.gs                # GAS 單元測試與 API 自我檢核
└── docs/
    ├── database-schema.md      # 9 大工作表欄位規格
    ├── api-spec.md             # 11 個 API 端點與錯誤碼
    ├── deployment.md           # GAS + Drive + GitHub Pages 部署步驟
    └── test-checklist.md       # 跨裝置、教育、安全、效能驗收清單
```

## 快速本機預覽

本專案不需任何建置工具。直接用任一靜態伺服器啟動即可（因使用 ES Modules，請勿直接雙擊 `file://` 開啟）：

```powershell
cd C:\Users\User\.gemini\antigravity\scratch\laps-lunar-new-year
python -m http.server 8080
```

接著開啟瀏覽器前往 `http://localhost:8080`（建議切換為平板橫式 1024×768 或 1280×800 檢視）。

## 正式上線前必改項目

1. 依 [docs/deployment.md](./docs/deployment.md) 完成 Google Sheets 建表與 `RAW_BANK` 清洗匯入。
2. 教師審核 `WORD_BANK` 與 `KNOWLEDGE` 內標記為 `PENDING_REVIEW` 的詞條，確認後改為 `APPROVED` 且 `enabled = TRUE`。
3. 部署 GAS Web App 並將取得的 `/exec` 網址填入 [`js/config.js`](./js/config.js) 的 `GAS_WEB_APP_URL`。
4. 替換正式 `longan-logo.png`、`favicon.png` 及 `assets/cards/` 內 6 款背景圖與縮圖。
5. 依 [docs/test-checklist.md](./docs/test-checklist.md) 實機測試平板橫直旋轉、語音、下載、Drive 儲存、寄信與重複提交。
