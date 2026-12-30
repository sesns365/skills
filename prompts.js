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
    download: "downloads/windows-cursor-designer-skill.zip?v=20261228",
    downloadName: "下載 skill 壓縮檔",
    cat: "生活小工具",
    ai: ["Claude", "ChatGPT", "Gemini"],
    aiNote: "要用生圖模型畫圖，又要能執行程式轉成 .cur／.ani：ChatGPT 兩者都有，最順；Gemini 可生圖但轉檔較不穩；Claude 沒有內建生圖，要另外接生圖工具。",
    summary: "讓 AI 用生圖模型陪你從零設計整套 17 種 Windows 滑鼠指標：先看兩款草圖和 32／64 像素預覽，選定後再做出 .cur／.ani 檔、GIF 預覽和一鍵套用／還原腳本。",
    tip: "把 [ ] 裡換成你的主題、動態需求和參考風格（不需要的可以刪掉）；有參考圖就一起上傳。AI 會先做草圖，等你選定才做正式檔。",
    prompt: "請陪我從零設計一套專屬的 Windows 滑鼠指標（17 種標準指標），並「優先使用你的生圖模型（Image Generation）」繪製高畫質主視覺與動作圖，不要用程式硬畫幾何圖形或像素風。\n\n【我的起點】\n- 主題/角色：[例如：可愛柴犬 / 黑貓 / 還沒想好，請先給我三個方向]\n- 動態需求：[例如：忙碌與背景作業要有角色動態跑步；無動態需求可略過]\n- 參考風格/路徑（選填）：[可貼參考圖，或填本機資料夾路徑]\n\n【繪圖與畫質規範（生圖模型必須遵守）】\n1. 畫風：高畫質 2D 向量貼紙/賽璐璐平塗插畫風（HD flat cel-shaded vector sticker art），線條圓潤平滑、色彩飽滿。\n2. 輪廓：必須有粗細一致的深色外框（確保縮到 32×32 在淺底與深底都清晰銳利）。\n3. 背景：純白實色背景（#FFFFFF），嚴禁陰影、格線、浮水印或文字，方便精準去背。\n4. 動態角色（若有）：請用 2×2 四格動作連拍（Sprite Sheet）生成一致角色的多幀連續動作。\n\n【執行步驟（請先做第一步，等我確認再往下）】\n第一步｜草圖提案：\n- 先用生圖模型產出「兩款不同風格/配色的箭頭草圖」，每款搭配「連結小手」或「手寫筆」示範同一風格；若有動態需求，同步附一張動態動作 GIF 試看版。\n- 每款請排版呈現：① 高畫質放大圖（標出點擊熱點位置）、② 縮到 32×32 像素在淺底與深底的實寸預覽、③ 64×64 高畫質實寸預覽。\n\n第二步｜正式產出（等我選定草圖後才執行）：\n- 產出全套 17 種 Windows 指標（含多解析度 .cur 靜態檔與 .ani 動態檔）。\n- 附上：全部指標總覽圖、動態指標 GIF 預覽、一鍵套用/還原腳本（.cmd / .ps1 / .inf），以及完整的檔名對照表與安裝方法。",
    updated: "2026-12-27"
  },
  {
    title: "海報改成注音芫荽體",
    slug: "poster-zhuyin-iansui",
    cat: "教材製作",
    ai: ["Claude"],
    aiNote: "需要能執行程式、下載字體並輸出檔案的 AI，例如 Claude（開啟程式執行功能）或 Claude Code；只能聊天或只能生圖的 AI 做不出內嵌字體的 HTML。",
    summary: "上傳一張海報，保留原本插圖與版面，只把文字換成有注音的芫荽體，並逐句檢查破音字與變調，交付可離線列印的 HTML 和高解析度 PNG。",
    tip: "先上傳海報圖片，再貼上這段提示詞。交付後請看 AI 列出的讀音修正清單，標記「無法確認」的字再自己覆核一次。",
    prompt: "請把我上傳的海報改成「注音芫荽體」版本，提供可離線列印的 HTML 檔與高解析度 PNG。\n\n一、保留原海報\n直接沿用原圖的插圖、圖示、裝飾、配色和版面。只替換文字區，保留原文、標點與段落順序。加上注音後若空間不足，只微調字級和字距，避免文字或注音碰到圖案。\n\n二、字體與注音\n・標題和內文都使用「ㄅ注音芫荽（Bpmf Iansui）」，並將字體內嵌在 HTML。\n・每個中文字右側加上直式注音，數字和標點維持原樣。\n・一聲不加聲調符號。二、三、四聲放在該字「最後一個注音符號的右上角」。\n・輕聲點「˙」放在第一個注音符號正上方，靠近但不相黏。\n・確認中文字、注音和下一個字之間有足夠間距，讓學生能看清楚每個字對應的注音。\n\n三、檢核讀音\n・逐句檢查破音字、輕聲，以及「一」和「不」的變調。\n・有完整詞條時，優先查教育部《國語辭典簡編本》。查不到詞條時，查教育部《國語小字典》的單字讀音、釋義和例詞，再依句意選音。\n・例如「倒數」的「數」讀 ㄕㄨˇ，「恐嚇」的「嚇」讀 ㄏㄜˋ，「暫時」的「暫」讀 ㄓㄢˋ。\n・交付時列出實際修正的詞語、讀音及查核來源。仍無法確認的讀音請標出，方便我覆核。\n\n四、輸出與驗收\n・提供單一 HTML 檔，將圖片和字體都內嵌，離線開啟也能使用。\n・加入「列印海報」按鈕，讓使用者用瀏覽器開啟後即可列印。列印時隱藏按鈕，將完整海報印在一張 A4 直式紙上。\n・從同一份定稿輸出高解析度 PNG，讓圖檔與 HTML 的版面、字體和注音位置一致。\n・交付前實際檢查列印預覽，確認文字、注音和圖案都清楚完整，沒有裁切、重疊或跑到第二頁。",
    updated: "2026-12-14"
  },
  {
    "title": "用自己的聲音配旁白（BreezyVoice）",
    "slug": "my-voice-breezyvoice",
    "cat": "教材製作",
    "ai": [
      "Claude",
      "ChatGPT",
      "Gemini"
    ],
    "aiNote": "需要能在電腦上安裝程式、下載模型並執行的 AI 代理工具：Claude Code、Codex（ChatGPT）、Antigravity（Gemini），Meta 的 Muse Code 也可試；一般聊天視窗做不到。建議在自己的電腦上跑，錄音才不會離開本機。",
    "summary": "錄 10～15 秒自己的聲音，讓 AI 安裝免費開源的 BreezyVoice，用你的音色唸出教材旁白，交付每句音檔、整段 MP3、試聽網頁和 SRT 字幕。",
    "tip": "黃底換成你的錄音、逐字稿和旁白。錄音請在安靜處、用平常上課的語氣錄。第一次安裝要下載約 6 GB，沒有顯示卡時每句約 1 分鐘。每一句都要自己聽過再使用。",
    "riskTitle": "使用自己聲音的風險",
    "risk": [
      "聲音會被冒用：10 幾秒的錄音就能複製出你的聲音。錄音檔和 ref.wav 等同聲音鑰匙，不要上傳到網路或傳給別人，用完存在自己電腦就好。",
      "公開的作品也可能被拿去複製：放上 YouTube 或公開網站的旁白，別人一樣能剪下來當樣本。只給學生用的教材，建議放在班級或校內平台。",
      "AI 工具會經手錄音：用雲端 AI 代理時，錄音可能經過該公司的伺服器；有些便宜方案（例如 Muse Code 的 contributor 方案）會把內容拿去改進產品。處理自己的聲音請選不拿資料訓練的方案，最好在自己電腦上執行。",
      "AI 可能唸錯或念出怪聲：聽眾會以為是你親口說的。每句都要自己聽過，公開時註明「AI 合成語音」。",
      "別人的聲音要先取得同意：聲音屬於個人資料，未經同意複製同事、學生或家人的聲音，可能涉及個資與肖像權問題。",
      "防詐小提醒：可以和家人約定一個只有你們知道的通關密語，接到「你」的求救電話時先確認。"
    ],
    "updated": "2026-12-30",
    "prompt": "請用我附上的錄音，以 BreezyVoice 直接用「我的聲音」唸出旁白。不要使用 edge-tts、曉臻或其他現成語音。請全程用繁體中文回覆，直接做到可以試聽。\n\n【我的資料】\n- 錄音檔：【附上的檔案，或檔案路徑】\n- 錄音裡實際說的話：【貼上逐字稿；沒有就寫「請幫我聽寫」】\n- 旁白：【貼上旁白，一行一句，可以接著往下貼很多行】\n\n【使用規則】\n- 錄音必須是我本人，或已取得當事人同意。如果我沒有說明，先問我。\n- 只用免費工具，在我自己的電腦上執行，不註冊付費服務，不把錄音上傳到任何聲音服務，也不公開錄音與音色檔。\n- 公開分享時，提醒我註明「AI 合成語音」。\n\n【步驟一：檢查錄音】\n1. 用 ffmpeg 檢查長度、音量、爆音和雜音。\n2. 剪出最清楚、連續的 10 到 15 秒，不可超過 15 秒，也不要切斷句子，轉成單聲道 WAV，存成 ref.wav。\n3. 逐字稿必須和這段錄音一字不差。若由你聽寫，請先讓我確認文字，再繼續。\n\n【步驟二：安裝】\n1. 先檢查 git、ffmpeg、uv、curl、unzip，缺少的一併安裝。建議用 Linux 環境；若是 Windows，優先用 WSL。模型與套件約需 6 GB 空間，建議 16 GB 記憶體。\n2. 建立工作資料夾，下載 https://github.com/mtkresearch/BreezyVoice 到 src，並建立 Python 3.10 虛擬環境 venv。\n3. 安裝 src/requirements.txt，但排除 extra-index、deepspeed、gradio、grpcio、tensorboard、modelscope、onnxruntime、WeTextProcessing、openai-whisper、fastapi。再加裝：onnxruntime==1.16.3、numpy<2、setuptools<70、transformers<4.50、huggingface_hub、ruamel.yaml<0.18、wheel、WeTextProcessing==1.0.3。最後用 --no-build-isolation 安裝 openai-whisper==20231117。\n4. 從 https://huggingface.co/MediaTek-Research/BreezyVoice 下載到 model 資料夾：campplus.onnx、cosyvoice.yaml、configuration.json、flow.pt、hift.pt、llm.pt、speech_tokenizer_v1.onnx、spk2info.pt。\n5. 下載 https://huggingface.co/YC-Chen/g2pW/resolve/main/G2PWModel-v2-onnx.zip，解壓縮到 g2 資料夾，確認有 g2/G2PWModel。\n6. 如果網路被擋，請我允許 huggingface.co 和 us.aws.cdn.hf.co，不要改用來路不明的下載點。\n\n【步驟三：用我的聲音唸旁白】\n在工作資料夾建立 speak.py，內容如下，再執行：\nHF_HUB_DISABLE_XET=1 PYTHONUTF8=1 venv/bin/python speak.py job.json\njob.json 格式：{\"ref\":\"ref.wav 的絕對路徑\",\"ref_text\":\"逐字稿\",\"seed\":0,\"lines\":[[\"輸出.wav\",\"一句話。\"]]}\n（沒有顯示卡時，每句約需 1 分鐘，請耐心等候。）\n\nimport sys, os, json\nR = os.path.dirname(os.path.abspath(__file__))\nsys.path[:0] = [R + '/src', R + '/src/third_party/Matcha-TTS']\nimport single_inference as s, torch, torchaudio\ntorch.set_num_threads(4)\njob = json.load(open(sys.argv[1], encoding='utf-8'))\ncv = s.CustomCosyVoice(R + '/model')\ng = s.G2PWConverter(model_dir=R + '/g2/G2PWModel', model_source='bert-base-chinese')\nw = s.load_wav(job['ref'], 16000)\npt = s.get_bopomofo_rare(job['ref_text'], g)\n_h = cv.model.hift.inference\ndef hift(mel):\n    with torch.autocast('cpu', enabled=False):\n        return _h(mel=mel.float())\ncv.model.hift.inference = hift\n_f = cv.frontend.frontend_zero_shot\ndef front(*a):\n    with torch.autocast('cpu', enabled=False):\n        return _f(*a)\ncv.frontend.frontend_zero_shot = front\nfor out, txt in job['lines']:\n    torch.manual_seed(job.get('seed', 0))\n    x = s.get_bopomofo_rare(txt, g)\n    with torch.inference_mode(), torch.autocast('cpu', dtype=torch.bfloat16):\n        o = cv.inference_zero_shot_no_normalize(x, pt, w)['tts_speech'].float()\n    torchaudio.save(out, o, 22050)\n    print(os.path.basename(out), x, round(o.shape[1] / 22050, 2), '秒', flush=True)\n\n【步驟四：把關發音】\n1. 先列出破音字和容易念錯的字，在字後面用注音指定讀音，例如「除夕[:ㄒㄧˋ]」。字幕只顯示原字，不顯示注音。\n2. 檢查每句的長度，和字數相比明顯太長或太短的，換 seed 重做。\n3. 唸得含糊的句子，用 3 個不同的 seed 各做一版，讓我挑最清楚的。\n4. 你聽不到咬字，請明說，並請我每句都聽過才算完成。\n\n【步驟五：試聽與交付】\n1. 先只做前 3 句給我試聽，等我說可以，再做完全部。\n2. 做一個可離線開啟的試聽網頁，可以逐句播放，也能播放整段。\n3. 交付每句音檔、整段 MP3、試聽網頁，以及記錄每句起訖時間的字幕檔（SRT）。\n4. 我指出哪句有問題，就只重做那一句。\n5. 保留 ref.wav、逐字稿、speak.py 和安裝步驟，並告訴我下次如何直接重用。"
  }
];
