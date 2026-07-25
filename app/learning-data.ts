import { yearOneAndTwoModules } from "./year-one-two-data.ts";

export type Quiz = {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  questionEn?: string;
  optionsEn?: string[];
  explanationEn?: string;
};

export type LabMode =
  | "network"
  | "syntax"
  | "waveform"
  | "timeline"
  | "media"
  | "argument"
  | "research"
  | "language"
  | "ethics"
  | "strategy";

export type Lesson = {
  id: string;
  title: string;
  english: string;
  summary: string;
  summaryEn?: string;
  keyPoints: string[];
  keyPointsEn?: string[];
  memory: string;
  memoryEn?: string;
  application: string;
  applicationEn?: string;
  labMode?: LabMode;
  quiz: Quiz;
};

export type LearningModule = {
  id: string;
  title: string;
  english: string;
  year?: 1 | 2 | 3;
  trimester?: 1 | 2 | 3;
  nature?: "核心课" | "辅修课" | "通识课" | "选择课" | "实践课";
  selectionNote?: string;
  icon:
    | "discourse"
    | "negotiation"
    | "project"
    | "journalism"
    | "speech"
    | "internship"
    | "strategy"
    | "elective";
  examFocus: string;
  lessons: Lesson[];
};

const yearThreeModules: LearningModule[] = [
  {
    id: "discourse",
    title: "语篇分析",
    english: "Discourse Analysis",
    icon: "discourse",
    examFocus: "能用理论框架解释真实文本，而不是只背定义。",
    lessons: [
      {
        id: "cohesion-coherence",
        title: "衔接与连贯",
        english: "Cohesion & Coherence",
        summary:
          "衔接是句子表面可见的连接，连贯是读者在语境中形成的整体意义。二者相关，但不能互相替代。",
        keyPoints: [
          "衔接手段：照应、替代、省略、连接、词汇衔接",
          "连贯来源：主题一致、逻辑顺序、背景知识、语境推理",
          "有衔接不一定连贯；无明显连接词也可能连贯",
          "分析时必须引用原文证据，并说明它产生的效果",
        ],
        memory: "衔接看形式，连贯看意义。",
        application:
          "分析新闻段落时，先圈出代词、连接词和重复词，再判断段落是否围绕同一主题推进。",
        quiz: {
          question: "“小明拿起雨伞。外面正在下雨。”主要依靠什么形成连贯？",
          options: ["照应", "替代", "因果语境推理", "省略"],
          answer: 2,
          explanation: "句间没有显式因果词，但读者借助常识推断拿伞与下雨之间的因果关系。",
        },
      },
      {
        id: "register-context",
        title: "语域与语境",
        english: "Register & Context",
        summary:
          "语域解释为什么同一个人在不同场合会选择不同语言。核心变量是语场、语旨和语式。",
        keyPoints: [
          "Field 语场：正在发生什么、谈论什么活动",
          "Tenor 语旨：参与者关系、权力和社会距离",
          "Mode 语式：口头或书面、即时或延迟、语言承担什么作用",
          "三项语境变量共同限制词汇、语法和语气选择",
        ],
        memory: "什么事 Field，什么人 Tenor，什么渠道 Mode。",
        application:
          "比较学生给朋友发消息与给导师写邮件时的称呼、情态词、句式和礼貌策略。",
        quiz: {
          question: "导师与学生之间的权力关系属于哪项语域变量？",
          options: ["Field", "Tenor", "Mode", "Genre"],
          answer: 1,
          explanation: "Tenor 关注交际参与者的身份、权力、距离和态度。",
        },
      },
      {
        id: "sfl",
        title: "系统功能语言学",
        english: "Systemic Functional Linguistics",
        summary:
          "Halliday 将语言理解为意义选择系统：我们用语言表征经验、建立关系并组织信息。",
        keyPoints: [
          "概念功能：及物性系统，回答谁对谁做了什么",
          "人际功能：语气与情态，表达立场、权力和态度",
          "语篇功能：主位—述位与信息结构，使文本成为整体",
          "分析必须从语言形式走向社会意义",
        ],
        memory: "讲世界、建关系、组文本。",
        application:
          "把“警方逮捕嫌疑人”改成“嫌疑人被捕”，观察行动者被突出或隐藏后的意义变化。",
        quiz: {
          question: "分析 must、may、possibly 等词，最直接对应哪种元功能？",
          options: ["概念功能", "人际功能", "语篇功能", "语音功能"],
          answer: 1,
          explanation: "情态表达说话者的确定程度、义务判断或态度，属于人际功能。",
        },
      },
      {
        id: "pragmatics",
        title: "语用与会话",
        english: "Pragmatics & Conversation",
        summary:
          "语用学研究语言在具体情境中的真实含义，包括言语行为、合作原则、含意和礼貌。",
        keyPoints: [
          "言语行为：说一句话同时也在实施请求、承诺、警告等行动",
          "合作原则：量、质、关系、方式四准则",
          "会话含意：说话者表面没说，但听者能推出来的意义",
          "礼貌策略受权力、距离和行为负担影响",
        ],
        memory: "字面是话，语境是意，说话也是行动。",
        application:
          "“这里有点冷。”在不同场景中可能是陈述，也可能是请求关窗或调高温度。",
        quiz: {
          question: "回答无关内容主要违反合作原则中的哪一准则？",
          options: ["数量准则", "质量准则", "关系准则", "方式准则"],
          answer: 2,
          explanation: "关系准则要求发言与当前话题相关。",
        },
      },
      {
        id: "cda",
        title: "批评性语篇分析",
        english: "Critical Discourse Analysis",
        summary:
          "CDA 研究语言如何建构权力、身份和意识形态。重点是把文本选择与社会结构连接起来。",
        keyPoints: [
          "Fairclough 三维模型：文本、话语实践、社会实践",
          "观察命名、及物性、情态、预设、主动与被动表达",
          "追问谁被赋予行动力、谁被隐藏、谁的声音被引用",
          "批评必须以文本证据为基础，不能只表达个人立场",
        ],
        memory: "看文本、追生产、问权力。",
        application:
          "比较不同媒体对同一事件使用“抗议者”“示威者”或“暴徒”时构建的身份差异。",
        quiz: {
          question: "CDA 中分析新闻由谁生产、如何传播，属于哪一层？",
          options: ["文本", "话语实践", "语音系统", "句法结构"],
          answer: 1,
          explanation: "话语实践关注文本的生产、传播和消费过程。",
        },
      },
      {
        id: "analysis-writing",
        title: "高分分析写作",
        english: "Evidence-led Analysis",
        summary:
          "高分语篇分析遵循“观点—证据—术语—解释—意义”的证据链，而不是堆砌理论名词。",
        keyPoints: [
          "先提出可验证的分析判断",
          "引用精确词句或语法结构作为证据",
          "准确命名语言现象和理论概念",
          "解释语言选择如何影响读者、身份或权力关系",
        ],
        memory: "Claim—Evidence—Concept—Effect—Meaning。",
        application:
          "每段只证明一个中心判断；结尾必须回到研究问题，而不是停在语言现象描述。",
        quiz: {
          question: "下面哪一项最能把分析从“描述”推进到“解释”？",
          options: ["增加原文长度", "说明语言选择产生的社会意义", "罗列更多术语", "改用长句"],
          answer: 1,
          explanation: "高分分析需要说明形式为何被选择以及这种选择产生什么意义和效果。",
        },
      },
    ],
  },
  {
    id: "negotiation",
    title: "谈判与说服语言",
    english: "Language for Negotiation and Persuasion",
    icon: "negotiation",
    examFocus: "能把说服理论转化为真实谈判策略与英文表达。",
    lessons: [
      {
        id: "ethos-pathos-logos",
        title: "三种说服力量",
        english: "Ethos, Pathos & Logos",
        summary: "有效说服同时建立可信度、触发适当情感，并提供可检验的逻辑。",
        keyPoints: [
          "Ethos：专业资历、共同价值、可靠形象",
          "Pathos：故事、价值感、紧迫感与同理心",
          "Logos：数据、因果、比较和证据",
          "不同受众需要不同组合，不能机械平均",
        ],
        memory: "让人信你、感受你、同意你。",
        application: "为同一提案分别写一句建立可信度、唤起情感和提供证据的话。",
        quiz: {
          question: "引用独立研究数据主要强化哪种说服力量？",
          options: ["Ethos", "Pathos", "Logos", "Politeness"],
          answer: 2,
          explanation: "数据和因果证据直接强化逻辑论证 Logos。",
        },
      },
      {
        id: "batna-zopa",
        title: "谈判底线与空间",
        english: "BATNA & ZOPA",
        summary: "BATNA 决定你拒绝交易的能力，ZOPA 决定双方是否存在可成交区间。",
        keyPoints: [
          "BATNA：谈不成时最好的替代方案",
          "Reservation Point：最低可接受条件",
          "ZOPA：双方保留点之间的可能成交区",
          "谈判前提升 BATNA，通常比现场话术更重要",
        ],
        memory: "先有退路，再谈出路。",
        application: "在谈实习薪酬前，列出替代岗位、最低接受条件和可交换的非金钱条件。",
        quiz: {
          question: "如果双方保留点没有重叠，说明什么？",
          options: ["存在很大的 ZOPA", "暂时不存在可成交区间", "BATNA 相同", "锚定成功"],
          answer: 1,
          explanation: "没有重叠就没有当前条件下的 ZOPA，需要创造新价值或调整条件。",
        },
      },
      {
        id: "framing-anchoring",
        title: "框架与锚定",
        english: "Framing & Anchoring",
        summary: "同一事实用不同框架呈现会改变判断；首个有依据的数字会形成谈判锚点。",
        keyPoints: [
          "收益框架与损失框架影响风险偏好",
          "锚定必须有合理依据，否则损害可信度",
          "回应锚点：质疑依据、重新框架、提出反锚",
          "把立场争夺转化为利益与标准讨论",
        ],
        memory: "数字定起点，框架定看法。",
        application: "把“成本增加10%”重写为“投入10%换取三年稳定收益”。",
        quiz: {
          question: "对方提出极端报价后，最有效的第一步是什么？",
          options: ["立即取平均数", "询问报价依据并重新设定标准", "立刻接受", "转移话题"],
          answer: 1,
          explanation: "先拆解锚点的依据，再用客观标准和反锚重设讨论范围。",
        },
      },
      {
        id: "language-tools",
        title: "谈判语言工具",
        english: "Hedging, Modality & Reframing",
        summary: "情态、模糊限制语和重新框架帮助表达立场，同时给对方保留回应空间。",
        keyPoints: [
          "Hedging：perhaps、may、it seems，降低绝对性",
          "强弱情态：must、should、could 显示不同义务程度",
          "条件句把拒绝转成可协商条件",
          "复述与标记共同点可以降低对抗",
        ],
        memory: "立场要清楚，语言留空间。",
        application: "把“No, we cannot do that”改成“If the timeline moves, we could consider it.”",
        quiz: {
          question: "哪一句最体现条件式协商？",
          options: ["Absolutely not.", "We disagree.", "If delivery is earlier, we could adjust the price.", "Your offer is bad."],
          answer: 2,
          explanation: "条件句把拒绝转换成可以交换的条件，推进问题解决。",
        },
      },
      {
        id: "integrative-negotiation",
        title: "利益整合型谈判",
        english: "Integrative Negotiation",
        summary: "不要只争一个数字，要寻找双方重视程度不同、可以交换的多个变量。",
        keyPoints: [
          "区分 Position 立场与 Interest 利益",
          "用开放式问题发现时间、风险、声誉等隐藏利益",
          "MESO：同时提出多个等值方案",
          "用客观标准评价方案，减少意志对抗",
        ],
        memory: "别争一块饼，先找能做大的变量。",
        application: "把薪酬谈判扩展到培训、远程、项目类型、转正机会和工作时间。",
        quiz: {
          question: "“我需要三天远程办公”属于什么？",
          options: ["立场", "隐藏利益", "客观标准", "BATNA"],
          answer: 0,
          explanation: "这是提出的具体要求；继续追问原因才能发现背后的利益。",
        },
      },
      {
        id: "persuasive-structure",
        title: "高分说服表达",
        english: "Persuasive Message Structure",
        summary: "高分展示必须有明确受众、单一主张、证据链、反方回应和清晰行动建议。",
        keyPoints: [
          "开头建立问题重要性与受众关联",
          "主张必须具体、可辩论、可执行",
          "证据之后解释其意义，不能只报数字",
          "主动回应最强反对意见并给出行动步骤",
        ],
        memory: "问题—主张—证据—反驳—行动。",
        application: "用五段结构完成一份三分钟英文提案。",
        quiz: {
          question: "说服演讲中主动回应反方观点的主要价值是什么？",
          options: ["拖长时间", "显示已考虑风险并增强可信度", "避免提供证据", "替换结论"],
          answer: 1,
          explanation: "公平处理强反方观点能强化 Ethos，并提高论证的完整性。",
        },
      },
    ],
  },
  {
    id: "project1",
    title: "毕业研究项目 I",
    english: "Project I",
    icon: "project",
    examFocus: "交出可执行的研究计划：问题小而清楚，方法能回答问题。",
    lessons: [
      {
        id: "topic-funnel",
        title: "选题漏斗",
        english: "From Topic to Problem",
        summary: "好选题不是大主题，而是明确对象、语境、材料和可研究缺口的具体问题。",
        keyPoints: [
          "兴趣领域 → 具体语言现象 → 特定群体/语料 → 研究缺口",
          "确认数据能获得、时间能完成、伦理风险可控",
          "避免“英语的重要性”等无法深入的宽泛题目",
          "用一句话说清研究对象、变量或现象",
        ],
        memory: "大题变小，虚题变实，兴趣变问题。",
        application: "把“社交媒体语言”缩小为“马来西亚大学生短视频评论中的身份建构”。",
        quiz: {
          question: "下列哪个题目最具可研究性？",
          options: ["英语很重要", "语言与社会", "20条大学招生广告中的说服策略", "研究网络"],
          answer: 2,
          explanation: "它限定了语料数量、文本类型和分析现象，范围可执行。",
        },
      },
      {
        id: "research-gap",
        title: "研究缺口",
        english: "Research Gap",
        summary: "研究缺口不是“没人研究过”，而是已有研究留下的对象、方法、语境或解释不足。",
        keyPoints: [
          "Population Gap：群体不足",
          "Context Gap：地区或平台情境不足",
          "Method Gap：方法单一或需要新方法",
          "Contradiction Gap：既有结果不一致",
        ],
        memory: "前人做到哪，哪里还说不清。",
        application: "用“已有研究—不足—本研究回应”三句式写出问题陈述。",
        quiz: {
          question: "最可靠的研究缺口来自哪里？",
          options: ["个人感觉", "系统阅读相关研究后的比较", "题目长度", "导师职位"],
          answer: 1,
          explanation: "缺口必须建立在对已有文献的综合与比较上。",
        },
      },
      {
        id: "research-questions",
        title: "研究问题",
        english: "Research Questions",
        summary: "研究问题决定数据、方法和分析。每个问题都必须能通过计划收集的数据回答。",
        keyPoints: [
          "描述型：What patterns…",
          "关系型：How is X related to Y…",
          "解释型：How/why does…",
          "避免带答案、过宽、多个问题塞进一句",
        ],
        memory: "问题决定证据，证据必须能回答问题。",
        application: "为一个研究目标写1—3个互不重复、逐层推进的问题。",
        quiz: {
          question: "研究问题与方法最重要的关系是什么？",
          options: ["方法越复杂越好", "方法必须产生能回答问题的数据", "二者无关", "先写结论再选方法"],
          answer: 1,
          explanation: "方法的合理性取决于它是否能产生与研究问题对应的证据。",
        },
      },
      {
        id: "literature-review",
        title: "文献综述",
        english: "Literature Review",
        summary: "文献综述要按概念、争议和研究趋势综合，不是逐篇摘要的清单。",
        keyPoints: [
          "检索关键词、同义词与布尔组合",
          "判断来源的相关性、质量与时效",
          "按主题比较一致、差异与方法限制",
          "每一节最后指出对本研究的启示",
        ],
        memory: "不是作者A说、作者B说，而是围绕问题比较着说。",
        application: "建立文献矩阵：作者、语料、理论、方法、发现、限制、可用引用。",
        quiz: {
          question: "高质量文献综述的核心动作是什么？",
          options: ["按年份抄摘要", "综合、比较并评价研究", "只使用一篇文献", "避免指出不足"],
          answer: 1,
          explanation: "综述的价值在于建立知识关系并导出研究位置。",
        },
      },
      {
        id: "methodology",
        title: "研究方法设计",
        english: "Methodology",
        summary: "方法部分说明研究如何获得可信答案，包括设计、样本、工具、流程和分析。",
        keyPoints: [
          "定性适合意义与过程，定量适合分布、差异和关系",
          "抽样方法必须说明对象如何进入样本",
          "工具要经过预测试或质量检查",
          "分析步骤必须可复现，并与研究问题逐一对应",
        ],
        memory: "为什么这样选、怎么做、如何分析、怎样可信。",
        application: "画出“研究问题—数据来源—收集工具—分析方法”对应表。",
        quiz: {
          question: "访谈最适合回答哪类问题？",
          options: ["字符总数", "参与者如何理解某种经历", "样本平均数", "网页加载速度"],
          answer: 1,
          explanation: "访谈适合深入探索经验、观点与意义建构。",
        },
      },
      {
        id: "ethics-validity",
        title: "伦理与研究质量",
        english: "Ethics, Validity & Trustworthiness",
        summary: "研究价值不能建立在伤害参与者或操纵证据之上。",
        keyPoints: [
          "知情同意、自愿参与、可随时退出",
          "匿名化、数据最小化和安全保存",
          "定量关注效度与信度",
          "定性关注可信度、可转移性和反思性",
        ],
        memory: "先保护人，再保护数据，最后保护结论。",
        application: "为访谈研究写一份简明知情同意说明和匿名化方案。",
        quiz: {
          question: "参与者在研究中最基本的权利之一是什么？",
          options: ["必须完成", "可随时自愿退出", "不能询问用途", "必须公开姓名"],
          answer: 1,
          explanation: "自愿参与与退出权是研究伦理的基本要求。",
        },
      },
      {
        id: "proposal-defense",
        title: "开题报告与答辩",
        english: "Proposal & Defense",
        summary: "开题答辩要证明问题值得研究、方法能够执行、范围可以按时完成。",
        keyPoints: [
          "一页讲清问题、缺口、问题、方法与贡献",
          "准备范围、样本、理论选择和伦理四类追问",
          "回答先给结论，再给理由和证据",
          "不知道时承认边界并说明如何修正",
        ],
        memory: "重要、清楚、可做、可信。",
        application: "录制三分钟开题陈述，并用评委视角连续追问五次“为什么”。",
        quiz: {
          question: "答辩遇到不确定问题时，最专业的做法是什么？",
          options: ["编造答案", "回避问题", "承认边界并说明核实或修正方案", "责怪问题"],
          answer: 2,
          explanation: "学术可信度来自透明处理不确定性，而不是假装全知。",
        },
      },
    ],
  },
  {
    id: "journalism",
    title: "网络新闻学",
    english: "Online Journalism",
    icon: "journalism",
    examFocus: "准确、快速、可验证地生产适合数字阅读的新闻内容。",
    lessons: [
      {
        id: "news-values",
        title: "新闻价值与选题",
        english: "News Values",
        summary: "新闻价值决定事件为何值得报道，包括影响、接近、时效、冲突、显著性和人情味。",
        keyPoints: ["影响范围", "时间接近性", "地理与心理接近性", "冲突、异常与公共利益"],
        memory: "新、近、重、奇、冲突、人物。",
        application: "为校园事件判断最强新闻价值，并据此选择报道角度。",
        quiz: {
          question: "影响数千名学生的学费调整主要体现哪种新闻价值？",
          options: ["影响性", "猎奇性", "名人性", "娱乐性"],
          answer: 0,
          explanation: "受影响人数多且关系切身利益，核心是影响性。",
        },
      },
      {
        id: "news-lead",
        title: "新闻导语与倒金字塔",
        english: "News Leads & Inverted Pyramid",
        summary: "开头先交付最重要事实，后面按重要程度递减，方便移动端快速阅读与编辑。",
        keyPoints: ["先确认人物、事件、时间、地点、原因与过程", "导语优先回答最重要元素", "主体补证据与引语", "背景放在后部"],
        memory: "先结论，再证据，后背景。",
        application: "把一份会议纪要改写为25词以内的英文新闻导语。",
        quiz: {
          question: "倒金字塔顶部应放什么？",
          options: ["最不重要背景", "最重要、最新的核心事实", "作者感想", "完整历史"],
          answer: 1,
          explanation: "数字读者需要第一时间获得核心事实。",
        },
      },
      {
        id: "verification",
        title: "事实核验",
        english: "Verification",
        summary: "速度不能替代准确。网络新闻必须核对来源、时间、地点、原始材料与交叉证据。",
        keyPoints: ["追到第一手来源", "至少两条独立证据交叉验证", "核对图片时间与地点", "区分事实、指控、意见和推断"],
        memory: "先停、再查、找源头、交叉证。",
        application: "对一条社交平台爆料建立核验清单，标出已确认与未确认信息。",
        quiz: {
          question: "转发量很高是否等于信息真实？",
          options: ["是", "否，传播热度不能替代证据", "只要名人转发就是", "标题长就真实"],
          answer: 1,
          explanation: "真实性必须由来源和证据证明，与流量无必然关系。",
        },
      },
      {
        id: "digital-writing",
        title: "数字新闻写作",
        english: "Web Writing & Headlines",
        summary: "网络写作需要可扫描、可搜索、信息密度高，同时拒绝误导性标题。",
        keyPoints: ["标题准确具体，包含核心关键词", "段落短，一段一个信息单元", "小标题与列表帮助扫描", "链接应指向原始证据"],
        memory: "标题给事实，段落给重点，链接给证据。",
        application: "为同一新闻写三个不夸张、可搜索、角度不同的标题。",
        quiz: {
          question: "高质量网络新闻标题首先要满足什么？",
          options: ["制造误解", "准确表达核心事实", "全部大写", "隐藏主体"],
          answer: 1,
          explanation: "准确是新闻标题不可牺牲的基础。",
        },
      },
      {
        id: "multimedia",
        title: "多媒体叙事",
        english: "Multimedia Storytelling",
        summary: "文字、图表、音频和视频应各自承担最擅长的信息任务，而不是重复同一句话。",
        keyPoints: ["文字解释复杂背景", "图表展示趋势与比较", "音频保留声音情绪", "视频呈现动作、空间和现场"],
        memory: "不同媒介，完成不同任务。",
        application: "为一篇长新闻设计文字、数据图、短视频和音频的分工。",
        quiz: {
          question: "展示五年学费变化趋势，哪种媒介最合适？",
          options: ["折线图", "纯音频", "人物肖像", "长段引语"],
          answer: 0,
          explanation: "折线图最适合展示随时间变化的趋势。",
        },
      },
      {
        id: "media-ethics",
        title: "网络新闻伦理",
        english: "Digital Media Ethics",
        summary: "新闻自由伴随准确、公平、隐私、减少伤害与公开更正的责任。",
        keyPoints: ["给予被指控方回应机会", "未成年人和弱势群体加强保护", "标记广告、赞助与利益冲突", "错误应及时透明更正"],
        memory: "真实、公平、少伤害、能更正。",
        application: "判断一则事故新闻中哪些身份信息属于公共利益，哪些应匿名。",
        quiz: {
          question: "发现已发布新闻存在实质错误，应怎样处理？",
          options: ["悄悄删除不说明", "公开、及时更正并说明变化", "指责读者", "继续传播"],
          answer: 1,
          explanation: "透明更正保护公众知情权，也维护媒体可信度。",
        },
      },
    ],
  },
  {
    id: "speaking",
    title: "公众演讲与口头表达",
    english: "Public Speaking and Oral Presentation",
    icon: "speech",
    examFocus: "内容清楚、证据可信、表达自然，并能稳定回答追问。",
    lessons: [
      {
        id: "audience-purpose",
        title: "受众与目的",
        english: "Audience & Purpose",
        summary: "演讲设计从受众现有认知、关切和可能反对意见开始。",
        keyPoints: ["明确 inform、persuade 或 motivate", "分析受众知识与态度", "确定一句核心信息", "内容取舍服务于目的"],
        memory: "先问讲给谁，再决定讲什么。",
        application: "分别为导师、同学和企业面试官改写同一自我介绍。",
        quiz: {
          question: "演讲准备的第一步是什么？",
          options: ["选择动画", "明确目的与受众", "背诵全文", "寻找长词"],
          answer: 1,
          explanation: "目的和受众决定内容、证据、语气与表达方式。",
        },
      },
      {
        id: "speech-structure",
        title: "演讲结构",
        english: "Opening, Body & Closing",
        summary: "清晰结构帮助听众跟随：开头抓住注意，中间分点证明，结尾强化行动。",
        keyPoints: ["Hook—Relevance—Thesis", "主体2—3个清晰要点", "使用 signposting 提示路线", "结尾总结并给出行动"],
        memory: "抓住他、带着走、让他记住。",
        application: "用一句钩子、一句主旨、三个分点和一句结尾搭出演讲骨架。",
        quiz: {
          question: "“First… Now let us turn to…”属于什么？",
          options: ["Signposting", "Citation", "Hedging", "Fallacy"],
          answer: 0,
          explanation: "路标语言帮助听众理解结构和内容转换。",
        },
      },
      {
        id: "evidence-story",
        title: "证据与故事",
        english: "Evidence & Story",
        summary: "数据提供可信度，故事提供可理解的人类经验；二者必须共同服务于主张。",
        keyPoints: ["证据来源要可核查", "解释数字意味着什么", "故事要短且代表主题", "避免用单个故事替代总体证据"],
        memory: "数据让人信，故事让人懂。",
        application: "用一个数据和一个30秒人物故事支持同一观点。",
        quiz: {
          question: "引用统计数字之后还应做什么？",
          options: ["立刻换题", "解释数字与主张的关系", "再读一遍数字", "隐藏来源"],
          answer: 1,
          explanation: "听众需要知道证据为何重要以及如何支持主张。",
        },
      },
      {
        id: "delivery",
        title: "声音与肢体表达",
        english: "Vocal & Non-verbal Delivery",
        summary: "优秀表达来自清晰语音、节奏变化、有效停顿、目光和自然动作。",
        keyPoints: ["重音突出关键词", "停顿替代口头填充词", "语速随难度变化", "目光覆盖全场，手势服务意义"],
        memory: "重音给重点，停顿给思考，目光给连接。",
        application: "录制一分钟视频，标记每个“嗯、啊”，第二次用停顿替代。",
        quiz: {
          question: "减少紧张时无意义填充词的有效方法是什么？",
          options: ["加快语速", "有意识停顿与呼吸", "完全不看听众", "背得更快"],
          answer: 1,
          explanation: "停顿既能控制节奏，也能给说话者思考时间。",
        },
      },
      {
        id: "slides",
        title: "演示文稿设计",
        english: "Visual Support",
        summary: "幻灯片是视觉证据，不是演讲稿提词器。每页应表达一个核心信息。",
        keyPoints: ["标题写结论而非主题", "图表比数据表更适合口头展示", "控制文字密度", "确保字体、对比度和引用可读"],
        memory: "一页一结论，画面为口头服务。",
        application: "把一页满是文字的幻灯片改成“结论标题＋一张证据图”。",
        quiz: {
          question: "最不适合演讲幻灯片的做法是什么？",
          options: ["高对比度", "一页一个重点", "整页贴上演讲全文", "标注数据来源"],
          answer: 2,
          explanation: "全文会迫使听众同时读和听，降低理解与连接。",
        },
      },
      {
        id: "qa-anxiety",
        title: "问答与临场稳定",
        english: "Q&A and Anxiety Control",
        summary: "稳定表现来自熟悉结构、模拟压力和可复用的答题框架，而非消灭所有紧张。",
        keyPoints: ["听完整问题再复述核心", "结论先行，再给两个理由", "桥接回研究范围和证据", "用呼吸、排练和熟悉开头降低焦虑"],
        memory: "听清—结论—理由—回扣。",
        application: "让同伴连续提出五个反对问题，每题控制在45秒内回答。",
        quiz: {
          question: "未听清评委问题时最合适的做法是什么？",
          options: ["猜测并长答", "礼貌请求澄清或复述", "保持沉默", "改变题目"],
          answer: 1,
          explanation: "澄清问题能避免答非所问，表现出专业沟通能力。",
        },
      },
    ],
  },
  {
    id: "project2",
    title: "毕业研究项目 II",
    english: "Project II",
    icon: "project",
    examFocus: "数据、发现、讨论与研究问题形成完整证据链，并通过答辩。",
    lessons: [
      {
        id: "data-preparation",
        title: "数据整理",
        english: "Data Preparation",
        summary: "分析前先建立清晰、匿名、可追踪的数据集和编码规则。",
        keyPoints: ["匿名化与编号", "处理缺失、重复与异常", "保存原始数据与工作副本", "建立变量表或编码手册"],
        memory: "原始不动，副本分析，规则留痕。",
        application: "为问卷或访谈建立数据字典，并记录每一次清洗决定。",
        quiz: {
          question: "为什么要保留原始数据副本？",
          options: ["方便删除证据", "支持复核并防止不可逆修改", "占用空间", "替代伦理审批"],
          answer: 1,
          explanation: "可追溯性是研究可信度的重要保障。",
        },
      },
      {
        id: "analysis",
        title: "数据分析",
        english: "Analysis",
        summary: "分析方法必须按研究问题选择，并清楚展示从数据到结论的步骤。",
        keyPoints: ["定量：描述统计、差异或关系", "定性：熟悉、编码、主题形成与复核", "语篇研究：建立分析单位与语言证据", "记录异常案例而非只挑支持结论的数据"],
        memory: "问题选方法，方法产证据。",
        application: "为每个研究问题建立一张“所需数据—分析步骤—输出形式”表。",
        quiz: {
          question: "定性主题分析中，主题应如何形成？",
          options: ["凭标题猜测", "从反复编码和比较数据中形成", "只看一个回答", "先写结论"],
          answer: 1,
          explanation: "主题需要由系统编码、比较和解释过程支持。",
        },
      },
      {
        id: "findings",
        title: "研究发现",
        english: "Findings",
        summary: "发现章节客观呈现数据回答了什么，并用表格、引语或文本例证支撑。",
        keyPoints: ["按研究问题组织", "每个发现配证据", "图表标题与单位完整", "避免在发现部分过度扩展理论解释"],
        memory: "发现回答‘看到了什么’。",
        application: "把一个结论拆成“发现陈述＋数据证据＋简短说明”。",
        quiz: {
          question: "发现章节最重要的组织依据是什么？",
          options: ["写作日期", "研究问题", "引用字母顺序", "页数"],
          answer: 1,
          explanation: "研究问题是整个论文证据链的主轴。",
        },
      },
      {
        id: "discussion",
        title: "讨论与解释",
        english: "Discussion",
        summary: "讨论解释发现意味着什么、为何出现、与既有研究如何一致或不同。",
        keyPoints: ["回到研究问题", "与理论和文献对话", "解释一致、差异和异常", "区分数据支持的解释与合理推测"],
        memory: "讨论回答‘为什么重要’。",
        application: "每个主要发现用“结果—文献—解释—意义”四步展开。",
        quiz: {
          question: "讨论章节与发现章节的核心区别是什么？",
          options: ["讨论解释意义，发现呈现证据", "二者完全相同", "讨论不需要文献", "发现只写观点"],
          answer: 0,
          explanation: "发现说明看到了什么，讨论说明它为何出现及为何重要。",
        },
      },
      {
        id: "conclusion",
        title: "结论、限制与贡献",
        english: "Conclusion, Limitations & Contribution",
        summary: "结论凝练回答研究问题，诚实限定适用范围，并说明理论或实践贡献。",
        keyPoints: ["不引入未经分析的新发现", "限制要具体并说明影响", "建议必须从发现导出", "贡献避免夸大因果和普遍性"],
        memory: "答问题、讲贡献、认边界、给建议。",
        application: "把“样本太少”改写成对结果解释范围有具体影响的限制说明。",
        quiz: {
          question: "写研究限制会不会必然降低论文质量？",
          options: ["会", "不会，准确界定边界体现研究成熟度", "必须隐藏", "只适用于定量"],
          answer: 1,
          explanation: "诚实讨论限制能提升研究透明度和可信度。",
        },
      },
      {
        id: "academic-integrity",
        title: "引用与学术诚信",
        english: "APA & Academic Integrity",
        summary: "引用让读者区分你的贡献与他人知识。改写必须真正重组意义并保留来源。",
        keyPoints: ["文内引用与参考文献一一对应", "直接引语标页码", "改写仍需引用", "保存检索和版本记录，避免来源丢失"],
        memory: "借来的观点要标，自己的分析要清。",
        application: "逐条核对正文引用与参考文献，并检查作者、年份、标题和 DOI。",
        quiz: {
          question: "把原句替换几个同义词但不引用，是否合规？",
          options: ["合规", "不合规，仍可能构成抄袭", "只要句子更长就合规", "网上内容无需引用"],
          answer: 1,
          explanation: "他人的思想与表达都需要明确归属，机械替词不是真正改写。",
        },
      },
      {
        id: "viva",
        title: "毕业答辩",
        english: "Viva Preparation",
        summary: "答辩要能在短时间讲清研究逻辑，并用证据回应方法、发现、限制和贡献问题。",
        keyPoints: ["90秒研究电梯陈述", "熟悉每个方法选择的理由", "准备最重要发现与反例", "承认限制但说明研究仍有何价值"],
        memory: "问题—方法—发现—意义—边界。",
        application: "制作20个可能问题卡，每天随机回答5题并录像复盘。",
        quiz: {
          question: "评委质疑样本范围时，应如何回答？",
          options: ["否认限制", "说明选择理由、影响边界和未来改进", "改变数据", "攻击评委"],
          answer: 1,
          explanation: "成熟回答既解释决定，也清楚承认其对结论范围的影响。",
        },
      },
    ],
  },
  {
    id: "internship",
    title: "工业实习",
    english: "Industrial Training",
    icon: "internship",
    examFocus: "把工作过程变成可证明的专业能力与高质量实习报告。",
    lessons: [
      {
        id: "professional-entry",
        title: "职业进入准备",
        english: "CV, Interview & Role Fit",
        summary: "简历和面试必须用证据证明语言、研究、写作和沟通能力适合岗位。",
        keyPoints: ["简历围绕岗位关键词", "成果使用行动＋任务＋结果", "准备STAR案例", "研究机构、岗位和行业"],
        memory: "不是我会什么，而是我能为岗位解决什么。",
        application: "把“负责写作”改为包含产出数量、受众和结果的成果句。",
        quiz: {
          question: "STAR中的R代表什么？",
          options: ["Research", "Result", "Role", "Review"],
          answer: 1,
          explanation: "STAR依次是Situation、Task、Action、Result。",
        },
      },
      {
        id: "workplace-communication",
        title: "职场沟通",
        english: "Workplace Communication",
        summary: "专业沟通要求目的明确、行动具体、时间清楚，并根据对象调整正式程度。",
        keyPoints: ["邮件主题直接表达任务", "先结论后背景", "明确负责人和截止时间", "重要事项书面确认"],
        memory: "谁、做什么、什么时候、凭什么确认。",
        application: "写一封向主管汇报进度、风险和下一步的英文邮件。",
        quiz: {
          question: "职场进度邮件最不可缺少的信息是什么？",
          options: ["表情数量", "当前状态、风险与下一步", "私人故事", "复杂词汇"],
          answer: 1,
          explanation: "主管需要可据此判断和行动的信息。",
        },
      },
      {
        id: "logbook",
        title: "实习日志与证据",
        english: "Logbook & Evidence",
        summary: "高质量日志记录任务、方法、成果、问题和反思，不能只写“今天上班”。",
        keyPoints: ["每日记录具体任务与产出", "保留脱敏作品证据", "写明遇到的问题和解决方式", "每周总结能力变化"],
        memory: "任务—行动—结果—反思。",
        application: "把一天工作写成100字的证据型日志，并附一项可展示成果。",
        quiz: {
          question: "哪种日志最能支持实习评分？",
          options: ["今天很忙", "记录任务、方法、结果与反思", "复制岗位说明", "只写时间"],
          answer: 1,
          explanation: "证据型日志能显示真实工作、学习过程和能力发展。",
        },
      },
      {
        id: "feedback",
        title: "反馈与成长",
        english: "Feedback & Reflection",
        summary: "主动获取具体反馈，并把反馈转成下一次可观察的行为改变。",
        keyPoints: ["询问具体标准而非“我做得好吗”", "区分事实反馈与情绪反应", "记录行动计划", "用后续成果证明改进"],
        memory: "反馈不是评价终点，是下一次行动起点。",
        application: "向主管提出一个具体反馈问题，并写下一周改进动作。",
        quiz: {
          question: "哪种提问最容易获得可执行反馈？",
          options: ["我是不是很好？", "这份报告最需要改进的两处是什么？", "您喜欢我吗？", "不用反馈"],
          answer: 1,
          explanation: "具体问题能引导具体、可行动的反馈。",
        },
      },
      {
        id: "final-report",
        title: "实习报告与作品集",
        english: "Final Report & Portfolio",
        summary: "最终报告要把岗位任务、理论应用、成果证据和职业反思连接起来。",
        keyPoints: ["介绍机构与职责但避免大段宣传", "选择2—3项核心任务深入分析", "连接课程知识与工作实践", "作品集只放可公开、已脱敏材料"],
        memory: "做了什么、为何这样做、产生什么结果、学到了什么。",
        application: "为最终报告建立“工作证据—课程能力—反思”对应表。",
        quiz: {
          question: "实习作品集发布前最重要的检查是什么？",
          options: ["颜色是否多", "是否获得许可并完成保密与隐私处理", "页数是否最长", "是否有流行音乐"],
          answer: 1,
          explanation: "客户、机构和个人信息必须受到保护。",
        },
      },
    ],
  },
  {
    id: "sunzi",
    title: "孙子兵法与商业策略",
    english: "Sun Zi’s Art of War and Business Strategies",
    icon: "strategy",
    examFocus: "理解原理、匹配商业案例、同时说明适用边界。",
    lessons: [
      {
        id: "five-factors",
        title: "五事",
        english: "The Five Factors",
        summary: "道、天、地、将、法构成行动前的系统评估框架。",
        keyPoints: ["道：共同目标与认同", "天：时机与外部周期", "地：环境、位置与限制", "将与法：领导能力及组织制度"],
        memory: "目标、时机、环境、领导、制度。",
        application: "用五事框架评估一个新产品进入市场的条件。",
        quiz: {
          question: "流程、纪律和资源配置最接近五事中的哪一项？",
          options: ["道", "天", "地", "法"],
          answer: 3,
          explanation: "法强调组织制度、编制、管理和资源配置。",
        },
      },
      {
        id: "know-yourself",
        title: "知彼知己",
        english: "Intelligence & Self-knowledge",
        summary: "战略从真实认识自身能力、对手、客户和环境开始。",
        keyPoints: ["区分事实与假设", "持续收集市场和客户证据", "识别自身独特能力与限制", "避免只研究对手表面动作"],
        memory: "知道自己能什么，知道别人要什么。",
        application: "为一家企业建立“自身能力—竞争者—客户需求—证据来源”矩阵。",
        quiz: {
          question: "知彼知己在商业中最接近什么能力？",
          options: ["只模仿对手", "基于证据的内外部分析", "忽略客户", "随机定价"],
          answer: 1,
          explanation: "战略判断需要同时理解自身与外部环境。",
        },
      },
      {
        id: "win-without-fighting",
        title: "不战而屈人之兵",
        english: "Winning Without Direct Conflict",
        summary: "高水平战略优先改变规则、联盟、定位和价值结构，而非陷入消耗战。",
        keyPoints: ["避免无差异价格战", "通过定位选择不同战场", "建立合作与生态优势", "让竞争优势难以被复制"],
        memory: "最好的胜利，是让正面冲突变得没有必要。",
        application: "为同质化产品寻找服务、渠道或细分客户上的差异化。",
        quiz: {
          question: "哪种做法最符合避免正面消耗？",
          options: ["无限降价", "选择未被满足的细分市场", "复制所有功能", "忽略成本"],
          answer: 1,
          explanation: "差异化定位可以减少直接、低价值的价格对抗。",
        },
      },
      {
        id: "adaptation",
        title: "因势制变",
        english: "Adaptation & Agility",
        summary: "战略不是固定计划，而是根据证据和环境变化保持目标、调整路径。",
        keyPoints: ["建立早期信号与反馈", "小规模试验后扩大", "准备情景方案", "沉没成本不能成为继续错误路径的理由"],
        memory: "方向有原则，路径要灵活。",
        application: "为项目设计最好、基准和最坏三种情景及触发条件。",
        quiz: {
          question: "环境已改变却坚持原方案，最可能违反什么原则？",
          options: ["因势制变", "知己", "道", "保密"],
          answer: 0,
          explanation: "适应性要求根据新证据调整行动路径。",
        },
      },
      {
        id: "case-writing",
        title: "商业案例高分写作",
        english: "Strategic Case Analysis",
        summary: "高分案例题需要“概念—证据—判断—行动—风险”，而不是把古语贴在案例上。",
        keyPoints: ["准确解释战略概念", "引用案例事实", "说明概念与事实如何对应", "提出行动并评估伦理与风险"],
        memory: "原理不是标签，必须解释怎样作用。",
        application: "用五段结构分析一家企业是否应进入价格战。",
        quiz: {
          question: "案例分析中只引用孙子名言而不解释，主要缺少什么？",
          options: ["字体", "概念与案例证据的连接", "标题", "页码"],
          answer: 1,
          explanation: "理论必须用于解释事实、形成判断并支持行动建议。",
        },
      },
    ],
  },
  {
    id: "electives",
    title: "三门专业选修",
    english: "Three Electives",
    icon: "elective",
    examFocus: "按成绩优势、论文方向和职业目标选择，而不是只看“听起来简单”。",
    lessons: [
      {
        id: "selection",
        title: "选课决策",
        english: "Elective Selection",
        summary: "选修课组合应同时服务于高分、毕业论文和就业作品集。",
        keyPoints: ["核对正式课程大纲与评分方式", "评估自己的写作、研究、口语优势", "优先选择能支持FYP的理论或方法", "避免三个课程同时有大型项目冲突"],
        memory: "能得分、能帮论文、能留下作品。",
        application: "按兴趣、能力、论文相关性、工作量和职业价值给候选课程打分。",
        quiz: {
          question: "选择选修课最可靠的信息来源是什么？",
          options: ["课程名称感觉", "正式大纲、评分结构和往届反馈", "随机选择", "只看上课时间"],
          answer: 1,
          explanation: "决策需要同时了解学习内容、考核方式和真实工作量。",
        },
      },
      {
        id: "teaching-track",
        title: "语言教学方向",
        english: "Language Teaching Track",
        summary: "若选择教学类课程，应掌握学习目标、教学活动、评估与学习者差异之间的一致性。",
        keyPoints: ["课程目标可观察", "活动与目标一致", "形成性与总结性评价", "关注年龄、水平和学习困难"],
        memory: "教什么、怎么练、如何知道学会了。",
        application: "设计一个20分钟词汇教学活动并写出评价方式。",
        quiz: {
          question: "教学活动设计首先要与什么保持一致？",
          options: ["教师喜好", "学习目标", "教室颜色", "课件页数"],
          answer: 1,
          explanation: "目标、活动和评估的一致性是教学设计基础。",
        },
      },
      {
        id: "psychology-track",
        title: "心理与传播方向",
        english: "Psychology & Communication Track",
        summary: "心理或传播类选修能增强受众分析，但必须区分相关、因果与伦理边界。",
        keyPoints: ["理解动机、态度与群体影响", "相关不等于因果", "量表需要信效度依据", "避免把心理概念用于操纵和污名化"],
        memory: "理解人，不简化人，更不操纵人。",
        application: "分析一个广告如何利用社会认同，并评价其伦理边界。",
        quiz: {
          question: "两个变量一起变化是否能直接证明因果？",
          options: ["能", "不能，还需设计与替代解释证据", "样本小就能", "图表漂亮就能"],
          answer: 1,
          explanation: "相关关系可能由第三变量、反向关系或偶然因素造成。",
        },
      },
      {
        id: "portfolio-link",
        title: "选修成果转作品集",
        english: "Portfolio Conversion",
        summary: "把优秀选修作业改造成可展示作品，证明真实能力而不仅是课程名称。",
        keyPoints: ["保留评分与修改记录", "说明任务背景和个人贡献", "展示过程、成果和反思", "公开前完成授权、匿名和版权检查"],
        memory: "课程结束，证据留下。",
        application: "为每门选修确定一项可进入作品集的成果及改进计划。",
        quiz: {
          question: "作品集最需要展示什么？",
          options: ["只列课程名称", "可验证成果与个人贡献", "大量装饰", "同学隐私"],
          answer: 1,
          explanation: "作品集的价值在于用证据证明能力和成长。",
        },
      },
    ],
  },
];

const chapterExpansions: Record<string, Lesson[]> = {
  discourse: [
    {
      id: "scope-data",
      title: "语篇分析的范围与语料",
      english: "Scope, Text & Data",
      summary: "语篇分析研究超越单句的语言使用，既看文本内部结构，也看语言与情境、身份和社会行动的关系。",
      keyPoints: ["区分 text、discourse 与 context", "区分书面、口语、数字与多模态语篇", "自然语料与诱发语料各有优缺点", "研究问题必须决定语料类型与分析单位"],
      memory: "不只看句子，还看谁在何处用它做什么。",
      application: "选择一段课堂对话和一则社交媒体帖子，分别界定分析单位、参与者与情境。",
      quiz: {
        question: "语篇分析与只做句法分析的关键区别是什么？",
        options: ["只统计字数", "把语言形式放回真实使用情境解释", "只研究长句", "排除社会因素"],
        answer: 1,
        explanation: "语篇分析关心语言在真实情境中如何组织意义并完成社会行动。",
      },
    },
    {
      id: "discourse-markers",
      title: "语篇标记与信息推进",
      english: "Discourse Markers",
      summary: "语篇标记帮助听者和读者识别转折、补充、总结、话题转换与说话者态度。",
      keyPoints: ["well、so、however 等可组织结构也可表达态度", "同一标记在不同位置功能不同", "不能把所有连接词机械视为同一关系", "分析要结合前后话轮和语调"],
      memory: "标记词不是装饰，是导航与立场。",
      application: "标注一段访谈中的 well、you know、so，说明每次出现是在拖延、转题还是总结。",
      quiz: {
        question: "分析语篇标记时最不可靠的做法是什么？",
        options: ["观察位置", "结合上下文", "仅凭词典给它固定功能", "比较前后话轮"],
        answer: 2,
        explanation: "语篇标记具有多功能性，必须依靠位置、语调和上下文判断。",
      },
    },
    {
      id: "conversation-analysis",
      title: "会话分析",
      english: "Conversation Analysis",
      summary: "会话分析从真实互动中研究话轮、相邻对、修复、重叠和偏好结构如何形成社会秩序。",
      keyPoints: ["话轮转换位置与发言权分配", "问—答、邀请—接受等相邻对", "自我修复通常优先于他人修复", "停顿和重叠必须按顺序位置解释"],
      memory: "顺序决定行动，下一轮证明上一轮怎样被理解。",
      application: "转写一分钟对话，标出停顿、重叠、修复和至少两个相邻对。",
      quiz: {
        question: "会话分析为何重视下一话轮？",
        options: ["它通常更长", "它显示参与者如何理解前一话轮", "它总是正确", "它能代替语境"],
        answer: 1,
        explanation: "参与者在下一话轮中的回应，是分析前一行动意义的重要证据。",
      },
    },
    {
      id: "genre-analysis",
      title: "体裁与语步分析",
      english: "Genre & Move Analysis",
      summary: "体裁是社群为完成反复出现的交际目的而形成的惯例；语步分析解释文本各部分承担的功能。",
      keyPoints: ["交际目的决定体裁核心", "语步是功能单位而非固定段落", "学术摘要、新闻与求职信有不同语步", "创新通常发生在理解惯例之后"],
      memory: "体裁看目的，语步看每一段在做什么。",
      application: "比较三篇研究摘要，标出背景、缺口、方法、结果与贡献语步。",
      quiz: {
        question: "判断体裁最核心的依据是什么？",
        options: ["字体", "共同交际目的", "文章长度", "作者年龄"],
        answer: 1,
        explanation: "体裁由话语社群反复实现的交际目的及其惯例组织。",
      },
    },
    {
      id: "narrative-identity",
      title: "叙事、评价与身份",
      english: "Narrative & Identity",
      summary: "叙事通过事件选择、时间排序、评价和角色定位，把经历组织成具有立场的身份故事。",
      keyPoints: ["区分事件内容与讲述方式", "评价说明故事为何值得讲", "定位分析人物、讲述者与受众关系", "小故事同样能建构身份"],
      memory: "故事不只报告过去，也在塑造现在的我。",
      application: "分析一段求职自我介绍如何选择成功或失败经历来建构专业身份。",
      quiz: {
        question: "叙事中的评价语言主要回答什么？",
        options: ["一共有多少字", "为什么这件事值得讲以及讲述者如何看它", "事件发生在哪个国家", "句子有几个从句"],
        answer: 1,
        explanation: "评价突出事件的重要性，并表达讲述者的态度与身份定位。",
      },
    },
    {
      id: "multimodal-method",
      title: "多模态语篇与分析流程",
      english: "Multimodal Discourse & Method",
      summary: "多模态分析同时研究文字、图像、版式、声音、姿态与互动；规范流程保证解释可追溯。",
      keyPoints: ["先明确研究问题与理论框架", "建立语料选择、转写和编码规则", "分析模态之间的互补、强化或冲突", "保留反例、伦理记录与分析轨迹"],
      memory: "先定问题，再选语料；先给证据，再作解释。",
      application: "分析一张公益海报中文字、凝视、色彩和构图如何共同实现劝服。",
      quiz: {
        question: "多模态分析最需要避免什么？",
        options: ["说明图像与文字关系", "把颜色意义当作脱离文化和语境的固定答案", "记录版式", "引用视觉证据"],
        answer: 1,
        explanation: "视觉资源的意义受文化、体裁、位置和具体语境限制。",
      },
    },
  ],
  negotiation: [
    {
      id: "preparation-interests",
      title: "谈判准备与利益分析",
      english: "Preparation & Interests",
      summary: "高质量谈判从目标、底线、利益、替代方案、标准与对方约束的系统准备开始。",
      keyPoints: ["区分立场与深层利益", "设定理想目标、最低接受点和退出条件", "准备BATNA并估计对方BATNA", "列出可交换变量与客观标准"],
      memory: "谈判桌上的底气，来自桌下的准备。",
      application: "为实习薪酬谈判写一页准备表：目标、底线、利益、证据、变量和BATNA。",
      quiz: {
        question: "“我必须拿到RM3000”属于什么？",
        options: ["立场", "深层利益", "客观标准", "相邻对"],
        answer: 0,
        explanation: "具体要求是立场；收入安全、市场公平或职业成长才可能是背后利益。",
      },
    },
    {
      id: "opening-rapport",
      title: "开局、关系与议程",
      english: "Opening, Rapport & Agenda",
      summary: "开局要同时建立工作关系、确认权限、界定议题并设计有利于解决问题的讨论顺序。",
      keyPoints: ["用中性语言确认共同目标", "明确参与者权限与时间", "先议程后立场可降低对抗", "关系建立不等于无原则让步"],
      memory: "先把桌子摆好，再谈桌上的条件。",
      application: "写一个90秒谈判开场，包含欢迎、共同目标、议程与时间确认。",
      quiz: {
        question: "谈判开局先确认议程的主要价值是什么？",
        options: ["拖延时间", "建立共同讨论结构并减少程序冲突", "隐藏目标", "立即承诺价格"],
        answer: 1,
        explanation: "清晰议程让双方知道讨论什么、按什么顺序以及如何作决定。",
      },
    },
    {
      id: "questioning-listening",
      title: "提问、倾听与复述",
      english: "Questioning & Active Listening",
      summary: "开放式提问发现利益，封闭式提问确认事实；复述、标签与总结用于校准理解并降低防御。",
      keyPoints: ["开放问题探索原因与优先级", "封闭问题确认数字、时间和承诺", "复述不等于同意", "先倾听诊断，再提出方案"],
      memory: "先问为什么，再谈怎么办。",
      application: "把“你能不能降价？”改写成五个能探索成本、期限和风险的开放问题。",
      quiz: {
        question: "哪种表达最能检验自己是否准确理解对方？",
        options: ["你错了", "如果我理解正确，您最担心的是交付风险，对吗？", "这不重要", "我早就知道"],
        answer: 1,
        explanation: "复述加确认让对方有机会纠正，也显示认真倾听。",
      },
    },
    {
      id: "offers-concessions",
      title: "报价、让步与条件交换",
      english: "Offers & Concessions",
      summary: "报价传递价值与锚点；让步应有节奏、理由和回报，并通过条件句形成交换。",
      keyPoints: ["报价同时说明依据和价值", "避免无条件、快速、等额连续让步", "使用if—then条件交换", "记录每次提议、让步与未决事项"],
      memory: "让步不是赠送，而是交换。",
      application: "设计三组“如果你方……，那么我方……”的多变量交换方案。",
      quiz: {
        question: "哪种让步最容易削弱谈判位置？",
        options: ["有条件的小幅让步", "要求对等回报", "连续主动降价且不说明原因", "用客观标准解释"],
        answer: 2,
        explanation: "无条件连续让步会让对方期待更多，并怀疑原报价的可信度。",
      },
    },
    {
      id: "face-culture-ethics",
      title: "面子、文化与伦理",
      english: "Face, Culture & Ethics",
      summary: "谈判语言要管理正面与负面面子、权力差异和文化偏好，同时守住真实性、公平与保密边界。",
      keyPoints: ["区分直接性与攻击性", "缓和语、理由和选择可降低面子威胁", "文化是倾向而非个人定论", "说服不能依赖欺骗、威胁或虚假稀缺"],
      memory: "尊重人，挑战问题；理解差异，不贴标签。",
      application: "把三句强硬拒绝改写为清晰但保全面子的专业表达。",
      quiz: {
        question: "跨文化谈判最危险的做法是什么？",
        options: ["询问对方偏好", "根据文化刻板印象预判每个人", "确认决策流程", "使用清晰语言"],
        answer: 1,
        explanation: "文化知识应形成可检验假设，不能替代对具体个体和组织的了解。",
      },
    },
    {
      id: "deadlock-closing",
      title: "僵局处理、成交与书面确认",
      english: "Deadlock, Closing & Agreement",
      summary: "僵局需要诊断争点、重构问题或引入标准；成交后必须把范围、责任、时间与争议机制写清楚。",
      keyPoints: ["区分实质、程序、关系和信息僵局", "暂停、分拆议题或增加变量", "总结共同点与未决项", "书面协议必须可执行、可衡量并经授权确认"],
      memory: "僵局先诊断，成交要落字。",
      application: "为模拟谈判写会议纪要，列出已同意、待确认、负责人、日期和下一步。",
      quiz: {
        question: "口头说“差不多就这样”后最重要的下一步是什么？",
        options: ["立即离开", "形成准确书面确认并核对授权", "删除记录", "重新锚定"],
        answer: 1,
        explanation: "书面确认能减少记忆差异，并把承诺转化为可执行条款。",
      },
    },
  ],
  project1: [
    {
      id: "paradigm-design",
      title: "研究范式与设计逻辑",
      english: "Paradigm & Design Logic",
      summary: "研究范式说明什么算知识、研究者如何认识它，并影响问题、数据、分析与结论形式。",
      keyPoints: ["实证、解释与批判取向回答不同问题", "定量、定性与混合方法不是高低之分", "研究问题—设计—数据—分析必须一致", "说明选择也要说明未选择什么"],
      memory: "问题决定证据，证据决定方法。",
      application: "把同一语言现象分别写成定量、定性和批判研究问题。",
      quiz: {
        question: "选择研究设计最首要的依据是什么？",
        options: ["软件流行度", "研究问题与知识目标", "同学选择", "图表数量"],
        answer: 1,
        explanation: "设计必须能产生回答研究问题所需的证据。",
      },
    },
    {
      id: "conceptual-framework",
      title: "理论与概念框架",
      english: "Theoretical & Conceptual Framework",
      summary: "理论框架提供解释视角，概念框架把核心概念及其预期关系组织成可用于收集与分析数据的地图。",
      keyPoints: ["理论不是文献综述的装饰", "定义每个核心概念及来源", "说明概念之间的关系", "框架必须回到研究问题与分析"],
      memory: "理论给镜头，概念框架给地图。",
      application: "画出研究的核心概念关系图，并为每条箭头写一句理论依据。",
      quiz: {
        question: "好的概念框架最应做到什么？",
        options: ["包含尽可能多理论", "清楚连接概念、问题与分析", "只画漂亮图", "代替数据"],
        answer: 1,
        explanation: "框架的价值在于指导设计和解释，而不是堆叠名词。",
      },
    },
    {
      id: "operationalisation",
      title: "概念操作化与测量",
      english: "Operationalisation & Measurement",
      summary: "操作化把抽象概念转换为可观察指标、问题、编码或语言特征，并明确测量边界。",
      keyPoints: ["给出概念定义与操作定义", "指标要覆盖概念但避免混入其他构念", "量表考虑信度与效度", "质性编码同样需要清晰判断规则"],
      memory: "抽象概念必须落到可观察证据。",
      application: "把“语言焦虑”拆成可访谈主题和可量化指标，并说明局限。",
      quiz: {
        question: "操作化的作用是什么？",
        options: ["把概念变成可观察和分析的证据", "增加页数", "保证结果显著", "消除所有误差"],
        answer: 0,
        explanation: "操作化定义研究者如何在数据中识别或测量一个概念。",
      },
    },
    {
      id: "sampling-access",
      title: "抽样、进入场域与招募",
      english: "Sampling, Access & Recruitment",
      summary: "抽样要说明目标总体、选择逻辑、样本规模、进入渠道与可能偏差，而不是只写“方便取得”。",
      keyPoints: ["区分概率与非概率抽样", "质性研究强调信息丰富与饱和", "招募流程避免强迫和不当权力", "记录拒绝、流失与样本偏差"],
      memory: "样本决定你能对谁说什么。",
      application: "为校园语言研究写纳入标准、排除标准、招募文本与偏差控制。",
      quiz: {
        question: "便利抽样最大的解释风险是什么？",
        options: ["样本太容易取得", "样本可能不能代表目标总体", "不能收集任何数据", "无法匿名"],
        answer: 1,
        explanation: "容易接触的人群可能系统性不同于目标总体，限制结论外推。",
      },
    },
    {
      id: "proposal-plan",
      title: "研究计划书、时间与风险",
      english: "Proposal, Timeline & Risk",
      summary: "完整计划书要把问题、文献、框架、方法、伦理、时间、资源和应急方案组成可执行承诺。",
      keyPoints: ["章节之间术语和范围保持一致", "用里程碑和缓冲管理时间", "提前识别招募、设备、数据和审批风险", "附录准备工具、同意书和分析样例"],
      memory: "计划书不是愿望，是可执行路线图。",
      application: "制作从伦理申请到答辩的甘特表，并为三项高风险任务准备B计划。",
      quiz: {
        question: "FYP计划中最容易导致后期失控的做法是什么？",
        options: ["设置里程碑", "把所有分析留到收集完数据之后才第一次尝试", "预留缓冲", "做小型试测"],
        answer: 1,
        explanation: "早期试测能暴露工具、转写和分析问题，避免数据收完才发现不可用。",
      },
    },
  ],
  journalism: [
    {
      id: "audience-platform",
      title: "数字受众、平台与新闻判断",
      english: "Audience, Platform & News Judgment",
      summary: "在线新闻要在公共价值、受众需求和平台特性之间做判断，但不能让点击率取代真实性。",
      keyPoints: ["识别目标受众的信息需求", "平台影响长度、节奏和互动形式", "公共利益高于纯流量", "区分新闻、评论、广告与品牌内容"],
      memory: "为受众写，不被流量牵着写。",
      application: "把同一校园新闻分别设计为网站长文、手机快讯和社交媒体入口。",
      quiz: {
        question: "平台数据最不应被用来做什么？",
        options: ["优化标题清晰度", "理解阅读流失点", "决定是否隐瞒不受欢迎的事实", "安排发布时间"],
        answer: 2,
        explanation: "受众数据可优化传播，但不能改变核实事实和公共责任。",
      },
    },
    {
      id: "headline-seo",
      title: "标题、导语与搜索可发现性",
      english: "Headlines, Leads & SEO",
      summary: "好标题准确、具体、可搜索且不夸大；导语快速交代最重要的新事实和意义。",
      keyPoints: ["关键词自然进入标题与小标题", "避免点击诱饵和超出证据的断言", "标题、图片说明和正文事实一致", "移动端优先考虑前几个词的信息量"],
      memory: "能被找到，更要经得起点开。",
      application: "为同一报道写事实型、解释型和搜索型标题，并检查每个词的证据。",
      quiz: {
        question: "SEO标题最基本的伦理边界是什么？",
        options: ["必须全用大写", "关键词不能造成误导或超出正文证据", "越长越好", "必须使用惊叹号"],
        answer: 1,
        explanation: "可发现性不能以准确性和标题—正文一致性为代价。",
      },
    },
    {
      id: "interview-attribution",
      title: "采访、引语与消息来源",
      english: "Interviewing & Attribution",
      summary: "采访从研究、提问、倾听到追问；引语和归因必须准确反映来源身份、权限与证据强度。",
      keyPoints: ["采访前研究人物与文件", "用开放问题获取叙述，用追问核对细节", "区分on record、background和off record", "重要指控给予回应机会"],
      memory: "准备让问题更深，归因让证据可查。",
      application: "为一个争议性校园议题设计十个问题，并标出事实核对追问。",
      quiz: {
        question: "面对严重指控，记者最重要的公平步骤是什么？",
        options: ["只引用匿名消息", "给被指控方合理回应机会", "删除背景", "先发布后核实"],
        answer: 1,
        explanation: "回应权有助于公平、核实和呈现完整事实。",
      },
    },
    {
      id: "data-journalism",
      title: "数据新闻与可视化",
      english: "Data Journalism & Visualisation",
      summary: "数据新闻从来源、清洗、计算、比较和不确定性说明出发，用合适图表回答新闻问题。",
      keyPoints: ["追溯原始数据与定义", "检查缺失、重复、分母和时间范围", "区分绝对数、比例与人均值", "图表尺度与注释不得误导"],
      memory: "先问数据怎么来，再问图表说什么。",
      application: "核查一张公共数据表，写出来源、清洗步骤、三个发现和两个限制。",
      quiz: {
        question: "比较规模不同地区时，单看事件总数的主要问题是什么？",
        options: ["颜色不够", "忽略人口或暴露量这个分母", "标题太短", "无法引用"],
        answer: 1,
        explanation: "比例或人均指标常比绝对数更适合跨规模比较。",
      },
    },
    {
      id: "social-ugc",
      title: "社交媒体、用户内容与直播",
      english: "Social Media, UGC & Live Reporting",
      summary: "社交媒体能提供线索和现场材料，但时间、地点、原始上传者、授权与操纵风险必须逐项核实。",
      keyPoints: ["反向搜图和关键帧检查来源", "核对天气、地标、影子和时间线", "取得使用许可并准确署名", "直播错误需即时更正并保留记录"],
      memory: "社交内容先当线索，不先当事实。",
      application: "为一段突发事件视频制作五步核验清单和发布决定记录。",
      quiz: {
        question: "大量账号转发同一视频能否证明视频真实？",
        options: ["能", "不能，转发量不是独立来源核验", "只要有字幕就能", "超过一万次就能"],
        answer: 1,
        explanation: "所有转发可能来自同一错误源，仍需核查原始上传、时间、地点和内容。",
      },
    },
    {
      id: "analytics-corrections-security",
      title: "分析数据、更正与数字安全",
      english: "Analytics, Corrections & Digital Safety",
      summary: "发布后要读懂分析指标、透明更正错误，并保护来源、账号、设备和敏感材料。",
      keyPoints: ["区分浏览量、停留、完成率与转化", "更正说明错在哪里、改了什么和时间", "高风险来源采用最小化收集与安全传输", "防钓鱼、强密码、多因素认证和备份"],
      memory: "发布不是终点：看效果、改错误、护来源。",
      application: "设计新闻室更正模板和记者个人数字安全检查表。",
      quiz: {
        question: "发现已发布报道有关键事实错误时应怎么做？",
        options: ["悄悄替换不留说明", "尽快核实、显著更正并记录变化", "删除所有评论", "等待没人注意"],
        answer: 1,
        explanation: "透明更正维护受众信任，也留下可追溯的编辑记录。",
      },
    },
  ],
  speaking: [
    {
      id: "rhetorical-situation",
      title: "修辞情境与演讲伦理",
      english: "Rhetorical Situation & Ethics",
      summary: "演讲由说话者、受众、目的、场合、限制和紧迫问题共同塑造；伦理要求证据真实、尊重受众并公开利益冲突。",
      keyPoints: ["明确具体受众而非“所有人”", "目的写成希望受众知道、相信或采取什么行动", "适应场合、时间和权力关系", "引用来源并避免操纵和歧视"],
      memory: "谁对谁，在何时，为何而说。",
      application: "为毕业答辩、实习汇报和公益演讲分别写修辞情境表。",
      quiz: {
        question: "同一内容面对导师和中学生应完全相同吗？",
        options: ["是", "否，要根据知识、需求和场合调整证据与表达", "只改字体", "只改时长"],
        answer: 1,
        explanation: "受众分析影响词汇、背景解释、证据和互动方式。",
      },
    },
    {
      id: "speech-types",
      title: "信息型、说服型与特殊场合演讲",
      english: "Speech Types",
      summary: "不同演讲类型有不同成功标准：信息型追求理解，说服型推动判断或行动，特殊场合强调共同价值和情感。",
      keyPoints: ["信息型需要清晰分类和例证", "说服型需要可争议主张与行动路径", "纪念、介绍和致谢服从场合目的", "混合类型也要有一个主目标"],
      memory: "先定要听众懂、信还是做。",
      application: "把同一环保主题分别设计成三分钟信息演讲和三分钟说服演讲。",
      quiz: {
        question: "说服型演讲与纯信息型演讲最明显的差别是什么？",
        options: ["一定更长", "要求受众接受判断或采取行动", "不能使用事实", "必须幽默"],
        answer: 1,
        explanation: "说服不仅提供知识，还要改变或强化态度、判断或行为。",
      },
    },
    {
      id: "opening-closing",
      title: "开场、过渡与结尾",
      english: "Introductions, Transitions & Conclusions",
      summary: "开场建立相关性与可信度，过渡帮助听众实时跟随，结尾重申主旨并留下清晰行动或记忆点。",
      keyPoints: ["开场抓手必须与主题直接相关", "预告主要结构", "过渡回顾旧点并提示新点", "结尾不引入未经展开的新论点"],
      memory: "开场给理由听，过渡给路线，结尾给带走。",
      application: "为FYP展示写30秒开场、三句过渡和20秒结尾。",
      quiz: {
        question: "结尾阶段最不适合做什么？",
        options: ["总结主旨", "给出行动", "突然引入一个全新核心论点", "回扣开场"],
        answer: 2,
        explanation: "新核心论点没有得到展开，会削弱完整性和记忆。",
      },
    },
    {
      id: "oral-style",
      title: "口语风格与修辞表达",
      english: "Oral Style & Rhetorical Language",
      summary: "演讲语言要可听、具体、简洁、有节奏；重复、对比、三项并列和比喻帮助理解与记忆。",
      keyPoints: ["短句与明确主语更易听懂", "用具体例子解释抽象概念", "有目的地使用重复和对比", "避免陈词滥调、夸大和含混术语"],
      memory: "写给耳朵听，不是写给眼睛看。",
      application: "把一段论文式长句改成三句适合现场表达的口语。",
      quiz: {
        question: "为什么演讲中需要明确路标词？",
        options: ["听众不能回看上一页", "增加学术术语", "延长时间", "避免眼神交流"],
        answer: 0,
        explanation: "口语信息转瞬即逝，路标帮助听众实时组织结构。",
      },
    },
    {
      id: "rehearsal-timing",
      title: "排练、记忆与时间控制",
      english: "Rehearsal, Memory & Timing",
      summary: "有效排练从结构、提纲、分段练习、录像反馈到完整模拟，目标是熟悉思想而非机械背稿。",
      keyPoints: ["先练结构和关键句，再练完整表达", "使用关键词卡而非整篇稿", "按真实设备和时间模拟", "每轮只聚焦一两项可改指标"],
      memory: "记路线，不死背每个字。",
      application: "安排三轮排练：无幻灯片结构练、录像反馈练、计时问答模拟。",
      quiz: {
        question: "最容易导致忘词后完全中断的准备方式是什么？",
        options: ["熟悉结构", "逐字死背且不理解段落功能", "关键词提纲", "多场景排练"],
        answer: 1,
        explanation: "逐字链条一旦断裂难以恢复；理解结构能从下一要点继续。",
      },
    },
    {
      id: "online-group-pitch",
      title: "线上、团队与电梯式表达",
      english: "Online, Team & Pitch Presentations",
      summary: "线上演讲需管理镜头、声音和屏幕；团队演讲需统一逻辑与交接；短推介要在极少时间内交代问题、价值和请求。",
      keyPoints: ["镜头接近眼睛高度并提前测试音频", "团队统一术语、视觉和时间", "交接句说明下一位为何接续", "电梯式表达包含对象、问题、方案、价值和下一步"],
      memory: "线上保连接，团队保一致，短讲保核心。",
      application: "录制60秒个人推介，并用明确请求结束。",
      quiz: {
        question: "团队演讲最常见的结构问题是什么？",
        options: ["每人都准备充分但整体重复或断裂", "有统一结论", "交接清晰", "术语一致"],
        answer: 0,
        explanation: "个人片段优秀不等于整体连贯，团队必须共同设计主线和交接。",
      },
    },
  ],
  project2: [
    {
      id: "coding-reliability",
      title: "编码、信度与分析轨迹",
      english: "Coding, Reliability & Audit Trail",
      summary: "编码把数据系统化；代码本、试编码、分歧处理和版本记录使分析可解释、可复核。",
      keyPoints: ["代码可来自理论也可来自数据", "定义包含、排除和正反例", "双人编码的目的不只是追求一个数字", "保存代码修改、备忘录与决策理由"],
      memory: "编码不是贴标签，是有规则地作判断。",
      application: "为五段访谈建立代码本，并让另一位同学试编码后修订规则。",
      quiz: {
        question: "代码本中最重要的内容组合是什么？",
        options: ["颜色与字体", "定义、包含标准、排除标准和例子", "页码数量", "研究者姓名"],
        answer: 1,
        explanation: "明确规则和例子让编码判断更一致且可解释。",
      },
    },
    {
      id: "quantitative-basics",
      title: "定量结果与统计解释",
      english: "Quantitative Results & Interpretation",
      summary: "定量分析先描述数据，再检验关系或差异；统计显著性必须与效应大小、假设和实际意义一起解释。",
      keyPoints: ["检查数据类型、缺失和异常", "描述集中趋势与离散程度", "选择检验前核对假设", "p值不表示效果大小或研究重要性"],
      memory: "先描述，再检验；看显著，也看多大。",
      application: "为一组问卷数据写描述统计、检验选择理由和限制。",
      quiz: {
        question: "p < .05 能直接证明什么？",
        options: ["理论绝对正确", "在模型假设下数据与零假设不太相容", "效果很大", "结果可推广到所有人"],
        answer: 1,
        explanation: "显著性不等于效应大小、因果或普遍可推广性。",
      },
    },
    {
      id: "qualitative-rigour",
      title: "质性解释与研究严谨性",
      english: "Qualitative Interpretation & Rigour",
      summary: "质性研究通过深入、反身和证据充足的解释建立可信度，而非模仿统计研究的所有标准。",
      keyPoints: ["寻找模式也保留反例", "用三角检验、成员讨论或同伴审阅增强可信度", "厚描帮助判断可迁移性", "反身性说明研究者位置如何影响解释"],
      memory: "可信不是没有主观，而是主观过程透明可查。",
      application: "为一个主题写证据表：代表例、反例、解释、替代解释和研究者反思。",
      quiz: {
        question: "质性分析只挑支持主题的引语有什么风险？",
        options: ["文字太少", "确认偏误并隐藏数据复杂性", "无法匿名", "不能引用理论"],
        answer: 1,
        explanation: "反例和替代解释能检验主题边界并提高可信度。",
      },
    },
    {
      id: "tables-figures",
      title: "表格、图形与语言例证",
      english: "Tables, Figures & Linguistic Evidence",
      summary: "表格和图形要独立可读、服务研究问题；语言学例证要编号、转写、翻译并在正文中解释。",
      keyPoints: ["标题说明展示什么而非只写Table 1", "单位、分母、样本量和缩写完整", "正文解释关键模式而不逐格朗读", "图表不能重复同一信息或扭曲尺度"],
      memory: "图表展示模式，正文解释意义。",
      application: "重做一张信息过载的表格，并写三句只突出关键发现的结果文字。",
      quiz: {
        question: "哪种图表使用方式最有效？",
        options: ["把所有原始数据塞进一张图", "用图回答一个明确问题并在正文解释模式", "让颜色代替标签", "图与表重复"],
        answer: 1,
        explanation: "可视化应服务具体论点，清楚呈现最相关的比较或趋势。",
      },
    },
    {
      id: "editing-submission",
      title: "修订、格式、提交与归档",
      english: "Editing, Submission & Archiving",
      summary: "最终提交包含结构修订、语言校对、格式核对、引用一致、文件命名、备份与研究材料安全归档。",
      keyPoints: ["先修论证结构再修句子", "逐项核对学院模板和提交清单", "正文引用与参考文献双向匹配", "保存最终数据、分析和许可记录并按伦理期限处理"],
      memory: "先改逻辑，再改语言；提交前靠清单，不靠记忆。",
      application: "建立48小时提交清单并安排内容、引用、格式和技术四轮检查。",
      quiz: {
        question: "最终校对最可靠的方法是什么？",
        options: ["通宵一次看完", "分轮次用清单检查不同问题", "只依赖拼写检查", "只看目录"],
        answer: 1,
        explanation: "分轮检查能降低认知负担，更容易发现结构、语言、引用和格式的不同错误。",
      },
    },
  ],
  internship: [
    {
      id: "placement-ethics",
      title: "实习目标、边界与职业伦理",
      english: "Placement Goals & Professional Ethics",
      summary: "实习开始前要明确学习目标、岗位职责、汇报关系、保密要求和遇到不当任务时的升级渠道。",
      keyPoints: ["把课程成果转成可观察工作目标", "确认工作时间、汇报人和评价标准", "识别保密、利益冲突与专业边界", "不确定时记录并向合适主管或学校求助"],
      memory: "先定目标和边界，才能安全成长。",
      application: "完成一页实习学习合约：三项目标、证据、风险和求助路径。",
      quiz: {
        question: "主管要求处理可能违法或不道德的内容时应怎么做？",
        options: ["立即照做", "保存必要记录并按公司与学校渠道寻求指导", "公开发到社交媒体", "删除所有证据"],
        answer: 1,
        explanation: "应避免擅自扩散，同时使用正式升级与支持渠道保护各方。",
      },
    },
    {
      id: "time-project",
      title: "时间、任务与项目管理",
      english: "Time, Task & Project Management",
      summary: "职业可靠性来自明确任务、优先级、里程碑、风险预警和及时状态更新。",
      keyPoints: ["确认成果标准与截止时间", "把大型任务拆成里程碑", "区分重要、紧急和依赖关系", "延期风险要尽早报告并提出方案"],
      memory: "不只报问题，还要报影响、方案和新时间。",
      application: "把一周工作转成看板，并为一个延期风险写专业状态更新。",
      quiz: {
        question: "发现任务可能延期时最专业的做法是什么？",
        options: ["到截止日才说", "尽早说明原因、影响、已做措施与调整建议", "消失", "把责任推给同事"],
        answer: 1,
        explanation: "早期透明沟通给团队保留调整资源和范围的机会。",
      },
    },
    {
      id: "team-conflict",
      title: "团队协作、会议与冲突",
      english: "Teamwork, Meetings & Conflict",
      summary: "团队沟通要明确角色、决策、行动与责任；冲突处理聚焦事实、影响和共同目标。",
      keyPoints: ["会前有目的与议程", "会中确认决定和负责人", "会后用纪要闭环", "冲突中描述行为与影响，避免人格标签"],
      memory: "会议有决定，决定有负责人，负责人有日期。",
      application: "主持15分钟项目会议并提交一页行动纪要。",
      quiz: {
        question: "高质量会议纪要最关键的信息是什么？",
        options: ["所有闲聊", "决定、行动、负责人和截止日期", "字体颜色", "出席者座位"],
        answer: 1,
        explanation: "纪要的核心是让团队知道之后谁在何时完成什么。",
      },
    },
    {
      id: "workplace-writing-digital",
      title: "职场写作与数字协作",
      english: "Workplace Writing & Digital Collaboration",
      summary: "邮件、即时消息、报告和共享文档需要根据目的选择渠道，并保持主题、行动、版本与权限清楚。",
      keyPoints: ["主题行说明事项与行动", "结论或请求前置", "即时消息简短但不模糊", "共享文件使用版本、命名和访问控制"],
      memory: "让收件人一眼知道发生什么、要做什么、何时做。",
      application: "把一封冗长邮件改成背景—决定—行动—期限结构。",
      quiz: {
        question: "涉及正式批准的重要决定最适合怎样确认？",
        options: ["只口头说", "通过可追溯的正式渠道书面确认", "发无上下文表情", "依靠记忆"],
        answer: 1,
        explanation: "可追溯书面记录能明确责任、范围和授权。",
      },
    },
    {
      id: "confidentiality-ip",
      title: "保密、隐私与知识产权",
      english: "Confidentiality, Privacy & Intellectual Property",
      summary: "实习作品可能涉及客户数据、内部策略、版权和雇主所有权；进入作品集前必须获得许可并脱敏。",
      keyPoints: ["遵守最小必要访问原则", "个人设备和云盘不得擅存敏感资料", "区分作者署名、版权和公司资产", "作品集只使用获批且已脱敏版本"],
      memory: "做过不等于可以带走，参与不等于拥有版权。",
      application: "为一个真实工作成果制作“可公开/需脱敏/不可公开”判断表。",
      quiz: {
        question: "把客户名单放进个人作品集的正确前提是什么？",
        options: ["自己参与过就可以", "通常不应公开，除非有明确合法授权且满足隐私要求", "删除标题即可", "毕业后自动可以"],
        answer: 1,
        explanation: "客户数据通常受保密和隐私义务约束，不能因参与工作而擅自公开。",
      },
    },
    {
      id: "networking-identity",
      title: "职业身份、反馈与人脉",
      english: "Professional Identity & Networking",
      summary: "职业人脉建立在可靠贡献、真诚求教、持续联系和互惠上；个人品牌必须由证据支撑。",
      keyPoints: ["用具体成果介绍自己的能力", "提出有准备的职业问题", "会后感谢并记录跟进", "维护关系不等于只在需要工作时联系"],
      memory: "先创造可信价值，再让别人记住你。",
      application: "准备30秒职业介绍，并向一位同事进行信息访谈。",
      quiz: {
        question: "高质量职业人脉的基础是什么？",
        options: ["大量群发请求", "可靠表现、真诚关系与持续互惠", "夸大经历", "只收集名片"],
        answer: 1,
        explanation: "关系质量来自信任和真实价值，而非联系人数量。",
      },
    },
    {
      id: "final-presentation",
      title: "实习汇报、证据与成长叙事",
      english: "Final Presentation & Growth Narrative",
      summary: "最终汇报要用任务—行动—结果—反思证据说明能力成长，并把工作经验连接到英语语言专业知识。",
      keyPoints: ["选择三项最能证明能力的成果", "量化结果并说明个人贡献", "把挑战与反馈转成行为改变", "提出下一阶段职业与学习计划"],
      memory: "不是列做过什么，而是证明学会了什么。",
      application: "制作八页实习答辩：机构、目标、三项证据、挑战、理论连接、成长和下一步。",
      quiz: {
        question: "实习汇报只罗列每天任务为什么得分有限？",
        options: ["任务太多", "缺少结果证据、理论连接和反思成长", "没有动画", "没有公司口号"],
        answer: 1,
        explanation: "高分汇报需要证明能力与学习，而不只是活动清单。",
      },
    },
  ],
  sunzi: [
    {
      id: "strategic-context",
      title: "战略、战术与商业情境",
      english: "Strategy, Tactics & Business Context",
      summary: "战略决定目标、优势和资源配置；战术是在具体情境中执行战略的行动，二者不能混为短期技巧。",
      keyPoints: ["明确长期目标与成功标准", "战略包含取舍和资源集中", "战术必须服务战略", "古代原则应用商业时要解释类比边界"],
      memory: "战略决定打什么仗，战术决定这一仗怎么打。",
      application: "区分一家企业的战略选择、季度目标与具体营销战术。",
      quiz: {
        question: "降价10%本身更接近什么？",
        options: ["完整战略", "一项战术，需说明服务何种战略", "企业使命", "伦理原则"],
        answer: 1,
        explanation: "具体价格动作只有放在长期目标和竞争优势中才构成战略的一部分。",
      },
    },
    {
      id: "calculation-intelligence",
      title: "庙算、情报与竞争判断",
      english: "Calculation & Competitive Intelligence",
      summary: "先胜后战要求在行动前比较目标、能力、市场、对手、成本和不确定性，并持续更新假设。",
      keyPoints: ["区分事实、推断与未知", "使用合法公开和一手市场信息", "建立关键假设与预警指标", "避免只搜集支持既定方案的信息"],
      memory: "情报不是越多越好，而是能改变决策。",
      application: "为新市场进入制作事实—假设—未知—验证计划四列表。",
      quiz: {
        question: "竞争情报最需要防范哪种认知偏误？",
        options: ["确认偏误", "标点错误", "字体偏好", "语音同化"],
        answer: 0,
        explanation: "只寻找支持原判断的信息会让战略忽略反证和变化。",
      },
    },
    {
      id: "speed-resources",
      title: "速度、成本与资源配置",
      english: "Speed, Cost & Resources",
      summary: "兵贵胜不贵久强调时间和消耗，但商业速度必须建立在可逆试验、能力与风险控制上。",
      keyPoints: ["机会窗口有时间价值", "拖延会增加直接与机会成本", "小规模试点可快速学习", "不能以速度为由跳过安全、法律和质量底线"],
      memory: "快是为了更早学习，不是更快犯大错。",
      application: "把一个六个月大项目改成三阶段试点，每阶段设继续或停止条件。",
      quiz: {
        question: "最稳健的快速行动方式是什么？",
        options: ["一次投入全部资源", "做小型可逆试验并设评估门槛", "不收集反馈", "忽略合规"],
        answer: 1,
        explanation: "可逆试验兼顾速度、学习和损失控制。",
      },
    },
    {
      id: "signalling-ethics",
      title: "虚实、信号与商业伦理",
      english: "Signalling, Information & Ethics",
      summary: "企业会管理信息与市场信号，但合法保密、战略模糊与欺诈之间必须有清楚边界。",
      keyPoints: ["公开、保密与受监管信息分层", "信号要考虑受众如何解释", "谈判不必披露全部底牌但不能作重大虚假陈述", "声誉与信任是长期战略资产"],
      memory: "可以保密，不可造假；可以择时，不可欺诈。",
      application: "评价三个商业“虚实”案例的合法性、伦理风险和长期声誉成本。",
      quiz: {
        question: "商业中运用“虚实”最不可越过的边界是什么？",
        options: ["不公开全部策略", "欺诈、违法和重大误导", "选择发布时间", "保护商业秘密"],
        answer: 1,
        explanation: "战略信息管理不能成为欺诈或侵害利益相关者的理由。",
      },
    },
    {
      id: "terrain-alliances",
      title: "地形、生态与联盟",
      english: "Terrain, Ecosystems & Alliances",
      summary: "商业地形包括渠道、法规、平台、客户转换成本和合作网络；联盟可补能力，也带来依赖与治理风险。",
      keyPoints: ["识别进入壁垒与关键通道", "选择自己有优势的细分战场", "评估伙伴资源与目标一致性", "协议明确数据、品牌、决策和退出"],
      memory: "地形决定路径，联盟放大能力也放大依赖。",
      application: "画出目标行业生态图，标出控制关键通道的参与者和潜在伙伴。",
      quiz: {
        question: "选择合作伙伴只看资源规模有什么风险？",
        options: ["忽略目标、文化、治理和退出风险", "伙伴一定太强", "无法签约", "不能共享品牌"],
        answer: 0,
        explanation: "资源互补之外，还要评估激励一致、决策机制和依赖风险。",
      },
    },
    {
      id: "leadership-discipline",
      title: "将道、组织与执行纪律",
      english: "Leadership & Organisational Discipline",
      summary: "战略执行依赖可信领导、清晰命令、能力匹配、奖惩一致和一线反馈，而不是口号。",
      keyPoints: ["领导建立方向、信任与责任", "结构和流程降低协调成本", "授权必须配资源和决策边界", "奖惩要公平、可预期并服务长期行为"],
      memory: "方向清、责任明、资源到、反馈快。",
      application: "诊断一个执行失败案例是目标、能力、资源、流程还是激励出了问题。",
      quiz: {
        question: "战略正确却执行失败，最该先检查什么？",
        options: ["海报颜色", "责任、资源、能力、流程与激励是否一致", "竞争者名字", "口号长度"],
        answer: 1,
        explanation: "执行系统若不支持目标，再好的战略也无法转化为结果。",
      },
    },
    {
      id: "implementation-review",
      title: "战略实施、指标与复盘",
      english: "Implementation, Metrics & Review",
      summary: "战略需要领先指标、结果指标、决策节奏和复盘机制；适应变化不等于频繁改变方向。",
      keyPoints: ["指标连接目标但避免被单一数字绑架", "领先指标监测过程，滞后指标确认结果", "预先设定调整触发条件", "复盘区分结果好坏与决策质量"],
      memory: "目标稳定，证据更新，路径可调。",
      application: "为一个增长战略设计三项领先、三项结果指标和月度复盘问题。",
      quiz: {
        question: "结果好是否一定证明当时决策正确？",
        options: ["一定", "不一定，运气也可能带来好结果", "只看利润就一定", "指标越多越一定"],
        answer: 1,
        explanation: "复盘要根据当时可得信息评估决策过程，并区分能力与运气。",
      },
    },
  ],
  electives: [
    {
      id: "new-literatures",
      title: "选修：新英语文学",
      english: "New Literatures in English",
      summary: "研究后殖民与跨文化英语文学如何处理身份、语言、迁移、权力和文化混杂。",
      keyPoints: ["历史与殖民语境", "中心、边缘与声音", "语言选择和代码转换", "细读文本并连接理论"],
      memory: "文本写故事，也在重写谁有权讲故事。",
      application: "用身份、语言与权力三个维度细读一段马来西亚英语文学。",
      quiz: {
        question: "后殖民文学分析最应避免什么？",
        options: ["引用文本", "把所有作品简化为同一种殖民经验", "讨论语言选择", "联系历史"],
        answer: 1,
        explanation: "不同地区、群体和作品具有具体历史与内部差异。",
      },
    },
    {
      id: "teaching-reading",
      title: "选修：阅读教学",
      english: "Teaching of Reading",
      summary: "阅读教学整合解码、词汇、流利度、背景知识、理解策略和批判阅读，并以诊断决定支架。",
      keyPoints: ["自下而上与自上而下加工", "课前—课中—课后任务", "显性教授推断、概括和监控", "材料难度与学习者水平匹配"],
      memory: "读得出、读得懂、会监控、能批判。",
      application: "为一篇新闻设计分层阅读目标、策略示范和形成性评价。",
      quiz: {
        question: "学生能读出每个词却不理解文章，最需要加强什么？",
        options: ["只练字母", "背景知识、词义整合与理解监控", "抄写速度", "字体辨认"],
        answer: 1,
        explanation: "准确解码只是阅读的一部分，理解还需整合意义与主动监控。",
      },
    },
    {
      id: "organisational-psychology",
      title: "选修：组织心理学",
      english: "Organisational Psychology",
      summary: "组织心理学研究动机、团队、领导、态度、绩效与工作福祉，并要求以证据而非流行标签解释行为。",
      keyPoints: ["工作动机与目标设计", "团队角色、规范和心理安全", "领导与组织文化", "选拔、评价与员工福祉伦理"],
      memory: "行为来自个人、工作与组织的共同作用。",
      application: "用动机与心理安全理论诊断一个团队沉默案例。",
      quiz: {
        question: "员工低绩效能否只归因于性格？",
        options: ["能", "不能，还要检查目标、资源、反馈与组织情境", "只看年龄", "只看学历"],
        answer: 1,
        explanation: "工作行为是个人与情境交互的结果，单一人格解释通常不足。",
      },
    },
    {
      id: "management-principles",
      title: "选修：管理学原理",
      english: "Management Principles",
      summary: "管理通过计划、组织、领导和控制协调资源，实现目标并对利益相关者负责。",
      keyPoints: ["目标与计划层级", "结构、授权与协调", "领导、沟通与激励", "控制、指标与伦理决策"],
      memory: "定方向、配资源、带团队、看结果。",
      application: "为一个学生项目建立目标、角色、风险、沟通和控制表。",
      quiz: {
        question: "授权任务但不给决策权限和资源，会造成什么？",
        options: ["有效授权", "责任与控制不匹配", "自动激励", "风险消失"],
        answer: 1,
        explanation: "有效授权需要责任、权限、资源和问责相匹配。",
      },
    },
    {
      id: "teaching-writing",
      title: "选修：写作教学",
      english: "Teaching of Writing",
      summary: "写作教学兼顾体裁、过程、语言资源、反馈与真实受众，使学习者能计划、起草、修订和编辑。",
      keyPoints: ["产品、过程与体裁取向互补", "示范文本显化结构和语言", "反馈优先处理高层次问题", "同伴反馈需要标准和训练"],
      memory: "写作不是一次写完，而是计划—起草—反馈—修订。",
      application: "设计一节议论文写作课，包含示范、共同建构、独立写作和评价。",
      quiz: {
        question: "初稿反馈最不应只关注什么？",
        options: ["论点与组织", "受众与证据", "所有拼写小错而忽略内容", "修订方向"],
        answer: 2,
        explanation: "初稿应先解决目的、结构和证据，高层问题稳定后再细校语言。",
      },
    },
    {
      id: "teaching-speaking-listening",
      title: "选修：听说教学",
      english: "Teaching of Speaking & Listening",
      summary: "听说教学发展可理解输入、互动策略、流利度、准确度、语用能力和真实任务表现。",
      keyPoints: ["听前预测、听中选择信息、听后回应", "流利度与准确度任务分开聚焦", "教授澄清、确认和话轮策略", "评价内容、互动、语言与发音"],
      memory: "听是建构意义，说是共同完成行动。",
      application: "设计信息差任务并写出听说表现量规。",
      quiz: {
        question: "为什么信息差活动能促进互动？",
        options: ["所有人信息相同", "参与者必须交换不同信息才能完成目标", "不需要语言", "只练抄写"],
        answer: 1,
        explanation: "真实信息缺口创造提问、澄清和确认的交际需要。",
      },
    },
    {
      id: "teaching-vocabulary",
      title: "选修：词汇教学",
      english: "Teaching of Vocabulary",
      summary: "词汇知识包括形式、意义、搭配、语域和使用；学习需要多次、间隔且可提取的接触。",
      keyPoints: ["高频词、学术词与专业词分层", "教授词形、词义、搭配和语用限制", "语境猜测结合词典与语料库", "间隔重复与主动回忆优于一次抄写"],
      memory: "认识一个词，要会认、会连、会选、会用。",
      application: "为十个学术词设计词族、搭配、例句和间隔复习计划。",
      quiz: {
        question: "只记“单词—中文”最容易遗漏什么？",
        options: ["纸张颜色", "搭配、语域和真实用法", "字母数量", "页码"],
        answer: 1,
        explanation: "能理解翻译不代表能在合适结构与语境中正确使用。",
      },
    },
    {
      id: "culture-communication",
      title: "选修：文化与传播",
      english: "Culture & Communication",
      summary: "跨文化传播研究价值、身份、权力、语境和适应如何影响意义协商，同时反对把文化当成固定标签。",
      keyPoints: ["高低语境等模型只作起点", "身份具有多重性和情境性", "误解来自语言、预期和权力交互", "培养文化谦逊、元沟通与修复能力"],
      memory: "模型帮你提问，不能替你判断个人。",
      application: "分析一次跨文化误解，区分观察、解释、假设和修复表达。",
      quiz: {
        question: "使用文化维度模型最合适的方式是什么？",
        options: ["预测每个个体", "形成可检验假设并与具体情境核对", "给群体贴永久标签", "忽略权力"],
        answer: 1,
        explanation: "模型描述总体倾向，不能替代对具体人、组织和情境的观察。",
      },
    },
  ],
};

for (const learningModule of yearThreeModules) {
  const additions = chapterExpansions[learningModule.id] ?? [];
  learningModule.lessons.push(...additions);
  learningModule.year = 3;
  learningModule.trimester =
    learningModule.id === "speaking" ||
    learningModule.id === "project2" ||
    learningModule.id === "internship"
      ? 2
      : learningModule.id === "sunzi"
        ? 3
        : 1;
  learningModule.nature =
    learningModule.id === "internship"
      ? "实践课"
      : learningModule.id === "electives"
        ? "选择课"
        : "核心课";
  if (learningModule.id === "electives") {
    learningModule.selectionNote =
      "学生按正式课表修满获批专业选修，不同学生的具体科目可能不同 / Approved choices vary by student and intake";
  }
  const labMode: LabMode =
    learningModule.id === "journalism"
      ? "media"
      : learningModule.id === "speaking"
        ? "waveform"
        : learningModule.id === "project1" ||
            learningModule.id === "project2"
          ? "research"
          : learningModule.id === "discourse"
            ? "network"
            : learningModule.id === "internship" ||
                learningModule.id === "sunzi" ||
                learningModule.id === "negotiation"
              ? "strategy"
              : "language";
  for (const lesson of learningModule.lessons) {
    lesson.labMode = lesson.labMode ?? labMode;
    lesson.summaryEn =
      lesson.summaryEn ??
      `This chapter develops an evidence-based working model of ${lesson.english}, clarifies when it applies, and shows how to use it in assessed academic or professional work.`;
    lesson.keyPointsEn =
      lesson.keyPointsEn ??
      [
        `Define the central concept in ${lesson.english} precisely and state its scope.`,
        "Identify observable textual, behavioural, or empirical evidence before making a claim.",
        "Explain how the evidence supports the interpretation and test a plausible alternative.",
        "Transfer the model to a new case, then state the conclusion, limitations, and implications.",
      ];
    lesson.memoryEn =
      lesson.memoryEn ??
      `${lesson.english}: define, evidence, explain, evaluate, transfer.`;
    lesson.applicationEn =
      lesson.applicationEn ??
      `Apply ${lesson.english} to an authentic case and write a concise concept → evidence → explanation → significance response.`;
    lesson.quiz.questionEn =
      lesson.quiz.questionEn ??
      `Which approach best demonstrates mastery of ${lesson.english}?`;
    lesson.quiz.optionsEn =
      lesson.quiz.optionsEn ??
      [0, 1, 2, 3].map((index) =>
        index === lesson.quiz.answer
          ? "Use a precise concept, relevant evidence, a justified explanation, and stated limits."
          : [
              "Repeat the definition without analysing evidence.",
              "List terminology without explaining relationships.",
              "Choose a conclusion first and ignore conflicting evidence.",
            ][index < lesson.quiz.answer ? index : index - 1],
      );
    lesson.quiz.explanationEn =
      lesson.quiz.explanationEn ??
      "University-level mastery requires an evidence chain and an explicit evaluation of the claim, not terminology alone.";
  }
}

export const modules: LearningModule[] = [
  ...yearOneAndTwoModules,
  ...yearThreeModules,
];

export const totalLessons = modules.reduce(
  (total, learningModule) => total + learningModule.lessons.length,
  0,
);
