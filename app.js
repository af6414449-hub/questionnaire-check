import { extractI20Text } from './i20-text.js';
import { i20Tables } from './i20-table.js';
import { ceacVisibilityRule, ceacSectionChoices, visibilityControllers } from './ceac-visibility.js';

const sourceInput = document.getElementById('source');
const fileInput = document.getElementById('file');
const fileName = document.getElementById('file-name');
const status = document.getElementById('status');
const sections = document.getElementById('sections');
const i20File = document.getElementById('i20-file');
const i20Status = document.getElementById('i20-status');
const i20Remove = document.getElementById('remove-i20');
const i20Choice = document.getElementById('i20-choice');
const i20Page = document.getElementById('i20-page');
const baseFields = ceacCatalogFields([]);
let activeSource;
let adjustments = {};
let updateTimer;
let loadVersion = 0;
let i20Record;
let i20Request;
let i20Message = '';
let fieldComments = {};

function setStatus(message, isError = false) {
  status.textContent = message;
  status.toggleAttribute('data-error', isError);
}

function scheduleRender() {
  clearTimeout(updateTimer);
  updateTimer = setTimeout(showQuestionnaire, 200);
}

function editor({ key, label, value, options, multiline, maxLength, preserveValue, mask, change }) {
  const input = document.createElement(options?.length ? 'select' : multiline ? 'textarea' : 'input');
  input.dataset.editKey = key;
  input.setAttribute('aria-label', label);
  input.title = label;
  if (options?.length) {
    const choices = options.map((option) => {
      if (typeof option === 'string') return new Option(option, option);
      const text = option.text ?? option.label ?? option.value ?? '';
      return new Option(text, option.value ?? text);
    });
    if (!choices.some((option) => !option.value)) input.add(new Option('—', ''));
    for (const option of choices) input.add(option);
    const current = choices.find((option) => option.value === value || option.text === value);
    if (!current && value && preserveValue) input.add(new Option(value, value));
    input.value = current?.value ?? (preserveValue ? value : '') ?? '';
  } else {
    if (input.tagName === 'INPUT') input.type = 'text';
    else input.rows = 2;
    input.placeholder = '—';
    if (maxLength > 0) input.maxLength = maxLength;
    input.value = mask && /\d/.test(value) ? mask(value) : value || '';
    if (mask) input.inputMode = 'numeric';
  }
  input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'input', () => {
    if (mask) input.value = mask(input.value);
    change(input.value);
  });
  return input;
}

const sourceKey = ({ id, number, question }) => id ? '@' + id : number || questionnaireLabelKey(question);

function changeSource(entry, value) {
  const pasted = entry.sourceEntries?.length ? entry.sourceEntries : [entry.sourceEntry].filter(Boolean);
  if (pasted.length) {
    for (const answer of pasted) answer.answer = value;
  } else {
    entry.sourceEntry = { id: entry.id, number: entry.number || '', question: entry.question,
      options: entry.options || [], answer: value };
    questionnaireEntries.push(entry.sourceEntry);
  }
  const key = sourceKey(entry);
  for (const [fieldKey, edit] of Object.entries(adjustments)) {
    if (edit.sources?.includes(key)) delete adjustments[fieldKey];
  }
  scheduleRender();
}

function changeCeac(item, next) {
  const { match, derived, answers, key } = item;
  if (next === derived) delete adjustments[key];
  else adjustments[key] = { revision: '', answers, option: next, sources: match.entries.map(sourceKey) };
}

function ceacEditor(item, part, title) {
  const { field, value, key, mask } = item;
  return editor({
    key: key + '|ceac', label: title + (part ? ' · ' + part : ''), value, options: field.options,
    multiline: field.type === 'textarea', maxLength: field.maxLength, mask,
    change: (next) => {
      changeCeac(item, next);
      scheduleRender();
    },
  });
}

const i20Title = 'Форма I-20 — документ SEVIS о визовой поддержке (Certificate of Eligibility for Nonimmigrant (F/M) Student Status). Здесь указано, что в ней написано.';

function i20GroupValue(items) {
  const dated = items.find((item) => item.i20?.dateValue);
  if (dated) {
    const [year, month, day] = dated.i20.dateValue.split('-');
    return day + '.' + month + '.' + year;
  }
  const values = items.map((item) => item.i20?.label).filter(Boolean);
  return [...new Set(values)].join(' · ');
}

function i20CaptionText(items) {
  const value = i20GroupValue(items);
  const sentence = items.some((item) => item.i20?.type === 'checkbox');
  return sentence ? value : 'Форма I-20: ' + value;
}

function socialLinksForRow(match, value) {
  const raw = (match?.entries || []).map((entry) => entry.raw ?? entry.answer).join(' ');
  const links = ceacSocialLinks(raw);
  if (!links.length) return [];
  const accounts = ceacSocialAccounts(raw).filter(Boolean);
  const part = Number(match?.binding?.part || 0);
  const picked = [];
  const wanted = String(value || '').trim().toLowerCase();
  const account = accounts.find((item) => String(item.handle || '').toLowerCase() === wanted);
  if (account) {
    const found = links.find((link) => link.url === account.url);
    if (found) picked.push(found);
  }
  if (!picked.length && part === 0) picked.push(links[Math.min(part, links.length - 1)]);
  // Ссылки, из которых не получилось имя аккаунта, показываем один раз — на первой строке.
  if (part === 0) {
    for (const link of links) {
      if (picked.includes(link) || accounts.some((item) => item.url === link.url)) continue;
      picked.push(link);
    }
  }
  return picked;
}

function rowComments(items, match) {
  const mode = match?.binding?.mode;
  const value = items[0]?.value ?? '';
  const comments = [];
  if (mode === 'phone' || mode === 'list-phone') {
    const note = ceacPhoneComment(value);
    if (note) comments.push(note);
  }
  if (mode === 'passport-number') {
    const note = ceacCyrillicComment(value, 'Номер паспорта');
    if (note) comments.push(note);
  }
  if (mode === 'list-social-handle') {
    for (const link of socialLinksForRow(match, value)) comments.push(...ceacSocialLinkComments(link));
  }
  return comments;
}

function crossFieldComments(contexts) {
  const comments = {};
  const add = (control, text) => {
    if (!text) return;
    (comments[control] ??= []).push(text);
  };
  const value = (rank, control) => String(contexts.get(rank)?.get(control) || '').trim();
  const nationalId = value(2, 'tbxAPP_NATIONAL_ID');
  const passport = value(7, 'tbxPPT_NUM');
  if (!nationalId) add('tbxAPP_NATIONAL_ID', 'National Identification Number не заполнен.');
  else if (passport && ceacAlnumText(nationalId) === ceacAlnumText(passport)) {
    add('tbxAPP_NATIONAL_ID', 'Совпадает с номером паспорта.');
    add('tbxPPT_NUM', 'Совпадает с National Identification Number.');
  }
  add('tbxSpouseSurname', ceacSpouseSurnameComment(value(10, 'tbxSpouseSurname'), value(1, 'tbxAPP_SURNAME')));
  return comments;
}

function fieldRow(items, rank, titleText, isDate = false) {
  const { field, match, key } = items[0];
  const row = document.createElement('tr');
  const inactive = items.every((item) => item.inactive);
  if (inactive) {
    row.className = 'is-inactive';
    row.title = 'Скрыто в DS-160 при выбранных ответах';
  }
  const control = questionnaireControl(field);
  row.dataset.fieldId = field.id;
  row.dataset.control = control;
  const slot = control.match(/\/ctl(\d+)\//);
  const title = document.createElement('strong');
  title.textContent = (titleText || ceacPresentationTitle(field, rank) || field.title).replace(/ \(\d+\)$/, '')
    + (slot ? ' (' + (Number(slot[1]) + 1) + ')' : '');
  const label = row.insertCell();
  label.append(title);
  const questions = [...new Set(match.entries.map(({ question }) => question).filter(Boolean))];
  if (questions.length) {
    const question = document.createElement('small');
    question.className = 'question';
    question.textContent = questions.join(' / ');
    label.append(question);
  }
  const sourceCell = document.createElement('div');
  sourceCell.className = 'edit';
  for (const [index, entry] of match.entries.entries()) {
    const raw = entry.raw ?? entry.answer;
    const input = editor({
      key: key + '|source|' + index, label: entry.question, options: entry.options, mask: items[0].mask,
      value: emptyQuestionnaireAnswer(raw) ? '' : raw, preserveValue: true,
      multiline: /[\r\n]/.test(raw) || !isDate && (field.type === 'textarea' || match.binding.mode?.startsWith('list-')),
      change: (next) => changeSource(entry, next),
    });
    sourceCell.append(input);
  }
  row.insertCell().append(sourceCell);
  const outputCell = row.insertCell();
  const output = document.createElement('div');
  output.className = isDate ? 'edit date-edit' : 'edit';
  const parts = { day: 'День', month: 'Месяц', year: 'Год' };
  for (const item of items) {
    const part = isDate ? parts[item.match.binding.datePart || item.match.binding.mode.slice(5)] : '';
    const input = ceacEditor(item, part, title.textContent);
    input.disabled = Boolean(item.inactive);
    if (part && input.tagName === 'INPUT') input.placeholder = part;
    output.append(input);
  }
  outputCell.append(output);
  const hinted = items.filter((item) => !item.inactive && item.i20);
  if (hinted.length) {
    const note = document.createElement('span');
    note.className = 'i20-value';
    const explanation = hinted.find((item) => item.i20.note)?.i20.note;
    note.textContent = [i20CaptionText(hinted), explanation].filter(Boolean).join(' · ');
    note.title = i20Title;
    outputCell.append(note);
  }
  const alternatives = items.filter((item) => !item.inactive && item.i20 && item.value !== item.i20.value);
  if (alternatives.length) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'i20-choice';
    button.textContent = i20CaptionText(items);
    const explanation = alternatives.find(({ i20 }) => i20.note)?.i20.note;
    button.title = [explanation, 'Нажмите, чтобы взять это значение из формы I-20 вместо текущего.'].filter(Boolean).join(' · ');
    button.addEventListener('click', () => {
      for (const item of alternatives) changeCeac(item, item.i20.value);
      scheduleRender();
    });
    outputCell.append(button);
  }
  for (const item of items) {
    if (item.inactive || !item.translation || item.value || item.manual) continue;
    const translation = document.createElement('div');
    translation.className = 'translation-status';
    showMapTranslation(translation, item.translation, adjustments, scheduleRender);
    outputCell.append(translation);
  }
  const commentCell = row.insertCell();
  commentCell.className = 'comment';
  for (const note of [...(fieldComments[control] || []), ...rowComments(items, match)]) {
    const line = document.createElement('div');
    line.textContent = note;
    commentCell.append(line);
  }
  return row;
}

function dateRow(parts, rank) {
  const ordered = ['day', 'month', 'year'].map((part) => parts.get(part)).filter(Boolean);
  const { match } = ordered[0];
  const layoutTitle = ordered.map(({ field }) => ceacPresentationTitle(field, rank)).find(Boolean);
  const day = parts.get('day')?.field;
  const capturedTitle = day?.title;
  const ruleLabel = ordered.map(({ rule }) => rule?.label).find(Boolean);
  const title = layoutTitle?.replace(/:\s*(?:Day|Month|Year)$/i, '')
    || (capturedTitle && capturedTitle !== questionnaireControl(day).split('/').at(-1) ? capturedTitle : '')
    || ruleLabel?.replace(/\s*\((?:день|месяц|год)\)$/iu, '')
    || 'Дата';
  const row = fieldRow(ordered, rank, title, true);
  row.dataset.dateKey = match.binding.dateKey;
  row.dataset.dateControls = JSON.stringify(ordered.map(({ field }) => questionnaireControl(field)));
  return row;
}

function formatSsn(value) {
  const digits = value.replace(/\D/g, '').slice(0, 9);
  return [digits.slice(0, 3), digits.slice(3, 5), digits.slice(5)].filter(Boolean).join('-');
}

function ssnItem(items, state) {
  const first = items[0];
  const key = first.key + '|ssn';
  const derived = formatSsn(items.map((item) => item.derived).join(''));
  return { ...first, key, field: { ...first.field, maxLength: 11 },
    derived, value: state[key]?.option ?? derived, mask: formatSsn };
}

function updateI20Status(match = {}) {
  i20Status.textContent = i20Message || (i20Record
    ? i20Record.name + (match.page ? '' : match.candidates?.length ? ' · Выберите страницу заявителя' : questionnaireEntries.length ? ' · Заявитель не найден' : '')
    : '');
  i20Remove.hidden = !i20Record;
  i20Choice.hidden = !i20Record || (match.candidates?.length ?? 0) <= 1;
  if (i20Choice.hidden) return;
  i20Page.replaceChildren(new Option('—', ''), ...match.candidates.map(({ number }) => new Option(String(number), String(number))));
  i20Page.value = match.page ? String(match.page.number) : '';
  i20Page.onchange = () => {
    const number = Number(i20Page.value);
    i20Record.selection = match.candidates.some((page) => page.number === number) ? { key: match.key, number } : null;
    showQuestionnaire();
  };
}

function sectionTable(rank, label, rows, open) {
  const section = document.createElement('details');
  section.dataset.rank = rank;
  section.open = open;
  const heading = document.createElement('summary');
  heading.textContent = label;
  const wrap = document.createElement('div');
  wrap.className = 'table-scroll';
  const table = document.createElement('table');
  const header = table.createTHead().insertRow();
  for (const label of ['Поле DS-160', 'Ответ из опросника', 'Значение для DS-160', 'Комментарий']) {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = label;
    header.append(th);
  }
  table.createTBody().append(...rows);
  wrap.append(table);
  section.append(heading, wrap);
  return section;
}

function showQuestionnaire() {
  const source = sourceInput.value.replace(/^\uFEFF/, '');
  const open = new Set([...sections.querySelectorAll('details[open]')].map((section) => Number(section.dataset.rank)));
  const firstRender = !sections.childElementCount;
  const active = document.activeElement;
  const editKey = active?.dataset.editKey;
  const selection = editKey && active.selectionStart != null ? [active.selectionStart, active.selectionEnd] : null;
  const scroll = editKey ? [active.scrollLeft, active.scrollTop] : null;
  sections.replaceChildren();
  if (source !== activeSource) {
    activeSource = source;
    questionnaireEntries = parseQuestionnaireSource(source, true);
    adjustments = {};
    for (const job of mapTranslationJobs.values()) clearTimeout(job.timer);
    mapTranslationJobs.clear();
  }
  if (!source.trim()) {
    updateI20Status();
    setStatus('Опросник ещё не загружен.');
    return;
  }
  if (!questionnaireEntries.length) {
    updateI20Status();
    setStatus('Не удалось разобрать опросник. Загрузите TXT или JSON из экспорта опросника.', true);
    return;
  }
  const state = adjustments;
  const history = previousHistoryOrder(state, undefined, { includeUnconfirmed: true });
  const fields = fieldsWithQuestionnaireHistory(fieldsWithQuestionnaireAliases(baseFields, state), history);
  const groups = new Map();
  for (const field of fields) {
    const section = ceacSection(pageKey(field));
    if (!section || section[0] > 16 || !ceacPresentationField(field, section[0])) continue;
    const [rank, label] = section;
    if (!groups.has(rank)) groups.set(rank, { label, fields: new Map() });
    groups.get(rank).fields.set(questionnaireControl(field), field);
  }
  const i20Match = i20ApplicantMatch(i20Record, state, questionnaireEntries);
  updateI20Status(i20Match);
  const trip = ceacRuleContext(3, groups.get(3)?.fields || new Map(), state, questionnaireEntries);
  const personal = groups.get(1)?.fields;
  const choices = ceacSectionChoices(ceacRuleContext(1, personal || new Map(), state, questionnaireEntries), personal, trip, state);
  const i20Hints = i20HintValues(i20Match, state, questionnaireEntries, {
    visa: choices.visa, travelPlans: trip.get('rblSpecificTravel'),
    stayCount: trip.get('tbxTRAVEL_LOS'), stayUnit: trip.get('ddlTRAVEL_LOS_CD'),
  });
  const commentContexts = new Map();
  for (const rank of [1, 2, 7, 10]) {
    const group = groups.get(rank);
    if (!group) continue;
    commentContexts.set(rank, { ...ceacRuleContext(rank, group.fields, state, questionnaireEntries, history), ...choices });
  }
  fieldComments = crossFieldComments(commentContexts);
  let totalRows = 0;
  let visibleRows = 0;
  let filledRows = 0;
  for (const [rank, { label, fields }] of [...groups].sort(([a], [b]) => a - b)) {
    const context = { ...ceacRuleContext(rank, fields, state, questionnaireEntries, history), ...choices };
    const ordered = [...fields].sort(([, left], [, right]) => {
      const order = (field) => ceacFieldLayout(field, rank)?.order ?? Number.MAX_SAFE_INTEGER;
      return order(left) - order(right) || (left.order ?? 0) - (right.order ?? 0);
    });
    const rowData = [];
    const dateGroups = new Map();
    const ssn = [];
    for (const [control, field] of ordered) {
      if (field.type === 'checkbox') continue;
      const i20 = i20HintForField(i20Hints, rank, field);
      const sourceMatch = questionnaireMatch(field, history, questionnaireEntries);
      const match = sourceMatch && !sourceMatch.binding.manual ? sourceMatch : { binding: { manual: true }, entries: [] };
      const rule = ceacRule(rank, control);
      const visibility = ceacVisibilityRule(rank, control, rule);
      if (match.binding.manual && !i20 && !visibility && !visibilityControllers.has(control)) continue;
      const applies = visibility?.(context, control);
      const inactive = applies === false;
      const answers = questionnaireRowAnswers(match, null, state);
      const candidate = resolveQuestionnaireCandidate(field, match, answers, state, questionnaireEntries);
      const computed = questionnaireTextValue(field, match.binding, candidate, state);
      const option = field.options[questionnaireValueOption(field, candidate, match.binding)];
      const questionnaireValue = field.options.length ? option?.value ?? '' : computed.value || '';
      const derived = i20 && (i20.preferred || !questionnaireValue) ? i20.value : questionnaireValue;
      const key = adjustmentKey(field, match.binding.historySource);
      const manual = Boolean(state[key]);
      const value = state[key]?.option ?? derived;
      const slot = control.match(/\/ctl(\d+)\//)?.[1];
      if (Number(slot) > 0 && applies !== true && !candidate && !value && !manual) continue;
      const date = rule?.date && control.match(/^((?:.*\/)?)(?:ddl|tbx|txt|tb)(.+?)(?:_DTE)?(Day|Month|Year)$/);
      if (date && !match.binding.dateKey) {
        Object.assign(match.binding, { dateKey: date[1] + date[2] + ':date', datePart: date[3].toLowerCase() });
      }
      const item = { field, match, rule, value, derived, answers, key, manual, inactive,
        i20, fromI20: i20 && value === i20.value, translation: computed.pendingTranslation };
      if (match.binding.mode === 'ssn') {
        if (!ssn.length) rowData.push({ ssn });
        ssn.push(item);
        continue;
      }
      const { dateKey, datePart, mode } = match.binding;
      if (!dateKey) {
        rowData.push(item);
        continue;
      }
      if (!dateGroups.has(dateKey)) {
        const parts = new Map();
        dateGroups.set(dateKey, parts);
        rowData.push({ parts });
      }
      dateGroups.get(dateKey).set(datePart || mode.slice(5), item);
    }
    let countrySource;
    const rows = rowData.map((data) => {
      const item = data.ssn ? ssnItem(data.ssn.sort((a, b) => a.match.binding.part - b.match.binding.part), state) : data;
      const active = (item.parts ? [...item.parts.values()] : [item]).filter((part) => !part.inactive);
      if (active.length) visibleRows++;
      if (active.some((part) => part.value)) filledRows++;
      const row = item.parts ? dateRow(item.parts, rank) : fieldRow([item], rank);
      if (item.match?.binding.mode === 'list-country') {
        if (countrySource?.inactive === item.inactive) {
          countrySource.cell.rowSpan++;
          row.deleteCell(1);
        } else countrySource = { inactive: item.inactive, cell: row.cells[1] };
      } else countrySource = null;
      return row;
    });
    if (!rows.length) continue;
    const section = sectionTable(rank, label, rows, open.has(rank) || (firstRender && totalRows === 0));
    sections.append(section);
    totalRows += rows.length;
  }
  if (visibleRows < totalRows) {
    const legend = document.createElement('p');
    legend.className = 'visibility-legend';
    legend.textContent = 'Серым отмечены поля, скрытые в DS-160 при выбранных ответах.';
    sections.prepend(legend);
  }
  setStatus(totalRows ? 'Значения найдены для ' + filledRows + ' из ' + visibleRows + ' доступных полей.'
    : 'В этом опроснике не нашлось полей из карты DS-160.', !totalRows);
  if (editKey) {
    const editor = sections.querySelector(`[data-edit-key="${CSS.escape(editKey)}"]`);
    if (editor) {
      editor.focus({ preventScroll: true });
      if (selection) editor.setSelectionRange?.(...selection);
      [editor.scrollLeft, editor.scrollTop] = scroll;
    }
  }
}

async function readQuestionnaireFile(file) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (bytes[0] === 255 && bytes[1] === 254) return new TextDecoder('utf-16le').decode(bytes);
  if (bytes[0] === 254 && bytes[1] === 255) return new TextDecoder('utf-16be').decode(bytes);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder('windows-1251').decode(bytes);
  }
}

async function loadQuestionnaire(file) {
  clearTimeout(updateTimer);
  const version = ++loadVersion;
  try {
    const text = await readQuestionnaireFile(file);
    if (version !== loadVersion) return;
    fileName.textContent = file.name;
    sourceInput.value = text;
    activeSource = undefined;
    showQuestionnaire();
  } catch {
    if (version === loadVersion) setStatus('Не удалось прочитать файл.', true);
  }
}

document.getElementById('choose-file').addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  fileInput.value = '';
  if (file) routeFile(file);
});
sourceInput.addEventListener('input', () => {
  loadVersion++;
  fileName.textContent = '';
  clearTimeout(updateTimer);
  updateTimer = setTimeout(showQuestionnaire, 150);
});

async function loadI20(file) {
  i20Request?.abort();
  const controller = new AbortController();
  i20Request = controller;
  const { signal } = controller;
  i20Status.textContent = i20Message = 'Читаем ' + file.name + '…';
  try {
    if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') throw Error('Выберите PDF.');
    if (file.size > 25 * 1024 * 1024) throw Error('PDF превышает 25 МБ.');
    const pages = await extractI20Text(new Uint8Array(await file.arrayBuffer()), { signal });
    signal.throwIfAborted();
    if (!pages.some(({ text }) => text.trim())) throw Error('В PDF нет текстового слоя.');
    const tables = i20Tables(pages);
    if (!tables.length) throw Error('В PDF не найдены страницы формы I-20 с SEVIS ID.');
    i20Record = { name: file.name, tables };
    i20Message = '';
  } catch (error) {
    if (signal.aborted) return;
    i20Message = error instanceof RangeError ? 'В PDF больше 30 страниц.'
      : error.message?.match(/^[А-ЯЁ]/u) ? error.message : 'Не удалось прочитать PDF I-20.';
  }
  if (i20Request === controller) i20Request = undefined;
  showQuestionnaire();
}

document.getElementById('choose-i20').addEventListener('click', () => i20File.click());
i20File.addEventListener('change', () => {
  const file = i20File.files[0];
  i20File.value = '';
  if (file) loadI20(file);
});
i20Remove.addEventListener('click', () => {
  i20Request?.abort();
  i20Request = undefined;
  i20Record = undefined;
  i20Message = '';
  showQuestionnaire();
});

const isPdfFile = (file) => /\.pdf$/i.test(file.name) || file.type === 'application/pdf';
const isTextFile = (file) => /\.(txt|json)$/i.test(file.name)
  || file.type === 'text/plain' || file.type === 'application/json';

function routeFile(file) {
  if (isPdfFile(file)) return loadI20(file);
  if (isTextFile(file)) {
    if (!i20Record && !i20Request) i20Message = '';
    return loadQuestionnaire(file);
  }
  setStatus('Поддерживаются файлы TXT, JSON и PDF.', true);
}

function hasFiles(event) {
  return Array.from(event.dataTransfer?.types || []).includes('Files');
}

function allowDrop(button) {
  button.addEventListener('dragenter', (event) => {
    event.preventDefault();
    if (hasFiles(event)) button.classList.add('is-drop');
  });
  button.addEventListener('dragover', (event) => {
    event.preventDefault();
    if (!hasFiles(event)) return;
    event.dataTransfer.dropEffect = 'copy';
    button.classList.add('is-drop');
  });
  button.addEventListener('dragleave', (event) => {
    if (event.relatedTarget && button.contains(event.relatedTarget)) return;
    button.classList.remove('is-drop');
  });
  button.addEventListener('drop', (event) => {
    event.preventDefault();
    button.classList.remove('is-drop');
    const file = event.dataTransfer?.files?.[0];
    if (file) routeFile(file);
  });
}

allowDrop(document.getElementById('choose-file'));
allowDrop(document.getElementById('choose-i20'));

for (const type of ['dragover', 'drop']) {
  document.addEventListener(type, (event) => {
    if (hasFiles(event)) event.preventDefault();
  });
}
