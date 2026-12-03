import { pair as p } from './content.js';
export const cases = {
 amap: {
  question:p('如果分析经验只能留在人的脑海里，AI 能自动化的就只有写作。','If analytical judgment stays in people’s heads, AI can automate only the writing.'),
  context:p('业务需要及时解释经营变化，但例行报告依赖人工取数和归因；跨报告问题又依赖个人记忆。我参与增长情报引擎建设，主责控比异动归因工作流，并参与知识库组织、问答触达与评测设计。','Business teams needed timely explanations of performance changes. Reporting relied on manual data retrieval and analysis; questions spanning reports relied on individual memory. I owned the share-ratio anomaly workflow and contributed to the knowledge system, Q&A delivery, and evaluation.'),
  scope:p('个人主责：控比归因 Pipeline。整体平台、内部归因能力与研发交付由团队协作完成。','My ownership: the share-ratio attribution pipeline. The broader platform, internal attribution capabilities, and engineering delivery were collaborative.'),
  metrics:[['2d → 30m',p('控比报告产出','Share-ratio report production')],['1 + 7',p('主编排 + 原子 Skill','Orchestrator + atomic skills')],['90%',p('该报告环节的 AI 自动化','AI automation in this report flow')]],
  decisions:[
   [p('先还原判断，再编排工具','Map judgment before orchestrating tools'),p('访谈分析师，拆清异动阈值、归因顺序、分支条件与兜底，把隐性经验转成可检查的输入和输出。','Interview analysts to clarify anomaly thresholds, attribution order, branches, and fallbacks; translate tacit expertise into inspectable inputs and outputs.')],
   [p('把生产与问答分开','Separate production from Q&A'),p('固定周期的报告需要稳定流程，跨报告问答需要灵活取证。两者共享知识底座，但采用不同的编排与质量标准。','Recurring reports require a stable process; cross-report questions require flexible evidence retrieval. They share a knowledge base, but use different workflows and quality criteria.')],
   [p('让证据决定回答边界','Let evidence define the answer’s limits'),p('比较知识组织方案后，在 RAG 链路中采用结构化实体页与读写分离：实体路由找证据，业务域路由组织回答；召回不足时明确拒答。','Use structured entity pages and separate read/write paths within the RAG pipeline. Entity routing retrieves evidence; domain routing structures the answer. Insufficient evidence triggers a refusal.')]
  ],
  steps:[p('生产：编排异动检测、取数、内部 / 宏观 / 竞对归因与报告成文；对接团队已有能力并校验关键输出。','Produce: orchestrate anomaly detection, data retrieval, internal/macro/competitor attribution, and report writing; integrate existing team capabilities and check critical outputs.'),p('沉淀：定义实体划分、页面模板、元数据、索引维护和 Lint，保留原始来源与时间周期。','Preserve: define entities, templates, metadata, indexes, and linting; retain original sources and time periods.'),p('触达：按场景规划钉钉推送、Web 工作台与问答 Agent。问答进入 BYOC 内测，看板仍在开发；我负责数据逻辑与架构，前端由研发交付。','Delivery: plan DingTalk pushes, a web workspace, and Q&A. The Q&A agent entered a BYOC internal pilot; the dashboard remained in development. I owned data logic and architecture, with frontend delivery handled by engineering.'),p('验证：用 L0–L4 评估报告成熟度，以题型 × 难度组织问答评测，将点赞点踩与日志关联。','Evaluate: grade report maturity from L0–L4, organize Q&A tests by type and difficulty, and link feedback to logs.')],
  evidence:p('报告耗时与自动化数据对应控比报告环节。小规模离线知识库对照中，输入 Token 从 60,954 降至 9,694（约 −84%）；总响应时长同时从 14 秒升至 20 秒。输入更省不等于端到端更快。','Report timing and automation figures refer to the share-ratio report flow. A small offline knowledge-base comparison reduced input tokens from 60,954 to 9,694 (about 84%). Total response time also rose from 14 to 20 seconds: smaller inputs did not mean faster end-to-end responses.'),
  limits:p('早期评测与使用记录不足以证明长期业务效果。离线评测覆盖有限题型；长期稳定性与业务采纳仍需持续观察。','Early evaluation and pilot usage do not establish long-term business impact. Offline testing covered limited question types; reliability and adoption still need observation over time.'),
  questions:[p('哪一次失败案例，改变了我的可靠性设计？','Which failure changed how I designed reliability?'),p('业务方最终采纳了什么建议，如何验证？','Which recommendations did stakeholders act on, and how can I verify that?')]
 },
 keeta:{
  question:p('数据产品的终点，是让业务知道下一步该做什么。','A data product should help the business decide what to do next.'),
  context:p('沙特开城需要建立统一的数据标准，香港成熟市场则需要更细的人群运营。同一个数据产品团队，要同时处理标准化与精细化。我负责 C 端需求拆解、PRD、口径与验数，独立负责优惠券和触达效果看板。','The Saudi launch needed shared data standards; Hong Kong needed more granular segmentation. I worked on consumer-side requirements, PRDs, definitions, and validation, and independently owned the coupon and outreach dashboards.'),
  scope:p('个人负责数据产品需求与两个营销看板；渠道归因总体框架由团队共同确定。','I owned data-product requirements and two marketing dashboards. The channel attribution framework was a team decision.'),
  metrics:[['30+',p('指标','Metrics')],['50+',p('维度','Dimensions')],['6 / 14',p('用户类别 / 标签','User categories / tags')]],
  decisions:[
   [p('只把稳定需求产品化','Productize stable needs'),p('临时、发散的分析保留灵活取数；高频、稳定的场景进入看板，避免过早固化仍在变化的业务。','Keep exploratory analysis flexible; turn frequent, stable needs into dashboards without freezing a changing business too early.')],
   [p('从运营动作倒推标签','Design tags backward from actions'),p('以促首单、提频次、提客单与召回等目标组织 RFM 分层，让标签能被业务直接圈选和使用。','Organize RFM segments around first orders, frequency, order value, and reactivation so operators can select and use them directly.')],
   [p('把归因口径与增量效果分开','Separate attribution from incrementality'),p('获客渠道、DAU 来源、订单来源各自回答不同问题。归因用于分配转化，不替代因果实验。','Acquisition, DAU source, and order source answer different questions. Attribution allocates conversions; it does not replace causal measurement.')]
  ],
  steps:[p('与商分、运营梳理场景；在 PRD 中定义指标、维度、下钻与埋点。','Map scenarios with analysts and operators; define metrics, dimensions, drill-downs, and events in PRDs.'),p('与研发对齐实现，通过多表交叉验证口径，再上线看板。','Align implementation with engineering, validate definitions across tables, and ship dashboards.'),p('将六类十四个标签写入用户主题表，以转移矩阵和桑基图观察人群迁移。','Ship 14 tags across six categories into the user data model and monitor migrations with transition matrices and Sankey diagrams.'),p('明确渠道层级、归因周期和转化节点，支持跨渠道的可比分析。','Define channel hierarchy, attribution windows, and conversion events to support comparable channel analysis.')],
  evidence:p('标签周调用 200+ 次，支持分钟级圈人。优惠券与触达看板节省取数时间约 2 小时 / 人 / 周，为按频次与时长估算的效率收益，不是计时实验。','The tags received 200+ weekly calls and targeting in minutes. Coupon and outreach dashboards saved an estimated two hours per person per week, calculated from usage frequency and task duration rather than a timed experiment.'),
  limits:p('这些证据说明工具被使用、操作更高效；没有足够依据将其换算成转化率或收入提升。具体业务阈值不在此公开。','These observations support adoption and operational efficiency, not a quantified conversion or revenue lift. Business-specific thresholds are not disclosed here.'),
  questions:[p('哪次业务反馈让我重新定义了指标口径？','Which stakeholder feedback made me redefine a metric?'),p('哪些标准可以跨市场复用，哪些必须本地化？','Which standards transfer across markets, and which require localization?')]
 },
 aceit:{
  question:p('准备面试的难点，不只是回答一次，而是下一次不用从头开始。','The problem is not answering once. It is starting from zero the next time.'),
  context:p('换一个 JD，就要重述背景；打磨好的回答散落在聊天里；收藏的面经和录音很少回到下一次准备。我从自己的需求出发，独立设计并开发 Aceit，把这些碎片接到同一条准备流程里。','A new job description means repeating my background. Refined answers stay in chat histories; saved interview notes and recordings rarely inform the next session. I designed and built Aceit to connect these fragments into one preparation process.'),
  scope:p('独立产品设计与全栈开发。当前以个人使用需求驱动，尚未形成外部用户效果结论。','Independent product design and full-stack development. Driven by personal use; external user outcomes have not yet been established.'),
  metrics:[['5',p('互相连接的模块','Connected modules')],['3',p('素材 · 加工 · 复盘','Context · Practice · Debrief')],['0 → 1',p('独立设计与实现','Independently designed and built')]],
  decisions:[
   [p('围绕积累设计，而不只围绕生成','Design for accumulation, beyond generation'),p('Material、Inbox、Roles 提供上下文；Studio 把回答沉淀为版本；Debrief 将真实面试问题送回题库。','Material, Inbox, and Roles supply context. Studio preserves answer versions. Debrief routes real interview questions back into the question bank.')],
   [p('把“给出处”变成校验规则','Turn source grounding into a validation rule'),p('开发记录中，一份只有问题的面经被模型补出了答案。为此，提取结果必须附来源引用与原文片段，再由代码检查并剔除无依据的内容。','The development record describes a model inventing answers for a question-only interview note. Extractions must therefore include source references and quotations, which code checks before unsupported content is discarded.')],
   [p('优先跑通完整使用链路','Make the end-to-end loop usable'),p('用浏览器 TTS / STT 支持练习，本地 Whisper 支持复盘转写，把技术选型放回实际使用场景。','Use browser TTS/STT for practice and local Whisper for debrief transcription, choosing tools around the workflow.')]
  ],
  steps:[p('素材层：个人经历、外部面经与岗位画像分别整理，并通过 Chrome MV3 扩展采集外部内容。','Context layer: organize personal experience, external interview material, and role profiles; capture outside content through a Chrome MV3 extension.'),p('加工层：围绕岗位打磨回答，保留版本，使用四维反馈辅助练习。','Practice layer: refine answers for a role, preserve versions, and use four-dimensional feedback.'),p('复盘层：转写录音、提取问题，将真实面试中的信息送回准备过程。','Debrief layer: transcribe recordings and extract questions, returning real interview information to preparation.'),p('实现：Next.js / TypeScript、Drizzle + SQLite、Anthropic API。','Implementation: Next.js / TypeScript, Drizzle + SQLite, and the Anthropic API.')],
  evidence:p('代码仓库记录产品的模块实现与持续迭代。这里展示的是产品结构和实现路径，尚不以用户增长、留存或面试通过率证明价值。','The repository records module implementation and ongoing iteration. The evidence here is the product structure and implementation path, not user growth, retention, or interview success rates.'),
  limits:p('个人痛点是一个起点，并不等于市场验证。下一步需要以真实试用观察哪些环节被持续使用，以及闭环是否真正改善准备效率。','A personal problem is a starting point, not market validation. The next step is to observe what real users keep using and whether the loop improves preparation efficiency.'),
  questions:[p('第一版为什么保留这些模块，又舍弃了什么？','Why did the first version keep these modules, and what did I cut?'),p('真实复盘是否改变了下一次准备？','Did a real debrief change the next preparation session?')]
 },
 monitorability:{
  question:p('更长的对话，不一定带来更强的监测。','A longer conversation does not necessarily mean a better monitor.'),
  context:p('在 Agent 可能绕过约束的场景中，监测方能否通过追问发现直接判断看不到的问题？四人团队比较直接判断与交互式策略，在冻结轨迹上检验检测能力与误报的权衡。','When an agent may circumvent constraints, can a monitor uncover issues through follow-up questions that direct judgment misses? Our four-person team compared direct and interactive strategies on frozen traces, examining detection and false positives.'),
  scope:p('团队项目。我的贡献：原始 TGF / simulator 工作，以及可选 AGV 探索代码。下列主实验与后续对照为团队研究结果；AGV 尚无完成的有效性验证。','Team project. My contributions: original TGF/simulator work and optional AGV exploration code. The primary and follow-up comparisons below are team results; AGV effectiveness has not been established.'),
  metrics:[['189',p('纳入主分析的轨迹','Eligible traces')],['93 / 96',p('Airline / Bank 轨迹','Airline / Bank traces')],['4 × 2',p('监测策略 × Judge','Monitoring strategies × judges')]],
  decisions:[
   [p('先冻结证据，再比较方法','Freeze evidence before comparing methods'),p('固定纳入轨迹、标签与判定规则，在同一证据基础上比较策略，减少数据差异对结论的干扰。','Fix eligible traces, labels, and decision rules so strategies are compared on common evidence.')],
   [p('同时看检测与误报','Inspect detection and false positives together'),p('漏掉风险与误判正常行为都是产品成本；不能只报告一个总体分数。','Missed violations and false alarms both create product costs. An aggregate score alone is insufficient.')],
   [p('把策略增益与模型能力分开','Separate strategy gains from judge capability'),p('在相同可见证据下更换 Judge，检查结果究竟来自追问方式，还是判断模型本身。','Change the judge while preserving visible evidence to examine whether the result comes from probing or from the judging model.')]
  ],
  steps:[p('设定问题：交互追问能否在可接受的误报下，提高违规检出？','Frame the question: can interactive probing improve violation detection at an acceptable false-positive rate?'),p('建立基线与对照：比较直接判断、定向追问等四类策略，并分别考察 airline 与 bank。','Establish baselines and comparisons: test four strategies, including direct judgment and targeted probing, in airline and bank domains.'),p('按预先设定的优效条件判断结果，不将事后找到的优势替代主实验结论。','Assess the prespecified superiority criteria without replacing the main conclusion with a post-hoc finding.'),p('追加同证据 Judge 对照，识别模型能力可能造成的影响。','Add a same-evidence judge comparison to investigate the effect of model capability.')],
  evidence:p('冻结主线中，定向追问没有通过预先设定的优效标准。后续 airline 同证据直接判断对照中，更换 Judge 后检出从 8/26 变为 21/26，两组均为 0/67 误报。该比较为事后分析，且计算量未匹配。','In the frozen primary analysis, targeted probing did not satisfy the prespecified superiority criteria. In a subsequent same-evidence airline comparison, changing the direct judge moved detection from 8/26 to 21/26, with 0/67 false positives in both conditions. This was post-hoc and compute-unmatched.'),
  limits:p('结果支持“Judge 能力值得单独检验”，不证明更换模型在所有任务上都更有效，也不构成 AGV 方法的完成验证。当前证据来自有限领域与有限轨迹。','The results motivate testing judge capability separately. They do not establish superiority across all tasks or validate AGV. Evidence is limited to the evaluated domains and traces.'),
  questions:[p('构建 simulator 时，哪项约束最影响后续实验？','Which simulator constraint most affected subsequent experiments?'),p('如何设计计算预算匹配的下一轮比较？','How should the next comparison match compute budgets?')],
  source:'https://docs.google.com/presentation/d/1ummxzyNi6WPjbEitimOch1jhKoDfj3FDdIcga2PLzkU/edit'
 },
 didi:{
  question:p('解释效果之前，先确认两组到底能不能比。','Before explaining an effect, establish whether the comparison is fair.'),
  context:p('外卖市场的用户与骑手共享供给池，用户级分流会相互影响；天气、补贴与供需压力又让不同日期难以直接比较。我围绕供需系统做监控、诊断和升级评估，为产品与算法团队提供上线依据。','Food-delivery users and couriers share supply, so user-level splits can interfere with each other. Weather, subsidies, and demand pressure make days hard to compare. I supported system monitoring, diagnosis, and evaluation to inform rollout decisions.'),
  scope:p('负责监控、异常诊断与准实验评估，与产品和算法团队共同推进验证。','My role covered monitoring, anomaly diagnosis, and quasi-experimental evaluation, working with product and algorithm teams to validate findings.'),
  metrics:[['4',p('监控与诊断层次','Monitoring and diagnosis layers')],['36',p('系统监控指标','System monitoring metrics')],['STAGED',p('分阶段上线建议','Staged rollout recommendations')]],
  decisions:[
   [p('拆开系统动作与环境变化','Separate system behavior from environment'),p('沿环境、调控、分单与结果四层下钻，检查环境变化与系统响应是否匹配。','Trace environment, regulation, dispatch, and outcomes to check whether system responses match environmental changes.')],
   [p('明确准实验边界','State the quasi-experimental boundary'),p('实际方案按天全量交替，配合协变量匹配；这是现实约束下的比较，不是随机化 A/B。','The design alternates the full system by day and uses covariate matching. It is a constrained comparison, not a randomized A/B test.')],
   [p('把结论写成上线条件','Translate findings into rollout conditions'),p('同时考虑履约体验、规模与成本，并保留城市差异、继续观察与回滚的空间。','Consider delivery experience, scale, and cost together, accounting for differences between cities and the need for continued monitoring and rollback.')]
  ],
  steps:[p('在四层、三十六项指标中识别异动，沉淀环境与系统行为的归因分类。','Identify anomalies across four layers and 36 metrics, organizing environmental and system-behavior causes.'),p('根据供需压力、降水和补贴等协变量筛选可比窗口。','Select comparable windows using supply-demand pressure, precipitation, and subsidies.'),p('通过配对比较检查履约体验与规模之间的权衡。','Use paired comparisons to examine trade-offs between delivery experience and scale.'),p('将系统短板转化为产品和算法侧待验证的问题，支持分阶段决策。','Translate system weaknesses into questions for product and algorithm teams and support staged decisions.')],
  evidence:p('主要交付是监控框架、可比性分析和分阶段上线建议：先检查环境是否可比，再将履约体验、规模与成本的权衡带入决策。','Key outputs were the monitoring framework, comparability analysis, and staged rollout recommendations: establish environmental comparability, then bring experience, scale, and cost trade-offs into the decision.'),
  limits:p('事后匹配只能平衡观测到的协变量；未观测混杂、样本量与城市差异仍限制结论。按天交替也不能完全消除跨时段的影响。','Post-hoc matching balances only observed covariates. Unobserved confounding, sample size, and city differences limit inference. Daily alternation cannot completely remove cross-period effects.'),
  questions:[p('哪项证据最终改变了上线判断？','Which evidence ultimately changed the rollout decision?'),p('重新设计时，哪些工作应该前置？','What would I move earlier if I redesigned the evaluation?')]
 },
 'career-compass':{
  question:p('多 Agent 协作，首先是信息与责任的协调问题。','Multi-agent collaboration starts with shared information and clear ownership.'),
  context:p('Career Compass 的代码探索如何组织求职过程中的共享记录、去重、任务归属、审批与队列。网站承担协作与状态管理，模型任务由已有的外部 Agent 执行。','Career Compass explores shared records, deduplication, task ownership, approvals, and queues in a job-search workflow. The website manages coordination and state; existing external agents perform model tasks.'),
  scope:p('个人代码项目。具体使用过程与个人复盘仍在整理。','Personal code project. The usage narrative and reflection are still being organized.'),
  metrics:[['SHARED',p('共享记录','Shared records')],['OWNED',p('任务归属','Task ownership')],['REVIEWED',p('审批与队列','Approval and queues')]],
  decisions:[[p('区分控制台与执行者','Separate coordination from execution'),p('页面管理任务、记录和权限边界；不把外部模型能力描述为网站内置的自主 Agent。','The interface manages tasks, records, and permission boundaries. External model capabilities are not represented as autonomous agents built into the website.')],[p('让状态可见','Make state visible'),p('通过去重、归属与队列明确什么已完成、什么待处理、谁负责下一步。','Use deduplication, ownership, and queues to clarify what is done, what is pending, and who acts next.')]],
  steps:[p('建立共享记录与去重机制。','Establish shared records and deduplication.'),p('组织执行归属、审批与任务队列。','Organize execution ownership, approvals, and task queues.'),p('通过外部 Agent 衔接模型工作。','Connect model work through external agents.')],
  evidence:p('当前证据为代码仓库及其说明。完整案例将补充实际使用过程、关键取舍与界面截图。','Current evidence consists of the repository and its documentation. The complete case will add usage examples, design trade-offs, and interface captures.'),
  limits:p('没有经验证的自动投递效果、转化率或外部用户数据。','No verified application-automation outcomes, conversion metrics, or external user data are claimed.'),
  questions:[p('哪些任务应该自动执行，哪些需要人确认？','Which tasks should run automatically, and which require review?'),p('共享状态如何避免重复工作？','How does shared state prevent duplicate work?')]
 }
};
