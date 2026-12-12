// Dates refer to published versions, not inferred dates of original authorship.
// Use calendar dates directly so readers in other time zones see the same day.
export const writingDates = {
  'personal-agent': { date: '2026-12-12', kind: 'published' },
  'agent-landscape': { date: '2026-12-11', kind: 'updated' },
  'what-ai-product-means': { date: '2026-11-20', kind: 'updated' },
  'alibaba-retrospective': { date: '2026-11-19', kind: 'updated' },
  'monitorability-retrospective': { date: '2026-11-19', kind: 'updated' },
  'career-retrospective': { date: '2026-11-29', kind: 'updated' },
  'ai-voice-products': { date: '2026-12-03', kind: 'updated' }
};

export function writingDate(id, language = 'zh') {
  const entry = writingDates[id];
  if (!entry) return '';
  const [year, month, day] = entry.date.split('-').map(Number);
  const label = language === 'en'
    ? `${entry.kind === 'published' ? 'Published' : 'Updated'} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][month - 1]} ${day}, ${year}`
    : `${entry.kind === 'published' ? '发布于' : '更新于'} ${year} 年 ${month} 月 ${day} 日`;
  return `<time class="writing-date" datetime="${entry.date}" data-cms-ignore>${label}</time>`;
}

export function projectWritingDate(id, language = 'zh') {
  return writingDate({amap: 'alibaba-retrospective', monitorability: 'monitorability-retrospective', 'career-compass': 'career-retrospective'}[id], language);
}
