import {pair as p} from './content.js';

// Resume-led summaries, checked against the detailed experience notes.
// Figures describe their stated workflow, usage, or output scope; they are not business-impact estimates.
export const internshipContent = {
 amap: {
  background:p(
   '阿里巴巴 BI 团队需要持续回答经营表现、变化原因与增长机会。原有报告依赖人工取数和分析，跨期、跨报告的问题又需要重新拼接资料。我参与从 0 到 1 搭建 Cipher 增长情报引擎，将报告生产、知识沉淀与业务触达连接起来。',
   'Alibaba’s BI team needed recurring answers about business performance, changes, and growth opportunities. Reports relied on manual retrieval and analysis, while questions across periods required rebuilding the evidence. I helped build Cipher from 0 to 1, connecting report production, reusable knowledge, and business-facing delivery.'
  ),
  sections: [
   {
    title:p('需求分析与工作流编排','Requirements & workflow orchestration'),
    body:p('通过访谈还原资深分析师排查控比异动的路径，主责将其编排为 1 个主编排与 7 个原子 Skill，覆盖异动检测、内部／宏观／竞对分析、归因汇总和报告生成。分开计算、可调参数与模型判断，补充取数完整性、事件时效和异常兜底，让周期性分析能够按同一套规程执行。','Interviewed senior analysts to map how they investigate share-ratio anomalies, then owned a workflow with one orchestrator and seven atomic skills spanning detection, internal/macro/competitor analysis, synthesis, and reporting. Separated calculations, configurable parameters, and model judgment, adding data-completeness checks, evidence freshness rules, and failure handling for recurring execution.')
   },
   {
    title:p('知识库设计与回答可靠性','Knowledge design & answer reliability'),
    body:p('比较 RAG、知识图谱与 LLM-Wiki 等方案后，参与设计结构化实体页与读写分离的知识架构，制定实体划分、页面模板、元数据、索引与校验规范。检索侧按实体和关键词找证据，回答侧按业务域组织分析框架，保留原文链接与时间范围，支持跨期查询和来源追溯。','Compared approaches involving RAG, knowledge graphs, and LLM-Wiki, then contributed to a knowledge architecture with structured entity pages and separate ingestion and retrieval paths. Defined entity boundaries, templates, metadata, indexes, and checks. Entities and keywords guide evidence retrieval; business domains guide answer structure, with source links and time ranges preserved for cross-period queries and traceability.')
   },
   {
    title:p('分发落地与使用反馈','Delivery & usage feedback'),
    body:p('按主动获取情报、即时追问和自主浏览三类场景，参与设计钉钉推送、问答 Agent 与 Web 工作台。比较问答接入方案并与研发协作推进 BYOC 内测，将点赞点踩关联到问答日志，便于回看具体问题。问答已进入内测，Web 工作台仍处于开发阶段。','Helped shape DingTalk push, a Q&A agent, and a web workspace around proactive updates, follow-up questions, and self-service browsing. Compared Q&A integration options and worked with engineering on a BYOC internal trial, linking feedback to query logs for review. Q&A reached internal testing; the web workspace remained in development.')
   },
   {
    title:p('评测体系与效果分析','Evaluation & performance analysis'),
    body:p('参与以 L0–L4 描述报告产出成熟度，并按问题类型和难度组织问答评测。以同批原文全文作为对照，分别检查必答点、信息补充和来源支持，同时记录 Token、时延与内测反馈。结构化知识减少了输入 Token，但总时延增加；早期问答调用仅作为使用信号，尚不能证明持续采纳或经营收益。','Contributed to L0–L4 report-maturity assessment and Q&A evaluation organized by question type and difficulty. Compared structured knowledge with the same documents in full, checking required answer points, useful additional information, and source support alongside tokens, latency, and trial feedback. Structured knowledge reduced input tokens but increased total latency; early usage did not establish sustained adoption or business impact.')
   }
  ],
  metrics: [
   {value:'2 天 → 30 分钟',enValue:'2 days → 30 min',label:p('控比报告产出耗时','Share-ratio report production time'),scope:p('本人主责的控比异动归因链路','The share-ratio attribution workflow I owned')},
   {value:'1 + 7',label:p('主编排 + 原子 Skill','Orchestrator + atomic skills'),scope:p('固定分析主干，模块化执行与校验','A defined analytical path with modular execution and checks')},
   {value:'≈84%',label:p('离线对照输入 Token 减少','Fewer input tokens in an offline comparison'),scope:p('结构化知识 vs 全文；总时延 20 秒 vs 14 秒','Structured knowledge vs full text; total latency 20s vs 14s')}
  ],
  roleNote:p('团队共建设 11 条报告链路，我主责控比归因；知识、问答与评测为协作产出，平台接入和前端由研发共同交付。','The team built 11 report pipelines; I owned share-ratio attribution. Knowledge, Q&A, and evaluation were collaborative work, with engineering responsible for joint integration and frontend delivery.')
 },
 didi: {
  background:p(
   '国际外卖的供需调控需要在配送体验、骑手效率、用户转化和补贴成本之间做取舍。我负责日常监控、异常诊断与系统更新效果评估，把指标变化转成可讨论的系统问题和上线依据。',
   'Supply-demand controls in international food delivery require trade-offs across delivery experience, courier efficiency, customer conversion, and subsidy cost. I worked on monitoring, anomaly diagnosis, and system-update evaluation, translating metric changes into concrete system issues and evidence for rollout decisions.'
  ),
  sections: [
   {
    title:p('供需监控与指标体系','Supply-demand monitoring'),
    body:p('基于环境、调控、分单和结果四层框架，跟踪 36 项核心指标，将天气、节假日和运营动作与履约表现一起观察。按城市识别异常、下钻关键维度并记录案例，为日常经营复盘和极端场景评估提供统一口径。','Tracked 36 core metrics across environment, regulation, dispatch, and outcomes, reading fulfillment performance alongside weather, holidays, and operational interventions. Identified city-level anomalies, investigated relevant dimensions, and documented cases to support business reviews and evaluations under extreme conditions.')
   },
   {
    title:p('异动归因与优化需求','Anomaly diagnosis & improvement requirements'),
    body:p('沿供需系统逐层排查，将常见异常整理为 5 组、11 类归因，区分外部冲击、供需预测偏差与调控执行问题。结合极端天气等案例，识别供给缺口估计和调控力度中的短板，将业务表现与系统机制联系起来，为算法和产品迭代提供具体问题与证据。','Traced anomalies through the supply-demand system and organized recurring causes into 11 categories across 5 groups, distinguishing external shocks, forecasting errors, and control-execution issues. Cases including extreme weather exposed limitations in supply-gap estimates and control strength, informing algorithm and product discussions with concrete evidence.')
   },
   {
    title:p('效果评估与上线建议','Impact evaluation & rollout recommendations'),
    body:p('针对新旧策略按天全量交替的更新，先检查外部条件，再用协变量匹配和配对比较评估履约、规模与补贴变化，支持分阶段上线并设置回滚条件。确定性交替不等于随机分流，匹配也只能改善已观测条件的可比性，因此保留样本与环境差异对结论的限制。','For updates alternating the old and new strategies across days, checked external conditions before using covariate matching and paired comparisons of fulfillment, volume, and subsidies. The analysis supported staged rollout recommendations with rollback conditions. Deterministic alternation was not random assignment, and matching addressed only observed differences, leaving sample and environmental limitations.')
   }
  ],
  metrics: [
   {value:'36',label:p('核心监控指标','Core monitoring metrics'),scope:p('覆盖环境、调控、分单与结果四层','Across environment, regulation, dispatch, and outcomes')},
   {value:'5 / 11',label:p('归因分组 / 异常类别','Diagnostic groups / cause categories'),scope:p('将日常案例整理为可复用的诊断分类','A reusable classification drawn from recurring cases')}
  ],
  roleNote:p('负责监控、诊断与效果评估，与产品和算法团队协作推进问题核查与上线讨论。','Owned monitoring, diagnosis, and evaluation, working with product and algorithm teams on issue investigation and rollout discussions.')
 },
 keeta: {
  background:p(
   '面向沙特新市场的数据标准化与香港成熟市场的精细化运营，我负责将商分和运营的零散需求沉淀为可复用的指标口径、自助看板与用户标签，帮助业务在一致的数据基础上开展分析和运营。',
   'Across data standardization for the Saudi launch and more granular operations in Hong Kong, I translated fragmented analyst and operations requests into reusable metric definitions, self-service dashboards, and user tags, giving teams a shared data foundation for analysis and action.'
  ),
  sections: [
   {
    title:p('需求拆解与数据产品化','Requirements & data productization'),
    body:p('与商分、运营梳理取数场景，将临时探索与高频稳定需求分层承接。负责 C 端指标与维度、PRD、埋点口径和 SQL 验收，独立负责优惠券及触达效果看板；通过底表交叉核验澄清漏斗定义，将稳定口径沉淀为可复用的数据资产。','Worked with analysts and operations to distinguish ad-hoc exploration from frequent, stable requests. Owned consumer metrics and dimensions, PRDs, event definitions, and SQL validation, with independent ownership of coupon and outreach dashboards. Cross-checked source tables to clarify funnel definitions and turn stable logic into reusable data assets.')
   },
   {
    title:p('用户分层与标签方案','User segmentation & tags'),
    body:p('围绕首单、频次、客单和召回等运营目标，与商分共同确定 RFM 分层口径，落地为 6 类人群、14 个用户标签。配合转移矩阵与桑基图观察人群迁移，让运营能快速圈选目标人群，标签每周调用超过 200 次。','Aligned RFM segmentation with business analysts around first orders, frequency, order value, and reactivation, implementing 14 tags across 6 user categories. Transition matrices and Sankey views tracked movement between segments, supporting rapid audience selection and more than 200 tag calls per week.')
   },
   {
    title:p('渠道归因体系','Channel attribution'),
    body:p('参与获客渠道、DAU 来源和订单来源三套归因口径设计，明确渠道层级、归因窗口、转化节点与末次触达规则，并与相关团队评审确认。让用增团队能按一致标准比较各渠道的全链路转化效率，为预算讨论提供依据；归因分配本身不等于渠道的增量贡献。','Contributed to attribution definitions for acquisition channels, DAU sources, and order sources, specifying channel hierarchy, windows, conversion events, and last-touch rules with the relevant teams. The shared definitions enabled funnel comparisons across channels for budget discussions; attributed conversions do not establish incremental channel impact.')
   }
  ],
  metrics: [
   {value:'30+ / 50+',label:p('指标 / 维度','Metrics / dimensions'),scope:p('C 端需求、口径与下钻能力','Consumer-data definitions and drill-down capabilities')},
   {value:'6 / 14',label:p('人群类别 / 用户标签','User categories / tags'),scope:p('RFM 分层与人群迁移监控','RFM segmentation and migration monitoring')},
   {value:'200+',label:p('标签每周调用次数','Weekly tag calls'),scope:p('支持运营圈人；反映实际调用','Operational audience selection; a measure of use')}
  ],
  roleNote:p('独立负责优惠券和触达看板；分层与归因方案由商分、产品和研发协作落地。','Independently owned coupon and outreach dashboards; segmentation and attribution were delivered with analytics, product, and engineering.')
 },
 cicc: {
  background:p(
   '在交通运输行业研究中，从行业数据、公司经营和财务假设三个层面建立分析依据，支持同业比较与公司估值。',
   'In transportation-sector research, built analytical evidence from industry data, company operations, and financial assumptions to support peer comparisons and valuation.'
  ),
  sections: [
   {
    title:p('行业数据与同业对标','Industry data & peer benchmarking'),
    body:p('搭建并维护 10+ 个交通运输行业数据库，整理行业和公司数据，测算财务比率与运营效率指标，为行业跟踪与同业比较提供基础。','Built and maintained 10+ transportation-sector databases, organized industry and company data, and calculated financial ratios and operating-efficiency metrics for ongoing research and peer comparisons.')
   },
   {
    title:p('公司研究','Company research'),
    body:p('围绕海丰国际的商业模式、资源禀赋、服务链条与财务表现开展研究，整理行业定位与经营特征，形成公司深度研究报告。','Researched SITC International’s business model, resources, service chain, and financial performance, producing an in-depth report on its industry position and operating characteristics.')
   },
   {
    title:p('财务建模与估值','Financial modeling & valuation'),
    body:p('结合历史财务数据与行业需求预测搭建 DCF 模型，测算自由现金流，并对收入增速和折现率做敏感性分析，观察关键假设如何影响估值区间。','Built a DCF model from historical financials and demand forecasts, estimated free cash flow, and tested growth and discount-rate assumptions to examine their effect on the valuation range.')
   }
  ],
  metrics: [
   {value:'10+',label:p('行业数据库','Industry databases'),scope:p('交通运输行业数据维护与同业对标','Transportation-sector tracking and peer benchmarking')},
   {value:'DCF',label:p('估值与敏感性分析','Valuation & sensitivity analysis'),scope:p('检验收入增速与折现率假设','Testing growth and discount-rate assumptions')}
  ]
 }
};
