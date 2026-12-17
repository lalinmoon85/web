window.PORTFOLIO = {
  "site": {
    "name": "栾昕芸",
    "role": "游戏设计 / 交互设计 / 视觉表达",
    "resume": "assets/pdf/luan-xinyun-resume-cn.pdf",
    "intro": "具有建筑学背景的游戏与交互设计者，关注空间体验、玩法系统、叙事节奏与玩家反馈。",
    "statement": "我将建筑训练中的空间、系统、行为与视觉表达，转译为可以被游玩、感受和记住的体验。"
  },
  "about": {
    "lead": "我就读于东南大学建筑学专业，持续进行游戏设计、关卡体验、交互装置与视觉叙事方向的创作。",
    "body": [
      "建筑学训练让我习惯从空间结构、行为路径与氛围营造理解体验。在游戏和交互项目中，我将这些方法应用于关卡节奏、规则设计、信息引导与玩家反馈。",
      "我使用 UE5、TouchDesigner、Arduino、Photoshop、Maya、Procreate 与 Python，完成从概念、原型到制作和展示的工作。测试与迭代始终是我优化体验的重要方法。",
      "我曾获得全国大学生数学建模竞赛国家二等奖与 Kaggle RSNA 竞赛银牌，并参与《逆水寒手游》项目合作实习，从事 AI 数据训练与内容处理工作。"
    ],
    "facts": [
      [
        "教育背景",
        "东南大学 · 建筑学本科 · 2022–2027"
      ],
      [
        "关注方向",
        "游戏策划 · 关卡体验 · 交互叙事 · 系统设计"
      ],
      [
        "常用工具",
        "UE5 · TouchDesigner · Arduino · Photoshop · Maya · Python"
      ],
      [
        "奖项经历",
        "全国大学生数学建模竞赛国家二等奖 · Kaggle RSNA 银牌"
      ]
    ]
  },
  "projects": [
    {
      "id": "whispering-motion",
      "title": "Whispering Motion",
      "subtitle": "由手势与心率引导的冥想式交互界面",
      "year": "2025",
      "category": "交互装置",
      "role": "概念 / 交互 / 视觉 / 制作",
      "tools": [
        "TouchDesigner",
        "Leap Motion",
        "Arduino",
        "心率传感器",
        "3D 打印"
      ],
      "cover": "assets/images/whispering-motion/hero.webp",
      "coverWidth": 2048,
      "coverHeight": 1440,
      "pageUrl": "projects/whispering-motion.html",
      "video": "",
      "summary": "将心率与手势转译为颜色、几何、运动和空间氛围的冥想式交互装置。",
      "overview": "Whispering Motion 探索“gesture to emotion”的映射关系。用户一只手连接心率传感器，另一只手在屏幕前进行手势操作；系统将内部生理信号与外部动作共同转化为多边形线条的颜色、尺度、位置与运动。",
      "challenge": "核心挑战是让作品超越单纯的技术演示，形成具有情绪温度、仪式感与自我觉察价值的完整体验。",
      "approach": "心率驱动由红到蓝的颜色渐变，Leap Motion 捕捉手部位置与动作；两类输入共同控制多边形结构、尺度、旋转和屏幕位置。定制外框、纹理玻璃、柔和灯光与暗环境共同构成冥想氛围。",
      "result": "最终装置将实体制作、实时感知与环境光整合为一个系统。视觉会随脉搏从温暖的红色逐渐转向平静的蓝色，并在手势引导下重构，成为帮助用户观察自身状态的交互镜面。",
      "sections": [
        [
          "概念解读",
          "项目从情绪可视化、正念与生物反馈研究出发，将不可见的内部状态转化为能够被直接感知的视觉语言。"
        ],
        [
          "系统与视觉控制",
          "Arduino 通过串口将心率数据发送至 TouchDesigner，Leap Motion 追踪右手动作。心率控制颜色，手势控制多边形结构与运动。"
        ],
        [
          "装置制作过程",
          "3D 打印外框、材料准备、纹理玻璃、视觉测试、线材整理与信号校准逐步被整合为统一的实体装置。"
        ],
        [
          "最终体验",
          "黑暗、独立且低干扰的空间将装置转化为视觉焦点。用户在感受脉搏并引导画面的过程中自然放慢节奏，进入更加专注与平衡的状态。"
        ]
      ],
      "gallery": [
        [
          "assets/images/whispering-motion/board-02.webp",
          "概念解读与情绪映射"
        ],
        [
          "assets/images/whispering-motion/board-03.webp",
          "正念、情绪可视化与灵感研究"
        ],
        [
          "assets/images/whispering-motion/board-04.webp",
          "材料、结构与装置制作过程"
        ],
        [
          "assets/images/whispering-motion/board-05.webp",
          "系统架构与技术测试"
        ],
        [
          "assets/images/whispering-motion/board-06.webp",
          "心率与手势的视觉映射"
        ],
        [
          "assets/images/whispering-motion/board-07.webp",
          "最终装置与空间体验"
        ]
      ]
    },
    {
      "id": "timeless-puzzle",
      "title": "Timeless Puzzle",
      "subtitle": "双时空叙事解谜游戏",
      "year": "2025",
      "category": "叙事解谜游戏",
      "role": "概念 / 谜题 / 关卡 / UE5 原型",
      "tools": [
        "UE5",
        "Blueprint",
        "谜题设计",
        "叙事设计",
        "关卡设计"
      ],
      "cover": "assets/images/timeless-puzzle/hero.webp",
      "coverWidth": 1672,
      "coverHeight": 941,
      "pageUrl": "projects/timeless-puzzle.html",
      "video": "https://www.bilibili.com/video/BV1fMXXBGEFp/",
      "summary": "围绕“重新找回被日常挤压的热爱”展开的双时空叙事解谜游戏。",
      "overview": "故事围绕未完成的拼图与沉默的八音盒展开。玩家探索家中被遗忘的角落，使用神秘装置往返过去与现在，寻找缺失的碎片、修复旋律，并逐渐理解个人时间是如何悄然消失的。",
      "challenge": "设计目标是让时间穿越不仅是视觉切换，而是真正参与空间理解、线索发现、谜题推进与情绪表达。",
      "approach": "过去与现在被设计为同一空间的两种对应状态。玩家在现在发现问题，回到过去改变物品状态或获得线索，并在两个时间层之间建立连续的因果链。",
      "result": "项目完成了明确的主题、双场景结构、完整谜题流程、核心机制文档与可游玩的 UE5 原型，并通过视频展示整体体验。",
      "sections": [
        [
          "灵感来源",
          "项目回应一种常见的现代遗憾：工作、学习与家庭责任逐渐挤压绘画、音乐、阅读或拼图等个人兴趣。"
        ],
        [
          "核心机制",
          "神秘装置连接过去与现在。玩家携带跨时间线索，通过比较同一物体在两个时期中的变化来解决谜题。"
        ],
        [
          "谜题与场景规划",
          "谜题链围绕未完成的拼图与八音盒展开。便签、物品和光照变化承担引导功能；两套场景共享布局，但材质、状态与可交互内容不同。"
        ],
        [
          "原型验证",
          "使用 UE5 与 Blueprint 验证时间切换、物品拾取、场景状态变化与完整谜题流程。"
        ]
      ],
      "gallery": [
        [
          "assets/images/timeless-puzzle/board-01.webp",
          "项目概述、叙事设定与关键场景"
        ],
        [
          "assets/images/timeless-puzzle/board-02.webp",
          "调研、核心机制、谜题流程与场景规划"
        ]
      ]
    },
    {
      "id": "cities",
      "title": "Cities",
      "subtitle": "Design. Build. Thrive.",
      "year": "2025",
      "category": "桌游 / 系统设计",
      "role": "玩法系统 / 规则 / 视觉 / 原型",
      "tools": [
        "桌游设计",
        "系统设计",
        "城市规划",
        "3D 打印",
        "游戏测试"
      ],
      "cover": "assets/images/cities/hero.webp",
      "coverWidth": 1893,
      "coverHeight": 1331,
      "pageUrl": "projects/cities.html",
      "video": "https://youtu.be/m2nBM3pzqeA",
      "summary": "将分区、地块、任务与可持续发展转化为规则系统的 2–4 人城市建设策略桌游。",
      "overview": "玩家扮演城市规划者，抽取城市卡并使用地块卡开发住宅、商业与绿地。资源管理、任务目标与地标建设共同构成增长效率、规划策略与可持续性之间的平衡。",
      "challenge": "项目希望将城市规划中的抽象概念转化为容易理解、同时具有策略深度的桌面游戏系统。",
      "approach": "城市卡表达不同的规划格局，地块卡、任务卡与地标标记构成每回合的决策框架。通过实体测试持续调整卡牌数量、数值平衡、版面信息和规则表达。",
      "result": "最终完成了 2–4 人可游玩的规则、版图、卡牌与 3D 打印棋子。面对面测试发现数值不稳定与卡牌种类不足的问题，并推动了扩充卡池与结构修订。",
      "sections": [
        [
          "灵感来源",
          "项目来自城市规划课程与城市建设类游戏体验，关注住宅、商业、绿地、密度与土地利用之间的关系。"
        ],
        [
          "游戏系统",
          "城市卡确定规划方向，地块卡代表单个基地，任务卡提供目标，地标标记与升级区域带来进一步决策。"
        ],
        [
          "实体制作",
          "卡牌、版图、规则页与 3D 打印棋子将课堂知识转化为可以触摸、测试和游玩的系统。"
        ],
        [
          "迭代过程",
          "第一版卡牌数量不足，部分数值不稳定。测试推动了卡池扩充与结构、数值调整，提升策略变化与流程节奏。"
        ]
      ],
      "gallery": [
        [
          "assets/images/cities/board-01.webp",
          "主视觉、实体组件与玩法介绍"
        ],
        [
          "assets/images/cities/board-02.webp",
          "城市规划研究、灵感与系统设计"
        ],
        [
          "assets/images/cities/board-03.webp",
          "3D 打印、测试访谈与规则迭代"
        ]
      ]
    },
    {
      "id": "echoes-of-ruins",
      "title": "Echoes of Ruins",
      "subtitle": "VR 遗迹逃脱体验",
      "year": "2025",
      "category": "VR 解谜 / 关卡设计",
      "role": "关卡 / 谜题 / Blueprint / 测试",
      "tools": [
        "VR",
        "关卡设计",
        "谜题设计",
        "Blueprint",
        "交互",
        "游戏测试"
      ],
      "cover": "assets/images/echoes-of-ruins/hero.webp",
      "coverWidth": 1672,
      "coverHeight": 941,
      "pageUrl": "projects/echoes-of-ruins.html",
      "video": "https://www.bilibili.com/video/BV1BzxE6UEXY/",
      "summary": "以沙漠地表遗址为背景，结合遗迹探索、线索收集、实体交互与环境谜题的 VR 逃脱体验。",
      "overview": "玩家在失去记忆的状态下醒于一片荒凉的地表遗址。风化石墙、残破建筑、隐蔽机关与被遗忘的道路构成错综复杂的探索区域，玩家需要在遗迹之间寻找线索，并逐步开启出口。",
      "challenge": "核心挑战是在 VR 中营造具有压力与不确定性的遗址探索关卡，同时避免玩家完全迷失，并让谜题、路径解锁与空间叙事保持联系。",
      "approach": "关卡参考《生化危机 4》的区域探索节奏与迷宫氛围。多轮地图迭代将密码箱、保险丝、拉环、武器、射击目标与阻挡门组织为连续流程。",
      "result": "项目完成了 VR 关卡 Demo、多轮地图迭代、完整谜题链、手部交互、射击逻辑、门体动画与用户测试记录，形成完整的逃脱原型。",
      "sections": [
        [
          "概念设定",
          "玩家置身于风化石墙、残破建筑与开阔沙地之间，在曲折路径中寻找隐藏机关与出口。"
        ],
        [
          "关卡灵感",
          "露天通道、残破墙体与高低错落的遗迹结构通过光照、材质、遮挡和视线控制建立压力与好奇心。"
        ],
        [
          "设计迭代",
          "地图从参考布局出发，经过多轮修订，持续改善导航、回环、路径识别与谜题节点布置。"
        ],
        [
          "玩法与技术",
          "玩家放置密码箱、取得保险丝与拉环、获得武器并射击目标以降下最终障碍。原型实现了手部交互、投射物、箱体逻辑与门体动画。"
        ]
      ],
      "gallery": [
        [
          "assets/images/echoes-of-ruins/board-01.webp",
          "概念、关卡灵感与地图迭代"
        ],
        [
          "assets/images/echoes-of-ruins/board-02.webp",
          "玩法流程、技术开发与用户测试"
        ]
      ]
    }
  ],
  "breakdowns": [
    {
      "id": "monster-hunter-rise-longsword",
      "title": "《怪物猎人：崛起》太刀战斗拆解",
      "subtitle": "从逐帧动作到资源循环与防反决策",
      "year": "2026",
      "category": "战斗系统 / 动作拆解",
      "role": "独立完成",
      "cover": "assets/images/breakdowns/monster-hunter-rise-longsword.webp",
      "coverWidth": 1241,
      "coverHeight": 1754,
      "pageUrl": "breakdowns/monster-hunter-rise-longsword.html",
      "pdf": "assets/pdf/breakdowns/monster-hunter-rise-longsword.pdf",
      "video": "https://www.bilibili.com/video/BV17uP1zUEJ3/",
      "pages": "10 页",
      "summary": "围绕气刃系统、见切、防反与爆发技能，对太刀关键动作进行 60FPS 逐帧拆解，并分析资源管理、输入时机与反馈如何塑造掌控感。",
      "overview": "以太刀为对象，对踏步斩、气刃斩、见切、居合斩、飞翔踢与下坠突刺等关键动作进行逐帧分析，进一步总结攻击、资源积累、防反判断与爆发输出之间的循环关系。",
      "points": [
        [
          "动作层",
          "以 60FPS 原始帧为基准，拆分前摇、命中与后摇，观察身体重心、刀轨、位移、打击停顿和命中特效。"
        ],
        [
          "系统层",
          "分析练气槽、刀色、气刃攻击、见切与登龙斩如何构成资源积累和爆发释放。"
        ],
        [
          "体验层",
          "从输入窗口、风险收益、技能衔接与反馈强度解释太刀的掌控感、成就感与操作上限。"
        ]
      ]
    },
    {
      "id": "mabinogi-battle-royale",
      "title": "《洛奇》类吃鸡竞技玩法策划案",
      "subtitle": "MMORPG 基础系统上的大逃杀式即时 PVP",
      "year": "2026",
      "category": "玩法策划 / PVP 系统",
      "role": "独立完成",
      "cover": "assets/images/breakdowns/mabinogi-battle-royale.webp",
      "coverWidth": 1241,
      "coverHeight": 1755,
      "pageUrl": "breakdowns/mabinogi-battle-royale.html",
      "pdf": "assets/pdf/breakdowns/mabinogi-battle-royale.pdf",
      "video": "",
      "pages": "30 页",
      "summary": "设计 1v1 单排与 4v4 随机组队的大逃杀式 PVP，通过战场拾取武器临时切换职业，并补全匹配、安全区、资源、结算、UI 与配置规则。",
      "overview": "方案在沿用《洛奇》基础战斗、职业、装备与社交系统的前提下，引入安全区收缩、资源探索、随机匹配和跨职业技能体验，形成兼具个人竞技、团队协作与社交扩展的玩法框架。",
      "points": [
        [
          "核心玩法",
          "支持单人自由混战与 4v4 小队生存对抗；玩家在限定区域内探索资源，安全区持续缩小，直至决出最后存活者。"
        ],
        [
          "职业体验",
          "通过拾取武器临时调用不同职业的技能与动画资源，让玩家在单局中尝试跨职业组合和战术变化。"
        ],
        [
          "完整策划",
          "覆盖匹配与组队、资源刷新、安全区、奖励结算、任务与成就、战斗 HUD、数值表、资源表和特效配置。"
        ]
      ]
    },
    {
      "id": "arknights-progression-system",
      "title": "《明日方舟》角色养成系统拆解",
      "subtitle": "资源循环、成长反馈与长期留存",
      "year": "2025",
      "category": "系统拆解 / 养成设计",
      "role": "独立完成",
      "cover": "assets/images/breakdowns/arknights-progression-system.webp",
      "coverWidth": 1241,
      "coverHeight": 1754,
      "pageUrl": "breakdowns/arknights-progression-system.html",
      "pdf": "assets/pdf/breakdowns/arknights-progression-system.pdf",
      "video": "",
      "pages": "14 页",
      "summary": "从干员获取、等级、技能、模组、信赖、潜能与基建等维度拆解角色养成，分析数值成长、策略验证、资源循环与情感连接。",
      "overview": "拆解以“干员获得—养成—关卡验证”为核心循环，分析等级、技能与模组的分层成长，资源投放与消耗的节奏，以及信赖和档案如何把数值投入转化为长期情感连接。",
      "points": [
        [
          "系统结构",
          "从获取、职业、稀有度、等级、技能、模组、潜能、信赖与基建等系统建立完整养成结构。"
        ],
        [
          "资源循环",
          "主线、芯片本、剿灭、活动与基建提供资源，升级、专精与模组形成消耗端，控制成长速度与目标节奏。"
        ],
        [
          "设计反推",
          "总结“线性强化 + 阶段爆点”“成长—关卡验证闭环”以及数值成长与情感成长并行的长期留存方法。"
        ]
      ]
    },
    {
      "id": "resident-evil-2-rpd-level",
      "title": "《生化危机 2：重制版》警察局关卡拆解",
      "subtitle": "中枢探索、门禁回环与空间叙事",
      "year": "2026",
      "category": "关卡拆解 / 空间叙事",
      "role": "独立完成",
      "cover": "assets/images/breakdowns/resident-evil-2-rpd-level.webp",
      "coverWidth": 1241,
      "coverHeight": 1754,
      "pageUrl": "breakdowns/resident-evil-2-rpd-level.html",
      "pdf": "assets/pdf/breakdowns/resident-evil-2-rpd-level.pdf",
      "video": "",
      "pages": "23 页",
      "summary": "从主厅中枢、门禁回环、资源配置、安全屋、环境叙事与节奏控制等维度，分析玩家如何在反复解锁与回访中从陌生走向掌控。",
      "overview": "以里昂表关前半段的 RPD 警察局、密室与地下设施为对象，将关卡拆分为五个阶段，分析空间结构、权限推进、路线投资、敌人压力与环境信息如何共同塑造生存探索体验。",
      "points": [
        [
          "空间结构",
          "主厅作为稳定中枢，东西翼、上下层和隐藏通道逐步展开，使复杂地图保持可读性。"
        ],
        [
          "系统推进",
          "钥匙、机关件、徽章与捷径不断重写旧地图意义；弹药、草药和木板同时承担资源压力与路线引导。"
        ],
        [
          "节奏与叙事",
          "安全屋与高压区交替形成节奏缓冲，建筑结构、封锁痕迹、尸体、血迹和灯光承担环境叙事。"
        ]
      ]
    },
    {
      "id": "mmo-mail-system",
      "title": "MMO 邮箱系统策划案",
      "subtitle": "信息投递、附件领取与邮件管理的基础辅助系统",
      "year": "2026",
      "category": "系统策划 / UI 交互",
      "role": "独立完成",
      "cover": "assets/images/breakdowns/mmo-mail-system.webp",
      "coverWidth": 1241,
      "coverHeight": 1754,
      "pageUrl": "breakdowns/mmo-mail-system.html",
      "pdf": "assets/pdf/breakdowns/mmo-mail-system.pdf",
      "video": "",
      "pages": "16 页",
      "summary": "面向 MMO 日常体验设计的轻量化邮箱系统，覆盖系统通知、活动奖励、维护补偿、附件领取、邮件分类、状态提示与资产配置。",
      "overview": "邮箱系统定位为游戏内基础辅助系统，用于准确送达系统通知、运营补偿、活动奖励与任务补发内容。方案从主流程、界面入口、邮件分类与列表、快捷操作、正文与附件领取，到背包不足、邮件过期和容量上限等异常状态，形成完整交互闭环。",
      "points": [
        [
          "系统定位",
          "围绕重要信息送达与奖励领取建立轻量化基础系统，通过未读、附件和红点标识帮助玩家快速识别邮件状态。"
        ],
        [
          "交互流程",
          "覆盖打开邮箱、阅读邮件、单封领取、一键领取、删除已读、背包空间判断、奖励汇总与异常提示等完整流程。"
        ],
        [
          "界面与配置",
          "采用左侧分类与邮件列表、右侧信纸详情和附件区的结构，并整理 UI、图标、按钮、弹窗与提示资源配置表。"
        ]
      ]
    }
  ]
};
