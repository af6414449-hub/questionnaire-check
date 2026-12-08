// Текстовый опросник: подпись вопроса, табуляция, ответ.
const oneLine = (text) => String(text ?? '').replace(/[\t\r\n]+/g, ' ').trim();
const yesNo = (value) => ({ Y: 'Да', N: 'Нет' })[value] ?? value;
const displayValue = (item) => item.field.type === 'radio' ? yesNo(item.value)
  : item.field.options.find(({ value }) => value === item.value)?.label || item.value;
const itemPart = ({ datePart, mode }) => datePart || (mode?.startsWith('date-') ? mode.slice(5) : '');

export function questionnaireFilename(activeRows, today = new Date()) {
  const date = [today.getDate(), today.getMonth() + 1, today.getFullYear()]
    .map((part) => String(part).padStart(2, '0')).join('.');
  const applicant = activeRows.get(1);
  const readName = (control) => {
    const name = String(applicant?.get(control)?.value ?? '')
      .replace(/[<>:"/\\|?*\u0000-\u001f]/gu, ' ').replace(/\s+/gu, ' ').trim();
    if (name !== name.toUpperCase() && name !== name.toLowerCase()) return name;
    return name.toLowerCase().replace(/(^|[\s'’\p{Pd}])\p{L}/gu, (start) => start.toUpperCase());
  };
  return [date, readName('tbxAPP_GIVEN_NAME'), readName('tbxAPP_SURNAME'), 'DS-160'].filter(Boolean).join(' ') + '.txt';
}

function questionnaireDate(day, month, year) {
  const numericMonth = /^\d+$/.test(month) ? Number(month) : i20Months.indexOf(month) + 1;
  if (!year) return null;
  if (day && !calendarDateKey(+year, numericMonth, +day)) return null;
  return [day && day.padStart(2, '0'), numericMonth && String(numericMonth).padStart(2, '0'), year]
    .filter(Boolean).join('.');
}

function questionnaireStay(count, unit) {
  if (unit === 'H') return 'less than 24 hours';
  const duration = ({ D: 'day', W: 'week', M: 'month', Y: 'year' })[unit];
  return count && duration ? count + ' ' + duration + (Number(count) === 1 ? '' : 's') : null;
}

function orderedAnswers(items, key, build) {
  const slots = new Map();
  for (const item of items) {
    const index = item.match.binding[key];
    if (!slots.has(index)) slots.set(index, []);
    slots.get(index).push(item);
  }
  const lines = [];
  for (const [index, slot] of [...slots].sort(([a], [b]) => a - b)) {
    const answer = build(slot);
    if (!answer || index !== lines.length) return null;
    lines.push(answer);
  }
  return lines;
}

function answerForQuestion(items) {
  const byMode = (mode) => items.find((item) => item.match.binding.mode === mode);
  const part = (key, group = items) => group.find((item) => item.match.binding.part === key);
  const datePart = (key) => items.find((item) => itemPart(item.match.binding) === key)?.value || '';
  const mode = items[0].match.binding.mode;
  const participation = byMode('organization-answer');
  if (participation) {
    if (participation.value !== 'Y') return yesNo(participation.value);
    const details = byMode('organization-details')?.value ?? organizationParticipationDetails(participation.answers[0]);
    return details ? 'Да, ' + details : 'Да';
  }
  if (byMode('past-us-visit')) {
    return orderedAnswers(items, 'visitIndex', (group) => {
      const read = (key) => part(key, group)?.value || '';
      const date = questionnaireDate(read('day'), read('month'), read('year'));
      const stay = questionnaireStay(read('count'), read('unit'));
      return date?.split('.').length === 3 && stay ? date + ', ' + stay : null;
    })?.join('; ') ?? null;
  }
  if (items.every((item) => itemPart(item.match.binding))) {
    const year = datePart('year');
    const month = datePart('month');
    const day = datePart('day');
    const required = items[0].rule?.date || fullCeacDate;
    if (required.includes('day') && !day || required.includes('month') && !month) return null;
    return questionnaireDate(day, month, year);
  }
  if (byMode('stay-count') || byMode('stay-unit')) {
    return questionnaireStay(byMode('stay-count')?.value, byMode('stay-unit')?.value);
  }
  if (byMode('visa-type') || byMode('visa-class')) {
    const type = byMode('visa-type')?.value;
    return type === 'B1-B2' ? 'B1/B2' : type === 'F1-F1' ? 'F1' : null;
  }
  if (byMode('occupation-explanation')) return byMode('occupation-explanation').value;
  if (byMode('other-name')) {
    return orderedAnswers(items, 'aliasIndex', (group) => {
      const name = [part(0, group)?.value, part(1, group)?.value];
      return name.every(Boolean) ? name.join(' ') : null;
    })?.join(', ') ?? null;
  }
  const list = items.filter(({ match }) => match.binding.mode?.startsWith('list-'));
  if (list.length) {
    return orderedAnswers(list, 'part', (group) => {
      const item = group.find(({ match }) => match.binding.mode !== 'list-social-platform');
      return item && displayValue(item);
    })?.join('; ') ?? null;
  }
  if (byMode('year-with-explanation') || byMode('loss-explanation')) {
    return [byMode('year-with-explanation')?.value, byMode('loss-explanation')?.value].filter(Boolean).join(', ');
  }
  if (['companion-name', 'travel-companion-name', 'driver-license', 'issuance-place'].includes(mode)) {
    const pair = [part(0), part(1)].map((item) => item && displayValue(item));
    if (mode === 'driver-license' && !pair[0]) return pair[1] ?? null;
    if (mode === 'issuance-place') return pair.filter(Boolean).join(', ');
    return pair.every(Boolean) ? pair.join(mode.endsWith('companion-name') ? ' ' : ', ') : null;
  }
  if (byMode('passport-number')) return byMode('passport-number').value;
  if (items.length === 1) return displayValue(items[0]);
  return null;
}

function questionLabel(entry) {
  const known = entry.id && questionnaireMetadata.find(({ id }) => id === entry.id);
  const number = entry.number || known?.number;
  const question = entry.question || known?.question;
  return question ? oneLine([number ? number + '.' : '', question].filter(Boolean).join(' ')) : '';
}

export function exportQuestionnaireText(entries, activeRows) {
  const original = new Map(entries.filter((entry) => !entry.question?.startsWith('[DS-160] ') && questionLabel(entry))
    .map((entry) => [entry, entry.answer]));
  const added = new Map();
  const groups = new Map();
  const exact = new Map();
  const addExact = (item) => {
    const { field, match, value, key } = item;
    if (!value && !item.manual) return;
    const control = match.binding.historySource || questionnaireControl(field);
    const fieldKey = pageKey(field) + '|' + control + (key.endsWith('|ssn') ? '|ssn' : '');
    exact.set(fieldKey, value);
  };
  const target = (link) => {
    if (link.sourceEntry) return link.sourceEntry;
    const key = link.id || questionLabel(link);
    if (!added.has(key)) added.set(key, link);
    return added.get(key);
  };
  const setAnswer = (link, answer) => {
    const entry = target(link);
    original.set(entry, answer);
  };

  for (const items of activeRows.values()) {
    for (const item of items.values()) {
      if (!item.value && !item.manual) continue;
      const { binding, entries: links } = item.match;
      if (binding.mode === 'travel-plans') {
        setAnswer(links[0].sourceEntries?.[0] ? { sourceEntry: links[0].sourceEntries[0] } : links[0], yesNo(item.value));
      } else if (binding.mode === 'street-address' && links.length === 2) {
        const [street, number] = links;
        const house = item.value.match(/^(\d[\dA-Z/-]*)\s+(.+)$/i);
        setAnswer(street, house ? house[2] : item.value);
        if (house || number.sourceEntry) setAnswer(number, house?.[1] || '');
      } else if (binding.mode === 'same-answer' && links.length > 1) {
        const existing = links.filter(({ sourceEntry }) => sourceEntry);
        for (const link of existing.length ? existing : links.slice(0, 1)) setAnswer(link, item.value);
      } else if (links.length === 1) {
        const entry = target(links[0]);
        if (!groups.has(entry)) groups.set(entry, []);
        groups.get(entry).push(item);
      } else {
        addExact(item);
      }
    }
  }
  for (const [entry, items] of groups) {
    const answer = answerForQuestion(items);
    if (answer !== null) original.set(entry, answer);
    else if (items[0].match.binding.mode !== 'travel-companion-name' && items.some((item) => item.manual)) original.set(entry, '');
    // Эти ответы описывают несколько значений или имеют значения без прямого вопроса.
    if (answer === null || items.some(({ match, value, manual }) =>
      /[\t\r\n]/.test(value) || ['occupation-explanation', 'list-social-platform'].includes(match.binding.mode)
      || (manual && match.binding.mode === 'travel-companion-name'))) {
      for (const item of items) addExact(item);
    }
  }
  const lines = [...original].flatMap(([entry, answer]) => {
    const label = questionLabel(entry);
    return label ? [label + '\t' + oneLine(answer)] : [];
  });
  if (exact.size) {
    lines.push('', 'Дополнительные значения DS-160');
    for (const [key, value] of exact) lines.push('[DS-160] ' + key + '\t' + JSON.stringify(value));
  }
  return lines.join('\r\n') + '\r\n';
}
