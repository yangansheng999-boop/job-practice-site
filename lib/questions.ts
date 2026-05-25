import type { CategoryInfo, Question } from "@/types/question";

export const categories: CategoryInfo[] = [
  {
    slug: "sql",
    name: "SQL",
    description: "练习查询、聚合、连接、窗口函数等常见笔试题。"
  },
  {
    slug: "data-analysis",
    name: "数据分析基础",
    description: "复习指标、统计、漏斗、留存和常见分析思路。"
  },
  {
    slug: "product-operation",
    name: "产品/运营分析",
    description: "练习用户行为、活动效果、产品问题定位。"
  },
  {
    slug: "growth-ads",
    name: "广告投放与增长",
    description: "理解投放指标、增长模型、A/B 测试和转化优化。"
  },
  {
    slug: "ai",
    name: "AI相关",
    description: "了解大模型、提示词、AI 产品和业务应用。"
  },
  {
    slug: "written-test",
    name: "综合笔试",
    description: "覆盖行测、商业分析、逻辑表达和综合案例题。"
  }
];

export const questions: Question[] = [
  {
    id: "sql-001",
    category: "sql",
    type: "single-choice",
    question: "在 SQL 中，想统计每个城市的用户数量，通常应该使用哪个子句进行分组？",
    options: ["ORDER BY", "GROUP BY", "WHERE", "LIMIT"],
    answer: "GROUP BY",
    explanation: "GROUP BY 用于按照某个字段把数据分组，再配合 COUNT、SUM、AVG 等聚合函数得到每组结果。",
    tags: ["分组", "聚合"]
  },
  {
    id: "sql-002",
    category: "sql",
    type: "short-answer",
    question: "请简述 INNER JOIN 和 LEFT JOIN 的区别。",
    answer: "INNER JOIN 只返回两张表都匹配到的数据；LEFT JOIN 会保留左表全部数据，右表匹配不到时字段为 NULL。",
    explanation: "面试中常考连接方式。判断用哪种 JOIN 时，先想清楚是否需要保留主表中的全部记录。",
    tags: ["JOIN", "基础概念"]
  },
  {
    id: "data-001",
    category: "data-analysis",
    type: "single-choice",
    question: "如果一个 App 今天新增 1000 人，次日还有 300 人打开 App，次日留存率是多少？",
    options: ["3%", "30%", "70%", "300%"],
    answer: "30%",
    explanation: "次日留存率 = 次日仍活跃的新用户数 / 当日新增用户数 = 300 / 1000 = 30%。",
    tags: ["留存", "指标计算"]
  },
  {
    id: "data-002",
    category: "data-analysis",
    type: "short-answer",
    question: "分析一个功能使用率下降，你会先看哪些数据？",
    answer: "可以先看整体趋势、分渠道/版本/新老用户变化、入口曝光、点击率、转化路径、异常时间点和埋点是否变化。",
    explanation: "分析下降问题时，不要只看一个总数。通常要拆维度、看链路、找异常点，并确认数据采集是否可靠。",
    tags: ["问题定位", "分析框架"]
  },
  {
    id: "product-001",
    category: "product-operation",
    type: "single-choice",
    question: "一次活动带来了很多访问量，但下单转化率很低，最应该优先排查哪类问题？",
    options: ["活动入口颜色", "流量质量和转化链路", "公司 Logo 大小", "客服头像"],
    answer: "流量质量和转化链路",
    explanation: "访问量高但转化低，常见原因包括人群不准、落地页表达不清、价格/权益弱、流程太长或关键页面异常。",
    tags: ["活动分析", "转化"]
  },
  {
    id: "product-002",
    category: "product-operation",
    type: "short-answer",
    question: "请简单说明什么是用户分层，并举一个运营场景。",
    answer: "用户分层是按用户特征或行为把用户分成不同群体，例如按活跃度分为新用户、活跃用户、沉默用户，并对沉默用户做召回。",
    explanation: "用户分层的目的不是分类本身，而是让不同用户收到更合适的运营策略。",
    tags: ["用户运营", "分层"]
  },
  {
    id: "growth-001",
    category: "growth-ads",
    type: "single-choice",
    question: "广告投放中 CPA 通常表示什么？",
    options: ["每千次曝光成本", "每次行动/转化成本", "点击率", "广告总收入"],
    answer: "每次行动/转化成本",
    explanation: "CPA 是 Cost Per Action，常用来衡量获得一次注册、下单、表单提交等目标行为所花的成本。",
    tags: ["广告指标", "CPA"]
  },
  {
    id: "growth-002",
    category: "growth-ads",
    type: "short-answer",
    question: "如果广告点击率高但转化率低，你会如何优化？",
    answer: "可以检查落地页与广告承诺是否一致、页面加载速度、表单/购买流程、人群定向、价格权益和转化按钮是否清晰。",
    explanation: "点击率高说明素材可能吸引人，但转化低说明点击后的承接环节或人群质量可能有问题。",
    tags: ["投放优化", "转化率"]
  },
  {
    id: "ai-001",
    category: "ai",
    type: "single-choice",
    question: "写提示词时，哪种做法通常更容易得到稳定结果？",
    options: ["只写“帮我分析一下”", "说明角色、任务、背景、输出格式", "完全不提供上下文", "让模型随便发挥"],
    answer: "说明角色、任务、背景、输出格式",
    explanation: "清晰的任务、必要背景和明确输出格式，能减少模型猜测，让结果更可控。",
    tags: ["提示词", "大模型"]
  },
  {
    id: "ai-002",
    category: "ai",
    type: "short-answer",
    question: "请举一个 AI 在运营工作中的应用例子。",
    answer: "例如用 AI 根据用户评论自动归纳高频问题，再辅助运营同学整理改进建议或客服回复模板。",
    explanation: "AI 适合处理文本归纳、内容生成、分类打标和辅助分析，但关键结论仍需要人结合业务判断。",
    tags: ["AI应用", "运营"]
  },
  {
    id: "written-001",
    category: "written-test",
    type: "single-choice",
    question: "做商业案例分析时，下面哪个顺序更合理？",
    options: ["先下结论，再随便找数据", "明确问题、拆解原因、验证假设、提出方案", "只描述现象", "只给一个创意"],
    answer: "明确问题、拆解原因、验证假设、提出方案",
    explanation: "综合笔试看重结构化思考。先定义问题，再拆解和验证，最后给可执行建议。",
    tags: ["案例分析", "结构化思考"]
  },
  {
    id: "written-002",
    category: "written-test",
    type: "short-answer",
    question: "请用一句话说明你如何理解“数据驱动运营”。",
    answer: "数据驱动运营是用数据发现问题、验证判断、评估效果，并持续优化运营动作。",
    explanation: "回答这类题时可以强调：数据不是目的，帮助决策和优化业务才是目的。",
    tags: ["表达", "运营理解"]
  }
];

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getQuestionsByCategory(slug: string) {
  return questions.filter((question) => question.category === slug);
}
