/* Reconstructed learning diagrams. Pure HTML/SVG strings; no DOM or browser APIs. */
const pair = (zh, en) => ({ zh, en });
const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const language = lang => lang === 'en' ? 'en' : 'zh';
const local = (value, lang) => escape(typeof value === 'string' ? value : value[language(lang)]);

function node(id, title, copy, lang, extra = '', area = '') {
  return `<div class="aipm-diagram-node ${extra}" data-node="${id}"${area ? ` style="grid-area:${area}"` : ''}><h4>${local(title, lang)}</h4>${copy ? `<p>${local(copy, lang)}</p>` : ''}</div>`;
}
function arrow(from, to, direction, area = '', label = '', lang = 'zh') {
  const signs = { right: '→', left: '←', down: '↓' };
  return `<div class="aipm-diagram-arrow aipm-arrow-${direction}" data-edge="${from}:${to}"${area ? ` style="grid-area:${area}"` : ''} aria-hidden="true"><span>${signs[direction]}</span>${label ? `<small>${local(label, lang)}</small>` : ''}</div>`;
}
function figure(id, title, subtitle, content, footer, lang, relation = '') {
  const t = value => local(value, lang);
  return `<figure class="aipm-diagram" data-diagram="${id}" aria-labelledby="aipm-${id}-title">
    <figcaption><h3 id="aipm-${id}-title">${t(title)}</h3><p>${t(subtitle)}</p></figcaption>
    ${relation ? `<p class="aipm-diagram-sr">${t(relation)}</p>` : ''}
    <div class="aipm-diagram-scroll" tabindex="0" role="region" aria-labelledby="aipm-${id}-title">${content}</div>
    <p class="aipm-diagram-scroll-hint">${t(pair('小屏可横向滑动查看完整图。', 'On small screens, scroll within the diagram to see it in full.'))}</p>
    ${footer ? `<p class="aipm-diagram-note">${t(footer)}</p>` : ''}
  </figure>`.replace(/^[\t ]+$/gm, '');
}

function serviceDiagram(lang) {
  const rows = [
    [pair('售前咨询', 'Pre-sales enquiries'), pair('理解意图 + 推荐话术', 'Understand intent + suggest a response')],
    [pair('订单查询', 'Order enquiries'), pair('工具查单 + 状态解释', 'Look up the order with a tool + explain its status')],
    [pair('退款判断', 'Refund decisions'), pair('规则判断 + 用户确认', 'Check the rules + obtain user confirmation')],
    [pair('投诉处理', 'Complaint handling'), pair('情绪识别 + 升级转人工', 'Recognize emotion + escalate to a person')],
    [pair('知识推荐', 'Knowledge recommendations'), pair('RAG 检索 + 可信回复', 'RAG retrieval + a trustworthy answer')]
  ];
  const content = `<div class="aipm-service-map"><div class="aipm-map-head" aria-hidden="true"><span>${local(pair('服务节点', 'Service stage'), lang)}</span><span>${local(pair('AI 能力与闭环', 'AI capability and completion'), lang)}</span></div><ol>${rows.map(([stage, capability], index) => `<li data-mapping="${index + 1}"><div class="aipm-map-stage"><span aria-hidden="true">${index + 1}</span><h4>${local(stage, lang)}</h4></div><span class="aipm-map-arrow" aria-hidden="true">→</span><p>${local(capability, lang)}</p></li>`).join('')}</ol></div>`;
  return figure('service', pair('案例：客服场景怎么找 AI 机会', 'Finding AI opportunities in customer service'), pair('客服是一个多场景、多节点的复杂服务链路。', 'Customer service is a connected service process with many situations and stages.'), content, pair('案例结构：流程节点 → AI 能力 → 工具闭环', 'Case structure: process stage → AI capability → completion through tools'), lang);
}

function commerceDiagram(lang) {
  const items = [
    ['select', pair('商品选择', 'Product selection'), pair('理解需求、比较商品、解释差异', 'Understand needs, compare products, and explain differences')],
    ['offers', pair('优惠匹配', 'Offer matching'), pair('找最优券、凑单、预算约束', 'Find the best coupon, combine purchases, and respect the budget')],
    ['order', pair('下单辅助', 'Order assistance'), pair('确认规格、地址、库存', 'Confirm specifications, address, and stock')],
    ['fulfillment', pair('履约跟踪', 'Fulfillment tracking'), pair('异常预警、解释延迟', 'Flag problems and explain delays')],
    ['aftersales', pair('售后处理', 'After-sales service'), pair('判断规则、生成方案、执行退款', 'Check rules, propose a solution, and execute a refund')]
  ];
  const content = `<div class="aipm-linear-flow">${items.map(([id, title, copy], index) => `${node(id, title, copy, lang)}${index < items.length - 1 ? arrow(id, items[index + 1][0], 'right') : ''}`).join('')}</div>`;
  return figure('commerce', pair('案例：电商场景怎么找 AI 机会', 'Finding AI opportunities in commerce'), pair('电商 AI 机会通常分布在选择、交易、履约和售后四段。', 'Commerce opportunities typically span selection, purchase, fulfillment, and after-sales service.'), content, pair('关键不是让 AI“会聊天”，而是让 AI 能够跨商品、订单、库存、售后系统完成任务。', 'The goal is not simply conversation: AI must complete tasks across product, order, inventory, and after-sales systems.'), lang, pair('顺序：商品选择、优惠匹配、下单辅助、履约跟踪、售后处理。', 'Sequence: product selection, offer matching, order assistance, fulfillment tracking, then after-sales service.'));
}

function officeOpportunityDiagram(lang) {
  const top = [
    ['writing', pair('写作', 'Writing'), pair('草稿、润色、格式化', 'Drafting, editing, and formatting')],
    ['meetings', pair('会议', 'Meetings'), pair('纪要、行动项、跟进', 'Minutes, action items, and follow-up')],
    ['knowledge', pair('知识检索', 'Knowledge retrieval'), pair('制度、资料、历史项目', 'Policies, reference material, and past projects')]
  ];
  const bottom = [
    ['approvals', pair('审批', 'Approvals'), pair('摘要、风险点、流转', 'Summaries, risks, and routing for approval')],
    ['analysis', pair('数据分析', 'Data analysis'), pair('提数、解释、生成图表', 'Retrieve data, explain it, and create charts')]
  ];
  const upperLines = `<svg class="aipm-hub-connectors" viewBox="0 0 900 58" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path data-edge="collaboration:writing" d="M450 58V29H144V8"/><path data-edge="collaboration:meetings" d="M450 58V8"/><path data-edge="collaboration:knowledge" d="M450 58V29H756V8"/><path class="aipm-arrowhead" d="M140 8L144 0L148 8Z M446 8L450 0L454 8Z M752 8L756 0L760 8Z"/></svg>`;
  const lowerLines = `<svg class="aipm-hub-connectors" viewBox="0 0 900 58" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path data-edge="collaboration:approvals" d="M450 0V28H220V50"/><path data-edge="collaboration:analysis" d="M450 0V28H680V50"/><path class="aipm-arrowhead" d="M216 50L220 58L224 50Z M676 50L680 58L684 50Z"/></svg>`;
  const content = `<div class="aipm-office-hub"><div class="aipm-hub-top">${top.map(args => node(...args, lang)).join('')}</div>${upperLines}${node('collaboration', pair('办公协作', 'Office collaboration'), '', lang, 'aipm-hub-center')}${lowerLines}<div class="aipm-hub-bottom">${bottom.map(args => node(...args, lang)).join('')}</div></div>`;
  return figure('office-opportunities', pair('案例：办公场景怎么找 AI 机会', 'Finding AI opportunities in office work'), pair('办公 AI 的机会来自信息过载与跨工具协作成本。', 'Office AI opportunities arise from information overload and the cost of working across tools.'), content, pair('办公 Agent 的难点通常不在“生成文字”，而在权限、上下文、资料可信度和外发确认。', 'The difficulty is often permissions, context, source reliability, and confirmation before sending—not generating text.'), lang, pair('办公协作连接五个方向：写作、会议、知识检索、审批和数据分析。', 'Office collaboration connects to five branches: writing, meetings, knowledge retrieval, approvals, and data analysis.'));
}

function foldedFlow(items, lang) {
  return `<div class="aipm-folded-flow">${items.map(([id, title, copy], index) => node(id, title, copy, lang, '', `n${index + 1}`)).join('')}${arrow(items[0][0], items[1][0], 'right', 'a12')}${arrow(items[1][0], items[2][0], 'right', 'a23')}${arrow(items[2][0], items[3][0], 'down', 'a34')}${arrow(items[3][0], items[4][0], 'left', 'a45')}</div>`;
}

function businessDiagram(lang) {
  const items = [
    ['metrics', pair('看数', 'Read the metrics'), pair('拉取 GMV、订单、转化率', 'Retrieve GMV, orders, and conversion rates')],
    ['diagnose', pair('诊断', 'Diagnose'), pair('发现异常波动和结构变化', 'Identify unusual movements and structural changes')],
    ['attribute', pair('归因', 'Explain the drivers'), pair('商品、渠道、库存、价格、竞品', 'Products, channels, inventory, prices, and competitors')],
    ['recommend', pair('建议', 'Recommend'), pair('给出可执行动作和优先级', 'Propose practical actions and priorities')],
    ['follow', pair('执行跟进', 'Follow through'), pair('创建任务、提醒负责人、复盘结果', 'Create tasks, remind owners, and review results')]
  ];
  return figure('business', pair('案例：B 端经营分析怎么找 AI 机会', 'Finding AI opportunities in business analysis'), pair('经营分析 Agent 的价值在于从“看数”走到“建议与跟进”。', 'The value of a business-analysis agent is moving from reading metrics to recommendations and follow-through.'), foldedFlow(items, lang), pair('从“问答”升级到“经营闭环”。', 'Move from answering questions to carrying the work through to its results.'), lang, pair('顺序：看数 → 诊断 → 归因；再向下进入建议，向左进入执行跟进。', 'Read metrics → diagnose → explain drivers; then move down to recommendations and left to follow-through.'));
}

function refundDiagram(lang) {
  const items = [
    ['request', pair('理解诉求', 'Understand the request'), pair('退款 / 换货 / 补偿', 'Refund / exchange / compensation')],
    ['lookup', pair('查订单', 'Look up the order'), pair('支付、物流、商品状态', 'Payment, delivery, and product status')],
    ['rules', pair('判断规则', 'Check the rules'), pair('是否满足售后政策', 'Does the request meet the after-sales policy?')],
    ['solution', pair('生成方案', 'Propose a solution'), pair('金额、时效、替代方案', 'Amount, timing, and alternatives')],
    ['confirm', pair('人工确认', 'Human confirmation'), pair('敏感动作前确认', 'Confirm before a sensitive action')],
    ['refund', pair('执行退款', 'Execute the refund'), pair('调用退款工具并记录', 'Call the refund tool and record the result')]
  ];
  const content = `<div class="aipm-refund-flow">${items.map(([id, title, copy], index) => node(id, title, copy, lang, id === 'confirm' ? 'aipm-node-confirm' : '', `n${index + 1}`)).join('')}${arrow('request', 'lookup', 'right', 'a12')}${arrow('lookup', 'rules', 'right', 'a23')}<div class="aipm-refund-down" data-edge="rules:solution" aria-hidden="true"></div>${node('ineligible', pair('不满足：解释 / 转人工', 'Not eligible: explain / hand off'), '', lang, 'aipm-node-branch', 'branch')}<div class="aipm-refund-branch-arrow" data-edge="rules:ineligible" aria-hidden="true"></div>${arrow('solution', 'confirm', 'left', 'a45')}${arrow('confirm', 'refund', 'left', 'a56', pair('确认后执行', 'After approval'), lang)}</div>`;
  return figure('refund-task', pair('案例：电商售后任务拆解', 'Breaking down an after-sales task'), pair('退款类 Agent 必须处理规则、确认、执行和风险。', 'A refund agent must handle rules, confirmation, execution, and risk.'), content, pair('售后 Agent 的关键不是“说得像人”，而是“不该退的不退、该确认的一定确认”。', 'The goal is not sounding human: do not issue an ineligible refund, and always obtain required confirmation.'), lang, pair('理解诉求 → 查订单 → 判断规则。满足规则后：生成方案 → 人工确认 → 确认后执行退款。不满足规则时，解释或转人工。', 'Understand the request → look up the order → check the rules. If eligible: propose a solution → obtain human confirmation → execute the refund after approval. If ineligible: explain or hand off to a person.'));
}

function officeTaskDiagram(lang) {
  const items = [
    ['read', pair('读取资料', 'Read the sources'), pair('文件、邮件、会议记录', 'Files, emails, and meeting records')],
    ['synthesize', pair('提炼重点', 'Extract the essentials'), pair('目标、背景、约束、结论', 'Goals, background, constraints, and conclusions')],
    ['draft', pair('生成文档', 'Create the document'), pair('按模板组织内容', 'Organize the content using a template')],
    ['review', pair('检查修订', 'Check and revise'), pair('事实、格式、遗漏', 'Facts, formatting, and omissions')],
    ['send', pair('发送 / 归档', 'Send / archive'), pair('外发前确认，记录版本', 'Confirm before sending externally; record the version')]
  ];
  return figure('office-task', pair('案例：办公 Agent 任务拆解', 'Breaking down an office-agent task'), pair('办公任务要把资料读取、文档生成、检查和发送拆开。', 'Office tasks separate reading sources, creating documents, checking them, and sending them.'), foldedFlow(items, lang), pair('生成只是中间步骤，交付才是任务结果。', 'Generation is an intermediate step. Delivery is the task outcome.'), lang, pair('顺序：读取资料 → 提炼重点 → 生成文档；再向下进入检查修订，向左进入发送 / 归档。', 'Read sources → extract essentials → create the document; then move down to checking and revision, and left to sending or archiving.'));
}

export function scenarioDiagrams(lang = 'zh') {
  return [serviceDiagram, commerceDiagram, officeOpportunityDiagram, businessDiagram].map(render => render(lang)).join('');
}

export function taskDiagrams(lang = 'zh') {
  return [refundDiagram, officeTaskDiagram].map(render => render(lang)).join('');
}

export function exceptionQuadrant(lang = 'zh') {
  const quadrants = [
    ['top-left', pair('左上', 'Upper left'), pair('转人工操作', 'Hand off to a person'), pair('高风险且不可自动恢复', 'High risk and no automatic recovery'), pair('如资金 / 合规争议', 'For example, financial or compliance disputes')],
    ['top-right', pair('右上', 'Upper right'), pair('请求确认', 'Request confirmation'), pair('高风险但可继续', 'High risk, but the task can continue'), pair('先让用户批准', 'Obtain the user’s approval first')],
    ['bottom-left', pair('左下', 'Lower left'), pair('询问补充', 'Ask for missing information'), pair('低风险但信息不足', 'Low risk, but information is missing'), pair('收集必要参数', 'Collect the required parameters')],
    ['bottom-right', pair('右下', 'Lower right'), pair('自动重试', 'Retry automatically'), pair('低风险且可恢复', 'Low risk and recoverable'), pair('工具超时 / 网络失败', 'Tool timeout / network failure')]
  ];
  const content = `<div class="aipm-quadrant"><div class="aipm-quadrant-axis aipm-axis-y" aria-hidden="true"></div><div class="aipm-quadrant-axis aipm-axis-x" aria-hidden="true"></div><p class="aipm-axis-label-y">${local(pair('风险等级 ↑', 'Risk level ↑'), lang)}</p><p class="aipm-axis-label-x">${local(pair('是否可自动修复 →', 'Can it recover automatically? →'), lang)}</p><div class="aipm-quadrant-grid">${quadrants.map(([position, name, title, condition, example]) => `<div class="aipm-quadrant-cell" data-quadrant="${position}"><span class="aipm-diagram-sr">${local(name, lang)}：</span><h4>${local(title, lang)}</h4><p>${local(condition, lang)}</p><p>${local(example, lang)}</p></div>`).join('')}</div></div>`;
  return figure('exceptions', pair('异常流程设计', 'Designing the exception flow'), pair('Agent 必须知道失败时如何降级、重试、询问或转人工。', 'An agent must know how to fall back, retry, ask, or hand off when something fails.'), content, '', lang, pair('这是一个 2 × 2 象限图。风险等级向上升高，是否可自动修复的方向向右。', 'A 2 × 2 quadrant. Risk increases upward; automatic recovery is toward the right.'));
}
