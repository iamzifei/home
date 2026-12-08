// Project catalogue. Star counts here are a fallback — index.html refreshes
// them from the GitHub API on load with a single request for the whole account.
//
// `zh-Hant` (2026-09-02): script conversion of `zh`, not a separate piece of
// writing. OpenCC s2twp for the characters and the Taiwan vocabulary, then a
// fixed correction table for the places its phrase table mis-fires on
// interface words — 发布 became 釋出 (that is releasing software, not
// publishing an article), 呼出 became 撥出 (dialling a phone), 局部 became
// 區域性, 类型 became 型別, and 直发 became 直髮, which is hair. The
// generator and the full list of corrections are in
// tools/hant.py. The pun 「在悉尼和稀泥」 is held out of the conversion
// because 雪梨 would kill it; the city everywhere else is 雪梨, to agree with
// the human-written zh-Hant in i18n.js.
//
// NOT read by a native Traditional reader. It is strictly better than what it
// replaced — Traditional readers were being served Simplified — but say so
// before treating it as reviewed.
const CATEGORIES = [
  {
    id: "apps",
    title: { zh: "macOS 应用", "zh-Hant": "macOS 應用", en: "macOS Apps" },
    note: {
      zh: "原生 Swift，Apple Silicon，零第三方依赖。", "zh-Hant": "原生 Swift，Apple Silicon，零第三方依賴。",
      en: "Native Swift, Apple Silicon, no third-party dependencies.",
    },
    featured: true,
    items: [
      {
        repo: "clipstack",
        site: "https://getclipstack.app",
        /* Homebrew cask in iamzifei/tap; product.html shows `brew install --cask <brew>`. */
        brew: "iamzifei/tap/clipstack",
        name: "ClipStack",
        stars: 4,
        shot: "assets/shot-clipstack.webp",
        /* There are .mp4 and .webm siblings of `shot`, and its .webp is
           frame 0 of them — see tools/app-motion.py. */
        motion: true,
        /* The homepage row gets ONE picture; the rest are the detail page. */
        shots: [
          { src: "assets/clip-panel.webp",
            cap: { zh: "⇧⌘V 呼出：左边是可搜索的历史，右边是完整预览。文本、图片、文件都留得住。", "zh-Hant": "⇧⌘V 呼出：左邊是可搜尋的歷史，右邊是完整預覽。文字、圖片、檔案都留得住。",
                   en: "Shift-Cmd-V brings it up: searchable history on the left, a full preview on the right. Text, images and files all persist." } },
          { src: "assets/clip-preview.webp",
            cap: { zh: "预览带类型、大小、时间和来源应用；文本原样显示，不做截断。", "zh-Hant": "預覽帶類型、大小、時間和來源應用；文字原樣顯示，不做截斷。",
                   en: "The preview carries type, size, time and source app, and shows text verbatim rather than truncated." } },
          { src: "assets/clip-keys.webp",
            cap: { zh: "⌘1–9 直接复制第 N 条，⌘K 转换，⌘M 多选合并，⌘O 浮窗，⌘P 置顶，⌘T 常驻。手不用离开键盘。", "zh-Hant": "⌘1–9 直接複製第 N 條，⌘K 轉換，⌘M 多選合併，⌘O 浮動視窗，⌘P 置頂，⌘T 常駐。手不用離開鍵盤。",
                   en: "Cmd-1 to 9 copies the Nth entry, Cmd-K transforms, Cmd-M marks for a merged copy, Cmd-O floats, Cmd-P pins, Cmd-T keeps it on top. Hands never leave the keyboard." } },
        ],
        tagline: {
          zh: "菜单栏剪贴板历史", "zh-Hant": "選單欄剪貼簿歷史",
          en: "Clipboard history in the menu bar",
        },
        desc: {
          zh: "⇧⌘V 呼出可搜索的历史面板，文本、图片、文件都留得住，按类型打标签，右侧带完整预览，回车即放回剪贴板。按住 ⇧⌘ 连按 V 还能像 ⌘Tab 一样翻历史，松手就粘贴。连续复制多段内容时，你需要的是全部，不只是最后一段。", "zh-Hant": "⇧⌘V 呼出可搜尋的歷史面板，文字、圖片、檔案都留得住，依類型加標籤，右側帶完整預覽，按 Enter 即放回剪貼簿。按住 ⇧⌘ 連按 V 還能像 ⌘Tab 一樣翻歷史，放開就貼上。連續複製多段內容時，你需要的是全部，不只是最後一段。",
          en: "⇧⌘V brings up a searchable panel of everything you have copied — text, images, files — tagged by type, with a full preview pane. Return puts it back on the clipboard; hold ⇧⌘ and tap V to cycle through history like ⌘Tab and paste on release. When several snippets get copied in a row, you need all of them, not just the last.",
        },
      },
      {
        /* iPhone app, not on GitHub: no `repo`, so the card links straight to
           `site` and the spec block shows no source row. `kind` overrides the
           category title ("macOS Apps") in this card's label and spec. */
        site: "https://jamesai.dev/starfold/",
        name: { zh: "星穹 Starfold", "zh-Hant": "星穹 Starfold", en: "Starfold" },
        kind: { zh: "iPhone 应用", "zh-Hant": "iPhone App", en: "iPhone App" },
        shot: "assets/shot-starfold.webp",
        /* Cut from the landing-page hero (Blender render of iPhone Duo with a
           real simulator capture on its screens), cropped to 16:10. */
        motion: true,
        tagline: {
          zh: "此刻真实的太阳系，为 iPhone Duo 而生", "zh-Hant": "此刻真實的太陽系，為 iPhone Duo 而生",
          en: "The solar system right now, made for iPhone Duo",
        },
        desc: {
          zh: "地球按真实时间自转，昼夜分界和你所在的城市都在上面；每颗行星都在它今天真正的位置，4K 贴图，手指一转就动。配乐在手机上实时生成。在 iPhone Duo 上，合上、半开像笔记本、像书一样立着、完全展开，各是一种画面。已在 App Store 上架。", "zh-Hant": "地球按真實時間自轉，晝夜分界和你所在的城市都在上面；每顆行星都在它今天真正的位置，4K 貼圖，手指一轉就動。配樂在手機上即時生成。在 iPhone Duo 上，闔上、半開像筆電、像書一樣立著、完全展開，各是一種畫面。已在 App Store 上架。",
          en: "Earth turns in real time with real day and night and your city on it; every planet sits where it truly is today, in 4K, and spins under your finger. The soundtrack is generated live on the phone. On iPhone Duo, closed, half open like a laptop, standing like a book and fully open each get their own view. Now on the App Store.",
        },
      },
      {
        /* iPhone app, not on GitHub: same convention as Starfold — no `repo`, the card links to
           `site`, and `kind` replaces the category title in this card's label and spec.
           Film: the real app on the "Purr Duo" simulator composited onto an HD iPhone Duo render
           (purr/Tools/duo3d/composite.py): a hand strokes the cat and it rolls over. */
        site: "https://jamesai.dev/purr/",
        name: { zh: "撸猫 Purr", "zh-Hant": "擼貓 Purr", en: "Purr" },
        kind: { zh: "iPhone 应用", "zh-Hant": "iPhone App", en: "iPhone App" },
        shot: "assets/shot-purr.webp",
        motion: true,
        tagline: {
          zh: "一只会回应你的真猫，随时摸", "zh-Hant": "一隻會回應你的真貓，隨時摸",
          en: "A real cat that purrs back",
        },
        desc: {
          zh: "手机里一只写实的猫：顺着毛摸它会眯眼、呼噜、拱你的手，挠下巴仰头、撸背弓腰，乱撸会咬你，陪得越久越亲。8 只赛级品种猫，各有脾气。为 iPhone Duo 而做：折成 L 形是双机位，横过来看全身。已在 App Store 上架。", "zh-Hant": "手機裡一隻寫實的貓：順著毛摸牠會瞇眼、呼嚕、拱你的手，撓下巴仰頭、擼背弓腰，亂擼會咬你，陪得越久越親。8 隻賽級品種貓，各有脾氣。為 iPhone Duo 而做：折成 L 形是雙機位，橫過來看全身。已在 App Store 上架。",
          en: "A photo-real cat in your phone: stroke it and it narrows its eyes, purrs and pushes into your hand; scratch its chin, stroke its back, rub against the fur and it bites. The longer you stay, the closer it gets. Eight show-quality breeds, each with its own temper. Made for iPhone Duo: two cameras when folded into an L, the whole cat when held sideways. Now on the App Store.",
        },
      },
      {
        /* iPhone app; its Mac server is open source at github.com/iamzifei/hanxin. Same card
           convention as Starfold (no `repo`, links to `site`). Film: the real app on an iPhone Duo
           (demo data): hold the tally to approve, then answer an agent with one tap. */
        site: "https://jamesai.dev/hanxin/",
        name: { zh: "韩信", "zh-Hant": "韓信", en: "Han Xin" },
        kind: { zh: "iPhone 应用", "zh-Hant": "iPhone App", en: "iPhone App" },
        shot: "assets/shot-hanxin.webp",
        motion: true,
        tagline: {
          zh: "在 iPhone 上指挥 Mac 上所有的 Claude Code", "zh-Hant": "在 iPhone 上指揮 Mac 上所有的 Claude Code",
          en: "Run every Claude Code session on your Mac from your iPhone",
        },
        desc: {
          zh: "你只跟韩信说话，它决定接着哪个对话干、还是新开一个，干完回来汇报。谁在干活、谁在等你一眼看清；git push、部署这类操作要按住虎符、过 Face ID 才放行；还能打电话听它汇报。Mac 端开源，TestFlight 免费公测。", "zh-Hant": "你只跟韓信說話，它決定接著哪個對話做、還是新開一個，做完回來回報。誰在做事、誰在等你一眼看清；git push、部署這類操作要按住虎符、過 Face ID 才放行；還能打電話聽它回報。Mac 端開源，TestFlight 免費公測。",
          en: "You talk only to Han Xin; it picks which conversation continues the work or starts a new one, and reports back. See who's working and who's waiting on you; git push and deploys wait until you hold the tally and pass Face ID; call it for a spoken report. The Mac server is open source; free beta on TestFlight.",
        },
      },
      {
        /* iPhone app, not on GitHub: same convention as Starfold. Own site at popupcards.app, mirrored at /popupcards/ (unfold-card/scripts/publish-to-home.py).
           Film: the real-device clip from popupcards.app (unfold-card/site/media/real-en-1280.mp4,
           a hand opens an iPhone Duo and the card pops up), portrait, centred on a blurred copy
           of itself to fill 16:10. */
        site: "https://jamesai.dev/popupcards/",
        name: { zh: "立体贺卡 PopUp Cards", "zh-Hant": "立體賀卡 PopUp Cards", en: "PopUp Cards" },
        kind: { zh: "iPhone 应用", "zh-Hant": "iPhone App", en: "iPhone App" },
        shot: "assets/shot-popupcards.webp",
        motion: true,
        tagline: {
          zh: "打开手机，圣诞贺卡就立起来", "zh-Hant": "打開手機，聖誕賀卡就立起來",
          en: "Open the phone and the Christmas card pops up",
        },
        desc: {
          zh: "像真的一样会立起来的 3D 圣诞贺卡：信封封着火漆，打开后激光镂空的纸雕一层层立起来，雪花飘落、八音盒响起。8 个场景、5 种配色，两下就做好。发个链接就能送，对方不用装 App，在浏览器里就能打开。在 iPhone Duo 上，合着时信封在外屏等你，翻开手机贺卡就跟着转轴展开。已在 App Store 上架。", "zh-Hant": "像真的一樣會立起來的 3D 聖誕賀卡：信封封著火漆，打開後雷射鏤空的紙雕一層層立起來，雪花飄落、八音盒響起。8 個場景、5 種配色，兩下就做好。發個連結就能送，對方不用裝 App，在瀏覽器裡就能打開。在 iPhone Duo 上，闔著時信封在外螢幕等你，翻開手機賀卡就跟著轉軸展開。已在 App Store 上架。",
          en: "A 3D Christmas card that stands up like the real thing: a wax-sealed envelope, then laser-cut paper scenes rising layer by layer as snow falls and a music box plays. Eight scenes, five colourways, made in two taps. Send it as a link and it opens in any browser, no app needed. On iPhone Duo the envelope waits on the cover screen and the card unfolds with the hinge as you open the phone. Now on the App Store.",
        },
      },
      {
        /* iPhone app, not on GitHub: same convention as Starfold. Own site at cadran.watch
           (built from dessau/site, deployed to Vercel orris/cadran), so the card links there.
           Film: the landing page's two studio renders — Apple's iPhone Duo 3D model in Blender with
           the real app composited onto its screens (dessau/Tools/duo3d) — the guilloché dial
           winding up on cobalt, then the folded phone cycling classic dials on red; cropped to 16:10. */
        site: "https://cadran.watch",
        name: { zh: "表盘 Cadran", "zh-Hant": "錶盤 Cadran", en: "Cadran" },
        kind: { zh: "iPhone 应用", "zh-Hant": "iPhone App", en: "iPhone App" },
        shot: "assets/shot-cadran.webp",
        motion: true,
        tagline: {
          zh: "三十七枚经典表盘，放在你的书桌上", "zh-Hant": "三十七枚經典錶盤，放在你的書桌上",
          en: "Thirty-seven classic watch dials for your desk",
        },
        desc: {
          zh: "一只拿来摆着看的时钟：包豪斯、瑞士、德式、日式和经典老表五大传统，37 枚原创表盘，不带任何品牌名。每一枚都按它对应的机芯走时，21600 振、28800 振、36000 高振频、无级滑动、独立跳秒各有各的节拍；月相按真实月龄转动，GMT 针跟着你设的第二座城市。工坊里可以用放大镜细看每一处工艺，读每款表盘对应的真实名表、九篇制表文化专栏，还有一台校表仪。为 iPhone Duo 而做：合上是台钟，像书一样立起来一边表盘一边日历，完全展开显示两地时间。已上架 App Store。", "zh-Hant": "一隻拿來擺著看的時鐘：包豪斯、瑞士、德式、日式和經典老錶五大傳統，37 枚原創錶盤，不帶任何品牌名。每一枚都按它對應的機芯走時，21600 振、28800 振、36000 高振頻、無級滑動、獨立跳秒各有各的節拍；月相按真實月齡轉動，GMT 針跟著你設的第二座城市。工坊裡可以用放大鏡細看每一處工藝，讀每款錶盤對應的真實名錶、九篇製表文化專欄，還有一臺校表儀。為 iPhone Duo 而做：闔上是檯鐘，像書一樣立起來一邊錶盤一邊日曆，完全展開顯示兩地時間。已上架 App Store。",
          en: "A clock made to be looked at: 37 original dials from five traditions — Bauhaus, Swiss, German, Japanese and the heritage classics — with no maker's name on any of them. Each runs the movement it was drawn for: 21,600, 28,800 and 36,000 vph, a seamless glide, deadbeat seconds. The moonphase follows the real lunar age and the GMT hand follows your second city. In the Atelier, a loupe walks you over every point of craft, alongside the real watches each design descends from, nine essays on watch culture and a timegrapher. Made for iPhone Duo: closed it is a desk clock, standing like a book it is a dial beside a calendar, fully open it shows two cities. Now on the App Store.",
        },
      },
      {
        /* iPhone app, not on GitHub: same convention as Starfold. Own site at visafolio.app
           (built from wanderpass/site, deployed to Vercel orris/visafolio), so the card links there.
           Film: real simulator takes in Apple's iPhone Duo bezels (wanderpass/scripts/frame-film.py) —
           the folded cover screen cycling covers, then the phone unfolded to the open booklet and a
           page turning across the spine; holder is fictional (AI portrait); 16:10 on ink. */
        site: "https://visafolio.app",
        name: { zh: "护照 Visafolio", "zh-Hant": "護照 Visafolio", en: "Visafolio" },
        kind: { zh: "iPhone 应用", "zh-Hant": "iPhone App", en: "iPhone App" },
        shot: "assets/shot-visafolio.webp",
        motion: true,
        tagline: {
          zh: "合上是护照封面，打开就是一本护照", "zh-Hant": "闔上是護照封面，打開就是一本護照",
          en: "Folded it is the cover; unfold it and the passport opens",
        },
        desc: {
          zh: "把 iPhone Duo 变成一本护照：合上时外屏是烫金皮革封面，打开就是内页——资料页、原创铜版雕刻的签证页、真实的卷页翻书，点一下盖一枚入境章，开紫外灯能看到隐藏的荧光印刷。198 本护照封面任选，去过的国家会在封底内页一格格烫金点亮。也是一本游民护照：到一个城市签到就盖一枚真实的章，帮你数各国停留天数、申根 90/180 和最晚离境日。纪念品，不是旅行证件。已上架 App Store。", "zh-Hant": "把 iPhone Duo 變成一本護照：闔上時外螢幕是燙金皮革封面，打開就是內頁——資料頁、原創銅版雕刻的簽證頁、真實的捲頁翻書，點一下蓋一枚入境章，開紫外燈能看到隱藏的螢光印刷。198 本護照封面任選，去過的國家會在封底內頁一格格燙金點亮。也是一本遊牧護照：到一個城市簽到就蓋一枚真實的章，幫你數各國停留天數、申根 90/180 和最晚離境日。紀念品，不是旅行證件。已上架 App Store。",
          en: "Turns iPhone Duo into a passport: folded, the cover screen is a foil-stamped leather cover; unfold it and the book opens — a data page, original intaglio-engraved visa pages, real page turns, a tap to press an entry stamp, and a UV lamp that brings out hidden fluorescent print. Covers for 198 passports; every country you visit lights up in gold on the inside back cover. It is also a nomad's passport: check in at each city for a real stamp, and it counts your days per country, your Schengen 90/180 and the last day you can stay. A keepsake, not a travel document. Now on the App Store.",
        },
      },
      {
        repo: "Candela",
        site: "https://getcandela.app",
        /* Homebrew cask in iamzifei/tap; product.html shows `brew install --cask <brew>`. */
        brew: "iamzifei/tap/candela",
        name: "Candela",
        stars: 1,
        shot: "assets/shot-candela.webp",
        /* There are .mp4 and .webm siblings of `shot`, and its .webp is
           frame 0 of them — see tools/app-motion.py. */
        motion: true,
        /* The homepage row gets ONE picture; the rest are the detail page. */
        shots: [
          { src: "assets/cand-panel.webp",
            cap: { zh: "一个面板列出所有接着的屏幕。外接屏走 DDC，和显示器自己的按键同一条通道。", "zh-Hant": "一個面板列出所有接著的螢幕。外接螢幕走 DDC，和顯示器自己的按鍵同一條通道。",
                   en: "Every attached display in one panel. External monitors go over DDC — the same channel their own buttons use." } },
          { src: "assets/cand-combined.webp",
            cap: { zh: "Combined 一根滑条调完整张桌子；旁边是深色模式与 Night Shift 的直接开关。", "zh-Hant": "Combined 一根滑桿調完整張桌子；旁邊是深色模式與 Night Shift 的直接開關。",
                   en: "One Combined slider for the whole desk, with Dark Mode and Night Shift as direct switches next to it." } },
          { src: "assets/cand-tools.webp",
            cap: { zh: "预设保存常用的亮度组合；Tools 里是 HiDPI 档位这类 macOS 对第三方屏藏起来的东西。", "zh-Hant": "預設儲存常用的亮度組合；Tools 裡是 HiDPI 檔位這類 macOS 對第三方螢幕藏起來的東西。",
                   en: "Presets keep the brightness combinations you use; Tools is where the HiDPI modes macOS hides from third-party displays live." } },
        ],
        tagline: {
          zh: "macOS 藏起来的显示器控制", "zh-Hant": "macOS 藏起來的顯示器控制",
          en: "Every display control macOS hides",
        },
        desc: {
          zh: "外接显示器的真实亮度（走 DDC，和显示器自己的按键同一条通道）、macOS 对第三方屏藏起来的清晰 HiDPI 档位、在每块屏幕上都好使的亮度键，以及一根滑条调完整张桌子。免费开源，没有 Pro 版。", "zh-Hant": "外接顯示器的真實亮度（走 DDC，和顯示器自己的按鍵同一條通道）、macOS 對第三方螢幕藏起來的清晰 HiDPI 檔位、在每塊螢幕上都好使的亮度鍵，以及一根滑桿調完整張桌子。免費開源，沒有 Pro 版。",
          en: "Real brightness on external monitors over DDC — the same channel the monitor's own buttons use — the sharp HiDPI modes macOS hides from third-party displays, brightness keys that work on every screen, and one slider for the whole desk. Free and open source, with no Pro tier.",
        },
      },
      {
        repo: "audioswitch",
        site: "https://audioswitch.dev",
        /* Homebrew cask in iamzifei/tap; product.html shows `brew install --cask <brew>`. */
        brew: "iamzifei/tap/audioswitch",
        name: "AudioSwitch",
        stars: 4,
        shot: "assets/shot-audioswitch.webp",
        /* There are .mp4 and .webm siblings of `shot`, and its .webp is
           frame 0 of them — see tools/app-motion.py. */
        motion: true,
        /* The homepage row gets ONE picture; the rest are the detail page. */
        shots: [
          { src: "assets/audio-panel.webp",
            cap: { zh: "输出、输入、开关，全在一个面板里。设备列表与系统设置完全一致。", "zh-Hant": "輸出、輸入、開關，全在一個面板裡。裝置列表與系統設定完全一致。",
                   en: "Output, input and switches in one panel. The device list matches System Settings exactly." } },
          { src: "assets/audio-input.webp",
            cap: { zh: "输入侧有实时电平表和音量滑块——开会前一眼看出麦克风到底在不在收音。", "zh-Hant": "輸入側有即時電平表和音量滑桿——開會前一眼看出麥克風到底在不在收音。",
                   en: "The input side carries a live level meter and a volume slider, so you can see whether the microphone is actually picking anything up." } },
          { src: "assets/audio-locks.webp",
            cap: { zh: "锁定输出/输入设备，防止会议软件擅自抢占；还有一个真正的麦克风硬开关。", "zh-Hant": "鎖定輸出/輸入裝置，防止會議軟體擅自搶佔；還有一個真正的麥克風硬開關。",
                   en: "Lock the output or input device against apps that grab them, plus a real hard switch for the microphone." } },
        ],
        tagline: {
          zh: "菜单栏音频设备切换", "zh-Hant": "選單欄音訊裝置切換",
          en: "Audio device switching from the menu bar",
        },
        desc: {
          zh: "所有输入输出设备在同一个面板里，带音量滑块、实时麦克风电平表、麦克风硬开关，以及防止会议软件抢占设备的锁定。列表与系统设置完全一致。", "zh-Hant": "所有輸入輸出裝置在同一個面板裡，帶音量滑桿、即時麥克風電平表、麥克風硬開關，以及防止會議軟體搶佔裝置的鎖定。列表與系統設定完全一致。",
          en: "Every input and output device in one panel, with volume sliders, a live microphone level meter, a hard mic-off switch, and device locking against apps that grab them. The list matches System Settings exactly.",
        },
      },
      {
        repo: "veil",
        site: "https://jamesai.dev/veil/",
        /* Homebrew cask in iamzifei/tap; product.html shows `brew install --cask <brew>`. */
        brew: "iamzifei/tap/veil",
        name: "Veil",
        stars: 0,
        shot: "assets/shot-veil.webp",
        /* Cut from the README demo video (real app, staged scene), not app-motion.py. */
        motion: true,
        shots: [
          { src: "assets/veil-panel.webp",
            cap: { zh: "点菜单栏图标，屏幕右侧出现液态玻璃设置面板：模式、模糊、色调、颗粒、应用分组都在这里。", "zh-Hant": "點選單列圖示，螢幕右側出現液態玻璃設定面板：模式、模糊、色調、顆粒、App 群組都在這裡。",
                   en: "Click the menu-bar icon and a Liquid Glass panel appears at the right edge: mode, blur, tint, grain and App Groups." } },
          { src: "assets/veil-deep.webp",
            cap: { zh: "深度模式：窗口后面的一切均匀模糊。", "zh-Hant": "深度模式：視窗後面的一切均勻模糊。",
                   en: "Deep mode: everything behind your window, evenly blurred." } },
          { src: "assets/veil-ambient.webp",
            cap: { zh: "氛围模式：屏幕上方保持清晰，越往中间越模糊。", "zh-Hant": "氛圍模式：螢幕上方保持清晰，越往中間越模糊。",
                   en: "Ambient mode: the top of the screen stays clear and the blur builds towards the middle." } },
          { src: "assets/veil-tint.webp",
            cap: { zh: "色调可以跟随系统、选九种预设或任意颜色，浓度可调。", "zh-Hant": "色調可以跟隨系統、選九種預設或任意顏色，濃度可調。",
                   en: "Tint the blur with your system accent, nine presets or any colour, at any strength." } },
          { src: "assets/veil-mono.webp",
            cap: { zh: "黑白：让窗口后面的一切褪去颜色。", "zh-Hant": "黑白：讓視窗後面的一切褪去顏色。",
                   en: "Monochrome: drain the colour from everything behind your window." } },
        ],
        tagline: {
          zh: "只让手上这个窗口清晰", "zh-Hant": "只讓手上這個視窗清晰",
          en: "Only the window you're using stays sharp",
        },
        desc: {
          zh: "正在用的窗口保持清晰，后面的一切柔和地模糊掉。深度 / 氛围两种模式，液态玻璃设置面板，模糊、色调、颗粒、黑白都能调；App 分组、多显示器、晃鼠标临时看一眼、自动隐藏菜单栏和 Dock，还有 veil:// 自动化地址。免费开源，官网可以直接在浏览器里试。", "zh-Hant": "正在用的視窗保持清晰，後面的一切柔和地模糊掉。深度 / 氛圍兩種模式，液態玻璃設定面板，模糊、色調、顆粒、黑白都能調；App 分組、多顯示器、晃滑鼠臨時看一眼、自動隱藏選單欄和 Dock，還有 veil:// 自動化地址。免費開源，官網可以直接在瀏覽器裡試。",
          en: "The window you're using stays sharp and everything behind it softly blurs. Deep and Ambient modes and a Liquid Glass settings panel; blur, tint, grain and monochrome are all adjustable. App Groups, multiple displays, shake-to-peek, auto-hiding menu bar and Dock, and a veil:// URL scheme. Free and open source, and you can try it in your browser on the website.",
        },
      },
      {
        repo: "tapper",
        site: "https://jamesai.dev/tapper/",
        /* Homebrew cask in iamzifei/tap; product.html shows `brew install --cask <brew>`. */
        brew: "iamzifei/tap/tapper",
        /* Chinese name 敲黑板 set by James 2026-11-18; the app itself is still called Tapper. */
        name: { zh: "敲黑板 Tapper", "zh-Hant": "敲黑板 Tapper", en: "Tapper" },
        stars: 0,
        shot: "assets/shot-tapper.webp",
        /* Cut from the README demo video (real app, staged scene), not app-motion.py. */
        motion: true,
        shots: [
          { src: "assets/tapper-paw.webp",
            cap: { zh: "三种手型：食指、猫爪、中指。", "zh-Hant": "三種手型：食指、貓爪、中指。",
                   en: "Three hands: a pointing finger, a cat paw and a cheeky middle finger." } },
          { src: "assets/tapper-middle.webp",
            cap: { zh: "长杆从右下方伸进来，末端渐隐，移动时像弹簧一样晃。", "zh-Hant": "長杆從右下方伸進來，末端漸隱，移動時像彈簧一樣晃。",
                   en: "The stick reaches in from the bottom-right, fades at its far end and swings on a spring as you move." } },
          { src: "assets/tapper-hit.webp",
            cap: { zh: "点击就戳一下，点得越快越夸张。", "zh-Hant": "點選就戳一下，點得越快越誇張。",
                   en: "Click to poke, and the faster you click, the bigger the hit." } },
        ],
        tagline: {
          zh: "把鼠标指针变成长杆上的手套", "zh-Hant": "把滑鼠指標變成長杆上的手套",
          en: "Your pointer, as a glove on a stick",
        },
        desc: {
          zh: "把系统箭头换成一只插在长杆上的卡通白手套，演示、共享屏幕、录教程时谁都看得见你在指哪儿。点击会戳一下并爆出漫画放射线；三种手型、五档力度；演示模式下点击只戳不点穿。免费开源，官网可以直接在浏览器里试。", "zh-Hant": "把系統箭頭換成一隻插在長杆上的卡通白手套，演示、共享螢幕、錄教程時誰都看得見你在指哪兒。點選會戳一下並爆出漫畫放射線；三種手型、五檔力度；演示模式下點選只戳不點穿。免費開源，官網可以直接在瀏覽器裡試。",
          en: "Swaps the system arrow for a cartoon white glove on a long stick, so in demos, screen shares and tutorials everyone can see where you're pointing. Clicks poke with comic impact lines; three hands, five moods; in presentation mode clicks poke without clicking through. Free and open source, and you can try it in your browser on the website.",
        },
      },
      {
        repo: "inkstone",
        site: "https://inkslab.app",
        /* Homebrew cask in iamzifei/tap; product.html shows `brew install --cask <brew>`. */
        brew: "iamzifei/tap/inkstone",
        name: "Inkstone",
        stars: 11,
        shot: "assets/shot-inkstone.webp",
        /* There are .mp4 and .webm siblings of `shot`, and its .webp is
           frame 0 of them — see tools/app-motion.py. */
        motion: true,
        /* The homepage row gets ONE picture; the rest are the detail page. */
        shots: [
          { src: "assets/ink-editor.webp",
            cap: { zh: "一篇笔记就是一个 .md 文件。中英混排按 W3C《中文排版需求》排，表格、行内链接、frontmatter 全是纯文本。", "zh-Hant": "一篇筆記就是一個 .md 檔案。中英混排按 W3C《中文排版需求》排，表格、行內連結、frontmatter 全是純文字。",
                   en: "One note is one .md file. Mixed CJK-Latin text is set the way the W3C layout requirements ask for; the table, the links and the frontmatter are all just text." } },
          { src: "assets/ink-graph.webp",
            cap: { zh: "关系图谱是确定性的：节点是文件，边是双链。同一批文件，永远算出同一张图。", "zh-Hant": "關係圖譜是確定性的：節點是檔案，邊是雙鏈。同一批檔案，永遠算出同一張圖。",
                   en: "The graph is deterministic: nodes are files, edges are wikilinks. The same folder always produces the same graph." } },
          { src: "assets/ink-daily.webp",
            cap: { zh: "日记、待办、双链在同一个文件里。右栏实时给出大纲、反向链接和局部图谱。", "zh-Hant": "日記、待辦、雙鏈在同一個檔案裡。右欄即時給出大綱、反向連結和局部圖譜。",
                   en: "Daily note, tasks and links in one file, with the outline, backlinks and local graph kept live beside it." } },
          { src: "assets/ink-inspector.webp",
            cap: { zh: "右栏：属性、标签、大纲、反向链接、出链、局部图谱——不用离开正文。", "zh-Hant": "右欄：屬性、標籤、大綱、反向連結、出鏈、局部圖譜——不用離開正文。",
                   en: "The inspector: properties, tags, outline, backlinks, outgoing links and a local graph, without leaving the text." } },
        ],
        tagline: {
          zh: "笔记就是你自己的文件", "zh-Hant": "筆記就是你自己的檔案",
          en: "Notes that stay your own files",
        },
        desc: {
          zh: "纯 Markdown，存在你自己选的文件夹里，没有数据库也没有导入。双链、反向链接、关系图谱、白板、日记，中英文混排按标准排版。可走 iCloud 或 GitHub 同步。macOS 与 iOS，原生 SwiftUI。", "zh-Hant": "純 Markdown，存在你自己選的資料夾裡，沒有資料庫也沒有匯入。雙鏈、反向連結、關係圖譜、白板、日記，中英文混排按標準排版。可走 iCloud 或 GitHub 同步。macOS 與 iOS，原生 SwiftUI。",
          en: "Plain Markdown in a folder you choose, with no database and no import step. Wikilinks, backlinks, a deterministic graph, a JSON Canvas board, daily notes, and mixed CJK-Latin typography set the way the standard asks for. Syncs through iCloud or a GitHub repository. macOS and iOS, native SwiftUI.",
        },
      },
    ],
  },
  {
    id: "systems",
    title: { zh: "系统与工作流", "zh-Hant": "系統與工作流", en: "Systems & Workflows" },
    note: {
      zh: "不是单个动作，而是能自己跑下去的一整套。", "zh-Hant": "不是單個動作，而是能自己跑下去的一整套。",
      en: "Not single actions — whole loops that keep running.",
    },
    items: [
      {
        repo: "show-me-the-money",
        name: { zh: "Show Me The Money · 来财", "zh-Hant": "Show Me The Money · 來財", en: "Show Me The Money · 来财" },
        stars: 1151,
        tagline: { zh: "从想法到收入的自动化商业套件", "zh-Hant": "從想法到收入的自動化商業套件", en: "Idea to revenue, on autopilot" },
        desc: {
          zh: "一套 Claude Code 技能，从选品、定价、落地页、投放到客服和复盘，把一门小生意端到端跑起来。", "zh-Hant": "一套 Claude Code 技能，從選品、定價、落地頁、投放到客服和復盤，把一門小生意端到端跑起來。",
          en: "A Claude Code skill suite that builds and runs a small business end to end — idea discovery, pricing, landing pages, ads, support, retrospectives.",
        },
      },
      {
        repo: "bookmark-is-learned",
        name: { zh: "收藏到就是学到", "zh-Hant": "收藏到就是學到", en: "收藏到就是学到" },
        stars: 366,
        tagline: { zh: "解决光收藏不看", "zh-Hant": "解決光收藏不看", en: "Fixes the read-it-later graveyard" },
        desc: {
          zh: "收藏的当下就把它学了或者扔了。不给「以后再看」留位置——因为以后不会来。", "zh-Hant": "收藏的當下就把它學了或者扔了。不給「以後再看」留位置——因為以後不會來。",
          en: "Learn it or drop it at the moment you save it. There is no later queue, because later never comes.",
        },
      },
      {
        repo: "aikey",
        name: { zh: "AI KEY · AI 钥匙", "zh-Hant": "AI KEY · AI 鑰匙", en: "AI KEY" },
        stars: 4,
        cta: {
          label: { zh: "装上它 · 六种装法", "zh-Hant": "裝上它 · 六種裝法", en: "Install it · six ways in" },
          href: "https://github.com/iamzifei/aikey#怎么装完全没接触过-ai-也能跟着做",
          cmd: "npx skills add iamzifei/aikey",
          note: { zh: "装完在对话里输入 /key，说一句你卡在哪，它替你挑技能。手机上用豆包的，仓库里有一段 30 秒的安装演示。", "zh-Hant": "裝完在對話裡輸入 /key，說一句你卡在哪，它替你挑技能。手機上用豆包的，儲存庫裡有一段 30 秒的安裝演示。",
                  en: "Once it is in, type /key in the chat and say where you are stuck; it picks the skill for you. If your AI lives on a phone (豆包), the repository has a 30-second install clip." },
        },
        shot: "assets/key-hero.webp",
        /* A real session, time-lapsed: .webm/.mp4 siblings of `shot`,
           and the .webp is frame 0 of them — see tools/term-motion.py. */
        motion: true,
        heroCap: { zh: "一次真实的 /key 会话，等待时间已抽掉。原始时长 2 分 32 秒。", "zh-Hant": "一次真實的 /key 會話，等待時間已抽掉。原始時長 2 分 32 秒。",
                   en: "One real /key session, with the waiting taken out. It took 2 min 32 s." },
        shots: [
          { src: "assets/key-route.webp",
            cap: { zh: "它挑了哪个技能，以及为什么不是另外两个——归因判完，才知道该去改选题还是改开头。", "zh-Hant": "它挑了哪個技能，以及為什麼不是另外兩個——歸因判完，才知道該去改選題還是改開頭。",
                   en: "It names the skill it picked and why it is not the other two — you only know whether the topic or the opening is the problem after the attribution is done." } },
          { src: "assets/key-books.webp",
            cap: { zh: "归因之前先把口径问死：这两成掉在哪条线，掉的是人数还是单价。口径没定死，它不开始拆，也不给建议。", "zh-Hant": "歸因之前先把口徑問死：這兩成掉在哪條線，掉的是人數還是單價。口徑沒定死，它不開始拆，也不給建議。",
                   en: "Before attributing anything it pins the definitions down: which line lost the money, and whether it lost buyers or price. Until those are settled it will not split the number, and it will not advise." } },
          { src: "assets/key-phone.webp",
            cap: { zh: "手机上的豆包也装得上。装完它自己会说：输入 /key，再说一句你卡在哪。", "zh-Hant": "手機上的豆包也裝得上。裝完它自己會說：輸入 /key，再說一句你卡在哪。",
                   en: "It installs into a phone assistant as well. When it is done it tells you what to type: /key, then one sentence about where you are stuck." } },
        ],
        tagline: { zh: "25 个技能，一条命令", "zh-Hant": "25 個技能，一條命令", en: "25 skills, one command" },
        desc: {
          zh: "内容操盘手做号，生意操盘手看账，共用一个入口。用人话说你卡在哪，它挑对的那套来处理。只需要记一条命令：/key。", "zh-Hant": "內容操盤手做號，生意操盤手看帳，共用一個入口。用人話說你卡在哪，它挑對的那套來處理。只需要記一條命令：/key。",
          en: "One suite runs the content account, the other reads the books, both behind one door. Say where you are stuck in plain language and it picks the right one. You only remember /key.",
        },
      },
    ],
  },
  {
    id: "publishing",
    title: { zh: "内容发布技能", "zh-Hant": "內容發佈技能", en: "Publishing Skills" },
    note: {
      zh: "写完就能发出去，不用在几个后台之间来回搬运。", "zh-Hant": "寫完就能發出去，不用在幾個後台之間來回搬運。",
      en: "Publish straight from where you wrote it, instead of shuttling between dashboards.",
    },
    items: [
      {
        repo: "wechat-article-publisher-skill",
        name: { zh: "公众号发布", "zh-Hant": "公眾號發佈", en: "WeChat Publisher" },
        stars: 159,
        tagline: { zh: "Markdown 直发微信公众号草稿", "zh-Hant": "Markdown 直發微信公眾號草稿", en: "Markdown straight to a WeChat draft" },
        desc: {
          zh: "把 Markdown 或 HTML 文章通过官方 API 发到公众号草稿箱，图片自动上传。", "zh-Hant": "把 Markdown 或 HTML 文章透過官方 API 發到公眾號草稿箱，圖片自動上傳。",
          en: "Pushes Markdown or HTML to the WeChat Official Account draft box via the official API, uploading images along the way.",
        },
      },
      {
        repo: "wechat-article-formatter-skill",
        name: { zh: "公众号排版", "zh-Hant": "公眾號排版", en: "WeChat Formatter" },
        stars: 79,
        tagline: { zh: "微信公众号文章排版", "zh-Hant": "微信公眾號文章排版", en: "Typesetting for WeChat articles" },
        desc: {
          zh: "把 Markdown 渲染成公众号能用的样式，支持自定义主题。", "zh-Hant": "把 Markdown 渲染成公眾號能用的樣式，支援自訂主題。",
          en: "Renders Markdown into styling WeChat accepts, with custom themes.",
        },
      },
      {
        repo: "linkedin-article-publisher-skill",
        name: { zh: "LinkedIn 发布", "zh-Hant": "LinkedIn 發佈", en: "LinkedIn Publisher" },
        stars: 24,
        tagline: { zh: "发布 LinkedIn 长文", "zh-Hant": "發佈 LinkedIn 長文", en: "Publish LinkedIn articles" },
        desc: {
          zh: "把 Markdown 文章发成 LinkedIn Article，保留格式。", "zh-Hant": "把 Markdown 文章發成 LinkedIn Article，保留格式。",
          en: "Turns a Markdown article into a formatted LinkedIn Article.",
        },
      },
      {
        repo: "red-publisher-skill",
        name: { zh: "小红书发布", "zh-Hant": "小紅書發佈", en: "Xiaohongshu Publisher" },
        stars: 12,
        tagline: { zh: "发布到小红书", "zh-Hant": "發佈到小紅書", en: "Publish to Xiaohongshu" },
        desc: {
          zh: "把内容发到小红书，图文一起处理。", "zh-Hant": "把內容發到小紅書，圖文一起處理。",
          en: "Posts content to Xiaohongshu, images included.",
        },
      },
      {
        repo: "xiaohongshu-images-skill",
        name: { zh: "小红书配图", "zh-Hant": "小紅書配圖", en: "Xiaohongshu Images" },
        stars: 8,
        tagline: { zh: "按内容生成 3:4 图片", "zh-Hant": "按內容生成 3:4 圖片", en: "3:4 images generated from your content" },
        desc: {
          zh: "把内容拆成一组 3:4 的小红书图片，排版直接可用。", "zh-Hant": "把內容拆成一組 3:4 的小紅書圖片，排版直接可用。",
          en: "Breaks content into a set of ready-to-post 3:4 Xiaohongshu images.",
        },
      },
    ],
  },
  {
    id: "productivity",
    title: { zh: "设计与效率技能", "zh-Hant": "設計與效率技能", en: "Design & Productivity Skills" },
    note: {
      zh: "让 Claude 去做事，而不是谈论怎么做事。", "zh-Hant": "讓 Claude 去做事，而不是談論怎麼做事。",
      en: "Make Claude do the work rather than talk about it.",
    },
    items: [
      {
        repo: "bili-music-skill",
        name: { zh: "B 站音乐", "zh-Hant": "B 站音樂", en: "Bili Music" },
        stars: 1,
        tagline: {
          zh: "B 站收藏夹变成车载歌单", "zh-Hant": "B 站收藏夾變成車載歌單",
          en: "A Bilibili favorites folder, as a car playlist",
        },
        desc: {
          zh: "把收藏夹里的视频批量转成音频，从「【SUNO V5】跳楼机-黑人福音跳楼版」这类宣传语式的标题里解析出歌手和歌名，打好标签配好封面，再送进 Apple Music、网易云或 QQ 音乐。增量同步，重复跑不会重复导入。", "zh-Hant": "把收藏夾裡的影片批次轉成音訊，從「【SUNO V5】跳樓機-黑人福音跳樓版」這類宣傳語式的標題裡解析出歌手和歌名，打好標籤配好封面，再送進 Apple Music、網易雲或 QQ 音樂。增量同步，重複跑不會重複匯入。",
          en: "Turns the videos in a favorites folder into tagged audio, pulling the artist and track name out of titles that were written as advertising, then hands them to Apple Music, NetEase or QQ Music. Incremental — re-running never imports anything twice.",
        },
      },
      {
        repo: "james-design",
        name: "james-design",
        stars: 40,
        tagline: { zh: "高保真 UI 设计技能", "zh-Hant": "高保真 UI 設計技能", en: "Hi-fi UI design skill" },
        desc: {
          zh: "让 Claude Code 产出高保真 HTML 设计稿、原型、幻灯片和动效，而不是灰底线框。", "zh-Hant": "讓 Claude Code 產出高保真 HTML 設計稿、原型、幻燈片和動效，而不是灰底線框。",
          en: "Gets Claude Code to produce hi-fi HTML designs, prototypes, slide decks and animations — not grey wireframes.",
        },
      },
      {
        repo: "gtd-coach-plugin",
        name: "GTD Coach",
        stars: 39,
        tagline: { zh: "把待办拆成能动手的计划", "zh-Hant": "把待辦拆成能動手的計劃", en: "Turns a todo list into a plan you can act on" },
        desc: {
          zh: "按你的目标把每天的待办拆成带细节的行动计划，而不是又一份清单。", "zh-Hant": "按你的目標把每天的待辦拆成帶細節的行動計劃，而不是又一份清單。",
          en: "Breaks each day's todos into a detailed action plan against your goals, instead of another list.",
        },
      },
      {
        repo: "image-upload-skill",
        name: { zh: "图床上传", "zh-Hant": "圖床上傳", en: "Image Upload" },
        stars: 6,
        tagline: { zh: "图片上传即得链接", "zh-Hant": "圖片上傳即得連結", en: "Upload an image, get a link" },
        desc: {
          zh: "把图片传到免费图床，直接返回 URL 和 Markdown。", "zh-Hant": "把圖片傳到免費圖床，直接返回 URL 和 Markdown。",
          en: "Uploads to a free host and hands back the URL and Markdown.",
        },
      },
    ],
  },
];

/* Everything in the catalogue that is not a repo.
 *
 * These three lists were on jamesai.dev from the start and were the biggest
 * thing missing when the site was rebuilt: two products that are not code,
 * where to find the four apps, and where to find James. They live here rather
 * than in the page because they change on the same clock as CATEGORIES — when
 * a product changes — and because a link list hard-coded into markup is a link
 * list nobody updates.
 *
 * `note` is the department's own line, in James's voice. It is printed above
 * the rows; a department with nothing to say does not get one.
 */
const WRITING = {
  title: { zh: "《搞到钱再说》与其他", "zh-Hant": "《搞到錢再說》與其他", en: "Money First, and other things" },
  kicker: { zh: "写作与产品", "zh-Hant": "寫作與產品", en: "Writing & products" },
  note: {
    zh: "两年前写的一本 PDF，讲的是先把钱赚到手再谈别的；还有一套把内容生产自动化的工作流。", "zh-Hant": "兩年前寫的一本 PDF，講的是先把錢賺到手再談別的；還有一套把內容生產自動化的工作流。",
    en: "A PDF written two years ago about getting paid before anything else, and a workflow that automates content production.",
  },
  items: [
    { name: { zh: "《搞到钱再说》· 百万副业日记", "zh-Hant": "《搞到錢再說》· 百萬副業日記", en: "Money First · A million-dollar side-hustle diary" },
      where: { zh: "PDF · 购买", "zh-Hant": "PDF · 購買", en: "PDF · buy" },
      url: "https://bit.ly/4q46f5G" },
    { name: { zh: "AI 内容写作自动化工作流", "zh-Hant": "AI 內容寫作自動化工作流", en: "AI content workflow" },
      where: { zh: "工作流 · 购买", "zh-Hant": "工作流 · 購買", en: "Workflow · buy" },
      url: "https://bit.ly/4bMfbZp" },
    /* The 19 Sep class, kept as a record once it had run. It held the
       front page's opener until then; the page it pointed at stays up. */
    { name: { zh: "线下课归档 · 不知道做什么，做了又没人买", "zh-Hant": "線下課歸檔 · 不知道做什麼，做了又沒人買", en: "Class archive · Not sure what to build — and what you built, nobody buys" },
      where: { zh: "2026-9-19 · 已结束", "zh-Hant": "2026-9-19 · 已結束", en: "19 Sep 2026 · past" },
      url: "19sep/" },
  ],
};

const ELSEWHERE = {
  title: { zh: "找到我", "zh-Hant": "找到我", en: "Find me" },
  kicker: { zh: "别处", "zh-Hant": "別處", en: "Elsewhere" },
  note: {
    zh: "人在悉尼的话，每周四上午有个免费的 AI 局；线上日常在 X 和小红书，深一点的话在 Telegram 群里（也放了微信）。", "zh-Hant": "人在雪梨的話，每週四上午有個免費的 AI 聚會；線上日常在 X 和小紅書，深一點的話在 Telegram 群裡（也放了微信）。",
    en: "If you are in Sydney there is a free AI meetup on Thursday mornings; day to day I am on X and RED, and deeper conversation happens in the Telegram group (WeChat is in there too).",
  },
  items: [
    /* Booking page, moved here from withjames.app (which now redirects to it). */
    { name: { zh: "约 30 分钟 · 一起做事，先聊聊", "zh-Hant": "約 30 分鐘 · 一起做事，先聊聊", en: "Book 30 minutes · talk before we build" },
      where: { zh: "线上 · 周二、周三下午 · 悉尼时间", "zh-Hant": "線上 · 週二、週三下午 · 雪梨時間", en: "Online · Tue & Wed afternoons · Sydney time" },
      url: "meet/" },
    { name: { zh: "Vibe Thursday · 悉尼每周四上午的 AI 局", "zh-Hant": "Vibe Thursday · 雪梨每週四上午的 AI 聚會", en: "Vibe Thursday · Sydney, Thursday mornings" },
      where: { zh: "线下 · 免费 · vibethursday.com", "zh-Hant": "線下 · 免費 · vibethursday.com", en: "In person · free · vibethursday.com" },
      url: "https://vibethursday.com" },
    { name: { zh: "James FYI · 关于我（含微信）", "zh-Hant": "James FYI · 關於我（含微信）", en: "James FYI · about me (WeChat inside)" },
      where: { zh: "Telegram", "zh-Hant": "Telegram", en: "Telegram" },
      url: "https://t.me/+BA7dxgMiP6Q0OWI9" },
    { name: { zh: "在悉尼和稀泥", "zh-Hant": "在悉尼和稀泥", en: "在悉尼和稀泥" },
      where: { zh: "X · @JamesAI", "zh-Hant": "X · @JamesAI", en: "X · @JamesAI" },
      url: "https://x.com/JamesAI" },
    { name: { zh: "在悉尼和稀泥", "zh-Hant": "在悉尼和稀泥", en: "在悉尼和稀泥" },
      where: { zh: "小红书 / RED", "zh-Hant": "小紅書 / RED", en: "RED / Xiaohongshu" },
      url: "https://www.xiaohongshu.com/user/profile/5af26425e8ac2b0a9bc030d2" },
    { name: { zh: "开源仓库", "zh-Hant": "開源儲存庫", en: "Open source" },
      where: { zh: "GitHub · @iamzifei", "zh-Hant": "GitHub · @iamzifei", en: "GitHub · @iamzifei" },
      url: "https://github.com/iamzifei" },
    { name: { zh: "请我喝杯咖啡", "zh-Hant": "請我喝杯咖啡", en: "Buy me a coffee" },
      where: { zh: "Ko-fi", "zh-Hant": "Ko-fi", en: "Ko-fi" },
      url: "https://ko-fi.com/james_ai/tip" },
  ],
};

const SITES = {
  title: { zh: "六个 Mac 应用", "zh-Hant": "六個 Mac 應用", en: "Six Mac apps" },
  kicker: { zh: "应用站点", "zh-Hant": "應用站點", en: "App sites" },
  note: { zh: "都免费、源码公开、Apple 芯片原生。", "zh-Hant": "都免費、原始碼公開、Apple 晶片原生。",
          en: "All free, source public, native on Apple silicon." },
  items: [
    { name: { zh: "AudioSwitch", "zh-Hant": "AudioSwitch", en: "AudioSwitch" },
      where: { zh: "音频设备切换 · audioswitch.dev", "zh-Hant": "音訊裝置切換 · audioswitch.dev", en: "Audio device switching · audioswitch.dev" },
      url: "https://audioswitch.dev" },
    { name: { zh: "Candela", "zh-Hant": "Candela", en: "Candela" },
      where: { zh: "显示器控制 · getcandela.app", "zh-Hant": "顯示器控制 · getcandela.app", en: "Display control · getcandela.app" },
      url: "https://getcandela.app" },
    { name: { zh: "ClipStack", "zh-Hant": "ClipStack", en: "ClipStack" },
      where: { zh: "剪贴板历史 · getclipstack.app", "zh-Hant": "剪貼簿歷史 · getclipstack.app", en: "Clipboard history · getclipstack.app" },
      url: "https://getclipstack.app" },
    { name: { zh: "Inkstone", "zh-Hant": "Inkstone", en: "Inkstone" },
      where: { zh: "Markdown 笔记 · inkslab.app", "zh-Hant": "Markdown 筆記 · inkslab.app", en: "Markdown notes · inkslab.app" },
      url: "https://inkslab.app" },
    { name: { zh: "敲黑板 Tapper", "zh-Hant": "敲黑板 Tapper", en: "Tapper" },
      where: { zh: "手套指针 · jamesai.dev/tapper", "zh-Hant": "手套指標 · jamesai.dev/tapper", en: "Glove pointer · jamesai.dev/tapper" },
      url: "https://jamesai.dev/tapper/" },
    { name: { zh: "Veil", "zh-Hant": "Veil", en: "Veil" },
      where: { zh: "专注模糊 · jamesai.dev/veil", "zh-Hant": "專注模糊 · jamesai.dev/veil", en: "Focus blur · jamesai.dev/veil" },
      url: "https://jamesai.dev/veil/" },
  ],
};

const COLOPHON = {
  zh: "用 Claude Code 构建 · MIT / CC BY-NC", "zh-Hant": "用 Claude Code 構建 · MIT / CC BY-NC",
  en: "Built with Claude Code · MIT / CC BY-NC",
};

const LINKS = {
  github: "https://github.com/iamzifei",
  x: "https://x.com/JamesAI",
  linktree: "https://linktr.ee/jamesgong",
  kofi: "https://ko-fi.com/H2T024VDBG",
};
