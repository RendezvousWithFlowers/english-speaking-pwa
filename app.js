"use strict";

/* ============================================================
   英语口语 12 周 PWA
   - 课程数据在文件上半部分（CURRICULUM），第 2–12 周内容
     后续按同样结构往 WEEK 数据里追加即可。
   - 进度保存在 localStorage（本设备），可导出/导入 JSON。
   - AI 语音带教在 Muse 对话中进行，本应用负责课程、
     跟读、录音、复习本与每日小结。
   ============================================================ */

/* ---------------- 12 周 / 6 阶段地图 ---------------- */
const STAGES = [
  { weeks: "第 1–2 周", title: "生存表达", topics: "打招呼、介绍自己、数字时间、基本需求、请对方说慢一点", current: true },
  { weeks: "第 3–4 周", title: "日常办事", topics: "吃饭点餐、购物问价、交通出行、问路指路" },
  { weeks: "第 5–6 周", title: "谈论生活", topics: "作息、工作与家庭、昨天做了什么、明天计划什么" },
  { weeks: "第 7–8 周", title: "解决问题", topics: "预约、酒店入住、身体不适、礼貌地提出请求" },
  { weeks: "第 9–10 周", title: "社交聊天", topics: "喜好与观点、讲一段经历、未来计划、追问对方" },
  { weeks: "第 11–12 周", title: "综合实战", topics: "无稿情景对话、完整讲一件事、模拟电话沟通、结业检测" },
];

/* ---------------- 每日任务结构 ---------------- */
const SELF_TASKS = [
  { id: "review", mins: 5, text: "复习：先打开「复习本」，把薄弱句各读 3 遍" },
  { id: "listen", mins: 15, text: "听力与影子跟读：核心句先慢速、再正常速度跟读" },
  { id: "learn", mins: 15, text: "学新内容：今日单词 + 5 个核心句，理解意思并读熟" },
  { id: "drills", mins: 15, text: "句型替换：把替换练习大声说出来，不要只看" },
  { id: "task", mins: 10, text: "今日小任务：录音完成开口任务，和原音对比一遍" },
];

const AI_TASKS = [
  { id: "reteach", mins: 10, text: "结构化带教：Muse 听你的语音，纠错并示范，你重说到对为止" },
  { id: "roleplay", mins: 10, text: "情景对话：按今日脚本角色扮演，第二遍交换角色" },
  { id: "freetalk", mins: 10, text: "自由口语：围绕今日话题自由聊，错误集中复盘" },
];

/* ---------------- 第 1 周课程（成人零基础） ----------------
   每日结构：goal 目标 / words 单词(≤10) / sentences 核心句(5)
   shadowing 跟读 / drills 替换练习 / speakingTask 小任务
   roleplay 情景脚本 / freeTalk 自由话题
   例句中的 Li、Shanghai、年龄等请替换成自己的真实信息。 */
const WEEK1 = [
  {
    id: "d1", label: "Day 1", title: "打招呼",
    goal: "今天目标：能主动打招呼、说出自己的名字，并礼貌地结束对话。",
    words: [
      { en: "hello", zh: "你好" }, { en: "hi", zh: "嗨（更随意）" },
      { en: "good morning", zh: "早上好" }, { en: "good afternoon", zh: "下午好" },
      { en: "good evening", zh: "晚上好" }, { en: "goodbye", zh: "再见" },
      { en: "please", zh: "请" }, { en: "thank you", zh: "谢谢" },
      { en: "sorry", zh: "对不起" }, { en: "yes / no", zh: "是 / 不" },
    ],
    sentences: [
      { en: "Hello! My name is Li.", zh: "你好！我叫李。", tip: "name 读作“内姆”，把重音放在 Li 上。" },
      { en: "How are you?", zh: "你好吗？", tip: "are 读得很轻，整句连起来读。" },
      { en: "I'm fine, thank you.", zh: "我很好，谢谢。", tip: "I'm 是 I am 的缩写，日常口语都用 I'm。" },
      { en: "Nice to meet you.", zh: "很高兴认识你。", tip: "meet 的 ee 是长音，读“米特”拉长一点。" },
      { en: "Goodbye. See you tomorrow.", zh: "再见，明天见。", tip: "tomorrow 重音在中间：to-MOR-row。" },
    ],
    shadowing: ["Hello!", "Good morning!", "How are you?", "I'm fine, thank you.", "Nice to meet you."],
    drills: [
      { pattern: "My name is ___.", zh: "换名字说三遍", examples: ["My name is Li.", "My name is Anna.", "My name is Tom."] },
      { pattern: "Good ___!", zh: "按时间换说法", examples: ["Good morning!", "Good afternoon!", "Good evening!"] },
      { pattern: "See you ___!", zh: "换告别时间", examples: ["See you tomorrow!", "See you later!"] },
    ],
    speakingTask: { en: "Say hello. Say your name. Say how you feel.", zh: "不看中文，连着说 3 句：打招呼 + 名字 + 你现在感觉怎么样。录下来听一遍。" },
    roleplay: [
      { speaker: "A", en: "Hello! My name is Anna. What's your name?", zh: "你好！我叫 Anna。你叫什么名字？" },
      { speaker: "B", en: "Hello, Anna. My name is Li.", zh: "你好，Anna。我叫李。" },
      { speaker: "A", en: "Nice to meet you, Li. How are you?", zh: "很高兴认识你，李。你好吗？" },
      { speaker: "B", en: "I'm fine, thank you. And you?", zh: "我很好，谢谢。你呢？" },
      { speaker: "A", en: "I'm fine too. Goodbye!", zh: "我也很好。再见！" },
      { speaker: "B", en: "Goodbye. See you tomorrow.", zh: "再见，明天见。" },
    ],
    freeTalk: { en: "Tell Muse your name and how you feel today.", zh: "告诉 Muse 你的名字和今天的感觉。可以说：I'm fine. / I'm happy.（我很开心）/ I'm tired.（我累了）" },
  },
  {
    id: "d2", label: "Day 2", title: "介绍自己",
    goal: "今天目标：能用 4–5 句话介绍自己，并能请对方说慢一点。",
    words: [
      { en: "name", zh: "名字" }, { en: "student", zh: "学生" },
      { en: "teacher", zh: "老师" }, { en: "friend", zh: "朋友" },
      { en: "China", zh: "中国" }, { en: "Chinese", zh: "中国人；中文" },
      { en: "English", zh: "英语" }, { en: "a little", zh: "一点点" },
      { en: "learning", zh: "正在学习" }, { en: "slowly", zh: "慢慢地" },
    ],
    sentences: [
      { en: "I am Li.", zh: "我是李。", tip: "也可以说 I'm Li，更口语。" },
      { en: "I speak Chinese.", zh: "我说中文。", tip: "speak 后面直接加语言，不加 the。" },
      { en: "I am learning English.", zh: "我正在学英语。", tip: "learning 结尾的 -ing 轻轻带过即可。" },
      { en: "I speak a little English.", zh: "我会说一点英语。", tip: "a little 放在 English 前面。" },
      { en: "Please speak slowly.", zh: "请说慢一点。", tip: "这句非常有用，听不懂时就用它。" },
    ],
    shadowing: ["I am Li.", "I speak Chinese.", "I am learning English.", "I speak a little English.", "Please speak slowly."],
    drills: [
      { pattern: "I speak ___.", zh: "换语言", examples: ["I speak Chinese.", "I speak English."] },
      { pattern: "I am learning ___.", zh: "换学习内容", examples: ["I am learning English.", "I am learning Chinese."] },
      { pattern: "Please speak ___.", zh: "换请求", examples: ["Please speak slowly.", "Please speak again."] },
    ],
    speakingTask: { en: "Introduce yourself in four sentences.", zh: "用今天的句子介绍自己：名字、说中文、正在学英语、会说一点英语。录音完成。" },
    roleplay: [
      { speaker: "A", en: "Hello! Are you a student?", zh: "你好！你是学生吗？" },
      { speaker: "B", en: "Yes. I am learning English.", zh: "是的。我正在学英语。" },
      { speaker: "A", en: "Do you speak English?", zh: "你会说英语吗？" },
      { speaker: "B", en: "I speak a little English. Please speak slowly.", zh: "我会说一点英语。请说慢一点。" },
      { speaker: "A", en: "OK. Nice to meet you!", zh: "好的。很高兴认识你！" },
      { speaker: "B", en: "Nice to meet you too.", zh: "我也很高兴认识你。" },
    ],
    freeTalk: { en: "Tell Muse about yourself. What is your name? What do you speak?", zh: "向 Muse 介绍你自己：你叫什么、说什么语言、正在学什么。卡住时可以说 Please speak slowly." },
  },
  {
    id: "d3", label: "Day 3", title: "来自哪里、住在哪里",
    goal: "今天目标：能说清自己来自哪个国家、住在哪个城市。",
    words: [
      { en: "from", zh: "来自" }, { en: "live", zh: "住" },
      { en: "city", zh: "城市" }, { en: "country", zh: "国家" },
      { en: "home", zh: "家" }, { en: "near", zh: "在……附近" },
      { en: "far", zh: "远" }, { en: "here", zh: "这里" },
      { en: "there", zh: "那里" }, { en: "now", zh: "现在" },
    ],
    sentences: [
      { en: "I am from China.", zh: "我来自中国。", tip: "from 后面加国家或城市。" },
      { en: "I live in Shanghai.", zh: "我住在上海。（把 Shanghai 换成你的城市）", tip: "live in + 城市，这是固定搭配。" },
      { en: "I live with my family.", zh: "我和家人住在一起。", tip: "with 读作“威兹”，舌尖轻触牙齿。" },
      { en: "My home is near here.", zh: "我家就在附近。", tip: "near here 连读，不要停顿。" },
      { en: "I like my city.", zh: "我喜欢我的城市。", tip: "like 后面直接加喜欢的东西。" },
    ],
    shadowing: ["I am from China.", "I live in Shanghai.", "I live with my family.", "My home is near here.", "I like my city."],
    drills: [
      { pattern: "I am from ___.", zh: "换国家/城市", examples: ["I am from China.", "I am from Shanghai."] },
      { pattern: "I live in ___.", zh: "换城市", examples: ["I live in Shanghai.", "I live in Beijing."] },
      { pattern: "I live near ___.", zh: "换地点", examples: ["I live near here.", "I live near my friend."] },
    ],
    speakingTask: { en: "Say where you are from and where you live now.", zh: "说 4 句：来自哪里、住在哪个城市、和谁住、喜不喜欢你的城市。" },
    roleplay: [
      { speaker: "A", en: "Where are you from?", zh: "你来自哪里？" },
      { speaker: "B", en: "I am from China.", zh: "我来自中国。" },
      { speaker: "A", en: "Where do you live now?", zh: "你现在住在哪里？" },
      { speaker: "B", en: "I live in Shanghai with my family.", zh: "我和家人住在上海。（换成你的城市）" },
      { speaker: "A", en: "Do you like Shanghai?", zh: "你喜欢上海吗？" },
      { speaker: "B", en: "Yes, I like my city very much.", zh: "喜欢，我非常喜欢我的城市。" },
    ],
    freeTalk: { en: "Talk about your city. Where do you live? Do you like it?", zh: "聊聊你的城市：住在哪里、离家近不近、喜不喜欢。试着不用中文提示。" },
  },
  {
    id: "d4", label: "Day 4", title: "工作与家人",
    goal: "今天目标：能简单谈自己的工作和家人。",
    words: [
      { en: "job", zh: "工作（名词）" }, { en: "work", zh: "工作；上班" },
      { en: "family", zh: "家人；家庭" }, { en: "father", zh: "父亲" },
      { en: "mother", zh: "母亲" }, { en: "brother", zh: "兄弟" },
      { en: "sister", zh: "姐妹" }, { en: "husband", zh: "丈夫" },
      { en: "wife", zh: "妻子" }, { en: "child", zh: "孩子" },
    ],
    sentences: [
      { en: "I have a job.", zh: "我有一份工作。", tip: "have 读作“海夫”，v 要咬下唇。" },
      { en: "I work every day.", zh: "我每天都工作。", tip: "every day 是两个词，表示“每天”。" },
      { en: "This is my family.", zh: "这是我的家人。", tip: "this 开头的 th 舌尖要伸出来一点。" },
      { en: "I have one brother.", zh: "我有一个兄弟。（按你的情况换成 sister 等）", tip: "one 后面用单数 brother。" },
      { en: "My mother is very kind.", zh: "我妈妈很和善。", tip: "kind 读作“凯恩德”，意思是和善的。" },
    ],
    shadowing: ["I have a job.", "I work every day.", "This is my family.", "I have one brother.", "My mother is very kind."],
    drills: [
      { pattern: "I have one ___.", zh: "换家人（单数）", examples: ["I have one brother.", "I have one sister.", "I have one child."] },
      { pattern: "This is my ___.", zh: "介绍家人朋友", examples: ["This is my father.", "This is my mother.", "This is my friend."] },
      { pattern: "I work ___.", zh: "换时间", examples: ["I work every day.", "I work today."] },
    ],
    speakingTask: { en: "Talk about your job and your family.", zh: "说 4 句：有没有工作、是否每天上班、家里有谁、介绍一位家人。" },
    roleplay: [
      { speaker: "A", en: "Do you have a job?", zh: "你有工作吗？" },
      { speaker: "B", en: "Yes, I have a job. I work every day.", zh: "有，我有一份工作，每天都上班。" },
      { speaker: "A", en: "Do you have a brother?", zh: "你有兄弟吗？" },
      { speaker: "B", en: "Yes, I have one brother.", zh: "有，我有一个兄弟。（按你的情况改）" },
      { speaker: "A", en: "Is your family here?", zh: "你的家人在这里吗？" },
      { speaker: "B", en: "Yes, my family is here.", zh: "在，我的家人在这里。" },
    ],
    freeTalk: { en: "Tell Muse about your family. Who is in your family?", zh: "跟 Muse 聊聊你的家人：家里有谁、他们怎么样。可以指着照片介绍。" },
  },
  {
    id: "d5", label: "Day 5", title: "数字、年龄与电话",
    goal: "今天目标：能数 1–10、说年龄、慢慢报出电话号码。",
    words: [
      { en: "one", zh: "1" }, { en: "two", zh: "2" }, { en: "three", zh: "3" },
      { en: "four", zh: "4" }, { en: "five", zh: "5" }, { en: "six", zh: "6" },
      { en: "seven", zh: "7" }, { en: "eight", zh: "8" }, { en: "nine", zh: "9" },
      { en: "ten", zh: "10" },
    ],
    sentences: [
      { en: "I am thirty years old.", zh: "我三十岁。（换成你的年龄）", tip: "thirty 的 th 舌尖伸出来；years old 是固定说法。" },
      { en: "How old are you?", zh: "你多大了？", tip: "问年龄用 How old，不要用 How many。" },
      { en: "My phone number is 138 0000 0000.", zh: "我的电话号码是 138 0000 0000。（这是例子，换成你的；不要把真号码告诉陌生人）", tip: "报号码时一位一位慢慢读。" },
      { en: "I have two children.", zh: "我有两个孩子。（没有孩子就说：I don't have children.）", tip: "两个以上用 children，这是 child 的复数。" },
      { en: "It is seven o'clock.", zh: "现在七点整。", tip: "o'clock 只用于整点。" },
    ],
    shadowing: ["One, two, three, four, five.", "Six, seven, eight, nine, ten.", "How old are you?", "I am thirty years old.", "It is seven o'clock."],
    drills: [
      { pattern: "Count from one to ten.", zh: "正数、倒数各一遍", examples: ["One, two, three, four, five, six, seven, eight, nine, ten."] },
      { pattern: "I am ___ years old.", zh: "换年龄", examples: ["I am twenty years old.", "I am thirty years old.", "I am forty years old."] },
      { pattern: "I have ___ .", zh: "注意单复数", examples: ["I have one child.", "I have two children.", "I have three children."] },
    ],
    speakingTask: { en: "Count from one to ten. Say your age. Say your phone number slowly.", zh: "数 1–10、说年龄、慢慢报一遍电话号码（可以报例子号码）。录音检查数字清不清楚。" },
    roleplay: [
      { speaker: "A", en: "How old are you?", zh: "你多大了？" },
      { speaker: "B", en: "I am thirty years old.", zh: "我三十岁。（换成你的年龄）" },
      { speaker: "A", en: "What is your phone number?", zh: "你的电话号码是多少？" },
      { speaker: "B", en: "My phone number is 138 0000 0000.", zh: "我的号码是 138 0000 0000。（例子号码）" },
      { speaker: "A", en: "Please say it slowly.", zh: "请慢慢说一遍。" },
      { speaker: "B", en: "Sure. One three eight, zero zero zero zero, zero zero zero zero.", zh: "好的。138，0000，0000。" },
    ],
    freeTalk: { en: "Muse will ask your age and phone number. Answer slowly and clearly.", zh: "Muse 会问你的年龄和号码，你慢慢、清楚地回答；它会故意听错一次，你要纠正它。" },
  },
  {
    id: "d6", label: "Day 6", title: "喜好与日常作息",
    goal: "今天目标：能说自己喜欢什么，并简单描述一天的作息。",
    words: [
      { en: "like", zh: "喜欢" }, { en: "love", zh: "非常喜欢；爱" },
      { en: "tea", zh: "茶" }, { en: "coffee", zh: "咖啡" },
      { en: "music", zh: "音乐" }, { en: "get up", zh: "起床" },
      { en: "breakfast", zh: "早餐" }, { en: "go to work", zh: "去上班" },
      { en: "go home", zh: "回家" }, { en: "sleep", zh: "睡觉" },
    ],
    sentences: [
      { en: "I like tea.", zh: "我喜欢茶。", tip: "like 后面直接加东西，不用加 to。" },
      { en: "I like music very much.", zh: "我非常喜欢音乐。", tip: "very much 放在句尾表示“非常”。" },
      { en: "I get up at seven.", zh: "我七点起床。（换成你的时间）", tip: "几点钟前面用 at。" },
      { en: "I go to work in the morning.", zh: "我早上上班。", tip: "in the morning 是固定说法。" },
      { en: "I go home in the evening.", zh: "我晚上回家。", tip: "go home 中间不加 to，这是例外，记住它。" },
    ],
    shadowing: ["I like tea.", "I like music very much.", "I get up at seven.", "I go to work in the morning.", "I go home in the evening."],
    drills: [
      { pattern: "I like ___.", zh: "换喜欢的东西", examples: ["I like tea.", "I like coffee.", "I like music."] },
      { pattern: "I get up at ___.", zh: "换起床时间", examples: ["I get up at six.", "I get up at seven.", "I get up at eight."] },
      { pattern: "I go ___.", zh: "注意 home 不加 to", examples: ["I go to work.", "I go home."] },
    ],
    speakingTask: { en: "Talk about your day: get up, breakfast, work, home, sleep.", zh: "按顺序说你的一天：几点起床、吃早餐、上班、回家、睡觉。至少 5 句。" },
    roleplay: [
      { speaker: "A", en: "Do you like coffee?", zh: "你喜欢咖啡吗？" },
      { speaker: "B", en: "No, I like tea.", zh: "不，我喜欢茶。（按你的喜好改）" },
      { speaker: "A", en: "What time do you get up?", zh: "你几点起床？" },
      { speaker: "B", en: "I get up at seven.", zh: "我七点起床。" },
      { speaker: "A", en: "Do you go to work in the morning?", zh: "你早上上班吗？" },
      { speaker: "B", en: "Yes, I do. I go home in the evening.", zh: "是的。我晚上回家。" },
    ],
    freeTalk: { en: "Tell Muse about your day and the things you like.", zh: "跟 Muse 聊聊你的一天和你喜欢的东西。它会追问，你尽量用完整句子回答。" },
  },
  {
    id: "d7", label: "Day 7", title: "第 1 周复习与小检测",
    goal: "今天目标：不看中文，完成一次完整的自我介绍，并通过本周小检测。",
    words: [
      { en: "morning", zh: "早上" }, { en: "tomorrow", zh: "明天" },
      { en: "slowly", zh: "慢慢地" }, { en: "friend", zh: "朋友" },
      { en: "family", zh: "家人" }, { en: "city", zh: "城市" },
      { en: "music", zh: "音乐" }, { en: "breakfast", zh: "早餐" },
      { en: "please", zh: "请" }, { en: "thank you", zh: "谢谢" },
    ],
    sentences: [
      { en: "Hello! My name is Li. I am from China.", zh: "你好！我叫李，我来自中国。", tip: "两句之间停顿一下，不要赶。" },
      { en: "I speak a little English. Please speak slowly.", zh: "我会说一点英语，请说慢一点。", tip: "这是你最重要的“求生句”，要说得很熟。" },
      { en: "I live with my family. I work every day.", zh: "我和家人住在一起，我每天都工作。", tip: "work 和 walk 发音不同，注意听原音。" },
      { en: "I get up at seven. I go to work in the morning.", zh: "我七点起床，早上上班。", tip: "at seven、in the morning 两个搭配别混。" },
      { en: "I like tea and music. Nice to meet you!", zh: "我喜欢茶和音乐。很高兴认识你！", tip: "and 读得很轻，像“恩”快速带过。" },
    ],
    shadowing: ["Hello! My name is Li.", "I am from China.", "Please speak slowly.", "I get up at seven.", "Nice to meet you!"],
    drills: [
      { pattern: "Introduce yourself: name → city → family → day → likes.", zh: "按这个顺序串起来说", examples: ["My name is Li. I live in Shanghai. I live with my family. I get up at seven. I like tea."] },
      { pattern: "Answer fast: How are you? / Where are you from? / Do you like music?", zh: "听到问题立刻回答，不翻译", examples: ["I'm fine, thank you.", "I am from China.", "Yes, I like music very much."] },
    ],
    speakingTask: { en: "Mini-check: introduce yourself for one minute. Do not use Chinese.", zh: "小检测：关掉中文显示，用英语介绍自己约 1 分钟（名字、城市、家人、作息、喜好）。录音后自评，并把卡住的句子记进复习本。" },
    roleplay: [
      { speaker: "A", en: "Hello! What's your name?", zh: "你好！你叫什么名字？" },
      { speaker: "B", en: "Hello! My name is Li. I am from China.", zh: "你好！我叫李，我来自中国。" },
      { speaker: "A", en: "Where do you live?", zh: "你住在哪里？" },
      { speaker: "B", en: "I live in Shanghai with my family.", zh: "我和家人住在上海。（换成你的城市）" },
      { speaker: "A", en: "What time do you get up?", zh: "你几点起床？" },
      { speaker: "B", en: "I get up at seven. I go to work in the morning.", zh: "我七点起床，早上上班。" },
      { speaker: "A", en: "Nice to meet you, Li!", zh: "很高兴认识你，李！" },
      { speaker: "B", en: "Nice to meet you too. Goodbye!", zh: "我也很高兴认识你。再见！" },
    ],
    freeTalk: { en: "Free talk for three minutes: you and your day.", zh: "和 Muse 自由聊 3 分钟：聊你和你的一天。Muse 只纠正影响理解的错误，其余最后一起复盘。" },
  },
];

/* ---------------- 状态（localStorage） ---------------- */
const STORAGE_KEY = "english-speaking-pwa-v1";
const defaultState = () => ({
  selectedDay: "d1",
  showChinese: true,
  checks: {},        // { dayId: { taskId: true } }
  ratings: {},       // { itemId: "again" | "ok" | "good" }
  review: [],        // [{ id, text, zh, reason, dayLabel }]
});

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return Object.assign(defaultState(), JSON.parse(raw));
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* 存储不可用时静默 */ }
}

/* ---------------- 工具 ---------------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function currentDay() {
  return WEEK1.find((d) => d.id === state.selectedDay) || WEEK1[0];
}

function dayChecks(dayId) {
  return state.checks[dayId] || {};
}

function isDayComplete(dayId) {
  const c = dayChecks(dayId);
  return SELF_TASKS.concat(AI_TASKS).every((t) => c[t.id]);
}

/* 练习条目注册表：按钮通过 data-item 找到目标句 */
const practiceItems = {};
let practiceSeq = 0;
function registerItem(text, zh, dayLabel) {
  const id = "item-" + (++practiceSeq);
  practiceItems[id] = { text, zh: zh || "", dayLabel: dayLabel || "" };
  return id;
}

/* ---------------- 语音播放（TTS） ----------------
   iOS Safari 需要在用户点击后才能发声，且英文音色可能
   需要等 voiceschanged 后才出现；这里做优雅降级。 */
let englishVoice = null;
function pickVoice() {
  if (!("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices() || [];
  englishVoice =
    voices.find((v) => v.lang === "en-US" && /samantha|zira|google us/i.test(v.name)) ||
    voices.find((v) => v.lang === "en-US") ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) ||
    null;
}
if ("speechSynthesis" in window) {
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

function speak(text, rate) {
  if (!("speechSynthesis" in window)) {
    alert("这台设备不支持语音播放。请换用 Safari / Chrome 打开，或跟读文字并录音自评。");
    return;
  }
  window.speechSynthesis.cancel();
  if (window.speechSynthesis.paused) window.speechSynthesis.resume();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  if (englishVoice) u.voice = englishVoice;
  u.rate = rate || 0.95;
  window.speechSynthesis.speak(u);
}

/* ---------------- 语音识别（有则用，无则录音兜底） ---------------- */
const RecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition || null;

function normalizeWords(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9\s']/g, " ")
    .replace(/'/g, "").split(/\s+/).filter(Boolean);
}

function matchScore(target, heard) {
  const t = normalizeWords(target);
  const h = normalizeWords(heard);
  if (!t.length) return 0;
  const pool = h.slice();
  let hit = 0;
  t.forEach((w) => {
    const i = pool.indexOf(w);
    if (i >= 0) { hit++; pool.splice(i, 1); }
  });
  return Math.round((hit / t.length) * 100);
}

function recognize(item, statusEl, btn) {
  if (!RecognitionCtor) {
    statusEl.textContent = "这台设备不支持语音识别（iPhone 上很常见）。请用「录音」录下自己，播放后和原音对比，再自评。";
    return;
  }
  const rec = new RecognitionCtor();
  rec.lang = "en-US";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  btn.disabled = true;
  statusEl.textContent = "正在听……请大声读出这句英文。";
  rec.onresult = (e) => {
    const heard = e.results[0][0].transcript;
    const score = matchScore(item.text, heard);
    if (score >= 85) {
      statusEl.innerHTML = `听到：“${escapeHtml(heard)}” · <span class="score-good">${score} 分，很棒！</span>`;
    } else if (score >= 70) {
      statusEl.innerHTML = `听到：“${escapeHtml(heard)}” · <span class="score-good">${score} 分</span>，再读一遍会更稳。`;
    } else {
      statusEl.innerHTML = `听到：“${escapeHtml(heard)}” · <span class="score-low">${score} 分</span>，已加入复习本。先听慢速原音，再跟读。`;
      addToReview(item, "跟读检测 " + score + " 分");
    }
  };
  rec.onerror = (e) => {
    statusEl.textContent = e.error === "not-allowed"
      ? "麦克风权限被拒绝。请在浏览器设置里允许麦克风，或改用「录音」。"
      : "没听清（" + e.error + "）。请到安静一点的地方再试，或改用「录音」。";
  };
  rec.onend = () => { btn.disabled = false; };
  try { rec.start(); } catch (err) { btn.disabled = false; statusEl.textContent = "语音识别启动失败，请改用「录音」。"; }
}

/* ---------------- 录音（MediaRecorder 兜底） ---------------- */
let recorder = null;
let recordStream = null;
let recordChunks = [];

async function toggleRecord(item, cardEl, btn, statusEl) {
  if (recorder && recorder.state === "recording") {
    recorder.stop();
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
    statusEl.textContent = "这台设备不支持录音。请大声朗读，并用下方自评记录掌握程度；语音纠错可以在 Muse 对话里发语音完成。";
    return;
  }
  try {
    recordStream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (e) {
    statusEl.textContent = "无法使用麦克风。请在浏览器/系统设置里允许麦克风权限后重试。";
    return;
  }
  recordChunks = [];
  recorder = new MediaRecorder(recordStream);
  recorder.ondataavailable = (e) => { if (e.data.size) recordChunks.push(e.data); };
  recorder.onstop = () => {
    const blob = new Blob(recordChunks, { type: recorder.mimeType || "audio/mp4" });
    const url = URL.createObjectURL(blob);
    let audio = cardEl.querySelector("audio.recording");
    if (!audio) {
      audio = document.createElement("audio");
      audio.className = "recording";
      audio.controls = true;
      audio.setAttribute("aria-label", "你的录音回放");
      cardEl.appendChild(audio);
    }
    audio.src = url;
    btn.innerHTML = '<span class="rec-dot" aria-hidden="true"></span>录音';
    statusEl.textContent = "录好了。点播放听听自己，再点「原音」对比，然后自评。";
    if (recordStream) recordStream.getTracks().forEach((t) => t.stop());
    recorder = null;
  };
  recorder.start();
  btn.innerHTML = '<span class="rec-dot rec-dot-live" aria-hidden="true"></span>停止录音';
  statusEl.textContent = "录音中……读完这句后点「停止录音」。";
}

/* ---------------- 复习本 ---------------- */
function addToReview(item, reason) {
  const exists = state.review.some((r) => r.text === item.text);
  if (!exists) {
    state.review.push({
      id: "rev-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      text: item.text, zh: item.zh, reason: reason, dayLabel: item.dayLabel,
    });
    saveState();
  }
  renderReview();
  updateStats();
}

function removeFromReviewByText(text) {
  state.review = state.review.filter((r) => r.text !== text);
  saveState();
  renderReview();
  updateStats();
}

/* ---------------- 界面图标（内联 SVG，离线可用） ---------------- */
const ICONS = {
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  slow: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 9.5V13l2.6 1.8M9.5 3h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6.5 9.5 17 4 11.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
};

/* ---------------- 练习控件（核心句 & 复习本共用） ---------------- */
function practiceControlsHtml(itemId, withRating) {
  const rating = withRating ? `
    <div class="rating-row" role="group" aria-label="自评">
      <span class="rating-label">自评：</span>
      <button type="button" class="rate-btn" data-action="rate" data-item="${itemId}" data-rate="again">还不行</button>
      <button type="button" class="rate-btn" data-action="rate" data-item="${itemId}" data-rate="ok">差不多</button>
      <button type="button" class="rate-btn" data-action="rate" data-item="${itemId}" data-rate="good">很熟练</button>
    </div>` : "";
  return `
    <div class="practice-row">
      <button type="button" class="btn btn-soft btn-small" data-action="speak" data-item="${itemId}" aria-label="播放原音">${ICONS.speaker}<span>原音</span></button>
      <button type="button" class="btn btn-soft btn-small" data-action="speak-slow" data-item="${itemId}" aria-label="慢速播放">${ICONS.slow}<span>慢速</span></button>
      <button type="button" class="btn btn-primary btn-small" data-action="recognize" data-item="${itemId}">${ICONS.mic}<span>跟读检测</span></button>
      <button type="button" class="btn btn-soft btn-small" data-action="record" data-item="${itemId}"><span class="rec-dot" aria-hidden="true"></span><span>录音</span></button>
    </div>
    <p class="practice-status" role="status"></p>
    ${rating}`;
}

/* 全局按钮委托 */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const item = practiceItems[btn.dataset.item];
  if (!item) return;
  const card = btn.closest(".sentence-card, .review-item, .word-card, .drill, .shadow-item, .roleplay-line") || btn.parentElement;
  const statusEl = card.querySelector(".practice-status") || document.createElement("p");
  const action = btn.dataset.action;

  if (action === "speak") speak(item.text, 0.95);
  else if (action === "speak-slow") speak(item.text, 0.62);
  else if (action === "recognize") recognize(item, statusEl, btn);
  else if (action === "record") toggleRecord(item, card, btn, statusEl);
  else if (action === "rate") {
    const rate = btn.dataset.rate;
    state.ratings[item.text] = rate;
    saveState();
    card.querySelectorAll(".rate-btn").forEach((b) =>
      b.classList.toggle("selected", b.dataset.rate === rate));
    if (rate === "again") {
      addToReview(item, "自评：还不行");
      statusEl.textContent = "已加入复习本，明天先复习它。";
    } else if (rate === "good") {
      removeFromReviewByText(item.text);
      statusEl.textContent = "太好了，这句过关！";
    } else {
      statusEl.textContent = "差不多就再跟读 3 遍，读顺为止。";
    }
  } else if (action === "mastered") {
    removeFromReviewByText(item.text);
  }
});

/* ---------------- 今日视图渲染 ---------------- */
function renderDaySelector() {
  $("#daySelector").innerHTML = WEEK1.map((d) => `
    <button type="button" class="day-btn ${d.id === state.selectedDay ? "active" : ""} ${isDayComplete(d.id) ? "done" : ""}"
      data-day="${d.id}" aria-pressed="${d.id === state.selectedDay}"><span class="day-btn-top">${d.label}${isDayComplete(d.id) ? '<span class="day-check">' + ICONS.check + '</span>' : ''}</span><small>${escapeHtml(d.title)}</small></button>
  `).join("");
  $$("#daySelector .day-btn").forEach((b) => b.addEventListener("click", () => {
    state.selectedDay = b.dataset.day;
    saveState();
    renderToday();
  }));
}

function renderChecklist(el, tasks, dayId) {
  const checks = dayChecks(dayId);
  el.innerHTML = tasks.map((t) => `
    <li class="${checks[t.id] ? "done" : ""}">
      <label>
        <input type="checkbox" data-task="${t.id}" ${checks[t.id] ? "checked" : ""}>
        <span class="mins">${t.mins} 分钟</span>
        <span class="task-text">${escapeHtml(t.text)}</span>
      </label>
    </li>`).join("");
  el.querySelectorAll("input[type=checkbox]").forEach((box) => {
    box.addEventListener("change", () => {
      if (!state.checks[dayId]) state.checks[dayId] = {};
      state.checks[dayId][box.dataset.task] = box.checked;
      saveState();
      renderDaySelector();
      renderDayProgress();
      updateStats();
      box.closest("li").classList.toggle("done", box.checked);
    });
  });
}

function renderDayProgress() {
  const day = currentDay();
  const all = SELF_TASKS.concat(AI_TASKS);
  const done = all.filter((t) => dayChecks(day.id)[t.id]).length;
  const pct = Math.round((done / all.length) * 100);
  $("#dayProgressBar").style.width = pct + "%";
  $("#dayProgressText").textContent = isDayComplete(day.id)
    ? `${day.label} 全部完成，明天继续下一天。`
    : `今日进度：${done} / ${all.length} 个任务（自主 60 分钟 + AI 语音 30 分钟）`;
}

function renderToday() {
  const day = currentDay();
  renderDaySelector();
  $("#dayGoal").textContent = day.goal;
  renderChecklist($("#selfChecklist"), SELF_TASKS, day.id);
  renderChecklist($("#aiChecklist"), AI_TASKS, day.id);
  renderDayProgress();
  $("#copyStatus").textContent = "";

  $("#wordGrid").innerHTML = day.words.map((w) => {
    const id = registerItem(w.en.replace(" / ", ", "), w.zh, day.label);
    return `<div class="word-card">
      <div class="word-main">
        <div class="word-en">${escapeHtml(w.en)}</div>
        <div class="word-zh zh">${escapeHtml(w.zh)}</div>
      </div>
      <button type="button" class="icon-btn" data-action="speak" data-item="${id}" aria-label="听 ${escapeHtml(w.en)} 的发音">${ICONS.speaker}</button>
    </div>`;
  }).join("");

  $("#sentenceList").innerHTML = day.sentences.map((s, i) => {
    const id = registerItem(s.en, s.zh, day.label);
    const saved = state.ratings[s.en];
    return `<div class="sentence-card">
      <div class="sentence-head">
        <span class="sentence-index" aria-hidden="true">${i + 1}</span>
        <div class="sentence-main">
          <p class="sentence-en">${escapeHtml(s.en)}</p>
          <p class="sentence-zh zh">${escapeHtml(s.zh)}</p>
        </div>
      </div>
      ${s.tip ? `<p class="sentence-tip zh"><span class="tip-label">发音提示</span>${escapeHtml(s.tip)}</p>` : ""}
      ${practiceControlsHtml(id, true)}
      ${saved ? `<p class="saved-rating">上次自评 · ${{ again: "还不行", ok: "差不多", good: "很熟练" }[saved]}</p>` : ""}
    </div>`;
  }).join("");

  $("#shadowingList").innerHTML = day.shadowing.map((line) => {
    const id = registerItem(line, "", day.label);
    return `<li class="shadow-item"><span class="shadow-text">${escapeHtml(line)}</span>
      <span class="shadow-actions">
        <button type="button" class="icon-btn" data-action="speak" data-item="${id}" aria-label="播放 ${escapeHtml(line)}">${ICONS.speaker}</button>
        <button type="button" class="icon-btn icon-btn-quiet" data-action="speak-slow" data-item="${id}" aria-label="慢速播放 ${escapeHtml(line)}">${ICONS.slow}</button>
      </span>
    </li>`;
  }).join("");

  $("#drillList").innerHTML = day.drills.map((d) => `
    <div class="drill">
      <p class="drill-pattern">${escapeHtml(d.pattern)} <span class="zh small">${escapeHtml(d.zh)}</span></p>
      ${d.examples.map((ex) => {
        const id = registerItem(ex, "", day.label);
        return `<p class="drill-examples"><span>${escapeHtml(ex)}</span>
          <button type="button" class="icon-btn icon-btn-quiet" data-action="speak" data-item="${id}" aria-label="播放例句 ${escapeHtml(ex)}">${ICONS.speaker}</button></p>`;
      }).join("")}
    </div>`).join("");

  $("#speakingTask").textContent = day.speakingTask.en;
  $("#speakingTaskZh").textContent = day.speakingTask.zh;
  $("#freeTalk").textContent = day.freeTalk.en;
  $("#freeTalkZh").textContent = day.freeTalk.zh;

  $("#roleplayList").innerHTML = day.roleplay.map((line) => {
    const id = registerItem(line.en, line.zh, day.label);
    return `<div class="roleplay-line ${line.speaker === "B" ? "is-b" : "is-a"}">
      <span class="speaker ${line.speaker === "B" ? "b" : ""}" aria-label="角色 ${line.speaker}">${line.speaker}</span>
      <div class="roleplay-bubble">
        <div class="roleplay-row">
          <p class="roleplay-en">${escapeHtml(line.en)}</p>
          <button type="button" class="icon-btn icon-btn-quiet" data-action="speak" data-item="${id}" aria-label="播放这句">${ICONS.speaker}</button>
        </div>
        <p class="zh small roleplay-zh">${escapeHtml(line.zh)}</p>
      </div>
    </div>`;
  }).join("");

  applyChineseToggle();
}

/* ---------------- 阶段地图 ---------------- */
function renderStages() {
  $("#stageList").innerHTML = STAGES.map((s, i) => `
    <div class="stage ${s.current ? "current" : "locked"}">
      <span class="stage-node" aria-hidden="true">${s.current ? (i + 1) : ICONS.lock}</span>
      <div class="stage-body">
        <div class="stage-head">
          <h3>阶段 ${i + 1} · ${escapeHtml(s.title)}</h3>
          <span class="stage-status ${s.current ? "is-current" : ""}">${s.current ? "进行中" : "未解锁"}</span>
        </div>
        <p class="stage-weeks">${escapeHtml(s.weeks)}</p>
        <p class="muted stage-topics">${escapeHtml(s.topics)}</p>
        <p class="gate">${s.current
          ? "第 1 周课程已开放，第 2 周会根据你的薄弱点加入。"
          : "阶段检测过关后解锁；课程会根据你的错误逐周生成。"}</p>
      </div>
    </div>`).join("");
}

/* ---------------- 复习本视图 ---------------- */
function renderReview() {
  const list = $("#reviewList");
  $("#reviewEmpty").classList.toggle("hidden", state.review.length > 0);
  list.innerHTML = state.review.map((r) => {
    const id = registerItem(r.text, r.zh, r.dayLabel);
    return `<div class="review-item">
      <p class="sentence-en">${escapeHtml(r.text)}</p>
      <p class="sentence-zh zh">${escapeHtml(r.zh || "")}</p>
      <p class="muted small">来源：${escapeHtml(r.dayLabel || "")} · ${escapeHtml(r.reason || "")}</p>
      ${practiceControlsHtml(id, false)}
      <div class="practice-row">
        <button type="button" class="btn btn-primary btn-small" data-action="mastered" data-item="${id}">${ICONS.check}<span>已掌握，移出复习本</span></button>
      </div>
    </div>`;
  }).join("");
  applyChineseToggle();
}

/* ---------------- 进度统计 / 中文开关 ---------------- */
function updateStats() {
  const days = WEEK1.filter((d) => isDayComplete(d.id)).length;
  let tasks = 0;
  Object.values(state.checks).forEach((c) =>
    Object.values(c).forEach((v) => { if (v) tasks++; }));
  $("#statDays").textContent = days;
  $("#statTasks").textContent = tasks;
  $("#statReview").textContent = state.review.length;
  const badge = $("#reviewBadge");
  badge.textContent = state.review.length;
  badge.classList.toggle("hidden", state.review.length === 0);
}

function applyChineseToggle() {
  document.body.classList.toggle("hide-zh", !state.showChinese);
  $("#chineseToggle").checked = state.showChinese;
}

$("#chineseToggle").addEventListener("change", (e) => {
  state.showChinese = e.target.checked;
  saveState();
  applyChineseToggle();
});

/* ---------------- 标签页切换 ---------------- */
$$(".tab").forEach((tab) => tab.addEventListener("click", () => {
  $$(".tab").forEach((t) => {
    t.classList.toggle("active", t === tab);
    t.setAttribute("aria-pressed", t === tab ? "true" : "false");
  });
  ["today", "map", "review", "me"].forEach((v) =>
    $("#view-" + v).classList.toggle("hidden", v !== tab.dataset.view));
  window.scrollTo({ top: 0, behavior: "smooth" });
}));

/* ---------------- 计时器 ---------------- */
let timerTotal = 15 * 60;
let timerLeft = timerTotal;
let timerId = null;

function drawTimer() {
  const m = String(Math.floor(timerLeft / 60)).padStart(2, "0");
  const s = String(timerLeft % 60).padStart(2, "0");
  $("#timerDisplay").textContent = `${m}:${s}`;
  $("#timerToggle").textContent = timerId ? "暂停" : (timerLeft < timerTotal && timerLeft > 0 ? "继续" : "开始");
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = 880; gain.gain.value = 0.15;
    osc.start(); osc.stop(ctx.currentTime + 0.6);
  } catch (e) { /* 忽略 */ }
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}

$$(".timer-presets .chip").forEach((chip) => chip.addEventListener("click", () => {
  $$(".timer-presets .chip").forEach((c) => c.classList.toggle("active", c === chip));
  timerTotal = timerLeft = Number(chip.dataset.minutes) * 60;
  clearInterval(timerId); timerId = null;
  drawTimer();
}));

$("#timerToggle").addEventListener("click", () => {
  if (timerId) {
    clearInterval(timerId); timerId = null;
  } else {
    if (timerLeft <= 0) timerLeft = timerTotal;
    timerId = setInterval(() => {
      timerLeft--;
      if (timerLeft <= 0) {
        timerLeft = 0;
        clearInterval(timerId); timerId = null;
        beep();
        $("#timerDisplay").textContent = "00:00 ✓";
        $("#timerToggle").textContent = "再来一次";
        return;
      }
      drawTimer();
    }, 1000);
  }
  drawTimer();
});

$("#timerReset").addEventListener("click", () => {
  clearInterval(timerId); timerId = null;
  timerLeft = timerTotal;
  drawTimer();
});

/* ---------------- 今日小结（发给 Muse 做 AI 带教） ---------------- */
function buildSummary() {
  const day = currentDay();
  const checks = dayChecks(day.id);
  const doneSelf = SELF_TASKS.filter((t) => checks[t.id]).length;
  const doneAi = AI_TASKS.filter((t) => checks[t.id]).length;
  const weak = state.review.length
    ? state.review.map((r) => `- ${r.text}（${r.reason}）`).join("\n")
    : "- 暂无记录，请在带教中帮我找薄弱点";
  return [
    `【英语口语 · 第 1 周 ${day.label}：${day.title}】`,
    `自主学习完成 ${doneSelf}/5，AI 语音完成 ${doneAi}/3。`,
    "",
    "今日核心句：",
    ...day.sentences.map((s, i) => `${i + 1}. ${s.en}`),
    "",
    "我的薄弱句（复习本）：",
    weak,
    "",
    `今日小任务：${day.speakingTask.en}`,
    `情景对话脚本（你扮演 A，我扮演 B）：`,
    ...day.roleplay.map((l) => `${l.speaker}: ${l.en}`),
    "",
    `自由口语话题：${day.freeTalk.en}`,
    "",
    "请按 30 分钟 AI 语音流程带我练：先 10 分钟结构化带教（重教薄弱句，纠错后让我重说），再 10 分钟情景对话，最后 10 分钟自由口语。我接下来会发送语音。",
  ].join("\n");
}

$("#copySummaryBtn").addEventListener("click", async () => {
  const text = buildSummary();
  const status = $("#copyStatus");
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "已复制。打开 Muse 对话，粘贴发送，然后发送你的语音开始带教。";
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      status.textContent = "已复制。打开 Muse 对话，粘贴发送，然后发送你的语音开始带教。";
    } catch (err) {
      status.textContent = "复制失败，请长按下方文字手动复制：";
      const pre = document.createElement("pre");
      pre.textContent = text;
      pre.style.whiteSpace = "pre-wrap";
      status.after(pre);
    }
    ta.remove();
  }
});

/* ---------------- 导出 / 导入 / 重置 ---------------- */
$("#exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "english-speaking-progress.json";
  a.click();
  URL.revokeObjectURL(a.href);
  $("#dataStatus").textContent = "进度已导出。在另一台设备上用「导入进度」打开这个文件即可。";
});

$("#importInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  file.text().then((text) => {
    const data = JSON.parse(text);
    if (!data || typeof data !== "object" || !("checks" in data)) throw new Error("格式不对");
    state = Object.assign(defaultState(), data);
    saveState();
    renderToday(); renderReview(); updateStats();
    $("#dataStatus").textContent = "进度导入成功。";
  }).catch(() => {
    $("#dataStatus").textContent = "导入失败：这不是有效的进度文件。";
  });
  e.target.value = "";
});

$("#resetBtn").addEventListener("click", () => {
  if (!confirm("确定要清空全部学习进度和复习本吗？此操作不能撤销。")) return;
  state = defaultState();
  saveState();
  renderToday(); renderReview(); updateStats();
  $("#dataStatus").textContent = "进度已重置，从 Day 1 重新开始。";
});

/* ---------------- 安装：Android/桌面提示 + iOS 指引 ---------------- */
let deferredInstall = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstall = e;
  $("#installBtn").classList.remove("hidden");
});
$("#installBtn").addEventListener("click", async () => {
  if (!deferredInstall) return;
  deferredInstall.prompt();
  await deferredInstall.userChoice;
  deferredInstall = null;
  $("#installBtn").classList.add("hidden");
});
window.addEventListener("appinstalled", () => $("#installBtn").classList.add("hidden"));

(function showIosInstallHelp() {
  const ua = navigator.userAgent || "";
  const isIos = /iPhone|iPad|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = window.navigator.standalone === true ||
    window.matchMedia("(display-mode: standalone)").matches;
  const dismissed = localStorage.getItem("ios-install-dismissed") === "1";
  if (isIos && !standalone && !dismissed) {
    $("#iosInstall").classList.remove("hidden");
  }
  $("#iosInstallDismiss").addEventListener("click", () => {
    $("#iosInstall").classList.add("hidden");
    try { localStorage.setItem("ios-install-dismissed", "1"); } catch (e) { /* 忽略 */ }
  });
})();

/* ---------------- Service Worker（离线） ---------------- */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => { /* 离线功能不可用时不影响使用 */ });
  });
}

/* ---------------- 初始化 ---------------- */
renderToday();
renderStages();
renderReview();
updateStats();
drawTimer();
