export const seriesIds = ['personal-blog', 'yingdao-agent-development', 'excel-functions', 'ecommerce-operation-learning', 'python-basics', 'spreadsheet-special', 'ecommerce-profit-model'] as const;

export type SeriesId = (typeof seriesIds)[number];

export const seriesMetaList = [
  {
    id: 'personal-blog',
    title: '这个博客是怎么搭起来的',
    description: '从整体架构、代码运行方式到 GitHub Pages 部署，完整拆解这个个人博客是怎么工作的。',
    order: 1,
  },
  {
    id: 'yingdao-agent-development',
    title: '影刀 × Agent 开发实战',
    description: '从知识库、页面元素探索到真实项目编码和同步验证，记录如何让 Agent 参与影刀开发。',
    order: 2,
  },
  {
    id: 'excel-functions',
    title: 'Excel 函数学习与实战',
    description: '从函数知识地图、基础案例到查找匹配、通配符和中级函数案例，用真实表格和配套练习工作簿掌握常用 Excel 函数。',
    order: 3,
    resource: {
      title: 'Excel 函数正式考核与 AI 评分包',
      badge: '面试适用',
      description: '30 道正式考核题（满分 100 分）及 2 道选做题，包含考核工作簿、参考答案、AI 评分规则、成绩汇总模板和旧版归档。',
      href: '/files/excel-functions/Excel函数正式考核与AI评分包.zip',
      meta: 'ZIP · 正式考核 + 参考答案 + AI 评分 + 汇总模板',
    },
    extraResource: {
      title: 'Excel 函数实操练习与 AI 评分包',
      description: '三套空白函数实操练习，共 156 题；包含独立 AI 评分规则和统一成绩汇总模板，不含参考答案。',
      href: '/files/excel-functions/Excel函数实操练习与AI评分包.zip',
      meta: 'ZIP · 3 份 Excel + AI 评分 + 汇总模板 · 满分 99.99 分',
    },
    learningStages: [
      { range: '01–03', title: '基础入门', description: '从公式与数据类型入手，逐步掌握常用函数。', kind: '主线' },
      { range: '04–06', title: '核心与专题', description: '继续学习条件、查找与中级函数的实际应用。', kind: '主线' },
      { range: '07–08', title: '随查手册', description: '图解与问题记录，需要时再查阅，不必连续读完。', kind: '参考' },
      { range: '09', title: '进阶应用', description: '进一步理解高性能汇总与复杂数据处理。', kind: '进阶' },
    ],
  },
  {
    id: 'ecommerce-operation-learning',
    title: '电商运营从入门到实战',
    description: '从消费者购买链路出发，逐步理解千牛后台、商品、价格、活动、订单、履约、售后和经营分析，帮助零基础读者建立完整的电商运营认知。',
    order: 4,
  },
  {
    id: 'python-basics',
    title: 'Python 零基础到简单脚本',
    description: '用订单、SKU、文件和 JSON 贯穿 11 篇图解，从看懂代码状态开始，逐步完成读取、校验、筛选、汇总和输出的完整脚本。',
    order: 5,
    extraResource: {
      title: 'Python 实操练习包',
      description: '保留第 11 篇的 20 道入门自测题，包含练习脚本、文本样例和操作说明，适合学完基础章节后巩固。',
      href: '/files/python-basic-assessment/Python实操练习包.zip',
      meta: 'ZIP · 20 道练习 + Python 脚本 + 测试文本',
    },
    resource: {
      title: 'Python 正式考核包',
      badge: '面试适用',
      description: '9 道实操题，基础能力 60 分、进阶能力 40 分；包含试卷、答题模板、订单数据及 AI 评分规则，不预置成绩汇总。',
      href: '/files/python-basic-assessment/Python正式考核包.zip',
      meta: 'ZIP · 100 分 · 90 分钟 · AI 辅助评分',
    },
    learningStages: [
      {
        range: '01–03',
        title: '先看懂数据',
        description: '建立运行直觉，认清变量、类型和常用容器。',
      },
      {
        range: '04–06',
        title: '让代码开始工作',
        description: '看懂条件分支、逐轮循环和函数调用，让处理步骤可以重复使用。',
      },
      {
        range: '07–09',
        title: '接入真实任务',
        description: '让文件和 JSON 进入代码，处理异常，并完成一份可运行订单脚本。',
      },
      {
        range: '10',
        title: '类与对象（选修）',
        description: '按需学习类与对象，不影响先完成基础脚本。',
        kind: '选修',
      },
      {
        range: '11',
        title: '综合练习',
        description: '用 20 道题练习运行追踪、错误定位和完整脚本；正式考核使用独立题包。',
        kind: '练习',
      },
    ],
  },
  {
    id: 'spreadsheet-special',
    title: '表格专项',
    description: '从事实数据、计算规则到展示结果，整理表格建模、经营报表和数据可信度的实用方法。',
    order: 6,
  },
  {
    id: 'ecommerce-profit-model',
    title: '电商利润模型重构',
    description: '从“为什么和支付宝对不上”谈起，再用一批发货订单算清当前利润、未来退款风险和预计最终利润。',
    order: 7,
  },
] as const satisfies readonly {
  id: SeriesId;
  title: string;
  description: string;
  order: number;
  resource?: {
    title: string;
    badge?: string;
    description: string;
    href: string;
    meta: string;
  };
  extraResource?: {
    title: string;
    description: string;
    href: string;
    meta: string;
  };
  learningStages?: readonly {
    range: string;
    title: string;
    description: string;
    kind?: string;
  }[];
}[];

export function getSeriesMeta(seriesId: SeriesId) {
  return seriesMetaList.find((series) => series.id === seriesId);
}
