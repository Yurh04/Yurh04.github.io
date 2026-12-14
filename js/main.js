const TRANSLATIONS = {
  en: {
    "favorites.tag.tennis": "Tennis",
    "favorites.tennis.title": "Carlos Alcaraz and the drop shot",
    "favorites.tennis.body":
      "I love watching Carlos Alcaraz change the pace of a rally. A deep drive pushes his opponent behind the baseline, then a soft touch brings them all the way back to the net. When I play, I’m working on clearing the net with enough margin while keeping the ball inside the lines.",
    "thoughts.item4.title": "A detection is only one frame",
    "thoughts.item4.body":
      "My driver monitoring project runs YOLOv8n on uploaded videos and live camera feeds. A phone detected in ten consecutive frames might be a single action. When I look at the report, I want to know how long the action lasted and whether the detector lost it halfway through.",
    "common.lang.aria": "Switch language",
    "common.nav.home": "Home",
    "common.nav.about": "About",
    "common.nav.favorites": "Favorites",
    "common.nav.thoughts": "Thoughts",
    "common.nav.football": "Football",
    "common.nav.travel": "Travel",
    "common.footer.back": "Back to",
    "common.footer.home": "Home",
    "common.footer.tech": "Built with HTML + CSS + Vanilla JS · Glassmorphism UI",
    "title.home": "Jack Yu | Portfolio",
    "title.about": "About | Jack Yu",
    "title.favorites": "Favorites | Jack Yu",
    "title.thoughts": "Thoughts | Jack Yu",
    "title.football": "Football | Jack Yu",
    "title.travel": "Travel | Jack Yu",
    "travel.city.beijing": "Beijing",
    "travel.viewer.close": "Close",
    "travel.legend": "Beijing → Destinations",
    "football.loading.standings": "Loading standings...",
    "football.loading.latest": "Loading latest match...",
    "football.loading.history": "Loading match history...",
    "football.loading.unavailableStandings": "Unable to load standings.",
    "football.loading.unavailableCenter": "Unable to load match center now.",
    "football.loading.unavailableHistory": "Unable to load match history now.",
    "football.loading.noRecent": "No recent finished matches found.",
    "football.label.dataSource": "Data source:",
    "football.label.nextMatch": "Next Match",
    "football.label.latestResult": "Latest Result",
    "football.label.venueTbd": "Venue TBD",
    "football.label.competition": "Competition",
    "football.label.unknownDate": "Unknown date",
    "football.standings.team": "Team",
    "football.standings.played": "P",
    "football.standings.win": "W",
    "football.standings.draw": "D",
    "football.standings.loss": "L",
    "football.standings.goalDiff": "GD",
    "football.standings.points": "Pts",
    "common.menu": "Menu",
    "travel.reset": "All trips",
    "index.location": "Beijing, China",
    "index.role": "Software Engineering @ Beihang University",
    "index.bio":
      "Independent developer interested in AI and autonomous driving. Away from development, I play football and tennis, and ski in winter.",
    "index.about": "About me",
    "index.explore": "Explore",
    "index.devlog": "Building AI products and Mac apps.",
    "index.football": "Real Madrid, match days and midfield play.",
    "index.travel": "An interactive map of my trips from Beijing.",
    "about.logo": "Jack Yu / About",
    "about.hero.title": "About Me",
    "about.hero.subtitle": "Independent developer · Software Engineering at Beihang",
    "about.hero.body":
      "I’m Jack Yu. I build Mac apps to solve everyday problems and work with teammates on an AI football platform. Away from my desk, you’ll find me on a football pitch, a tennis court or a ski slope.",
    "about.chip.python": "Python",
    "about.chip.cpp": "C++",
    "about.chip.ai": "AI / ML",
    "about.chip.cm": "CM · Playmaker",
    "about.chip.madrid": "Real Madrid",
    "about.chip.press": "High Press Mindset",
    "about.panel.hala": "Hala Madrid",
    "about.panel.title": "Midfield Profile",
    "about.panel.body":
      "Preferred role: central midfielder. I focus on progressive passing, tempo control, and covering transition lanes.",
    "about.focus.title": "Focus Areas",
    "about.focus.body":
      "Working on perception pipelines, high-quality datasets, and efficient model training. I'm especially interested in bridging research ideas into production-grade autonomy systems.",
    "about.dna.title": "Football DNA",
    "about.dna.club.title": "Club Identity",
    "about.dna.club.body": "Real Madrid supporter, inspired by elite standards and composure under pressure.",
    "about.dna.pitch.title": "On-Pitch Style",
    "about.dna.pitch.body":
      "Central midfield role with quick scanning, line-breaking passes, and compact positioning.",
    "about.dna.engineering.title": "Engineering Parallel",
    "about.dna.engineering.body":
      "Build systems like match control: clear structure, fast transitions, and resilient execution.",
    "thoughts.logo": "Jack Yu / Thoughts",
    "thoughts.hero.title": "Thoughts",
    "thoughts.hero.subtitle":
      "Notes from building an AI football platform, Mac apps and a computer vision project.",
    "thoughts.item1.title": "What should a football assistant remember?",
    "thoughts.item1.body":
      "If I ask “When do we play next?”, a Madrid fan knows who “we” means. Working on Veymos with my teammates taught me to separate a lasting preference from a passing question. I support Real Madrid, but asking about Barcelona once shouldn’t change that. And kick-off times need a fresh fixture lookup every time.",
    "thoughts.item2.title": "Why should a click wait for a second click?",
    "thoughts.item2.body":
      "In my Mac clipboard app, clicking a history item could take over 350 ms to register. The gesture recognizer was waiting for a possible double-click. I let the first click act immediately and check the system double-click interval on the second. Preview still works, and copying feels instant.",
    "thoughts.item3.title": "What would it cost to get those gigabytes back?",
    "thoughts.item3.body":
      "An AI app’s storage can include conversations, logs, plugins and caches. A single total tells me almost nothing about what I can remove. In SpacePilot I split them out, show the exact paths and check each file again before moving it to the Trash.",
    "favorites.logo": "Jack Yu / Favorites",
    "favorites.hero.kicker": "Personal Moodboard",
    "favorites.hero.title": "My Favorites",
    "favorites.hero.subtitle":
      "Football, tennis, skiing and late-night games. My favorites are Cristiano Ronaldo and Carlos Alcaraz.",
    "favorites.stats.passions": "Main Passions",
    "favorites.stats.years": "Years of Football",
    "favorites.stats.rank": "Peak Rank",
    "favorites.stats.reset": "Winter Reset",
    "favorites.stage.pill": "What Defines My Off-Time",
    "favorites.stage.title": "From the pitch to the court",
    "favorites.stage.body":
      "I can replay a Ronaldo run or an Alcaraz drop shot over and over. When I watch my own tennis clips, I follow the ball all the way to the bounce.",
    "favorites.tag.football": "Football Culture",
    "favorites.tag.ski": "Ski Trips",
    "favorites.tag.ronaldo": "CR7 Aura",
    "favorites.tag.gaming": "Gaming Nights",
    "favorites.mosaic.ronaldo": "Iconic tunnel-vision focus.",
    "favorites.mosaic.ski": "Cold air, clean lines, zero noise.",
    "favorites.mosaic.football": "Live football atmosphere always hits different.",
    "favorites.mosaic.gaming": "Competitive games, but make them personal.",
    "favorites.ski.kicker": "01 / Skiing",
    "favorites.ski.title": "When I want to clear my head, I go for speed on snow.",
    "favorites.ski.body":
      "Skiing is the cleanest reset I know. No crowd, no noise, just rhythm, balance, and the feeling of cutting through fresh white tracks. It is the kind of hobby that turns focus into calm.",
    "favorites.ski.note1.title": "Why it stays",
    "favorites.ski.note1.body": "Fast, quiet, technical, and visually addictive.",
    "favorites.ski.note2.title": "Best part",
    "favorites.ski.note2.body": "The moment after the turn when everything feels weightless.",
    "favorites.ronaldo.kicker": "02 / Cristiano Ronaldo",
    "favorites.ronaldo.title": "The aura is part discipline, part theatre, and all conviction.",
    "favorites.ronaldo.body":
      "Ronaldo has always been more than numbers. It is the posture, the silhouette before kickoff, the obsession with detail, and the way every entrance feels cinematic. He makes ambition look stylish.",
    "favorites.ronaldo.tag1": "Relentless",
    "favorites.ronaldo.tag2": "Sharp",
    "favorites.ronaldo.tag3": "Elite mentality",
    "favorites.ronaldo.tag4": "Main-character energy",
    "favorites.football.kicker": "03 / Football Culture",
    "favorites.football.title": "From club badges to stadium noise, football still runs through everything.",
    "favorites.football.body":
      "The clubs I keep close say a lot about what I admire: legacy, style, intensity, and atmosphere. Real Madrid for the standard, Dortmund for the fire, AC Milan for the look, Beijing Guoan for the feeling of being there in person.",
    "favorites.club.title": "Favorite Clubs",
    "favorites.club.pill": "Identity",
    "favorites.stadium.title": "Live Match Atmosphere",
    "favorites.stadium.body":
      "The kind of crowd that makes ninety minutes feel much bigger than the scoreline.",
    "favorites.pitch.title": "On The Pitch",
    "favorites.pitch.pill": "CM · Playmaker",
    "favorites.pitch.body":
      "Through passes, late runs, long shots, and the habit of looking for the extra pass.",
    "favorites.gaming.kicker": "04 / Gaming",
    "favorites.gaming.title": "Competitive games are part rank grind, part visual memory.",
    "favorites.gaming.body":
      "Gaming for me is not only about winning. It is the interface glow, the queue-up mood, the soundtrack, and the screenshots you keep because they mark a moment. Honor of Kings is the center of that world right now.",
    "football.logo": "Jack Yu / Football",
    "football.hero.title": "Hala Madrid",
    "football.hero.body":
      "I’m a die-hard Madridista. This page collects the latest Real Madrid updates, fixtures, and match headlines, plus a few personal notes.",
    "football.hero.badge1": "Real Madrid · Since 1902",
    "football.hero.badge2": "Position: CM · Through Balls",
    "football.news.title": "Match archive",
    "football.news.desc": "March 2026 · Results and fixture notes from ESPN.",
    "football.news.item1.title": "Madrid derby final: Real Madrid 3-2 Atletico (LaLiga)",
    "football.news.item1.body":
      "ESPN match center confirms Madrid won 3-2 at the Bernabeu in a key league clash before the April run-in.",
    "football.news.item2.title": "UEFA UCL result: Man City 1-2 Real Madrid (agg 1-5)",
    "football.news.item2.body":
      "ESPN match report lists Madrid's 2-1 away win at the Etihad, sealing qualification with a 5-1 aggregate score.",
    "football.news.item3.title": "Upcoming fixtures: Mallorca vs Real Madrid (Apr 4), then Bayern (Apr 7)",
    "football.news.item3.body":
      "ESPN fixtures list Mallorca away on April 4, 2026, followed by the UCL quarterfinal first leg vs Bayern on April 7.",
    "football.standings.title": "La Liga Standings",
    "football.center.title": "Match Center",
    "football.center.desc": "Live from public football data: next fixture plus recent Real Madrid results.",
    "football.center.recent": "Recent Results",
    "football.table.date": "Date",
    "football.table.competition": "Competition",
    "football.table.match": "Match",
    "football.table.score": "Score",
    "football.ritual.title": "Matchday Ritual",
    "football.ritual.body":
      "Weekend matchdays are for early line-up checks, tactical notes, and a late-night highlight replay. Hala Madrid y nada más.",
    "travel.hero.title": "Travel Gallery",
    "travel.hero.subtitle": "From Beijing to the world. Open a stop to explore its photos and story.",
  },
  zh: {
    "favorites.tag.tennis": "网球",
    "favorites.tennis.title": "阿尔卡拉斯和他的小球",
    "favorites.tennis.body":
      "我喜欢看阿尔卡拉斯在相持中突然变节奏。上一拍还把对手压在底线后，下一拍就轻轻放短，让对手一路追到网前。自己打球时，我更在意球过网的高度和落点，既要留出余量，又不能把球打飞。",
    "thoughts.item4.title": "一帧检测框能说明什么？",
    "thoughts.item4.body":
      "做驾驶员行为检测时，我用 YOLOv8n 处理上传的视频和实时摄像头画面。连续十帧都检测到手机，可能只是一次拿起手机的动作。看统计报告时，我更想知道这次动作持续了多久，以及中间有没有漏检。",
    "common.lang.aria": "切换语言",
    "common.nav.home": "首页",
    "common.nav.about": "关于我",
    "common.nav.favorites": "我的热爱",
    "common.nav.thoughts": "想法",
    "common.nav.football": "足球",
    "common.nav.travel": "旅行",
    "common.footer.back": "返回",
    "common.footer.home": "首页",
    "common.footer.tech": "基于 HTML + CSS + Vanilla JS 构建 · 玻璃拟态界面",
    "title.home": "Jack Yu | 个人主页",
    "title.about": "关于我 | Jack Yu",
    "title.favorites": "我的热爱 | Jack Yu",
    "title.thoughts": "想法 | Jack Yu",
    "title.football": "足球 | Jack Yu",
    "title.travel": "旅行 | Jack Yu",
    "travel.city.beijing": "北京",
    "travel.viewer.close": "关闭",
    "travel.legend": "北京 → 目的地",
    "football.loading.standings": "积分榜加载中...",
    "football.loading.latest": "最近比赛加载中...",
    "football.loading.history": "比赛记录加载中...",
    "football.loading.unavailableStandings": "暂时无法加载积分榜。",
    "football.loading.unavailableCenter": "暂时无法加载比赛中心。",
    "football.loading.unavailableHistory": "暂时无法加载比赛记录。",
    "football.loading.noRecent": "暂未找到最近已结束的比赛。",
    "football.label.dataSource": "数据来源：",
    "football.label.nextMatch": "下一场比赛",
    "football.label.latestResult": "最近赛果",
    "football.label.venueTbd": "场地待定",
    "football.label.competition": "赛事",
    "football.label.unknownDate": "日期未知",
    "football.standings.team": "球队",
    "football.standings.played": "场",
    "football.standings.win": "胜",
    "football.standings.draw": "平",
    "football.standings.loss": "负",
    "football.standings.goalDiff": "净胜球",
    "football.standings.points": "积分",
    "common.menu": "菜单",
    "travel.reset": "全部行程",
    "index.location": "中国 · 北京",
    "index.role": "北京航空航天大学 · 软件工程",
    "index.bio": "个人开发者，关注人工智能和自动驾驶。开发之余，我喜欢踢足球、打网球，冬天去雪场追新雪。",
    "index.about": "关于我",
    "index.explore": "探索",
    "index.devlog": "做 AI 产品和 Mac 应用时的思考。",
    "index.football": "皇马的比赛日与我的中场视角。",
    "index.travel": "从北京出发，在地图上回看旅途。",
    "about.logo": "Jack Yu / 关于我",
    "about.hero.title": "关于我",
    "about.hero.subtitle": "个人开发者 · 北京航空航天大学软件工程专业",
    "about.hero.body":
      "我是 Jack Yu。我喜欢把日常用电脑时遇到的小麻烦做成 Mac 工具，也和队友一起开发 AI 足球平台。开发之余，我喜欢踢足球、打网球和滑雪。",
    "about.chip.python": "Python",
    "about.chip.cpp": "C++",
    "about.chip.ai": "AI / ML",
    "about.chip.cm": "中场 · 组织者",
    "about.chip.madrid": "皇家马德里",
    "about.chip.press": "高压逼抢思维",
    "about.panel.hala": "Hala Madrid",
    "about.panel.title": "中场画像",
    "about.panel.body": "偏好的位置是中场。我更关注向前推进的传球、节奏控制，以及对转换线路的覆盖。",
    "about.focus.title": "关注方向",
    "about.focus.body":
      "我正在做感知流水线、高质量数据集和高效模型训练，也尤其关注如何把研究想法真正落到生产级自动驾驶系统里。",
    "about.dna.title": "足球 DNA",
    "about.dna.club.title": "俱乐部气质",
    "about.dna.club.body": "作为皇马球迷，我始终被顶级标准和关键时刻的从容所吸引。",
    "about.dna.pitch.title": "球场风格",
    "about.dna.pitch.body": "主打中场位置，强调快速观察、打穿防线的传球，以及紧凑站位。",
    "about.dna.engineering.title": "工程映射",
    "about.dna.engineering.body": "我喜欢像掌控比赛那样构建系统：结构清晰、转换快速、执行稳定。",
    "thoughts.logo": "Jack Yu / 想法",
    "thoughts.hero.title": "想法",
    "thoughts.hero.subtitle": "从 AI 足球平台到 Mac 小工具，记录几个让我改变设计的具体问题。",
    "thoughts.item1.title": "足球助手该记住什么？",
    "thoughts.item1.body":
      "我问「我们下一场什么时候踢」，熟悉我的球迷朋友知道我说的是皇马。和队友做 Veymos 驰盘时，我也想让助手有这种默契。支持皇马是可以长期记住的偏好，今天查了一场巴萨的比赛却不代表我换了主队。至于开球时间，还是得查最新赛程。",
    "thoughts.item2.title": "为什么单击要等双击？",
    "thoughts.item2.body":
      "做 Mac 剪贴板工具时，我发现点一条历史记录，有时要等 350 多毫秒才有反应。时间花在了手势识别上，系统在等我会不会再点一下。我把第一次点击直接交给复制逻辑，第二次点击才按系统的双击间隔判断是否预览。现在复制不用等，双击也还能用。",
    "thoughts.item3.title": "腾出这几 GB，代价是什么？",
    "thoughts.item3.body":
      "一个 AI 应用占了多少空间，把数字列出来很容易。真正让我犹豫的是，里面有多少是能重新生成的缓存，又有多少是我想留住的对话？所以我在 SpacePilot 里把对话、日志、插件和缓存分开列，清理前展示完整路径，移到废纸篓前再核对一次文件。",
    "favorites.logo": "Jack Yu / 我的热爱",
    "favorites.hero.kicker": "个人兴趣板",
    "favorites.hero.title": "我的热爱",
    "favorites.hero.subtitle": "喜欢踢足球、打网球、滑雪，也喜欢深夜打游戏。足球看 C 罗，网球看阿尔卡拉斯。",
    "favorites.stats.passions": "核心热爱",
    "favorites.stats.years": "足球年限",
    "favorites.stats.rank": "最高段位",
    "favorites.stats.reset": "冬日重启",
    "favorites.stage.pill": "什么构成了我的休息时刻",
    "favorites.stage.title": "从足球场到网球场",
    "favorites.stage.body":
      "C 罗的一次跑位、阿尔卡拉斯的一记放短，我都能来回看好几遍。轮到回看自己打网球的视频，我会一直盯着球，看到它落地。",
    "favorites.tag.football": "足球文化",
    "favorites.tag.ski": "滑雪旅行",
    "favorites.tag.ronaldo": "CR7 气场",
    "favorites.tag.gaming": "游戏夜晚",
    "favorites.mosaic.ronaldo": "极致专注，本身就很有画面感。",
    "favorites.mosaic.ski": "冷空气、清晰的雪痕、和完全安静的世界。",
    "favorites.mosaic.football": "现场足球的氛围，永远比镜头里更震撼。",
    "favorites.mosaic.gaming": "游戏可以竞争，也可以很私人。",
    "favorites.ski.kicker": "01 / 滑雪",
    "favorites.ski.title": "想把脑子清空的时候，我就去雪地里感受速度。",
    "favorites.ski.body":
      "滑雪是我最直接的 reset。没有人群，没有噪音，只有节奏、平衡，还有雪板切开雪面的那种干净感。这种爱好会把专注慢慢变成平静。",
    "favorites.ski.note1.title": "为什么一直喜欢",
    "favorites.ski.note1.body": "够快、够安静、够技术流，也足够上头。",
    "favorites.ski.note2.title": "最喜欢的瞬间",
    "favorites.ski.note2.body": "转弯结束的那一下，整个人像短暂失重。",
    "favorites.ronaldo.kicker": "02 / C 罗",
    "favorites.ronaldo.title": "他的气场，一半来自自律，一半来自表演感，但全部都很坚定。",
    "favorites.ronaldo.body":
      "对我来说，Ronaldo 从来不只是数据。他的站姿、开球前的轮廓、对细节的执念，以及每次出场都像电影镜头一样的感觉，都会让野心显得很高级。",
    "favorites.ronaldo.tag1": "狠",
    "favorites.ronaldo.tag2": "利落",
    "favorites.ronaldo.tag3": "顶级心态",
    "favorites.ronaldo.tag4": "主角气场",
    "favorites.football.kicker": "03 / 足球文化",
    "favorites.football.title": "从队徽到看台噪音，足球一直贯穿着我的兴趣结构。",
    "favorites.football.body":
      "我长期偏爱的俱乐部，基本也代表了我欣赏的东西：传统、风格、强度与氛围。皇马代表标准，多特代表热度，米兰代表审美，国安代表亲临现场的情绪价值。",
    "favorites.club.title": "喜欢的俱乐部",
    "favorites.club.pill": "身份认同",
    "favorites.stadium.title": "现场看球氛围",
    "favorites.stadium.body": "那种让九十分钟看起来远不止比分本身的看台氛围，很难替代。",
    "favorites.pitch.title": "我在场上的感觉",
    "favorites.pitch.pill": "中场 · 组织者",
    "favorites.pitch.body": "更喜欢直塞、后插上、远射，以及永远想多看一眼再把球传出去。",
    "favorites.gaming.kicker": "04 / 游戏",
    "favorites.gaming.title": "竞技游戏一半是上分，一半是氛围记忆。",
    "favorites.gaming.body":
      "对我来说，游戏不只是赢。还有界面的光感、排位前的情绪、BGM，以及那些会留下来的截图。现在这个世界里，王者荣耀是最中心的存在。",
    "football.logo": "Jack Yu / 足球",
    "football.hero.title": "Hala Madrid",
    "football.hero.body": "我是皇马球迷，也喜欢踢中场。在这里可以查看皇马的赛程、赛果和我的观赛笔记。",
    "football.hero.badge1": "皇家马德里 · 创立于 1902",
    "football.hero.badge2": "位置：中场 · 擅长直塞",
    "football.news.title": "比赛存档",
    "football.news.desc": "2026 年 3 月 · 来自 ESPN 的赛果与赛程记录。",
    "football.news.item1.title": "马德里德比战报：皇家马德里 3 比 2 马德里竞技（西甲）",
    "football.news.item1.body":
      "ESPN 比赛中心显示，皇马在伯纳乌以 3 比 2 拿下关键联赛胜利，为四月冲刺阶段开了一个好头。",
    "football.news.item2.title": "欧冠战报：曼城 1 比 2 皇家马德里（总比分 1 比 5）",
    "football.news.item2.body": "ESPN 战报显示，皇马在伊蒂哈德客场 2 比 1 取胜，并以总比分 5 比 1 晋级。",
    "football.news.item3.title": "接下来的赛程：4 月 4 日客战马略卡，4 月 7 日对阵拜仁",
    "football.news.item3.body":
      "ESPN 赛程页面显示，2026 年 4 月 4 日皇马将客战马略卡，随后在 4 月 7 日迎来欧冠四分之一决赛首回合对阵拜仁。",
    "football.standings.title": "西甲积分榜",
    "football.center.title": "比赛中心",
    "football.center.desc": "基于公开足球数据展示：下一场比赛，以及皇马最近的比赛结果。",
    "football.center.recent": "近期赛果",
    "football.table.date": "日期",
    "football.table.competition": "赛事",
    "football.table.match": "比赛",
    "football.table.score": "比分",
    "football.ritual.title": "比赛日仪式感",
    "football.ritual.body":
      "周末比赛日，就是早早看首发、记战术细节，再在深夜把集锦回放一遍。Hala Madrid y nada más。",
    "travel.hero.title": "旅行相册",
    "travel.hero.subtitle": "从北京出发，按年份回看旅程。点开一站，看看沿途风景。",
  },
};

const LANGUAGE_KEY = "site-language";
const defaultLanguage =
  (() => {
    try {
      return localStorage.getItem(LANGUAGE_KEY);
    } catch {
      return null;
    }
  })() || (navigator.language && navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
let currentLanguage = defaultLanguage in TRANSLATIONS ? defaultLanguage : "en";

const t = (key, vars = {}) => {
  const template = TRANSLATIONS[currentLanguage]?.[key] ?? TRANSLATIONS.en[key] ?? key;
  return Object.entries(vars).reduce(
    (result, [name, value]) => result.replaceAll(`{${name}}`, value),
    template,
  );
};

const themeToggle = document.querySelector(".theme-toggle");
function updateThemeToggle() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", currentLanguage === "zh" ? "深色模式" : "Dark mode");
}
themeToggle.addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("site-theme", root.dataset.theme);
  } catch { /* Keep the current page usable without storage. */ }
  updateThemeToggle();
});

const updateLanguageToggle = () => {
  updateThemeToggle();
  document.querySelectorAll(".lang-toggle").forEach((button) => {
    button.setAttribute("aria-label", t("common.lang.aria"));
    const textNode = button.querySelector(".lang-toggle-text");
    if (textNode) {
      textNode.textContent = currentLanguage === "en" ? "中文" : "EN";
    }
  });
};

const applyTranslations = () => {
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.innerHTML = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.setAttribute("alt", t(element.dataset.i18nAlt));
  });

  if (document.body?.dataset.titleKey) {
    document.title = t(document.body.dataset.titleKey);
  }

  updateLanguageToggle();
  window.dispatchEvent(new CustomEvent("languagechange", { detail: { language: currentLanguage } }));
};

document.querySelectorAll(".lang-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "zh" : "en";
    try {
      localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    } catch {
      /* Session only */
    }
    applyTranslations();
  });
});

applyTranslations();

const menu = document.querySelector(".menu");
const navigation = document.querySelector("nav");
function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
}
menu.addEventListener("click", () => setMenu(!navigation.classList.contains("open")));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
const clock = document.querySelector("#clock");
if (clock) {
  const format = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
  });
  const tick = () => (clock.textContent = format.format(new Date()));
  tick();
  setInterval(tick, 10000);
}

function imageFallback(event) {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || img.closest(".leaflet-container")) return;
  if (img.closest(".travel-card,#gallery,#trip-viewer")) {
    if (img.hasAttribute("src") && !img.src.endsWith("/travel-placeholder.svg"))
      img.src = "../assets/travel-placeholder.svg";
  } else if (img.src.startsWith("https://")) img.hidden = true;
}
document.addEventListener("error", imageFallback, true);
document.querySelectorAll("img").forEach((img) => {
  if (img.complete && !img.naturalWidth) imageFallback({ target: img });
});

const latestMatchCard = document.getElementById("latest-match-card");
const matchHistoryBody = document.getElementById("match-history-body");
const standingsPanel = document.getElementById("standings-panel");
const now = new Date();
const seasonStart = now.getFullYear() - Number(now.getMonth() < 6);
const season = (year) => year + "-" + (year + 1);
async function sportsData(url) {
  // Avoid consuming the shared public quota on return visits.
  const key = "football:" + url;
  let raw;
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    if (saved && Date.now() - saved.time < 900000) raw = saved.raw;
  } catch {
    /* Storage may be disabled. */
  }
  if (!raw) {
    const response = await fetch(url, { signal: AbortSignal.timeout(9000) });
    if (!response.ok) throw new Error("Sports data unavailable");
    raw = await response.text();
    const data = JSON.parse(raw);
    if (data.table?.length || data.results?.length || data.events?.length) {
      try {
        sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), raw }));
      } catch {
        /* No cache */
      }
    }
  }
  // Escape third-party strings before interpolation into the table markup.
  return JSON.parse(raw, (_, value) =>
    typeof value === "string"
      ? value
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
      : value,
  );
}
const LA_LIGA_ID = "4335";
const sportsRequests = new Map();
function cachedSportsData(url) {
  if (!sportsRequests.has(url)) {
    sportsRequests.set(
      url,
      sportsData(url).catch((error) => {
        sportsRequests.delete(url);
        throw error;
      }),
    );
  }
  return sportsRequests.get(url);
}

if (standingsPanel) {
  const fetchStandings = async () => {
    try {
      const endpoint = `https://www.thesportsdb.com/api/v1/json/123/lookuptable.php?l=${LA_LIGA_ID}&s=${season(seasonStart)}`;
      const data = await cachedSportsData(endpoint);

      if (!data.table || data.table.length === 0) {
        throw new Error("No standings data");
      }

      const rows = data.table.map((team) => {
        const isRealMadrid = team.strTeam.toLowerCase().includes("real madrid");
        return `
          <tr class="${isRealMadrid ? "highlight" : ""}">
            <td class="rank">${team.intRank}</td>
            <td class="team">
              <img src="${team.strBadge || team.strTeamBadge || ""}" alt="${team.strTeam}" onerror="this.style.display='none'" />
              ${team.strTeam}
            </td>
            <td>${team.intPlayed}</td>
            <td>${team.intWin}</td>
            <td>${team.intDraw}</td>
            <td>${team.intLoss}</td>
            <td>${team.intGoalDifference ?? team.intGoalsFor - team.intGoalsAgainst}</td>
            <td class="points">${team.intPoints}</td>
          </tr>
        `;
      });

      standingsPanel.innerHTML = `
        <table class="standings-table">
          <thead>
            <tr>
              <th>#</th>
          <th>${t("football.standings.team")}</th>
          <th>${t("football.standings.played")}</th>
          <th>${t("football.standings.win")}</th>
          <th>${t("football.standings.draw")}</th>
          <th>${t("football.standings.loss")}</th>
          <th>${t("football.standings.goalDiff")}</th>
          <th>${t("football.standings.points")}</th>
            </tr>
          </thead>
          <tbody>
            ${rows.join("")}
          </tbody>
        </table>
        <p class="match-source">
          ${t("football.label.dataSource")}
          <a href="https://www.thesportsdb.com/" target="_blank" rel="noreferrer">TheSportsDB</a>
        </p>
      `;
    } catch {
      standingsPanel.innerHTML = `
        <p class="match-loading">
          ${t("football.loading.unavailableStandings")}
          <a href="https://www.laliga.com/en-GB/laliga-easports/standing" target="_blank" rel="noreferrer">${currentLanguage === "zh" ? "查看西甲官网" : "View LaLiga table"}</a>
        </p>
      `;
    }
  };

  fetchStandings();
  window.addEventListener("languagechange", fetchStandings);
}

if (latestMatchCard && matchHistoryBody) {
  const teamId = "133738"; // Real Madrid in TheSportsDB
  const todayISO = new Date().toISOString().slice(0, 10);

  const parseEventDate = (event) => {
    const raw = event.dateEvent || event.strTimestamp || "";
    const date = new Date(raw);
    return Number.isNaN(date.getTime()) ? null : date;
  };

  const byDateDesc = (a, b) => {
    const ad = parseEventDate(a);
    const bd = parseEventDate(b);
    if (!ad && !bd) {
      return 0;
    }
    if (!ad) {
      return 1;
    }
    if (!bd) {
      return -1;
    }
    return bd - ad;
  };

  const byDateAsc = (a, b) => {
    const ad = parseEventDate(a);
    const bd = parseEventDate(b);
    if (!ad && !bd) {
      return 0;
    }
    if (!ad) {
      return 1;
    }
    if (!bd) {
      return -1;
    }
    return ad - bd;
  };

  const isFinished = (event) =>
    event.intHomeScore != null &&
    event.intAwayScore != null &&
    (!event.strStatus ||
      ["Match Finished", "FT", "AET", "PEN", "After Extra Time", "After Penalties"].includes(
        event.strStatus,
      ));

  const isRealMadridEvent = (event) => {
    const home = (event.strHomeTeam || "").toLowerCase();
    const away = (event.strAwayTeam || "").toLowerCase();
    return home.includes("real madrid") || away.includes("real madrid");
  };

  const renderLeadCard = (event, isUpcoming = false) => {
    const home = event.strHomeTeam || "Home";
    const away = event.strAwayTeam || "Away";
    const homeScore = event.intHomeScore ?? "";
    const awayScore = event.intAwayScore ?? "";
    const league = event.strLeague || t("football.label.competition");
    const date = event.dateEvent || event.strTimestamp || t("football.label.unknownDate");
    const venue = event.strVenue || t("football.label.venueTbd");
    const scoreline = isUpcoming ? "" : `${homeScore} : ${awayScore}`;
    const subtitle = isUpcoming ? t("football.label.nextMatch") : t("football.label.latestResult");

    latestMatchCard.innerHTML = `
      <div class="meta">
        <span>${date}</span>
        <span>${subtitle} · ${league}</span>
      </div>
      <div class="teams">${home} vs ${away}</div>
      <div class="scoreline">${scoreline}</div>
      <div class="venue">${venue}</div>
    `;
  };

  const renderHistory = (events) => {
    const rows = events
      .map((event) => {
        const date = event.dateEvent || "-";
        const league = event.strLeague || "-";
        const home = event.strHomeTeam || "Home";
        const away = event.strAwayTeam || "Away";
        const homeScore = event.intHomeScore ?? "-";
        const awayScore = event.intAwayScore ?? "-";
        return `
          <tr>
            <td>${date}</td>
            <td>${league}</td>
            <td>${home} vs ${away}</td>
            <td class="score">${homeScore} : ${awayScore}</td>
          </tr>
        `;
      })
      .join("");

    matchHistoryBody.innerHTML = rows;
  };

  const renderError = () => {
    latestMatchCard.innerHTML = `<p class="match-loading">${t("football.loading.unavailableCenter")} <a href="https://www.espn.com/soccer/team/fixtures/_/id/86/real-madrid" target="_blank" rel="noreferrer">${currentLanguage === "zh" ? "查看皇马赛程" : "View fixtures"} ↗</a></p>`;
    matchHistoryBody.innerHTML = `
      <tr>
        <td colspan="4" class="match-loading">${t("football.loading.unavailableHistory")}</td>
      </tr>
    `;
  };

  const loadMatchCenter = async () => {
    try {
      const lastEndpoint = `https://www.thesportsdb.com/api/v1/json/123/eventslast.php?id=${teamId}`;
      const nextEndpoint = `https://www.thesportsdb.com/api/v1/json/123/eventsnext.php?id=${teamId}`;
      const seasonEndpoints = [
        `https://www.thesportsdb.com/api/v1/json/123/eventsseason.php?id=${teamId}&s=${season(seasonStart)}`,
      ];

      const [lastData, nextData, ...seasonData] = await Promise.all(
        [lastEndpoint, nextEndpoint, ...seasonEndpoints].map((url) =>
          cachedSportsData(url).catch(() => ({})),
        ),
      );

      const seasonEvents = seasonData.flatMap((data) => data.events || []).filter(isRealMadridEvent);
      const lastEvents = (lastData && lastData.results) || [];
      const nextEvents = (nextData && nextData.events) || [];

      const uniqueEvents = new Map(
        [...seasonEvents, ...lastEvents].map((event) => [
          event.idEvent || [event.dateEvent, event.strHomeTeam, event.strAwayTeam].join("|"),
          event,
        ]),
      );
      const completedEvents = [...uniqueEvents.values()].filter(isFinished).sort(byDateDesc);
      const upcomingEvents = [...seasonEvents, ...nextEvents]
        .filter((event) => {
          if (isFinished(event) || ["Postponed", "Cancelled", "Abandoned"].includes(event.strStatus)) {
            return false;
          }
          const rawDate = event.dateEvent || "";
          return !rawDate || rawDate >= todayISO;
        })
        .sort(byDateAsc);

      const leadUpcoming = upcomingEvents[0];
      const leadLatest = completedEvents[0];

      if (leadUpcoming) {
        renderLeadCard(leadUpcoming, true);
      } else if (leadLatest) {
        renderLeadCard(leadLatest, false);
      } else {
        throw new Error("No match data");
      }

      if (completedEvents.length > 0) {
        renderHistory(completedEvents.slice(0, 8));
      } else {
        matchHistoryBody.innerHTML = `
          <tr>
            <td colspan="4" class="match-loading">${t("football.loading.noRecent")}</td>
          </tr>
        `;
      }
    } catch {
      renderError();
    }
  };

  loadMatchCenter();
  window.addEventListener("languagechange", loadMatchCenter);
}
