import {pair as p} from './content.js';

export const narrative = {
 headline:p('连接统计严谨性、Agent 工作流与可靠的产品交付。','Bridging Statistical Rigor, Agent Workflows & Reliable Product Delivery.'),
 identity:p('魏鸾锋（Luanfeng Wei）· 耶鲁大学生物统计硕士在读 · 数据科学方向','Luanfeng Wei · M.S. candidate in Biostatistics, Data Science Track · Yale University'),
 intro:p('从业务分析、数据产品与 AI 工作流实践，到独立构建多 Agent 协作工具，我把数据量化、业务理解与模型机理带到同一个核心问题里：<strong>什么值得做，如何交付，凭什么判断有效。</strong>','From business analysis, data products, and AI workflows to independently building multi-agent collaboration tools, I bring quantitative analysis, business understanding, and model mechanics to one central question: <strong>what is worth building, how should it be delivered, and what evidence shows it works?</strong>'),
 transition:p('AI 降低了做出第一版的门槛。我更关注之后的工作：把模型能力放进合适的流程，用评测守住边界，再用真实反馈检验产品是否值得持续使用。','AI lowers the barrier to a first version. I care about what comes next: putting model capabilities into the right workflow, testing its boundaries, and learning from real use whether the product deserves to keep being used.'),
 aboutTitle:p('从业务判断，<br>到产品交付。','From business judgment<br>to product delivery.'),
 about:[
  p('我的起点是统计与金融，工作中更常追问的是业务决策能否被数据支持。在 Keeta，我把运营需求转成指标、标签和看板；在滴滴，我先检查比较条件，再评估策略变化。把问题定义清楚、让证据经得起检查，是我带进产品工作的习惯。',"My foundation is in statistics and finance. In data product and business analysis roles, I learned to turn an ambiguous business question into a clear investigation: what does a change in a metric mean, where is the problem, which solutions are feasible, and what evidence would show that a solution works? Building metrics, user segments, and dashboards at Keeta, then analyzing markets and strategies at DiDi, taught me to interpret data in its business context. I also began to ask what comes after the analysis: how do we turn a conclusion into a problem actually solved?\n\nMy internship at Alibaba extended that interest from analysis to product development and clarified why I wanted to become an AI product manager. I helped turn analysts’ recurring work into agentic workflows and deliver business and growth insights through a conversational agent, making analytical capabilities reusable across the team. That meant understanding how agents execute tasks, deciding which steps belong to AI and which require deterministic rules or human intervention, and using evaluation to identify errors and reduce hallucinations. My focus expanded from the accuracy of a single analysis to whether a system could work reliably in a real business setting and earn users’ trust.\n\nBuilding products independently made me responsible for the entire delivery process: understanding user needs, designing features and interactions, developing the frontend and backend, integrating AI capabilities, and then using and iterating on the product. Each step raised more specific questions. What is the user actually trying to achieve? How much do existing tools already solve? What improvement can AI provide, and is that improvement worth changing an established habit? Building firsthand gave me a more concrete understanding of the tradeoffs among user needs, experience, and implementation cost.\n\nI now pursue technical learning and product practice together. AI and LLM courses, frontier research papers, and Agent Monitorability research deepen my understanding of model capabilities, agent architectures, and their limitations. At the same time, I keep building and using products to test my judgment against real feedback. AI makes development faster and more accessible, but moving from a working prototype to a product people continue to use still requires resolving edge cases, technical details, and usability problems. That is what draws me to AI product work: starting with a user’s problem, understanding what the technology can do, designing the right division of work between people and AI, and remaining accountable for the results after delivery."),
  p('独立构建 Career Compass，让我把问题定义推进到产品交付：设计共享记录、任务归属与人工接手，并在真实使用中调整方案。后来改用 Notion 承接协作，我仍保留同一个目标：让多个 Agent 的工作更容易组织，也更容易由人接手。',""),
  p('在耶鲁，我持续学习前沿模型与机器学习，通过论文阅读、课程研究和实际构建理解能力与限制。统计训练让我重视比较条件与证据边界，也推动我把模型机理、实验设计和产品判断放在一起思考。',"")
 ]
};

export const homepagePrinciples = [
 {
  id:'incremental-value',
  heading:p('用对照辨认增量价值。','Measure the value added.'),
  body:p('在 Agent Monitorability 中，我们用多种基线评估交互追问的额外收益。新增环节是否值得，取决于它带来什么信息、是否改善判断，以及额外成本；结论应限定在实验能够支持的范围内。','In Agent Monitorability, we used multiple baselines to assess the added value of interactive probing. An extra stage should earn its place through the information it adds and the decisions it improves, weighed against its cost. Conclusions must stay within what the experiments support.')
 },
 {
  id:'rules-and-judgment',
  heading:p('用规则明确边界，用模型处理判断。','Define boundaries. Design for judgment.'),
  body:p('权限、输入输出和验收条件需要可检查的约束；语义理解、信息整合与开放推理需要模型判断。我关注两者如何衔接，以及系统何时应该询问、交接或停止。','Permissions, inputs, outputs, and acceptance criteria need explicit checks; interpretation, synthesis, and open-ended reasoning need model judgment. I focus on how they connect, and when the system should ask, hand off, or stop.')
 },
 {
  id:'adoption-friction',
  heading:p('降低协作摩擦，融入已有工作方式。','Fit the way people already work.'),
  body:p('Career Compass 让我把产品价值放回真实使用：共享信息、明确分工、方便接手。现有平台能更顺畅地承接这些需求时，优先利用其连接能力，减少重复录入、工具切换和学习成本。','Career Compass focused my attention on shared information, clear ownership, and easy handoffs. When an existing platform supports those needs more smoothly, I favor its integrations to reduce repeated entry, tool switching, and the effort of adoption.')
 }
];

export const layerNames = {
 application:p('应用层','Application'),
 agent:p('Agent 系统','Agent systems'),
 knowledge:p('知识与上下文','Knowledge & context'),
 evaluation:p('评测与模型行为','Evaluation & model behavior'),
 data:p('数据产品','Data products'),
 decision:p('分析与决策','Analysis & decisions'),
 research:p('研究基础','Research foundation')
};
export const projectLayers = {
 amap:['application','agent','knowledge','evaluation'],
 aceit:['application','knowledge'],
 monitorability:['agent','evaluation'],
 keeta:['data','decision'],
 didi:['decision'],
 'career-compass':['application','agent']
};
export const proofPoints = [
 {value:'2 天 → 30 分钟',enValue:'2 days → 30 min',kind:p('流程效率','Workflow efficiency'),title:p('把周期性分析拆成可执行的工作流','Turn recurring analysis into an executable workflow'),scope:p('阿里巴巴 · 控比报告产出耗时','Alibaba · Share-ratio report production time'),href:'/projects/amap/#nc-amap-2'},
 {value:'200+',kind:p('实际调用','Recorded use'),title:p('把用户分层落到运营圈人','Put segmentation into operational use'),scope:p('Keeta · 用户标签每周调用次数','Keeta · Weekly user-tag calls'),href:'/experience/#keeta'},
 {value:'189',kind:p('验证范围','Evaluation scope'),title:p('检验定向追问是否带来额外收益','Test the added value of targeted follow-up'),scope:p('团队研究 · 纳入主分析的 Agent 轨迹','Team research · Eligible agent traces in the main analysis'),outcome:p('未证明定向追问的额外收益','No demonstrated added benefit from targeted follow-up'),href:'/projects/monitorability/'}
];

export const experienceViews = {
 amap:{
  label:p('从分析经验，到 AI 工作流','From analytical expertise to AI workflows'),
  layers:projectLayers.amap,
  question:p('如何让一次分析的判断依据，支撑下一次报告和追问？','How can the evidence behind one analysis support the next report and question?'),
  moves:[p('拆解分析任务','Structure the work'),p('组织知识与路由','Organize evidence'),p('分层评测','Evaluate by layer')],
  result:'2d → 30m',resultLabel:p('控比报告产出耗时','Share-ratio report production time'),
  note:p('主责控比归因工作流；参与知识组织、问答路由与评测。问答为 BYOC 内测，看板仍在开发。','Owned the share-ratio workflow; contributed to knowledge organization, Q&A routing, and evaluation. Q&A was in a BYOC internal trial; the dashboard remained in development.'),
  context:p('经营问题往往需要拼接内部数据、竞品资讯与多期报告。Cipher 团队将报告生产、知识沉淀和经营问答连起来，让分析材料能被持续查询和复用。','Business questions required internal data, competitor information, and reports from different periods. The Cipher team connected report production, a knowledge base, and business Q&A so that analytical material could be queried and reused.'),
  contribution:p('团队共建设 11 条报告链路，我主责控比异动归因，并参与知识组织、检索与回答路由、问答评测；平台接入与前端由研发协作完成。','The team built 11 report pipelines. I owned share-ratio anomaly attribution and contributed to knowledge organization, retrieval and answer routing, and Q&A evaluation. Platform integration and frontend delivery were collaborative engineering work.'),
  decision:p('从问答需要的证据倒推上游设计。已知分析主干由人定义，计算与校验尽量固定；模型负责理解资讯和组织解释，证据不足时不能继续补写结论。','Work backward from the evidence an answer needs. Define the analytical path, keep calculations and checks explicit, and use models for interpreting information and organizing explanations. Missing evidence must not be filled with an invented conclusion.'),
  steps:[
   {title:p('把经验拆成任务与检查项','Turn expertise into tasks and checks'),body:p('访谈分析师并用不同日期的案例重跑，拆分取数、内部／竞对／宏观研判和成文。曾有报告未查外部数据却给出“无外部因素”的结论，据此补取数完整性检查；另为陈旧事件与历史回跑增加时间约束。','Interviewed analysts and reran cases from different dates to separate retrieval, internal/competitor/macro analysis, and reporting. A report ruled out external factors without fetching external evidence; I added completeness checks and introduced time constraints for old events and historical reruns.')},
   {title:p('分开找证据和组织答案','Separate evidence retrieval from answer structure'),body:p('保留原始来源，将跨期信息编入实体页面；实体与关键词决定去哪找，业务域决定怎么答，减少每个回答框架各自重复取数。','Kept original sources and organized information across periods into entity pages. Entities and keywords determine where to retrieve evidence; the business domain determines how to structure the answer, avoiding duplicated retrieval logic across frameworks.')},
   {title:p('区分答案、执行和业务价值','Separate answer quality, execution, and business value'),body:p('用同批原文全文作对照，检查必答点与来源支持，同时记录 Token、时延和问答反馈。离线得分、一次执行成功和业务采纳分别判断，不用其中一个替代另外两个。','Compared structured knowledge with the same source documents in full, checking required answer points and source support while recording tokens, latency, and Q&A feedback. Offline quality, execution success, and business adoption were treated as separate questions.')}
  ],
  evidence:[
   {value:'2 天 → 30 分钟',enValue:'2 days → 30 min',label:p('控比报告产出耗时','Share-ratio report production time'),scope:p('本人主责的控比异动归因链路','The share-ratio anomaly-attribution workflow I owned')},
   {value:'83',label:p('内测问答次数','Internal-trial Q&A calls'),scope:p('3 天记录；5 赞、3 踩、75 次无反馈','Recorded over 3 days: 5 positive, 3 negative, 75 without feedback')},
   {value:'≈84%',label:p('离线对照输入 Token 减少','Fewer input tokens in an offline comparison'),scope:p('结构化知识与全文对照；总时延为 20 秒对 14 秒','Structured knowledge versus full text; total latency was 20s versus 14s')}
  ],
  limits:p('问答尚未全量上线，节点成功率与重试等统计仍不完整。83 次问答不能证明留存、采纳或经营收益；减少输入 Token 也没有带来更短的总时延。','Q&A had not reached a full rollout, and node-level success and retry statistics remained incomplete. The 83 calls do not establish retention, adoption, or business impact; lower input-token usage did not produce lower total latency.')
 },
 didi:{
  label:p('从指标变化，到有依据的上线建议','From a metric change to an evidence-based rollout recommendation'),
  layers:projectLayers.didi,
  question:p('供需调控看起来有效，变化来自策略还是外部环境？','Did supply-demand control improve outcomes, or did conditions change?'),
  moves:[p('沿链路诊断','Trace the system'),p('检查可比性','Check comparability'),p('评估上线条件','Assess rollout conditions')],
  result:'4 / 36',resultLabel:p('诊断层次 / 监控指标','Diagnosis layers / monitoring metrics'),
  note:p('负责监控、异常诊断与匹配后的效果比较，支持分阶段上线建议；未参与算法开发。','Owned monitoring, anomaly diagnosis, and matched outcome comparisons to support staged rollout recommendations; did not develop the algorithm.'),
  context:p('国际外卖的供需调控会同时影响配送时效、骑手效率、补贴和用户转化。雨季与运营动作又会改变外部环境，单看一个履约指标，难以判断系统是否真的更好。','Supply-demand controls in international food delivery affect delivery time, courier efficiency, subsidies, and customer conversion. Weather and operational interventions also change conditions, so a single fulfillment metric cannot establish whether the system improved.'),
  contribution:p('围绕环境、调控、分单和结果搭建监控与诊断框架，跟踪关键城市异动，并在新旧策略按天交替的条件下做匹配比较，为上线讨论提供依据。','Built monitoring and diagnostic views across environment, regulation, dispatch, and outcomes, investigated city-level anomalies, and compared matched observations under daily alternation of the old and new strategies to inform rollout discussions.'),
  decision:p('先检查两组是否可比，再解释结果。按天确定性交替无法保证随机化平衡，因此采用事后匹配，同时保留天气、补贴和供需等因素仍可能干扰结论的限制。','Check comparability before interpreting the outcome. Deterministic daily alternation does not provide randomized balance, so I used post-hoc matching while retaining the possibility that weather, subsidies, and supply-demand conditions still affected the comparison.'),
  steps:[
   {title:p('沿系统链路定位异动','Locate changes along the system'),body:p('将外部环境、调控动作、分单表现和履约／用户结果放在一起看；记录雨量、节假日和运营干预，避免把外部冲击直接归为策略问题。','Read external conditions, control actions, dispatch performance, and fulfillment/customer outcomes together. Logged rainfall, holidays, and operational interventions to avoid immediately attributing an external shock to the strategy.')},
   {title:p('重建可比较的观察窗口','Build comparable observation windows'),body:p('原始策略组与对照组的外部条件不同，先匹配观察窗口并检查协变量，再比较结果。匹配提高可比性，也会损失样本，结论只能覆盖可匹配的范围。','The original strategy and comparison groups faced different conditions. Matched observation windows and checked covariates before comparing outcomes. Matching improves comparability but discards observations and limits the scope of the conclusion.')},
   {title:p('把效果放回业务取舍','Interpret effects through business trade-offs'),body:p('同时看超时、骑手效率、用户漏斗与补贴约束，支持按条件分阶段上线。复盘时重新检查实验设计与样本量问题，区分当时实施的方法和后来补充的推导。','Considered delays, courier efficiency, the customer funnel, and subsidy constraints together to support conditional, staged rollout. Later revisited design and sample-size questions, separating the methods used at the time from retrospective analysis.')}
  ],
  evidence:[
   {value:'4 / 36',label:p('诊断层次 / 日常监控指标','Diagnosis layers / daily monitoring metrics'),scope:p('环境 → 调控 → 分单 → 结果','Environment → regulation → dispatch → outcomes')}
  ],
  limits:p('确定性交替与事后匹配仍可能受到未观测因素干扰。样本有限，城市与天气条件差异明显，结果支持的是可匹配条件下的上线讨论，尚不足以证明整体经营收益。','Deterministic alternation and post-hoc matching remain vulnerable to unobserved confounding. Samples were limited and conditions varied across cities and weather. Results inform rollout discussions within the matched conditions; they do not establish overall business impact.')
 },
 keeta:{
  label:p('从零散需求，到可复用的数据产品','From ad-hoc requests to reusable data products'),
  layers:projectLayers.keeta,
  question:p('业务还在变化时，哪些需求值得固化成产品？','Which data needs deserve a product while the business is still changing?'),
  moves:[p('筛选稳定需求','Prioritize repeatable needs'),p('定义并验证口径','Define and validate'),p('支持运营使用','Enable operations')],
  result:'6 / 14',resultLabel:p('人群类别 / 用户标签','User categories / tags'),
  note:p('负责 C 端数据需求、PRD 与验数；独立负责优惠券和触达看板，参与用户分层与标签落地。','Owned consumer-data requirements, PRDs, and validation; independently owned coupon and outreach dashboards and contributed to segmentation and user tags.'),
  context:p('沙特新市场需要建立日常经营分析，香港成熟市场需要更细的人群运营。相似的指标名称背后，时区、消费习惯和运营阶段并不相同，不能直接照搬现有看板。','The new Saudi market needed day-to-day business reporting; the mature Hong Kong market needed more targeted user operations. Shared metric names concealed differences in time zones, consumption patterns, and business maturity, so existing dashboards could not simply be copied.'),
  contribution:p('承接 C 端用增与营销需求，定义指标、维度和下钻路径，编写 PRD 并用 SQL 独立验数；与商分对齐分层口径，将人群定义落到可调用的标签。','Translated consumer growth and marketing needs into metrics, dimensions, and drill-down paths, wrote PRDs, and independently validated data with SQL. Aligned segmentation definitions with business analysts and turned them into callable tags.'),
  decision:p('高频、稳定的需求做成看板；仍在变化的探索先提供底表和 SQL。优先投入经营大盘与 C 端场景，让产品化节奏跟随业务稳定程度。','Build dashboards for frequent, stable needs; provide underlying tables and SQL for questions still evolving. Prioritized the business overview and consumer scenarios according to how stable their requirements were.'),
  steps:[
   {title:p('先决定哪些值得产品化','Decide what deserves a product'),body:p('按频次、复用价值和口径稳定性安排需求，暂缓仍频繁变化的商家与履约看板，避免过早固化后反复返工。','Prioritized needs by frequency, reuse, and definition stability. Deferred merchant and fulfillment dashboards whose requirements were changing frequently, reducing the risk of repeatedly rebuilding premature specifications.')},
   {title:p('用验数反查需求定义','Use validation to test the specification'),body:p('一次进店漏斗验数对不上，根因是我在 PRD 中没有说清“进店”与“进店后看商品”的区别。通过回查底表和埋点，把业务真正需要的复合行为重新写清。','A store-entry funnel failed validation because my PRD did not clearly distinguish entering a store from entering and viewing a product. Tracing the source tables and events clarified the compound behavior the business actually needed.')},
   {title:p('把分层交给运营使用','Make segmentation usable in operations'),body:p('基于 RFM 与商分共同确定人群口径，落地为 6 类、14 个标签，并用转移矩阵与桑基图观察人群迁移，支持运营圈人。','Aligned RFM-based definitions with business analysts, implemented 14 tags across 6 categories, and used transition matrices and Sankey views to track movement between segments and support audience selection.')}
  ],
  evidence:[
   {value:'2',label:p('独立负责的看板','Independently owned dashboards'),scope:p('优惠券效果与触达效果','Coupon performance and outreach performance')},
   {value:'6 / 14',label:p('人群类别 / 标签','User categories / tags'),scope:p('RFM 分层，结合迁移监控','RFM segmentation with migration monitoring')},
   {value:'200+',label:p('标签每周调用次数','Weekly tag calls'),scope:p('供运营圈人使用的标签调用','Tag calls supporting operational audience selection')}
  ],
  limits:p('已有使用记录包括标签调用、看板点击与业务反馈。节省工时仍是按查询频次和等待时间估算，缺少直接计时与经营结果对照，尚不能判断转化或收入增益。','Use was observed through tag calls, dashboard clicks, and business feedback. Time savings were estimated from query frequency and waiting time, without direct timing or a business-outcome comparison, so conversion and revenue gains remain unestablished.')
 }
};

// Homepage summaries retain the scope of the linked cases and papers.
// Paper findings and product interpretations are separate display fields.
export const homepageDossier = {
 hero:{
  headline:p('连接统计严谨性、Agent 工作流与确定性的业务交付。',"From business insight and data to useful, reliable AI products."),
  identity:p('我是<strong>魏鸾锋（Luanfeng Wei）</strong>，耶鲁大学生物统计（数据科学方向）硕士在读。',""),
  intro:p('从业务分析、数据产品，到阿里巴巴的真实 AI 生产工作流落地，再到独立构建多 Agent 协作系统，我习惯把数据量化、业务肌理与模型机理带到同一个核心问题里：<strong>什么值得做，如何交付，凭什么判断有效。</strong>',"My path into AI began with statistics and data analysis: identifying business problems, proposing solutions, and testing decisions against evidence. At Alibaba, I built agentic workflows for an analytics team, working through how people and AI should divide responsibilities and how a system can deliver reliably in a production business environment. Today, I study models, agent architectures, and evaluation while independently building products end to end, using them to test which needs merit investment and which capabilities create real value.\n\nOne question connects these experiences: what is worth building, how should it be delivered, and what evidence shows it works? I want to find problems worth solving and use ongoing feedback and validation to build products people choose to keep using.")
 },
 milestones:[
  {
   id:'quantitative-foundation',
   title:p('量化基础','Quantitative foundations'),
   skills:[p('统计分析','Statistical analysis'),p('业务洞察',"Anomaly attribution"),p('指标设计','Metric design'),p('SQL','SQL'),p('Python','Python'),p('R','R')],
   question:p('指标变化来自业务，还是口径与比较条件？','Does a metric change reflect the business, its definition, or the comparison conditions?'),
   approach:p('以统计与金融训练为基础，在 Keeta 定义指标、标签并用 SQL 验数，在滴滴做条件匹配与策略比较。','Applied statistical and financial training to metric definitions, user tags, and SQL validation at Keeta, then matched conditions and compared strategies at DiDi.'),
   takeaway:p('先确认数据含义与可比范围，再让分析支持业务决策。','Establish what the data means and where comparisons hold before using it to support a decision.'),
   links:[{label:p('美团 Keeta · 数据产品实习','Meituan Keeta · Data Product Internship'),href:'/experience/#keeta'},{label:p('滴滴 · 商业分析实习','DiDi · Business Analysis Internship'),href:'/experience/#didi'}]
  },
  {
   id:'agent-workflows',
   title:p('AI 工作流',"Enterprise AI workflows"),
   skills:[p('Agent 编排',"Agentic workflows"),p('人机分工',"Knowledge base development"),p('质量评测',"Evaluation"),p('异常兜底',"Enterprise agents")],
   question:p('怎样把分析经验变成可以重复执行的流程？','How can analytical expertise become a repeatable workflow?'),
   approach:p('在阿里巴巴主责控比异动归因工作流，拆解任务与检查项，并参与知识组织、问答路由和评测。','Owned the share-ratio attribution workflow at Alibaba, defining tasks and checks while contributing to knowledge organization, Q&A routing, and evaluation.'),
   takeaway:p('固定计算与校验，限定模型判断的范围，为缺失证据保留停止和交接。','Make calculations and checks explicit, bound model judgment, and define stopping and handoff conditions when evidence is missing.'),
   links:[{label:p('阿里巴巴·高德地图 · Cipher','Alibaba · Amap · Cipher'),href:'/projects/amap/'}]
  },
  {
   id:'models-and-delivery',
   tracks:[
    {
     id:'frontier-learning',title:p('前沿学习','Frontier learning'),
     skills:[p('技术理解','Technical understanding'),p('论文阅读','Paper reading'),p('评测设计','Evaluation design')],
     links:[{label:p('Agent Monitorability · 课程研究','Agent Monitorability · Course research'),href:'/projects/monitorability/'},{label:p('论文与模型架构','Papers & model architectures'),href:'#reading'}]
    },
    {
     id:'independent-products',title:p('独立产品','Independent products'),
     skills:[p('用户需求理解','Understanding user needs'),p('全栈产品开发','Full-stack product development'),p('产品迭代','Product iteration'),p('Codex','Codex'),p('Claude Code','Claude Code')],
     links:[{label:p('Career Compass · 独立产品','Career Compass · Independent product'),href:'/projects/career-compass/'},{label:p('Aceit · 面试练习','Aceit · Interview practice'),href:'/projects/aceit/'}]
    }
   ]
  }
 ],
 readingLabels:{finding:p('论文发现','Paper finding'),pmLens:p('产品思考','Product lens')},
 readings:[
  {
   id:'attention',
   title:'Attention Is All You Need',
   paperTitle:'Attention Is All You Need',
   href:'https://arxiv.org/abs/1706.03762',
   finding:p('以注意力替代循环与卷积，在论文的机器翻译实验中提高训练并行性与效果。','Replaced recurrence and convolution with attention, improving training parallelism and translation quality in the reported experiments.'),
   pmLens:p('评估长上下文产品时，我会同时检查信息是否被有效利用、响应时延与计算成本。','For long-context products, I would assess effective use of information alongside response latency and computational cost.')
  },
  {
   id:'mamba',
   title:'Mamba',
   paperTitle:'Mamba: Linear-Time Sequence Modeling with Selective State Spaces',
   href:'https://arxiv.org/abs/2312.00752',
   finding:p('让状态更新依赖输入，选择性保留或遗忘信息，并使计算随序列长度线性扩展。','Made state updates input-dependent to selectively retain or forget information, with computation scaling linearly in sequence length.'),
   pmLens:p('对持续输入或长序列任务，我会比较状态压缩的效率收益与关键细节保留能力。','For streaming or long-sequence tasks, I would compare the efficiency of a compressed state with its ability to preserve crucial details.')
  },
  {
   id:'mamba-2',
   title:'Mamba-2',
   paperTitle:'Transformers are SSMs: Generalized Models and Efficient Algorithms Through Structured State Space Duality',
   href:'https://arxiv.org/abs/2405.21060',
   finding:p('用结构化状态空间对偶联系 SSM 与注意力变体，并据此构建更高效的 Mamba-2 核心层。','Connected SSMs and variants of attention through structured state-space duality, leading to a more efficient Mamba-2 core layer.'),
   pmLens:p('架构选择要回到真实序列长度、硬件与服务负载，核验核心层优化能否转化为端到端收益。','Architecture choices require testing whether core-layer improvements translate into end-to-end gains at the actual sequence lengths, hardware, and serving load.')
  },
  {
   id:'dpo',
   title:'Direct Preference Optimization',
   paperTitle:'Direct Preference Optimization: Your Language Model is Secretly a Reward Model',
   href:'https://arxiv.org/abs/2305.18290',
   finding:p('直接用偏好数据优化语言模型，省去单独拟合奖励模型与传统 RLHF 的强化学习优化环节。','Optimized language models directly from preference data, without separately fitting a reward model or running the reinforcement-learning optimization stage of conventional RLHF.'),
   pmLens:p('后训练的产品目标需要转成可标注的偏好标准，并用独立任务评测检查迁移效果。','Product goals for post-training need explicit preference-labeling criteria and separate task evaluations to check whether improvements transfer.')
  }
 ],
 flagship:{
  id:'amap',
  name:'Alibaba · Cipher',
  href:'/projects/amap/',
  summary:p('把经营分析中的取数、归因、知识沉淀与问答连接起来，让报告成为可复用的证据。','Connect retrieval, attribution, knowledge organization, and Q&A so that reports become reusable evidence for business analysis.'),
  ownership:p('AI 产品实习 · 主责控比归因工作流，协作知识组织、问答与评测。','AI Product Intern · Owned the attribution workflow; collaborated on knowledge, Q&A, and evaluation.'),
  pipeline:[
   {id:'input-checks',title:p('输入检查','Validate inputs'),body:p('明确指标与期间，取数后检查完整性；缺失时重试，仍不足则停止并转人工。','Define the metric and period, then check retrieved data for completeness; retry missing inputs, then stop and hand off if they remain unavailable.')},
   {id:'report-production',title:p('报告生产','Produce reports'),body:p('按既定主干编排内部、宏观与竞对分析，核对证据与方向，再汇总归因并成文。','Orchestrate internal, macro, and competitor analysis along a defined path; check evidence and direction before synthesizing attribution and writing the report.')},
   {id:'knowledge-compilation',title:p('知识沉淀','Organize knowledge'),body:p('保留原文、实体与期间，编译结构化页面，维护元数据、索引与校验。','Retain originals, entities, and periods; compile structured pages and maintain metadata, indexes, and validation.')},
   {id:'qa-evaluation',title:p('问答与评测','Answer & evaluate'),body:p('分开证据路由与回答框架，保留引用；用离线题集与问答日志检查质量、执行和使用。','Separate evidence routing from answer structure and retain citations; use offline questions and query logs to examine quality, execution, and use.')}
  ],
  rules:p('取数、精确计算、固定路由和完整性检查由程序执行；阈值、时间窗和事件衰减通过配置维护。','Code handles retrieval, exact calculations, fixed routing, and completeness checks; configuration controls thresholds, time windows, and event decay.'),
  modelJudgment:p('模型在指定节点理解资讯、判断业务相关性并组织解释；重要业务取舍仍由人决定。','Models interpret information, assess business relevance, and organize explanations at designated steps; people retain important business trade-offs.'),
  lesson:p('旧事件不能自动成为新波动的原因：检查发生日期、有效期与持续影响；补跑历史时排除分析时点之后的信息。','An old event cannot automatically explain a new movement: check its date, validity, and continuing impact, and exclude later information when rerunning a historical analysis.'),
  status:p('报告生产链路已形成；问答处于 BYOC 内测，Web 工作台仍在开发。','The report workflow was implemented; Q&A was in a BYOC internal trial, and the web workspace remained in development.')
 },
 evidence:[
  {id:'report-time',value:p('2 天 → 30 分钟','2d → 30m'),label:p('控比报告产出耗时','Share-ratio report production time'),scope:p('阿里巴巴 · 本人主责链路的报告产出环节','Alibaba · Report production within the workflow I owned'),href:'/projects/amap/#nc-amap-2'},
  {id:'tag-use',value:p('200+','200+'),label:p('标签每周调用次数','Weekly user-tag calls'),scope:p('Keeta · 供运营圈人使用的标签调用记录','Keeta · Recorded tag calls for operational audience selection'),href:'/experience/#keeta'},
  {id:'monitorability-traces',value:p('189','189'),label:p('纳入主分析的实验轨迹','Eligible experimental traces'),scope:p('团队课程研究 · 航空 93 条、银行 96 条','Team course research · 93 airline and 96 banking traces'),href:'/projects/monitorability/',distribution:[{id:'airline',label:p('航空','Airline'),value:93},{id:'banking',label:p('银行','Banking'),value:96}]}
 ]
};
