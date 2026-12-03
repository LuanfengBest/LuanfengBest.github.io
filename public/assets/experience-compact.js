import { education, experiences } from './content.js';
import { educationDetails } from './education-details.js';

const p = (zh, en) => ({ zh, en });
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

// Both language versions follow the current published Chinese content.
// Production use and evaluation results remain distinct.
const internships = [
  {
    id: 'amap', company: p('阿里巴巴', 'Alibaba'),
    context: p('参与为高德 BI 团队 0→1 搭建可复用的AI-Native 经营分析系统 ，连接报告生产、知识沉淀与智能问答', "Helped build a reusable AI-native business analytics system for Amap’s BI team from the ground up, connecting report production, knowledge capture, and conversational analysis."),
    work: [
      {
        title: p('需求分析与工作流编排', "Requirements analysis & workflow orchestration"),
        text: p('访谈分析师，将异动归因拆成 1 个主流程与 7 个 Skill；把校验、归因和异常处理纳入统一编排。', "Interviewed analysts and decomposed anomaly attribution into one orchestration flow and seven skills, integrating validation, attribution, and exception handling."),
        result: p('控比报告：AI 自动化率 90%；2 天 → 30 分钟，自动化日更', 'Share-ratio reports: 90% AI automation; 2 days → 30 minutes, with daily production')
      },
      {
        title: p('知识库与回答可靠性', 'Knowledge architecture & reliable answers'),
        text: p('对比 RAG、知识图谱与 LLM-Wiki，设计实体知识库、入库校验和双路由问答；证据不足时拒答。', "Compared RAG, knowledge graphs, and LLM-Wiki; designed an entity-based knowledge base, ingestion checks, and dual-route question answering, with abstention when evidence was insufficient."),
        result: p('评测集：回答准确率 98%、幻觉率 0%；回答可溯源', 'On the evaluation set: 98% answer accuracy, 0% hallucination; traceable answers')
      },
      {
        title: p('触达设计与反馈闭环', 'Delivery design & feedback loop'),
        text: p('按使用场景设计推送、工作台与问答入口；比较 4 种架构，区分群共享与个人记忆，关联反馈和日志。', "Designed notifications, a workspace, and conversational entry points around usage scenarios; compared four architectures, separated shared group context from personal memory, and connected feedback with logs."),
        result: p('问答内测：3 天 83 次问答；5 赞、3 踩', 'Q&A trial: 83 queries in 3 days; 5 positive and 3 negative ratings')
      },
      {
        title: p('评测体系与迭代', 'Evaluation & iteration'),
        text: p('搭建 L0–L4 报告评估与分层问答集，同时检验质量、依据、成本和时延。', "Built L0–L4 report evaluations and a stratified question-answering test set, assessing quality, supporting evidence, cost, and latency."),
        result: p('报告链路 50% 达 L3+；问答评测 Token 减少 84%，12.4 Credits / 次，平均响应 29.1 秒', '50% of report pipelines at L3+; Q&A evaluation: 84% fewer tokens, 12.4 credits per query, 29.1s average response')
      }
    ]
  },
  {
    id: 'keeta', company: p('美团 · Keeta', 'Meituan · Keeta'),
    context: p('面向沙特 0→1 数据标准化与香港 1→2 精细化运营，将商分的分析逻辑沉淀为统一口径和自助工具。', 'Standardized data for the Saudi launch and refined operations in Hong Kong, turning analysts’ scattered logic into reusable metric definitions and self-service tools.'),
    work: [
      {
        title: p('需求拆解与数据产品化', 'Requirements & data products'),
        text: p('将高频运营需求做成自助工具：30+ 指标、50+ 维度，完成 PRD、埋点与验收，主导优惠券和触达看板上线。', "Turned recurring operational needs into self-service tools covering 30+ metrics and 50+ dimensions; completed PRDs, event tracking, and acceptance checks, and led the launch of coupon and outreach dashboards."),
        result: p('为运营每周节省约 2 小时查数时间', 'Saved operations approximately 2 hours of data lookup per week')
      },
      {
        title: p('用户分层与标签', 'User segmentation & tags'),
        text: p('落地 6 类、14 个 RFM 用户标签，用转移矩阵和桑基图呈现人群变化，支持拉新、提频与召回。', "Implemented 14 RFM user tags across six categories, using transition matrices and Sankey diagrams to show segment changes and support acquisition, purchase frequency, and reactivation."),
        result: p('分钟级圈人；标签周调用 200+ 次', 'Minute-level audience selection; 200+ weekly tag calls')
      },
      {
        title: p('渠道归因体系', 'Channel attribution'),
        text: p('共建获客、DAU、订单三套归因口径，对齐末次触达、周期和转化节点，支持渠道预算比较。', "Co-developed attribution definitions for acquisition, DAU, and orders, aligning last-touch rules, time windows, and conversion events to support channel budget comparisons."),
        result: p('统一全链路转化比较口径，支持预算分配', 'Comparable channel funnels to inform budget allocation')
      }
    ]
  },
  {
    id: 'didi', company: p('滴滴 · 国际外卖', 'DiDi · International food delivery'),
    context: p('围绕配送体验、骑手效率与补贴成本，负责供需调控的日常监控、异常诊断和系统更新评估。', 'Worked on supply-demand monitoring, anomaly diagnosis, and system-update evaluation across delivery experience, courier efficiency, and subsidy cost.'),
    work: [
      {
        title: p('经营监控与异动诊断', 'Business monitoring & anomaly diagnosis'),
        text: p('沿环境、调控、分单与结果四层排查城市异动，区分外部冲击、预测偏差和执行问题。', 'Tracked environment, control actions, dispatch, and outcomes, separating external shocks, forecasting errors, and execution issues through city-level investigations.'),
        result: p('36 项核心指标；沉淀 5 组、11 类归因', '36 core metrics; five diagnostic groups and 11 cause categories')
      },
      {
        title: p('更新效果评估', 'System-update evaluation'),
        text: p('针对按天交替的新旧策略，采用协变量匹配与配对比较，评估履约、规模和补贴，支持分阶段上线。', "Used covariate matching and paired comparisons for old and new strategies alternating by day, assessing fulfillment, volume, and subsidies to support a staged rollout."),
        result: p('匹配改善可比性；不等同于随机实验', 'Improved observed comparability; not a randomized experiment')
      }
    ]
  },
  {
    id: 'cicc', company: p('中金公司', 'CICC'),
    context: p('交通运输行业研究：结合行业数据、公司经营与财务假设，支持同业比较和估值判断。', 'Transportation-sector research combining industry data, company operations, and financial assumptions for peer comparisons and valuation.'),
    work: [
      {
        title: p('行业数据与公司研究', 'Industry data & company research'),
        text: p('维护行业与财务数据库，研究海丰国际的商业模式、运营和财务表现，形成公司深度报告。', "Maintained industry and financial databases and researched SITC International’s business model, operations, and financial performance for an in-depth company report."),
        result: p('10+ 个行业数据库，支持持续跟踪与同业比较', '10+ industry databases for tracking and peer comparisons')
      },
      {
        title: p('财务建模与估值', 'Financial modeling & valuation'),
        text: p('搭建 DCF 模型，对收入增速与折现率做敏感性分析，检验估值对关键假设的依赖。', "Built a DCF model and tested sensitivity to revenue growth and discount rates to assess how valuation depends on key assumptions."),
        result: p('DCF 估值与关键假设敏感性分析', 'DCF valuation and sensitivity analysis')
      }
    ]
  },
  {
    id: 'cathay', company: p('凯辉基金', 'Cathay Capital'),
    work: [
      {
        title: p('募资研究与 LP 报告', 'Fundraising research & LP reporting'),
        text: p('比较 13 家 GP 的募资结构，整理基金与被投企业表现，支持募资研究与 LP 报告。', 'Compared fundraising structures across 13 GPs and organized fund and portfolio-company performance for fundraising research and LP reporting.'),
        result: p('13 家 GP 募资结构比较', 'Fundraising comparisons across 13 GPs')
      }
    ]
  }
];

function coursesFor(id, lang) {
  const detail = educationDetails[id];
  const selected = id === 'yale' ? [
    ...detail.featured,
    ...detail.more.filter(course => ['医疗健康中的应用人工智能', '机器学习与因果推断'].includes(course.title.zh)),
    { title: p('前沿 AI 模型进展', 'Advances in Frontier AI Models'), grade: null },
    { title: p('软件开发', 'Software Development'), grade: null }
  ] : [
    ...detail.featured,
    ...detail.more.filter(course => ['大学计算机基础（Python编程）', '回归分析', '随机过程'].includes(course.title.zh))
  ];
  const editedTitles = {
    '计量经济学': p('计量经济学、金融学、证券投资学、中央银行学', 'Econometrics, Finance, Securities Investment, Central Banking'),
    '分布式系统与大数据分析（1）': p('分布式系统与大数据分析', 'Distributed Systems and Big Data Analytics'),
    '大学计算机基础（Python编程）': p('多元统计分析', 'Multivariate Statistical Analysis')
  };
  return selected.map(course => ({ title: (editedTitles[course.title.zh] || course.title)[lang], grade: null }));
}

function planetFigure(lang) {
  const alt = lang === 'en'
    ? 'A small-planet composite with a central portrait and landmarks from Jinci, Beijing’s Forbidden City, and Yale.'
    : '人物与晋祠、北京故宫及耶鲁地标构成的小星球合成图。';
  return `<figure class="ec-planet" aria-label="${escapeHTML(alt)}"><div class="journey-composite" role="img" aria-label="${escapeHTML(alt)}"><img class="journey-world" src="/assets/journey-planet.png" width="1254" height="1254" alt="" loading="eager" decoding="async"><img class="journey-person" src="/assets/journey-person.png" width="940" height="1673" alt="" loading="eager" decoding="async"></div></figure>`;
}

const campus = [
  { id: 'yvc', date: p('2025.09 至今', 'September 2025–present'), title: p('耶鲁创业俱乐部', 'Yale Venture Club'), text: p('俱乐部成员，参与校园创业社区及耶鲁科学黑客松筹备。', 'Club member, participating in Yale’s entrepreneurship community and helping prepare Yale Science Hackathon.') },
  { id: 'acssy', date: p('2026.08 至今', 'August 2026–present'), title: p('耶鲁中国学生学者联合会 · 外联部', "Association of Chinese Students and Scholars at Yale · External Relations"), text: p('自 2026 年 8 月起参与外联部工作。', 'Contributing to External Relations since August 2026.') },
  { id: 'theatre', date: '2026.09', title: p('耶鲁朱雀剧社 ·《封锁》灯光', 'Yale Vermillion Theater · Lighting for Sealed Off'), text: p('参与改编自张爱玲《封锁》的戏剧制作，承担灯光工作。', 'Lighting work for a theatre production adapted from Eileen Chang’s Sealed Off.') },
  { id: 'class', date: '2021.09 — 2025.06', title: p('班长兼宣传委员', "Class Representative & Communications Officer"), text: p('中央财经大学本科期间持续担任，负责日常沟通与集体事务，练习组织、协调和清晰表达。', 'Held throughout undergraduate study at CUFE, organizing class communication and collective activities while developing coordination and clear communication.') }
];

/** A server-renderable Experience page, with no hidden content or tab dependency. */
export function experienceCompactView(language = 'zh') {
  const lang = language === 'en' ? 'en' : 'zh';
  const t = value => typeof value === 'string' ? value : value?.[lang] || '';
  const bi = (zh, en) => lang === 'zh' ? zh : en;
  const safe = value => escapeHTML(t(value));
  const schools = education.map(school => {
    const detail = educationDetails[school.id];
    const yale = school.id === 'yale';
    return `<article class="ec-school" id="education-${school.id}">
      <div class="ec-school-meta"><span>${escapeHTML(yale ? '2025.09 — 2027.05' : school.date)}</span><span>${safe(school.status)}</span></div>
      <h3>${safe(school.school)}</h3><p class="ec-degree">${safe(school.degree)}</p>
      <div class="ec-academic-result">${yale ? `<strong>${bi('Overall Honor', 'Overall Honors')}</strong>` : `<strong>${bi('学分加权平均分 92.46', 'Credit-weighted average 92.46')}</strong><span>${safe(detail.rank)}</span>`}</div>
      <div class="ec-course-line"><h4>${bi('核心课程', 'Core coursework')}</h4><ul class="ec-courses">${coursesFor(school.id, lang).map(course => `<li><span>${escapeHTML(course.title)}</span>${course.grade ? ` <strong>${escapeHTML(course.grade)}</strong>` : ''}</li>`).join('')}</ul></div>
      ${yale ? '' : `<div class="ec-honors"><h4>${bi('荣誉与奖学金', 'Honors & scholarships')}</h4><p>${detail.honors.map(safe).join(' · ')}</p></div>`}
    </article>`;
  }).join('');

  const rows = internships.map(item => {
    const source = experiences.find(experience => item.id === 'cicc' ? experience.company === 'CICC' : item.id === 'cathay' ? experience.company === 'Cathay Capital' : experience.link === item.id);
    return `<article class="ec-internship${item.id === 'amap' ? ' ec-internship-featured' : ''}" id="${item.id}">
      <header class="ec-work-header"><div class="ec-work-meta"><span>${escapeHTML(source.date)}</span><span>${safe(source.place)}</span></div><h3>${safe(item.company)}</h3><p>${safe(source.role)}</p>${item.id === 'amap' ? `<a class="ec-full-case" href="/projects/amap/">${bi('阅读完整案例', 'Read the full case')}</a>` : ''}</header>
      <div class="ec-work-body">${workVisual(item.id,lang)}${item.context ? `<p class="ec-work-context">${safe(item.context)}</p>` : ''}<ul class="ec-work-list">${item.work.map(work => `<li><h4>${safe(work.title)}</h4><p>${safe(work.text)}</p><p class="ec-work-result">${safe(work.result)}</p></li>`).join('')}</ul></div>
    </article>`;
  }).join('');

  return `<div class="experience-compact">
    <header class="ec-intro"><div><h1 class="ec-education-title">${bi('教育经历', 'Education')}</h1></div></header>
    <div class="ec-overview">${planetFigure(lang)}<section class="ec-education" id="education" aria-label="${bi('教育经历', 'Education')}">${schools}</section></div>
    <section class="ec-internships" id="internships"><div class="ec-section-heading"><h2>${bi('实习经历', 'Internships')}</h2></div><div class="ec-internship-grid">${rows}</div></section>
    <section class="ec-campus" id="campus"><h2>${bi('校园与社区', 'Campus & community')}</h2><div class="ec-campus-grid">${campus.map(item => `<article id="campus-${item.id}"><span class="ec-campus-date">${safe(item.date)}</span><div><h3>${safe(item.title)}</h3><p>${safe(item.text)}</p></div></article>`).join('')}</div></section>
  </div>`.replace(/[ \t]+\n/g, '\n');
}

function workVisual(id,lang){const stages={amap:[['分析任务','工作流编排','知识与问答','评测迭代'],['Analyst tasks','Agent orchestration','Knowledge & Q&A','Evaluation']],keeta:[['需求定义','指标与标签','自助看板','运营决策'],['Requirements','Metrics & segments','Self-service views','Decisions']],didi:[['监控异动','拆分原因','匹配条件','比较策略'],['Monitor','Diagnose','Match conditions','Compare']],cicc:[['行业数据','公司研究','DCF 建模','敏感性分析'],['Industry data','Company research','DCF modeling','Sensitivity']],cathay:[['GP 比较','基金表现','LP 报告'],['GP comparison','Fund performance','LP reporting']]};return `<div class="ec-flow" aria-label="${lang==='en'?'Work process':'工作路径'}" data-cms-scope="experience-flow-${id}">${stages[id][lang==='en'?1:0].map(x=>`<span>${x}</span>`).join('')}</div>`;}
