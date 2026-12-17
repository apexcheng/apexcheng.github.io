# 视觉实验室索引

视觉实验室是文章样式、组件、图表和复杂视觉模式的 Demo 分类，也是这些示例的唯一索引。

只有需要查看实际效果时才读取本文件。可根据任务选择一个或多个相关 Demo，也可以完全不参考。

## 优先参考

涉及公式运行、数据处理、新旧方案对比、多阶段业务逻辑或自动化链路时，下面的 Demo 可作为一个参考起点。它提炼自两篇已经上线的正式文章，展示“让数据变化和中间结果可见”的组织方法。

| 优先级 | 文件 | 用途 |
| --- | --- | --- |
| P0 | `src/content/posts/visual-lab/runtime-mechanism-visual-pattern.mdx` | 公式与业务逻辑的输入、处理、中间结果、边界和结论 |

## 其他 Demo

| 文件 | 用途 |
| --- | --- |
| `src/content/posts/visual-lab/attendance-state-simulator.mdx` | 打卡状态、时间滑块、区间图与多指标实时计算 |
| `src/content/posts/visual-lab/candidate-matching-matrix-demo.mdx` | 两组对象的候选关系矩阵、匹配状态及判断依据 |
| `src/content/posts/visual-lab/timeline-interval-demo.mdx` | 同一时间轴、可调起止时间、区间交集与实时匹配结果、七种边界场景 |
| `src/content/posts/visual-lab/excel-table-data-linkage-demo.mdx` | Excel 双区结构、人员颜色编码、可编辑排班与班次统计联动 |
| `src/content/posts/visual-lab/interactive-business-card-demo.mdx` | 可筛选的业务待办卡片，指标与明细联动、风险状态和截止时间 |
| `src/content/posts/visual-lab/business-evidence-panel-demo.mdx` | 原包裹退回与独立退货运单切换、物流与入库事实分离、核对结论 |
| `src/content/posts/visual-lab/compact-plan-structure-demo.mdx` | 轻量双栏方案对比、文件与 Sheet 层级、Excel 列坐标与清洗区 / 字段区 / RAW 区结构示意、成对分组流程图 |
| `src/content/posts/visual-lab/web-information-diagram-playbook.mdx` | 六种网页信息表达实景实验：多路径架构、泳道、注释型工程图、决策树、渐进披露和时序图；附数据新闻、交互教学与架构设计外部参考 |
| `src/content/posts/visual-lab/user-backend-journey-map.mdx` | 用户动作与后台系统的双层流程 |
| `src/content/posts/visual-lab/excel-formula-visual-patterns.mdx` | 公式参数映射、单函数案例和教学字号 |
| `src/content/posts/visual-lab/article-visual-system-demo.mdx` | 从信息关系到整页视觉结构的示例 |
| `src/content/posts/visual-lab/mdx-design-patterns-gallery.mdx` | Bento、指标、对比、时间线和决策树等模式 |
| `src/content/posts/visual-lab/screenshot-mdx-replica-demo.mdx` | 功能矩阵、报告面板和深色决策图 |
| `src/content/posts/visual-lab/mdx-components-demo.mdx` | 通用 MDX 组件组合 |
| `src/content/posts/visual-lab/table-style-demo.mdx` | 普通表格和宽表格 |
| `src/content/posts/visual-lab/code-block-style-lab.mdx` | 代码块样式对比 |
| `src/content/posts/visual-lab/context-flow-demo.mdx` | `ContextFlow` 专属组件 |
| `src/content/posts/visual-lab/visual-notes-components.mdx` | 基础视觉组件示例 |
| `src/content/posts/visual-lab/mdx-code-diagrams.md` | 代码块、Callout、图表和静态文件链接 |

## 边界

1. Demo 分类统一使用 `视觉实验室`。
2. Demo 提供视觉参考，不是正式文章骨架。
3. `ContextFlow`、`AgentFeatureMatrix`、`DefenseArchitectureReport`、`SearchDecisionTree`、`CodeBlockStyleShowcase` 等带特定主题或硬编码文案的组件只作为 Demo 或同主题实现线索，不属于通用组件 API。
4. 引用示例时注意正式文章与 `visual-lab/` 的相对路径不同。
5. 新增 Demo 后更新本文件；不要同时复制到 `CONTENT_INDEX.md`。
