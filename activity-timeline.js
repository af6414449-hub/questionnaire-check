const formatDate = new Intl.DateTimeFormat('ru-RU', { timeZone: 'UTC' });
const kindLabels = { current: 'Текущая деятельность', work: 'Прошлая работа', education: 'Учёба', gap: 'Перерыв > 6 месяцев' };
function durationText(start, end) {
  let months = (new Date(end).getUTCFullYear() - new Date(start).getUTCFullYear()) * 12
    + new Date(end).getUTCMonth() - new Date(start).getUTCMonth();
  const anchor = new Date(start);
  anchor.setUTCMonth(anchor.getUTCMonth() + months);
  if (anchor.getTime() > end) months--;
  const days = Math.max(0, Math.round((end - anchor.getTime()) / 86400000));
  return months + ' мес. ' + days + ' дн.';
}

export function renderActivityTimeline(container, timeline, sectionNotes = []) {
  container.replaceChildren();
  container.hidden = !timeline;
  if (!timeline) return;
  container.open = true;
  const content = document.createElement('div');
  content.className = 'activity-content';
  const { today, boundary, fiveYearBoundary = boundary, notes, gaps } = timeline;
  const periods = timeline.segments
    .map(({ start, end, kind, name }) => ({ start: start.earliest, end: Math.min(end.latest, today), kind, name }))
    .filter(({ start, end }) => start <= end)
    .sort((a, b) => a.start - b.start);
  const scaleStart = Math.min(boundary, ...periods.map(({ start }) => start));
  const span = Math.max(86400000, today - scaleStart);
  const percent = (time) => (time - scaleStart) / span * 100;
  const heading = document.createElement('h2');
  heading.textContent = 'Работа и учёба';
  const summary = document.createElement('summary');
  summary.textContent = 'Работа и учёба';
  container.append(summary, content);

  if (periods.length || gaps.length) {
    const kinds = new Set(periods.map(({ kind }) => kind));
    if (gaps.length) kinds.add('gap');
    const legend = document.createElement('div');
    legend.className = 'activity-legend';
    for (const kind of kinds) {
      const label = document.createElement('span');
      label.dataset.kind = kind;
      label.textContent = kindLabels[kind];
      legend.append(label);
    }
    content.append(legend);
    const scroll = document.createElement('div');
    scroll.className = 'activity-scroll';
    const grid = document.createElement('div');
    grid.className = 'activity-grid';
    const axis = document.createElement('div');
    axis.className = 'activity-axis';
    axis.style.setProperty('--activity-cutoff-left', percent(fiveYearBoundary) + '%');
    const cutoff = document.createElement('span');
    cutoff.className = 'activity-cutoff';
    cutoff.style.left = percent(fiveYearBoundary) + '%';
    cutoff.textContent = '5 лет назад';
    cutoff.title = 'Пять лет до текущей даты устройства: ' + formatDate.format(fiveYearBoundary);
    axis.append(cutoff);
    const year = new Date(scaleStart).getUTCFullYear();
    const lastYear = new Date(today).getUTCFullYear();
    const stride = Math.max(1, Math.ceil((lastYear - year) / 5));
    for (let tick = year; tick <= lastYear; tick += stride) {
      const position = percent(Math.max(scaleStart, Date.UTC(tick, 0, 1)));
      const label = document.createElement('span');
      label.style.left = Math.min(position, 96) + '%';
      label.textContent = String(tick);
      axis.append(label);
    }
    grid.append(axis);
    const row = (kind, name, segments) => {
      const label = document.createElement('div');
      label.className = 'activity-label';
      label.textContent = name || kindLabels[kind];
      label.title = (name ? kindLabels[kind] + ' · ' + name : kindLabels[kind]);
      const track = document.createElement('div');
      track.className = 'activity-track';
      for (const { start, end } of segments) {
        const bar = document.createElement('span');
        bar.className = 'activity-bar';
        bar.dataset.kind = kind;
        const dates = formatDate.format(start) + ' — ' + formatDate.format(end) + ' · ' + durationText(start, end);
        bar.title = dates;
        bar.setAttribute('role', 'img');
        bar.setAttribute('aria-label', label.title + ' · ' + dates);
        bar.style.left = percent(start) + '%';
        bar.style.width = (end - start) / span * 100 + '%';
        track.append(bar);
      }
      grid.append(label, track);
    };
    const groupOrder = ['current', 'work', 'education'];
    for (const kind of groupOrder) {
      const group = periods.filter((period) => period.kind === kind)
        .sort((a, b) => b.start - a.start);
      if (!group.length) continue;
      for (const period of group) row(period.kind, period.name, [period]);
    }
    if (gaps.length) row('gap', '', gaps);
    scroll.append(grid);
    content.append(scroll);
  }
  const messages = [...new Set(notes)];
  messages.push(...gaps.map(({ start, end, message }) => formatDate.format(start) + ' — ' + formatDate.format(end) + ' · ' + durationText(start, end) + ' · ' + message));
  if (messages.length) {
    const list = document.createElement('ul');
    list.className = 'activity-notes';
    for (const message of messages) {
      const item = document.createElement('li');
      item.textContent = message;
      list.append(item);
    }
    content.append(list);
  }
  for (const { label, messages } of sectionNotes) {
    if (!messages.length) continue;
    const line = document.createElement('p');
    line.className = 'activity-section-note';
    line.innerHTML = '<strong></strong> ';
    line.querySelector('strong').textContent = label + ':';
    line.append(document.createTextNode(messages.join(' · ')));
    content.append(line);
  }
}
