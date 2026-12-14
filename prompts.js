// 特工365 提示詞清單（「提示詞」分頁）
// title＝標題、slug＝英文代號（網址 #prompt/代號 可直接打開這則）、cat＝分類、ai＝適用平台、summary＝一句話說明、
// prompt＝完整提示詞（用【】標出要換成自己內容的地方，網頁會自動上色）、tip＝使用小提醒（可省略）、updated＝更新日期；download＝可下載檔案路徑（放 downloads/）、downloadName＝下載按鈕文字（可省略）。
// 新增提示詞：複製下面範例格式，貼進 window.PROMPTS 的 [ ] 裡。清單是空的時，網頁不會顯示「提示詞」分頁。
// {
//   title: "社會故事改寫", slug: "social-story-rewrite", cat: "特教", ai: ["Claude", "ChatGPT", "Gemini"],
//   summary: "一句話說明", tip: "使用小提醒", prompt: "完整提示詞，換行用 \n，要換的地方用【】或［］", updated: "2026-12-14"
// }
window.PROMPTS = [
  {
    title: "專屬 Windows 滑鼠指標（通用版）",
    slug: "windows-cursor",
    download: "downloads/windows-cursor-designer-skill.zip",
    downloadName: "下載 skill 壓縮檔",
    cat: "生活小工具",
    ai: ["Claude", "ChatGPT", "Gemini"],
    aiNote: "ChatGPT、Gemini 適合先生草圖；能執行程式的 AI（如 Claude Code）可以直接做出 .cur／.ani 檔。",
    summary: "讓 AI 陪你從零設計專屬滑鼠指標：一句想法、一張參考圖，或還沒想好都能開始；先看草圖和 32 像素預覽，選定後再做成可安裝的指標檔。",
    tip: "把［］裡換成你的起點：一句想法、一張參考圖（一起上傳），或請 AI 先給三個方向。",
    prompt: "請陪我從零設計一套專屬的 Windows 滑鼠指標。我的起點是［一句想法/一張參考圖/還沒想好，請先給我三個方向］。\n\n請先給我兩款箭頭草圖，再用連結小手或手寫筆示範同一風格。每款都要有放大圖，以及縮到 32 像素時在淺底和深底的預覽。等我選定後，再幫我做正式圖案和可安裝的指標檔。有動畫就附 GIF 預覽，最後提供檔名對照和安裝方法。",
    updated: "2026-12-14"
  },
  {
    title: "專屬 Windows 滑鼠指標（名字 Logo 快速版）",
    slug: "windows-cursor-quick",
    cat: "生活小工具",
    ai: ["Claude", "ChatGPT", "Gemini"],
    aiNote: "ChatGPT、Gemini 適合先生草圖；能執行程式的 AI（如 Claude Code）可以直接做出 .cur／.ani 檔。",
    summary: "已經想好名字縮寫或 Logo、風格和主色時用：先出 2 款草圖選，再做成透明 .cur 檔，另附忙碌動態款與套用步驟。",
    tip: "把［］裡的內容換成你的名字、圖案、風格和主色；有 Logo 可以一起上傳給 AI。",
    prompt: "請幫我設計一套專屬的 Windows 滑鼠指標。\n\n我的名字或縮寫是［填寫］，代表圖案是［填寫，可附上 Logo］。\n我想要［兒童繪本風/其他風格］，主色是［填寫］。\n請做［一支標準箭頭/完整 17 種 Windows 指標］。\n\n請先畫 2 款草圖，附上放大圖和 32 像素在淺底、深底的預覽，\n等我選定再製作。請保留清楚的箭尖、指尖和十字中心，\n名字或 Logo 可以簡化成小尺寸仍看得清楚的字母或符號。\n\n正式版請做成透明背景的 .cur 檔。日常版使用靜態圖案，\n另給「忙碌」和「在背景作業」做 .ani 動態備用款，\n動畫期間固定實際點擊的位置。請附上預覽、檔名對照及套用步驟。\n如果目前只能生圖，請提供透明 PNG 和轉檔步驟。",
    updated: "2026-12-14"
  }
];
