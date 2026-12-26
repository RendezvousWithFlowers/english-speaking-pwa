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
  { weeks: "第 1–2 周", title: "日常交流进阶", topics: "自然寒暄、完整自我介绍、城市与工作、时间安排、习惯喜好、自由对话检测", current: true },
  { weeks: "第 3–4 周", title: "日常办事", topics: "吃饭点餐、购物问价、交通出行、问路指路" },
  { weeks: "第 5–6 周", title: "谈论生活", topics: "作息、工作与家庭、昨天做了什么、明天计划什么" },
  { weeks: "第 7–8 周", title: "解决问题", topics: "预约、酒店入住、身体不适、礼貌地提出请求" },
  { weeks: "第 9–10 周", title: "社交聊天", topics: "喜好与观点、讲一段经历、未来计划、追问对方" },
  { weeks: "第 11–12 周", title: "综合实战", topics: "无稿情景对话、完整讲一件事、模拟电话沟通、结业检测" },
];

/* ---------------- 每日任务结构 ---------------- */
const SELF_TASKS = [
  { id: "review", mins: 5, text: "复习：打开「复习本」，薄弱句先听原音，再用自己的情况改说一遍" },
  { id: "listen", mins: 15, text: "听力与影子跟读：以正常语速跟读，注意连读和重音，尽量贴住原音" },
  { id: "learn", mins: 15, text: "学新内容：今日词组 + 5 个核心句，每个词组自己造一个真实的句子" },
  { id: "drills", mins: 15, text: "句型替换：用自己的真实情况完成替换，大声说，不要只看" },
  { id: "task", mins: 10, text: "今日小任务：不看脚本录音说 1 分钟左右，用自己的真实情况" },
];

const AI_TASKS = [
  { id: "reteach", mins: 10, text: "结构化带教：Muse 根据你的语音转写纠错并示范，你用新句子重说" },
  { id: "roleplay", mins: 10, text: "情景对话：按脚本角色扮演，第二遍脱稿并加入自己的真实信息" },
  { id: "freetalk", mins: 10, text: "自由口语：围绕今日话题说观点和理由，错误集中复盘" },
];

/* ---------------- 第 1 周课程（A1+ 向 A2 过渡） ----------------
   每日结构：goal 目标 / words 单词(≤10) / sentences 核心句(5)
   shadowing 跟读 / drills 替换练习 / speakingTask 小任务
   roleplay 情景脚本 / freeTalk 自由话题
   例句中的 Li、Shanghai、年龄等请替换成自己的真实信息。 */
const WEEK1 = [
  {
    id: "d1", label: "Day 1", title: "自然打招呼与寒暄",
    goal: "今天目标：不用课本式问答，能自然地打招呼、聊聊近况，并礼貌地结束对话。",
    words: [
      { en: "How's it going?", zh: "最近怎么样？（比 How are you 更口语）" },
      { en: "pretty good", zh: "挺好的" },
      { en: "not bad", zh: "还不错" },
      { en: "a little tired", zh: "有点累" },
      { en: "actually", zh: "其实（让语气更自然）" },
      { en: "by the way", zh: "对了；顺便说一下" },
      { en: "recently", zh: "最近" },
      { en: "busy", zh: "忙的" },
      { en: "weekend", zh: "周末" },
      { en: "see you around", zh: "回头见（随意告别）" },
    ],
    sentences: [
      { en: "Hi, I'm Li. It's really nice to meet you.", zh: "嗨，我是李。真的很高兴认识你。", tip: "I'm Li 比 My name is Li 更自然；really 加强语气。" },
      { en: "How's it going? I'm pretty good, thanks.", zh: "最近怎么样？我挺好的，谢谢。", tip: "How's it going 连读成一个整体，不要逐词停顿。" },
      { en: "I'm a little tired today because I worked late last night.", zh: "我今天有点累，因为昨晚工作到很晚。", tip: "because 后面接原因；worked 是过去式，表示昨晚已经发生。" },
      { en: "Where are you from? I'm from China, and I live in Shanghai now.", zh: "你来自哪里？我来自中国，现在住在上海。", tip: "and 连接两个信息；now 放在句尾很自然。（城市换成你自己的）" },
      { en: "It was great talking to you. See you tomorrow.", zh: "和你聊天很愉快。明天见。", tip: "It was great talking to you 是告别时的自然说法。" },
    ],
    shadowing: [
      "Hi, I'm Li. It's really nice to meet you.",
      "How's it going? I'm pretty good, thanks. What about you?",
      "Actually, I'm a little tired today because I worked late last night.",
      "I've been pretty busy recently, but I'm looking forward to the weekend.",
      "It was great talking to you. See you around!",
    ],
    drills: [
      { pattern: "I'm ___ because ___.", zh: "说状态 + 原因，换三种说法", examples: ["I'm a little tired because I worked late last night.", "I'm pretty good because I slept well.", "I'm busy today because I have a lot of work."] },
      { pattern: "How's it going? I'm ___, thanks. What about you?", zh: "回答后反问对方", examples: ["How's it going? I'm pretty good, thanks. What about you?", "How's it going? Not bad, thanks. What about you?"] },
      { pattern: "It was great ___. See you ___!", zh: "自然告别", examples: ["It was great talking to you. See you tomorrow!", "It was great meeting you. See you around!"] },
    ],
    speakingTask: { en: "Introduce yourself in 4-6 sentences. Don't read the script; use your own real situation.", zh: "不要照着读，用自己的真实情况说 4–6 句：你是谁、最近怎么样、为什么、来自哪里、现在住在哪里。录音完成。" },
    roleplay: [
      { speaker: "A", en: "Hi! I don't think we've met before. I'm Anna.", zh: "嗨！我们好像还没见过。我是 Anna。" },
      { speaker: "B", en: "Hi, Anna. I'm Li. It's really nice to meet you.", zh: "嗨，Anna。我是李。真的很高兴认识你。" },
      { speaker: "A", en: "Nice to meet you too. How's it going?", zh: "我也很高兴认识你。最近怎么样？" },
      { speaker: "B", en: "Pretty good, thanks. A little busy recently, but I'm OK. What about you?", zh: "挺好的，谢谢。最近有点忙，但还好。你呢？" },
      { speaker: "A", en: "I'm good. By the way, where are you from?", zh: "我很好。对了，你来自哪里？" },
      { speaker: "B", en: "I'm from China, and I live in Shanghai now.", zh: "我来自中国，现在住在上海。（换成你的城市）" },
      { speaker: "A", en: "Really? I've always wanted to visit Shanghai.", zh: "真的吗？我一直想去上海看看。" },
      { speaker: "B", en: "You should! It's a great city, especially on weekends.", zh: "你应该去！那是个很棒的城市，尤其是周末。" },
      { speaker: "A", en: "It was great talking to you, Li. See you around!", zh: "和你聊天很愉快，李。回头见！" },
      { speaker: "B", en: "You too, Anna. See you tomorrow.", zh: "我也是，Anna。明天见。" },
    ],
    freeTalk: { en: "How has your week been so far, and why?", zh: "你这周过得怎么样？为什么？不要只说 fine，要说出原因，并试着反问 Muse：What about you?" },
  },
  {
    id: "d2", label: "Day 2", title: "更完整地介绍自己",
    goal: "今天目标：能介绍自己的背景、学英语的原因和兴趣，并自然地请对方说慢一点。",
    words: [
      { en: "originally", zh: "最初；原本" },
      { en: "currently", zh: "目前；现在" },
      { en: "for work", zh: "因为工作" },
      { en: "in my free time", zh: "在我空闲的时候" },
      { en: "interested in", zh: "对……感兴趣" },
      { en: "improve", zh: "提高；进步" },
      { en: "practice", zh: "练习" },
      { en: "conversation", zh: "对话；交谈" },
      { en: "confident", zh: "自信的" },
      { en: "step by step", zh: "一步一步地" },
    ],
    sentences: [
      { en: "Hi, I'm Li. I'm originally from China, and I currently live in Shanghai.", zh: "嗨，我是李。我原本来自中国，目前住在上海。", tip: "originally / currently 让介绍立刻有了层次。（城市换成你自己的）" },
      { en: "I'm learning English because I want to travel and talk to people from other countries.", zh: "我在学英语，因为我想旅行，并和来自其他国家的人交谈。", tip: "because 后接完整原因；want to 后加动词原形。" },
      { en: "My English isn't very good yet, but I'm practicing a little every day.", zh: "我的英语还不太好，但我每天都在练习一点。", tip: "yet 放在句尾表示“还（没有）”；but 转折很自然。" },
      { en: "Could you speak a bit more slowly, please? I'm still getting used to listening to English.", zh: "你能说得稍微慢一点吗？我还在适应听英语。", tip: "Could you...? 比 Please speak slowly 更礼貌自然；a bit 是“一点点”。" },
      { en: "In my free time, I enjoy listening to music, and I'd like to become more confident when I speak.", zh: "空闲时我喜欢听音乐，我希望自己说话时能更自信。", tip: "enjoy 后加 -ing；I'd like to 是 I would like to 的缩写。" },
    ],
    shadowing: [
      "I'm originally from China, and I currently live in Shanghai.",
      "I'm learning English because I want to travel more in the future.",
      "My English isn't very good yet, but I'm improving step by step.",
      "Could you speak a bit more slowly, please? I'm still getting used to it.",
      "In my free time, I enjoy music, movies, and spending time with friends.",
    ],
    drills: [
      { pattern: "I'm learning English because ___.", zh: "说出你学英语的真实原因", examples: ["I'm learning English because I want to travel.", "I'm learning English because it's useful for my work.", "I'm learning English because I enjoy talking to new people."] },
      { pattern: "I'm interested in ___ because ___.", zh: "兴趣 + 原因", examples: ["I'm interested in music because it helps me relax.", "I'm interested in movies because I love good stories."] },
      { pattern: "My English isn't ___ yet, but ___.", zh: "承认不足 + 正在努力", examples: ["My English isn't very good yet, but I'm practicing every day.", "My listening isn't great yet, but it's getting better."] },
    ],
    speakingTask: { en: "Give a fuller self-introduction in 5-6 sentences. Don't read the script; use your own real situation.", zh: "不要照着读，用自己的真实情况说 5–6 句：来自哪里、现在住哪、为什么学英语、空闲喜欢做什么、希望达到什么水平。录音完成。" },
    roleplay: [
      { speaker: "A", en: "So, Li, tell me a little about yourself.", zh: "那么，李，简单介绍一下你自己吧。" },
      { speaker: "B", en: "Sure. I'm originally from China, and I currently live in Shanghai.", zh: "好的。我原本来自中国，目前住在上海。（换成你的情况）" },
      { speaker: "A", en: "Interesting. And why are you learning English?", zh: "有意思。那你为什么学英语？" },
      { speaker: "B", en: "Because I want to travel and have real conversations with people.", zh: "因为我想旅行，并能和人进行真正的对话。" },
      { speaker: "A", en: "That's a great reason. How long have you been learning?", zh: "这个理由很好。你学了多久了？" },
      { speaker: "B", en: "Not very long, so my English isn't very good yet. But I practice every day.", zh: "没多久，所以我的英语还不太好。但我每天都练习。" },
      { speaker: "A", en: "You're doing well. What do you like doing in your free time?", zh: "你做得很好。你空闲时喜欢做什么？" },
      { speaker: "B", en: "I enjoy listening to music. It helps me relax after work.", zh: "我喜欢听音乐。它能帮我在工作后放松。" },
      { speaker: "A", en: "Me too! We should talk more often.", zh: "我也是！我们应该多聊聊。" },
      { speaker: "B", en: "I'd like that. It would really help my English.", zh: "我很愿意。那对我的英语会很有帮助。" },
    ],
    freeTalk: { en: "Why do you want to improve your English, and what is the hardest part for you?", zh: "你为什么想提高英语？对你来说最难的是什么（听力、开口、词汇）？说出原因，不要只给单词式回答。" },
  },
  {
    id: "d3", label: "Day 3", title: "城市与居住生活",
    goal: "今天目标：能谈自己住在哪里、为什么喜欢或不喜欢这座城市，并和对方比较。",
    words: [
      { en: "moved to", zh: "搬到了" },
      { en: "neighborhood", zh: "社区；街区" },
      { en: "convenient", zh: "方便的" },
      { en: "crowded", zh: "拥挤的" },
      { en: "quiet", zh: "安静的" },
      { en: "nearby", zh: "在附近" },
      { en: "downtown", zh: "市中心" },
      { en: "traffic", zh: "交通；车流" },
      { en: "get around", zh: "出行；到处走动" },
      { en: "exciting", zh: "令人兴奋的；有活力的" },
    ],
    sentences: [
      { en: "I'm originally from China, but I moved to Shanghai a few years ago for work.", zh: "我原本来自中国，但几年前因为工作搬到了上海。", tip: "a few years ago 是“几年前”；for work 说明原因。（按你的情况改）" },
      { en: "I live in a quiet neighborhood, and there are shops and restaurants nearby, so it's very convenient.", zh: "我住在一个安静的社区，附近有商店和餐馆，所以非常方便。", tip: "so 引出结果；there are 后接复数。" },
      { en: "The traffic can be terrible in the morning, so I usually leave home a little early.", zh: "早上交通可能很糟糕，所以我通常会早一点出门。", tip: "can be 表示“有时会”；a little early 是“稍微早一点”。" },
      { en: "I like living here because the city is exciting, but sometimes it's too crowded for me.", zh: "我喜欢住在这里，因为这座城市很有活力，但有时对我来说太拥挤了。", tip: "because 给理由，but 给转折，一句话有正反两面。" },
      { en: "What about you? Do you live near here, or did you come from another city?", zh: "你呢？你住在附近，还是从另一个城市来的？", tip: "or 连接两个选择，问句立刻自然起来。" },
    ],
    shadowing: [
      "I moved here a few years ago, and I really like living in this city.",
      "My neighborhood is quiet, but it's still close to downtown.",
      "It's easy to get around here because the subway is very convenient.",
      "The city is exciting, although the traffic is sometimes terrible.",
      "What about you? Do you prefer big cities or small towns?",
    ],
    drills: [
      { pattern: "I moved to ___ because ___.", zh: "搬家 + 原因（没搬过就说 I have always lived in...）", examples: ["I moved to Shanghai because of my work.", "I moved here because I wanted a change."] },
      { pattern: "I like living here because ___, but sometimes ___.", zh: "优点 + 缺点", examples: ["I like living here because it's convenient, but sometimes it's too crowded.", "I like living here because there's a lot to do, but sometimes it's too noisy."] },
      { pattern: "It's convenient because ___.", zh: "解释为什么方便", examples: ["It's convenient because there are shops nearby.", "It's convenient because the subway station is close to my home."] },
    ],
    speakingTask: { en: "Talk about where you live in 5-6 sentences. Don't read the script; use your own real situation.", zh: "不要照着读，用自己的真实情况说 5–6 句：住在哪个城市/社区、附近有什么、交通如何、喜欢和不喜欢的地方。录音完成。" },
    roleplay: [
      { speaker: "A", en: "So how long have you lived in Shanghai?", zh: "那么你在上海住了多久了？" },
      { speaker: "B", en: "A few years. I moved here for work, and I like it a lot.", zh: "几年了。我因为工作搬来这里，我很喜欢这里。（按你的情况改）" },
      { speaker: "A", en: "What's your neighborhood like?", zh: "你住的社区怎么样？" },
      { speaker: "B", en: "It's quiet, but there are shops and restaurants nearby, so it's convenient.", zh: "很安静，但附近有商店和餐馆，所以很方便。" },
      { speaker: "A", en: "That sounds nice. Is the traffic bad?", zh: "听起来不错。交通糟糕吗？" },
      { speaker: "B", en: "In the morning, yes. That's why I usually leave home early.", zh: "早上是的。所以我通常早出门。" },
      { speaker: "A", en: "Do you think you'll stay here for a long time?", zh: "你觉得你会在这里住很久吗？" },
      { speaker: "B", en: "Probably. The city is exciting, although it's sometimes too crowded.", zh: "很可能。这座城市很有活力，虽然有时太拥挤。" },
      { speaker: "A", en: "I understand. Big cities are never boring, right?", zh: "我理解。大城市从来不会无聊，对吧？" },
      { speaker: "B", en: "Exactly. There's always something to do on weekends.", zh: "没错。周末总有事情可做。" },
    ],
    freeTalk: { en: "What do you like and dislike about your city? Would you ever move to another city?", zh: "你喜欢和不喜欢你的城市什么？你会考虑搬到另一个城市吗？给出理由，用 because 和 but。" },
  },
  {
    id: "d4", label: "Day 4", title: "工作、家人与周末",
    goal: "今天目标：能谈工作的忙碌程度、与家人的关系，以及周末如何安排。",
    words: [
      { en: "full-time", zh: "全职的" },
      { en: "weekday", zh: "工作日" },
      { en: "colleague", zh: "同事" },
      { en: "meeting", zh: "会议" },
      { en: "day off", zh: "休息日" },
      { en: "spend time with", zh: "花时间陪伴" },
      { en: "close to", zh: "和……关系亲近" },
      { en: "keep in touch", zh: "保持联系" },
      { en: "get together", zh: "聚一聚" },
      { en: "relax", zh: "放松" },
    ],
    sentences: [
      { en: "I work full-time, so my weekdays are usually quite busy, but I try to relax on weekends.", zh: "我全职工作，所以工作日通常很忙，但我尽量在周末放松。", tip: "so 和 but 在一句话里，信息量立刻上来。" },
      { en: "I live with my family, and we often have dinner together when everyone is free.", zh: "我和家人住在一起，大家有空时我们经常一起吃晚饭。", tip: "when 引导时间；everyone 后用 is。" },
      { en: "I'm quite close to my parents, so we talk almost every day.", zh: "我和父母关系很亲近，所以我们几乎每天都聊天。", tip: "close to 表示关系亲近；almost every day 是“几乎每天”。" },
      { en: "I have one brother, and although we live in different cities, we still keep in touch.", zh: "我有一个兄弟，虽然我们住在不同的城市，但我们仍然保持联系。", tip: "although 是“虽然”，后面不要再加 but。（按你的家庭情况改）" },
      { en: "On my day off, I like to spend time with my family because I don't see them much during the week.", zh: "休息日我喜欢陪家人，因为工作日我不太能见到他们。", tip: "On my day off 放句首；don't see them much 是自然说法。" },
    ],
    shadowing: [
      "My weekdays are busy, so I really enjoy my weekends.",
      "I have meetings almost every day, but my colleagues are very friendly.",
      "We try to get together as a family at least once a month.",
      "Although work is busy, I always make time for my family.",
      "On my day off, I just want to relax and do nothing.",
    ],
    drills: [
      { pattern: "Although ___, I still ___.", zh: "虽然……仍然……", examples: ["Although I'm busy, I still practice English every day.", "Although we live in different cities, we still keep in touch."] },
      { pattern: "On my day off, I ___ because ___.", zh: "休息日安排 + 原因", examples: ["On my day off, I spend time with my family because I miss them.", "On my day off, I stay home because I need to rest."] },
      { pattern: "I'm close to ___ because ___.", zh: "和谁亲近 + 原因", examples: ["I'm close to my mother because we talk every day.", "I'm close to my sister because we have a lot in common."] },
    ],
    speakingTask: { en: "Talk about your work and family in 5-6 sentences. Don't read the script; use your own real situation.", zh: "不要照着读，用自己的真实情况说 5–6 句：工作忙不忙、和家人关系如何、休息日做什么。录音完成。" },
    roleplay: [
      { speaker: "A", en: "How's work going these days?", zh: "最近工作怎么样？" },
      { speaker: "B", en: "Pretty busy, actually. I have meetings almost every day.", zh: "其实挺忙的。我几乎每天都有会议。" },
      { speaker: "A", en: "That sounds tiring. Do you get weekends off?", zh: "听起来很累。你周末休息吗？" },
      { speaker: "B", en: "Usually, yes. On my day off, I like to spend time with my family.", zh: "通常休息。休息日我喜欢陪家人。" },
      { speaker: "A", en: "Are you close to your family?", zh: "你和家人关系亲近吗？" },
      { speaker: "B", en: "Yes, quite close. We talk almost every day, even when I'm busy.", zh: "是的，很亲近。即使我忙，我们也几乎每天聊天。" },
      { speaker: "A", en: "That's really nice. Do you have any brothers or sisters?", zh: "那真好。你有兄弟姐妹吗？" },
      { speaker: "B", en: "I have one brother. We live in different cities, but we keep in touch.", zh: "我有一个兄弟。我们住在不同的城市，但保持联系。（按你的情况改）" },
      { speaker: "A", en: "Family time is important, isn't it?", zh: "家庭时间很重要，不是吗？" },
      { speaker: "B", en: "It really is. Work is important too, but family comes first.", zh: "确实如此。工作也重要，但家庭第一。" },
    ],
    freeTalk: { en: "Is work-life balance important to you? How do you spend time with your family?", zh: "工作与生活的平衡对你重要吗？你如何陪伴家人？说出你的看法和理由。" },
  },
  {
    id: "d5", label: "Day 5", title: "时间、安排与计划",
    goal: "今天目标：能自然地谈时间安排、约见面，并说明自己什么时候有空、什么时候忙。",
    words: [
      { en: "around", zh: "大约（时间）" },
      { en: "appointment", zh: "预约；约会" },
      { en: "schedule", zh: "日程；安排" },
      { en: "this weekend", zh: "这个周末" },
      { en: "next week", zh: "下周" },
      { en: "plan to", zh: "计划做" },
      { en: "half past", zh: "……点半" },
      { en: "works for you", zh: "对你方便；适合你" },
      { en: "free", zh: "有空的" },
      { en: "might", zh: "可能；也许" },
    ],
    sentences: [
      { en: "I usually get up at around seven thirty, but on weekends I sleep a little later.", zh: "我通常七点半左右起床，但周末会睡得稍晚一点。", tip: "around 表示“大约”；a little later 是“稍晚一点”。" },
      { en: "I have an appointment at three fifteen, so I need to leave home before two thirty.", zh: "我三点十五分有个预约，所以我需要在两点半之前出门。", tip: "时间直接读数字：three fifteen；before 是“在……之前”。" },
      { en: "This weekend, I'm planning to meet a friend, and we might have dinner together on Saturday evening.", zh: "这个周末我计划见一个朋友，我们可能周六晚上一起吃晚饭。", tip: "I'm planning to 是“正计划”；might 表示不确定。" },
      { en: "What time works for you? I'm free after six, but I'm busy in the afternoon.", zh: "你什么时间方便？我六点之后有空，但下午很忙。", tip: "What time works for you? 是约时间最自然的问法。" },
      { en: "My phone number is 138 0000 0000, but please text me first because I don't always answer calls from new numbers.", zh: "我的电话号码是 138 0000 0000，但请先给我发短信，因为我不总是接陌生号码的电话。", tip: "这是例子号码，换成你的；不要把真号码告诉陌生人。text 是“发短信”。" },
    ],
    shadowing: [
      "I'm free after six, but I'm busy in the afternoon.",
      "What time works for you? How about Saturday evening?",
      "I'm planning to visit my parents next week.",
      "I need to leave a little early because I have an appointment.",
      "Let's meet at around seven thirty, if that works for you.",
    ],
    drills: [
      { pattern: "I'm planning to ___ this weekend because ___.", zh: "周末计划 + 原因", examples: ["I'm planning to meet a friend this weekend because we haven't seen each other for a while.", "I'm planning to stay home this weekend because I'm tired."] },
      { pattern: "I'm free after ___, but I'm busy ___.", zh: "有空与忙的时间对比", examples: ["I'm free after six, but I'm busy in the afternoon.", "I'm free on Sunday, but I'm busy on Saturday."] },
      { pattern: "I need to ___ before ___ because ___.", zh: "截止时间 + 原因", examples: ["I need to leave before two thirty because I have an appointment.", "I need to finish this today because tomorrow is my day off."] },
    ],
    speakingTask: { en: "Talk about your schedule and plans in 5-6 sentences. Don't read the script; use your own real situation.", zh: "不要照着读，用自己的真实情况说 5–6 句：通常几点起床、今天有什么安排、这个周末计划做什么、什么时候有空。录音完成。" },
    roleplay: [
      { speaker: "A", en: "Hey, are you free this weekend? We should get together.", zh: "嘿，你这个周末有空吗？我们应该聚一聚。" },
      { speaker: "B", en: "I'd love to. I'm busy on Saturday afternoon, but I'm free in the evening.", zh: "我很愿意。我周六下午忙，但晚上有空。" },
      { speaker: "A", en: "Great. What time works for you?", zh: "太好了。你什么时间方便？" },
      { speaker: "B", en: "How about around seven thirty? We could have dinner together.", zh: "七点半左右怎么样？我们可以一起吃晚饭。" },
      { speaker: "A", en: "That works for me. Do you know a good restaurant nearby?", zh: "我可以。你知道附近有什么好餐馆吗？" },
      { speaker: "B", en: "There's a nice place near my home. The food is great, and it's not too expensive.", zh: "我家附近有一家不错的店。食物很好，而且不太贵。" },
      { speaker: "A", en: "Perfect. Should I call you when I arrive?", zh: "太好了。我到的时候给你打电话吗？" },
      { speaker: "B", en: "Please text me first, because I might be on my way there.", zh: "请先给我发短信，因为我可能正在路上。" },
      { speaker: "A", en: "No problem. See you on Saturday, then!", zh: "没问题。那周六见！" },
      { speaker: "B", en: "See you then. I'm really looking forward to it.", zh: "到时见。我真的很期待。" },
    ],
    freeTalk: { en: "What are your plans for this weekend and next week? Why?", zh: "你这个周末和下周有什么计划？为什么这样安排？用 I'm planning to 和 because。" },
  },
  {
    id: "d6", label: "Day 6", title: "习惯、喜好与日常节奏",
    goal: "今天目标：能比较工作日与周末的作息，表达偏好并说明理由。",
    words: [
      { en: "usually", zh: "通常" },
      { en: "wake up", zh: "醒来" },
      { en: "have breakfast", zh: "吃早餐" },
      { en: "on my way to work", zh: "在上班路上" },
      { en: "after work", zh: "下班后" },
      { en: "prefer", zh: "更喜欢" },
      { en: "instead of", zh: "而不是；代替" },
      { en: "every now and then", zh: "偶尔" },
      { en: "stay up late", zh: "熬夜" },
      { en: "routine", zh: "日常习惯；作息" },
    ],
    sentences: [
      { en: "I usually wake up at seven, and I have a simple breakfast before I go to work.", zh: "我通常七点醒来，上班前吃一顿简单的早餐。", tip: "before I go to work 是“在我去上班之前”。" },
      { en: "I prefer tea to coffee because coffee sometimes makes me feel nervous.", zh: "比起咖啡我更喜欢茶，因为咖啡有时让我感到紧张。", tip: "prefer A to B 是固定结构；makes me feel 是“让我感到”。" },
      { en: "After work, I like to relax at home, but every now and then I go out with friends.", zh: "下班后我喜欢在家放松，但偶尔也会和朋友出去。", tip: "every now and then 是很自然的“偶尔”。" },
      { en: "I try not to stay up too late on weekdays because I need to get up early the next morning.", zh: "工作日我尽量不熬夜太晚，因为第二天早上需要早起。", tip: "try not to 是“尽量不”；the next morning 是“第二天早上”。" },
      { en: "On weekends, my routine is different: I sleep later, and I spend more time doing things I enjoy.", zh: "周末我的作息不一样：我睡得更晚，花更多时间做喜欢的事情。", tip: "spend time doing 是“花时间做某事”的固定搭配。" },
    ],
    shadowing: [
      "I usually listen to music on my way to work.",
      "I prefer staying home instead of going out on rainy days.",
      "After work, I'm usually tired, so I just want to relax.",
      "Every now and then, I stay up late watching movies.",
      "My weekend routine is much slower than my weekday routine.",
    ],
    drills: [
      { pattern: "I prefer ___ to ___ because ___.", zh: "偏好对比 + 原因", examples: ["I prefer tea to coffee because it's healthier.", "I prefer staying home to going out because I like quiet evenings."] },
      { pattern: "I usually ___, but on weekends I ___.", zh: "工作日 vs 周末", examples: ["I usually get up at seven, but on weekends I sleep later.", "I usually cook at home, but on weekends I eat out with friends."] },
      { pattern: "After work, I ___ instead of ___.", zh: "下班后做什么、不做什么", examples: ["After work, I relax at home instead of going out.", "After work, I take a walk instead of watching TV."] },
    ],
    speakingTask: { en: "Describe your routine and preferences in 5-6 sentences. Don't read the script; use your own real situation.", zh: "不要照着读，用自己的真实情况说 5–6 句：工作日作息、周末有什么不同、你偏好什么以及为什么。录音完成。" },
    roleplay: [
      { speaker: "A", en: "Are you a morning person or a night person?", zh: "你是早起型还是夜猫子型？" },
      { speaker: "B", en: "I'm more of a morning person. I usually wake up at seven.", zh: "我更偏向早起型。我通常七点醒来。" },
      { speaker: "A", en: "Really? I stay up late almost every night.", zh: "真的吗？我几乎每天晚上都熬夜。" },
      { speaker: "B", en: "I try not to do that on weekdays because I get tired at work.", zh: "工作日我尽量不那样，因为上班时会累。" },
      { speaker: "A", en: "What do you usually do after work?", zh: "你下班后通常做什么？" },
      { speaker: "B", en: "I like to relax at home. Every now and then, I go out with friends.", zh: "我喜欢在家放松。偶尔和朋友出去。" },
      { speaker: "A", en: "Do you drink coffee in the morning?", zh: "你早上喝咖啡吗？" },
      { speaker: "B", en: "Actually, I prefer tea. Coffee sometimes makes me nervous.", zh: "其实我更喜欢茶。咖啡有时让我紧张。" },
      { speaker: "A", en: "Interesting. And what about weekends?", zh: "有意思。那周末呢？" },
      { speaker: "B", en: "Weekends are different. I sleep later and do things I enjoy.", zh: "周末不一样。我睡得更晚，做喜欢的事情。" },
    ],
    freeTalk: { en: "Are you a morning person or a night person? Which part of the day do you enjoy most, and why?", zh: "你是早起型还是夜猫子型？你最喜欢一天中的哪个时段？为什么？用 prefer 和 because。" },
  },
  {
    id: "d7", label: "Day 7", title: "本周综合检测：完整自我介绍",
    goal: "今天目标：不看脚本，用 6–8 句连贯地介绍自己，并完成一次自由对话检测。",
    words: [
      { en: "so far", zh: "到目前为止" },
      { en: "background", zh: "背景；经历" },
      { en: "daily routine", zh: "日常作息" },
      { en: "in my opinion", zh: "在我看来" },
      { en: "for example", zh: "例如" },
      { en: "make mistakes", zh: "犯错误" },
      { en: "keep practicing", zh: "坚持练习" },
      { en: "in the future", zh: "将来" },
      { en: "hope to", zh: "希望能" },
      { en: "confidently", zh: "自信地" },
    ],
    sentences: [
      { en: "Hi everyone, I'm Li. I'm originally from China, and I currently live in Shanghai.", zh: "大家好，我是李。我原本来自中国，目前住在上海。", tip: "开场一句交代名字、来源、现居地。（城市换成你自己的）" },
      { en: "I'm learning English because I want to travel more and communicate with people from different countries.", zh: "我在学英语，因为我想多旅行，并和来自不同国家的人交流。", tip: "communicate with 是“与……交流”，比 talk to 更正式一点。" },
      { en: "I work full-time, so I'm busy on weekdays, but I still practice English for a short time every day.", zh: "我全职工作，所以工作日很忙，但我仍然每天练习一小会儿英语。", tip: "for a short time 是“短时间”；still 表示“仍然”。" },
      { en: "In my free time, I enjoy music and spending time with my family, especially on weekends.", zh: "空闲时我喜欢音乐和陪伴家人，尤其是在周末。", tip: "especially 是“尤其”，放在句尾补充强调。" },
      { en: "My English isn't perfect yet, but I'm improving step by step, and I hope to speak more confidently in the future.", zh: "我的英语还不完美，但我在一步步进步，希望将来能说得更自信。", tip: "isn't perfect yet + but + 希望，是很好的收尾结构。" },
    ],
    shadowing: [
      "So far, learning English has been challenging, but also a lot of fun.",
      "In my opinion, speaking a little every day is better than studying once a week.",
      "I still make mistakes, but I keep practicing because I want to improve.",
      "For example, I practice with an AI coach for thirty minutes every day.",
      "In the future, I hope to travel and use English with confidence.",
    ],
    drills: [
      { pattern: "Full introduction: name → background → work → free time → goal.", zh: "按顺序串成完整介绍，不看脚本", examples: ["I'm Li. I'm originally from China and I live in Shanghai now. I work full-time. In my free time, I enjoy music. I hope to speak English confidently in the future."] },
      { pattern: "In my opinion, ___ because ___. For example, ___.", zh: "观点 + 原因 + 例子", examples: ["In my opinion, daily practice is important because small steps add up. For example, I practice for thirty minutes every day."] },
      { pattern: "So far, ___ has been ___, but ___.", zh: "回顾进展 + 转折", examples: ["So far, learning English has been challenging, but I'm enjoying it.", "So far, this week has been busy, but I've learned a lot."] },
    ],
    speakingTask: { en: "Mini-check: introduce yourself for 1-2 minutes in 6-8 connected sentences. Don't read the script; use your own real situation.", zh: "小检测：不要照着读，用自己的真实情况说 1–2 分钟、6–8 句连贯的自我介绍（背景、工作、家人、作息、喜好、学英语目标）。关掉中文显示，录音后把卡住的句子记进复习本。" },
    roleplay: [
      { speaker: "A", en: "Hi! I don't think we've met. I'm Anna. What's your name?", zh: "嗨！我们好像还没见过。我是 Anna。你叫什么名字？" },
      { speaker: "B", en: "Hi, Anna. I'm Li. It's really nice to meet you.", zh: "嗨，Anna。我是李。真的很高兴认识你。" },
      { speaker: "A", en: "Nice to meet you too. Where are you from?", zh: "我也很高兴认识你。你来自哪里？" },
      { speaker: "B", en: "I'm originally from China, and I currently live in Shanghai.", zh: "我原本来自中国，目前住在上海。（换成你的情况）" },
      { speaker: "A", en: "What do you do there?", zh: "你在那里做什么工作？" },
      { speaker: "B", en: "I work full-time, so my weekdays are quite busy.", zh: "我全职工作，所以工作日相当忙。" },
      { speaker: "A", en: "And what do you enjoy doing on weekends?", zh: "那你周末喜欢做什么？" },
      { speaker: "B", en: "I enjoy music and spending time with my family.", zh: "我喜欢音乐和陪伴家人。" },
      { speaker: "A", en: "Your English is pretty good, by the way!", zh: "顺便说一下，你的英语挺好的！" },
      { speaker: "B", en: "Thank you! It's not perfect yet, but I'm improving step by step.", zh: "谢谢！还不完美，但我在一步步进步。" },
    ],
    freeTalk: { en: "Free talk for 3-5 minutes: your life, your English learning, and your future plans.", zh: "和 Muse 自由聊 3–5 分钟：你的生活、英语学习和未来计划。Muse 会追问，只纠正影响理解的错误，其余最后复盘。" },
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
      statusEl.innerHTML = `听到：“${escapeHtml(heard)}” · <span class="score-good">${score} 分，很好。</span>`;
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
    btn.innerHTML = '<span class="rec-dot" aria-hidden="true"></span><span>录音</span>';
    statusEl.textContent = "录好了。点播放听听自己，再点「原音」对比，然后自评。";
    if (recordStream) recordStream.getTracks().forEach((t) => t.stop());
    recorder = null;
  };
  recorder.start();
  btn.innerHTML = '<span class="rec-dot rec-dot-live" aria-hidden="true"></span><span>停止录音</span>';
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
  speaker: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor"/><path d="M15.5 9.2a4 4 0 0 1 0 5.6M18 6.8a7.4 7.4 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  slow: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 9.5V13l2.6 1.8M9.5 3h5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6.5 9.5 17 4 11.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};

/* ---------------- 练习控件（核心句 & 复习本共用） ---------------- */
function practiceControlsHtml(itemId, withRating) {
  const rating = withRating ? `
    <div class="rating-row" role="group" aria-label="自评">
      <span class="rating-label">自评</span>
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
      statusEl.textContent = "这句过关了。";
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
        <span class="sentence-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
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
      <span class="stage-node" aria-hidden="true">${i + 1}</span>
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
