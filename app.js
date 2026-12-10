import { extractI20Text } from './i20-text.js';
import { i20Tables } from './i20-table.js';
import { ceacVisibilityRule, ceacSectionChoices, visibilityControllers } from './ceac-visibility.js';
import { reviewQuestionnaire } from './questionnaire-review.js';
import { yesNoComments } from './questionnaire-yesno.js';
import { exportQuestionnaireText, questionnaireFilename } from './questionnaire-export.js';
import { renderActivityTimeline } from './activity-timeline.js';
import { addressControls, addressGeocodingHints } from './address-geocoding.js';
import { inferredPassportCountry, normalizeRussianCity, normalizeRussianRegion, russianRegionForCity } from './russian-regions.js';

const sourceInput = document.getElementById('source');
const status = document.getElementById('status');
const sections = document.getElementById('sections');
const tabs = document.getElementById('questionnaire-tabs');
const activityTimeline = document.createElement('div');
activityTimeline.id = 'activity-timeline';
const securitySectionRank = 17;
const questionnaireTabs = [
  ['comments', 'Комментарии', []], ['pi1', 'PI1', [1]], ['pi2', 'PI2', [2]], ['travel', 'Travel', [3, 4]],
  ['us-travel', 'US Travel', [5]], ['address', 'Address', [6]],
  ['passport', 'Passport', [7]], ['us-contact', 'US Contact', [8]], ['relatives', 'Relatives', [9]],
  ['spouse', 'Spouse', [10, 11]], ['work', 'Work', [12]], ['previous', 'Previous', [13]],
  ['additional', 'Additional', [14]], ['security', 'Security', [securitySectionRank]],
  ['friends', 'Friends', [15]], ['sevis', 'SEVIS', [16]],
];
const downloadButton = document.getElementById('download-questionnaire');
const copyButton = document.getElementById('copy-questionnaire');
const i20File = document.getElementById('i20-file');
const i20Status = document.getElementById('i20-status');
const i20Button = document.getElementById('i20-action');
const i20Choice = document.getElementById('i20-choice');
const i20Page = document.getElementById('i20-page');
const draftStatus = document.getElementById('draft-status');
const baseFields = ceacCatalogFields([]);
const draftKey = 'ds160-questionnaire-draft-v1';
let activeSource;
let adjustments = {};
let updateTimer;
let selectedTab = 'comments';
let i20Record;
let i20Request;
let i20Message = '';
const fieldUndo = [];
let typingField;

function saveDraft() {
  try {
    if (!activeSource && !i20Record) {
      sessionStorage.removeItem(draftKey);
    } else {
      const edits = Object.fromEntries(Object.entries(adjustments).filter(([key]) => key.startsWith('ds160-adjustment:')));
      sessionStorage.setItem(draftKey, JSON.stringify({
        source: activeSource, entries: questionnaireEntries, edits, i20: i20Record,
      }));
    }
    draftStatus.textContent = '';
  } catch {
    try { sessionStorage.removeItem(draftKey); } catch {}
    draftStatus.textContent = 'Браузер не смог сохранить черновик для восстановления после перезагрузки.';
  }
}

function restoreDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(draftKey));
    if (!draft || typeof draft.source !== 'string' || !Array.isArray(draft.entries)) return;
    sourceInput.value = activeSource = draft.source;
    questionnaireEntries = draft.entries;
    adjustments = draft.edits || {};
    i20Record = draft.i20;
  } catch {}
}

function resetI20() {
  i20Request?.abort();
  i20Request = undefined;
  i20Record = undefined;
  i20Message = '';
}

function syncSource() {
  const source = sourceInput.value.replace(/^\uFEFF/, '');
  if (source === activeSource) return;
  resetI20();
  updateI20Status();
  sections.replaceChildren();
  renderActivityTimeline(activityTimeline);
  tabs.replaceChildren();
  tabs.hidden = true;
  downloadButton.hidden = true;
  copyButton.hidden = true;
  selectedTab = 'comments';
  setStatus('');
  activeSource = source;
  questionnaireEntries = parseQuestionnaireSource(source, true);
  adjustments = {};
  fieldUndo.length = 0;
  typingField = undefined;
  for (const job of mapTranslationJobs.values()) clearTimeout(job.timer);
  mapTranslationJobs.clear();
  saveDraft();
}

function setStatus(message, isError = false) {
  status.textContent = message;
  status.toggleAttribute('data-error', isError);
}

function scheduleRender() {
  clearTimeout(updateTimer);
  updateTimer = setTimeout(showQuestionnaire, 200);
}

function rememberFieldEdit(key, isTyping) {
  if (!isTyping || typingField !== key) {
    const edits = Object.entries(adjustments).filter(([name]) => name.startsWith('ds160-adjustment:'));
    fieldUndo.push({ entries: questionnaireEntries.map((entry) => ({ ...entry })), edits });
    if (fieldUndo.length > 100) fieldUndo.shift();
  }
  typingField = isTyping ? key : undefined;
}

for (const type of ['focusin', 'pointerdown']) {
  document.addEventListener(type, (event) => {
    if (event.target.dataset?.editKey !== typingField) typingField = undefined;
  });
}

document.addEventListener('keydown', (event) => {
  if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey
    || (event.code !== 'KeyZ' && event.key.toLowerCase() !== 'z') || event.isComposing
    || sourceInput.value.replace(/^\uFEFF/, '') !== activeSource) return;
  const previous = fieldUndo.pop();
  if (!previous) {
    if (sections.childElementCount) event.preventDefault();
    return;
  }
  event.preventDefault();
  clearTimeout(updateTimer);
  typingField = undefined;
  questionnaireEntries = previous.entries;
  for (const key of Object.keys(adjustments)) {
    if (key.startsWith('ds160-adjustment:')) delete adjustments[key];
  }
  for (const [key, edit] of previous.edits) adjustments[key] = edit;
  saveDraft();
  showQuestionnaire();
});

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
  const isTyping = input.tagName !== 'SELECT';
  let lastValue = input.value;
  input.addEventListener(isTyping ? 'input' : 'change', () => {
    if (mask) input.value = mask(input.value);
    if (input.value === lastValue) return;
    rememberFieldEdit(key, isTyping);
    lastValue = input.value;
    change(input.value);
    saveDraft();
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

function applyCommentValues(updates) {
  const changes = updates.filter(([item, value]) => item.value !== value);
  if (!changes.length) return;
  rememberFieldEdit(changes[0][0].key + '|comment', false);
  for (const [item, value] of changes) changeCeac(item, value);
  saveDraft();
  clearTimeout(updateTimer);
  showQuestionnaire();
}

function commentAction(label, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'comment-action';
  button.textContent = '←';
  button.title = label;
  button.setAttribute('aria-label', label);
  button.addEventListener('click', action);
  return button;
}

function ceacEditor(item, part, title) {
  const { field, value, key, mask } = item;
  const input = editor({
    key: key + '|ceac', label: title + (part ? ' · ' + part : ''), value, options: field.options,
    multiline: field.type === 'textarea', maxLength: field.maxLength, mask,
    change: (next) => {
      changeCeac(item, next);
      scheduleRender();
    },
  });
  input.title = questionnaireValueHint(item, part);
  return input;
}

function questionnaireValueHint({ field, match, rule, i20 }, part) {
  const control = questionnaireControl(field);
  const mode = match.binding.mode;
  const city = /city$/i.test(control) && !field.options.length;
  const hint = city
    ? 'Название населённого пункта приводится к английскому написанию. Страна и отдельные обозначения вроде «город», «село» и «посёлок» убираются.'
    : questionnaireModeHints[mode]
      || (part ? 'Эта часть берётся из даты в опроснике. Проверьте неполную или неоднозначную дату.'
        : match.binding.manual ? 'Это значение можно указать вручную по данным заявителя.'
        : field.options.length ? 'Ответ сопоставляется с доступными вариантами DS-160. Неоднозначные ответы нужно сверить.'
        : 'Значение берётся из опросника. Для полей на английском применяется перевод или транслитерация по типу поля.');
  const format = [];
  if (field.type === 'radio' && Object.hasOwn(blankQuestionnaireChoices, control) && mode !== 'mailing-address') {
    format.push('При пустом ответе используется ' + (blankQuestionnaireChoices[control] === 'Y' ? 'Yes.' : 'No.'));
  }
  if (i20?.value) {
    format.push(i20.useAsDefault || i20.preferred
      ? 'Форма I-20 может использоваться как источник значения.'
      : 'Значение из формы I-20 доступно для сверки в правом столбце.');
  }
  if (field.maxLength > 0) format.push('Ограничение поля DS-160 — ' + field.maxLength + ' симв.');
  if (rule?.required && !rule.exception) format.push('Поле обязательно, когда открыта соответствующая ветка.');
  return [hint, ...format].join('\n');
}

const i20Title = 'Форма I-20 — документ SEVIS о визовой поддержке (Certificate of Eligibility for Nonimmigrant (F/M) Student Status). Здесь указано, что в ней написано.';
function sameI20Value(left, right) {
  return String(left ?? '').replace(/\s+/gu, ' ').trim().toLocaleLowerCase('en-US')
    === String(right ?? '').replace(/\s+/gu, ' ').trim().toLocaleLowerCase('en-US');
}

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

function socialCommentsForRow(match, value, field) {
  const mode = match?.binding?.mode;
  const raw = (match?.entries || []).map((entry) => entry.raw ?? entry.answer).join(' ');
  const part = Number(match?.binding?.part || 0);
  const additional = mode?.startsWith('list-social-additional-');
  const entries = additional ? ceacSocialAdditionalEntries(raw) : ceacSocialMainEntries(raw);
  const own = entries[part];
  if (additional) {
    if (!own) return [];
    const comments = ceacSocialEntryComments(own);
    if (mode === 'list-social-additional-handle') {
      const link = own.extra ? own.link : ceacSocialAdditionalHandle(own.token);
      if (field?.maxLength > 0 && link.length > field.maxLength) {
        comments.push('Ссылка не помещается в поле: ' + link.length + ' символов, допустимо ' + field.maxLength + '. Введите вручную.');
      }
    }
    return [...new Set(comments)];
  }
  if (mode === 'list-social-handle') {
    const wanted = String(value || '').trim();
    const entry = entries.find((item) => item.account && (item.link === wanted || item.token === wanted)) || own;
    return entry ? ceacSocialEntryComments(entry) : [];
  }
  // Строка идентификатора скрыта, пока не выбрана платформа, поэтому замечания по
  // нераспознанным фрагментам показываем на строке платформы — и один раз, на первой.
  if (part !== 0) return [];
  const comments = [];
  for (const entry of entries) {
    if (!entry.account) comments.push(...ceacSocialEntryComments(entry));
  }
  if (!entries.length && ceacSocialAdditionalEntries(raw).length) {
    comments.push('Все ссылки из ответа перенесены в блок Additional Social Media — в списке DS-160 таких платформ нет.');
  }
  return [...new Set(comments)];
}

function rowComments(items, match) {
  const mode = match?.binding?.mode;
  const value = items[0]?.value ?? '';
  const comments = [];
  if (items[0].unrecognizedRussianRegion && !normalizeRussianRegion(value, 'RUS')) {
    comments.push('В опроснике не распознан субъект РФ. Уточните область, край, республику или город федерального значения.');
  }
  if (mode === 'security-answer') {
    return [value === 'Y' ? 'Сверьте ответ с заявителем.' : 'Уточните, какой ответ выбрать: Yes или No.'];
  }
  if (mode === 'security-explanation' && (value || !emptyQuestionnaireAnswer(match.entries[0]?.raw))) {
    comments.push('Сверьте ответ с заявителем.');
  }
  if (items[0].field.type !== 'radio' && (mode === 'phone' || mode === 'list-phone')) {
    const note = ceacPhoneComment(value);
    if (note) comments.push(note);
  }
  if (mode === 'passport-number') {
    const note = ceacCyrillicComment(value, 'Номер паспорта');
    if (note) comments.push(note);
  }
  if (mode === 'travel-companion-name' && match.binding.part === 1 && !items[0].manual) {
    const answer = items[0].answers[0];
    if (!ceacEmpty(answer) && !travelCompanionNameParts(answer)) {
      comments.push('Не удалось уверенно разделить имя и фамилию. Сверьте с паспортом и заполните оба поля.');
    }
  }
  if (mode === 'list-social-platform' || mode === 'list-social-handle' || mode?.startsWith('list-social-additional-')) {
    comments.push(...socialCommentsForRow(match, value, items[0].field));
  }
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
  let securityTitle = '';
  if (match.binding.mode === 'security-answer') securityTitle = match.entries[0]?.question;
  if (match.binding.mode === 'security-explanation') {
    const source = questionnaireMetadata.find(({ id }) => id === match.entries[0]?.id);
    const parent = questionnaireMetadata.find(({ id }) => id === source?.condition?.questionId);
    if (parent?.number) securityTitle = 'Пояснение к вопросу ' + parent.number;
  }
  title.textContent = (titleText || ceacPresentationTitle(field, rank) || securityTitle || field.title).replace(/ \(\d+\)$/, '')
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
  const sharedList = ['list-country', 'list-language'].includes(match.binding.mode)
    || match.binding.mode?.startsWith('list-social-') || match.binding.mode === 'social-additional-flag';
  for (const [index, entry] of match.entries.entries()) {
    const raw = entry.raw ?? entry.answer;
    const input = editor({
      key: key + '|source|' + index, label: entry.question, options: entry.options, mask: items[0].mask,
      value: emptyQuestionnaireAnswer(raw) ? '' : raw, preserveValue: true,
      multiline: sharedList || /[\r\n]/.test(raw) || !isDate && (field.type === 'textarea' || match.binding.mode?.startsWith('list-')),
      change: (next) => changeSource(entry, next),
    });
    if (sharedList) input.classList.add('shared-list-input');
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
  for (const item of items) {
    if (item.inactive || !item.translation || item.manual) continue;
    const translation = document.createElement('div');
    translation.className = 'translation-status';
    showMapTranslation(translation, item.translation, adjustments, scheduleRender);
    outputCell.append(translation);
  }
  const commentCell = row.insertCell();
  commentCell.className = 'comment';
  if (items.every((item) => item.hideComments)) return row;
  const hinted = items.filter((item) => !item.inactive && item.i20);
  if (hinted.length) {
    const note = document.createElement('div');
    note.className = 'i20-value';
    note.setAttribute('data-no-section-highlight', '');
    const updates = hinted.filter(({ i20, value }) => i20.value && !sameI20Value(i20.value, value))
      .map((item) => [item, item.i20.value]);
    if (updates.length) note.classList.add('i20-difference');
    const documentDates = hinted.find((item) => item.i20.documentDates)?.i20.documentDates;
    if (documentDates) {
      const label = document.createElement('span');
      label.textContent = 'Форма I-20';
      note.append(label);
      for (const { label: dateLabel, value } of documentDates) {
        note.append(document.createElement('br'), dateLabel + ': ');
        if (!value) {
          note.append('—');
          continue;
        }
        const strong = document.createElement('strong');
        strong.textContent = value;
        note.append(strong);
      }
    } else {
      note.textContent = i20CaptionText(hinted);
    }
    note.title = i20Title;
    commentCell.append(note);
    if (updates.length) note.prepend(commentAction('Подставить значение из I-20', () => applyCommentValues(updates)));
  }
  const duplicate = !inactive && !field.options.length && ceacRepeatedFragment(items[0].value);
  if (duplicate) {
    const line = document.createElement('div');
    line.textContent = 'В значении повторяется «' + duplicate.phrase + '». Проверьте.';
    if (duplicate.value !== undefined) {
      line.prepend(commentAction('Удалить повтор из значения DS-160', () => applyCommentValues([[items[0], duplicate.value]])));
    }
    commentCell.append(line);
  }
  for (const note of inactive ? [] : rowComments(items, match)) {
    const line = document.createElement('div');
    line.textContent = note;
    commentCell.append(line);
  }
  if (!inactive && items[0].onlyOlderWork) {
    const line = document.createElement('div');
    line.setAttribute('data-informational', '');
    line.textContent = 'Все указанные места работы закончились более пяти лет назад.';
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

const summaryFieldGroups = {
  3: [
    [/^(?:tbxStreetAddress[12]|tbxCity|ddlTravelState|tbZIPCode)$/, 'Адрес проживания в США'],
    [/^(?:tbxPayer(?:StreetAddress[12]|City|StateProvince|PostalZIPCode)|ddlPayerCountry)$/, 'Адрес плательщика'],
  ],
  6: [
    [/^(?:tbxAPP_ADDR_|ddlCountry$)/, 'Адрес проживания'],
    [/^(?:tbxMAILING_ADDR_|ddlMailCountry$)/, 'Почтовый адрес'],
  ],
  8: [[/^(?:tbx|ddl)US_POC_ADDR_/, 'Адрес контакта в США']],
  12: [[/^(?:tbxEmpSch(?:Addr[12]|City)|tbxWORK_EDUC_ADDR_|ddlEmpSchCountry$)/, 'Адрес текущей работы или учёбы']],
  13: [
    [/^dtlPrevEmpl\/ctl(\d+)\/(?:tbEmployer(?:StreetAddress[12]|City)|tbxPREV_EMPL_ADDR_|DropDownList2$)/, 'Адрес прошлой работы'],
    [/^dtlPrevEmpl\/ctl(\d+)\/tbSupervisor(?:Surname|GivenName)$/, 'ФИО руководителя на прошлой работе'],
    [/^dtlPrevEduc\/ctl(\d+)\/(?:tbxSchool(?:Addr[12]|City)|tbxEDUC_INST_(?:ADDR_STATE|POSTAL_CD)|ddlSchoolCountry)$/, 'Адрес учебного заведения'],
  ],
  14: [
    [/^dtlLANGUAGES\//, 'Языки'],
    [/^dtlCountriesVisited\//, 'Посещённые страны'],
  ],
  15: [[/^dtlStudentAddPOC\/ctl(\d+)\//, 'Информация о знакомом']],
  16: [[/^(?:tbxSchool(?:StreetAddress[12]|City|ZIPCode)|ddlSchoolState)$/, 'Адрес учебного заведения']],
};

function summaryFieldName(rank, row) {
  for (const [pattern, name] of summaryFieldGroups[rank] ?? []) {
    const match = row.dataset.control.match(pattern);
    if (match) return match[1] == null ? name : name + ' № ' + (Number(match[1]) + 1);
  }
  return row.cells[0].querySelector('strong').textContent;
}

function needsAttention(line) {
  if (line.classList.contains('i20-value')) return Boolean(line.querySelector('.comment-action'));
  return !line.hasAttribute('data-informational') && Boolean(line.textContent.trim());
}

function hasSectionFieldData(item) {
  const edited = item.manual || item.value !== item.derived;
  return item.match.entries.some(({ raw, answer }) => !ceacEmpty(raw ?? answer))
    || (edited && !ceacEmpty(item.value))
    || !ceacEmpty(item.i20?.value)
    || Boolean(item.i20?.documentDates?.length);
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
  i20Button.textContent = i20Record ? 'Удалить I-20' : 'Загрузить I-20';
  i20Button.title = i20Record ? 'Удалить форму I-20 или перетащить другой PDF' : 'Перетащите PDF сюда или нажмите';
  i20Choice.hidden = !i20Record || (match.candidates?.length ?? 0) <= 1;
  if (i20Choice.hidden) return;
  i20Page.replaceChildren(new Option('—', ''), ...match.candidates.map(({ number }) => new Option(String(number), String(number))));
  i20Page.value = match.page ? String(match.page.number) : '';
  i20Page.onchange = () => {
    const number = Number(i20Page.value);
    i20Record.selection = match.candidates.some((page) => page.number === number) ? { key: match.key, number } : null;
    saveDraft();
    showQuestionnaire();
  };
}

function sectionTable(rank, label, rows) {
  const section = document.createElement('section');
  section.className = 'questionnaire-section';
  section.dataset.rank = rank;
  const heading = document.createElement('h2');
  heading.className = 'section-heading';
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
  if (rank === 15) {
    let currentContact;
    let body;
    for (const row of rows) {
      const contact = row.dataset.control.match(/^dtlStudentAddPOC\/ctl(\d+)\//)?.[1];
      if (!body || contact !== currentContact) {
        currentContact = contact;
        body = table.createTBody();
        if (contact != null) {
          body.dataset.contact = String(Number(contact) + 1);
          const heading = document.createElement('th');
          heading.colSpan = 4;
          heading.scope = 'rowgroup';
          heading.textContent = 'Контакт ' + body.dataset.contact;
          body.insertRow().append(heading);
        }
      }
      body.append(row);
    }
  } else table.createTBody().append(...rows);
  wrap.append(table);
  section.append(heading, wrap);
  return section;
}

function activateQuestionnaireTab(id) {
  selectedTab = id;
  for (const button of tabs.children) {
    const active = button.dataset.tab === id;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
  }
}

function renderQuestionnaireTabs(blocks, timeline, sectionNotes) {
  const buttons = [];
  const panels = [];
  for (const [id, label, ranks] of questionnaireTabs) {
    const children = ranks.map((rank) => blocks.get(rank)).filter(Boolean);
    if (id !== 'comments' && !children.length) continue;
    const hasComments = id === 'comments'
      ? sectionNotes.some(({ fields }) => fields.length) || timeline.notes.length > 0 || timeline.gaps.some(({ message }) => message)
      : children.some((section) => section.hasAttribute('data-has-comments'));
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'tab-' + id;
    button.dataset.tab = id;
    button.textContent = label;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', 'panel-' + id);
    button.toggleAttribute('data-has-comments', Boolean(hasComments));
    buttons.push(button);
    const panel = document.createElement('section');
    panel.id = 'panel-' + id;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', button.id);
    panel.tabIndex = 0;
    panel.hidden = true;
    panel.append(...(id === 'comments' ? [activityTimeline] : children));
    panels.push(panel);
  }
  tabs.replaceChildren(...buttons);
  sections.replaceChildren(...panels);
  tabs.hidden = false;
  activateQuestionnaireTab(buttons.some((button) => button.dataset.tab === selectedTab) ? selectedTab : 'comments');
}

function showQuestionnaire() {
  syncSource();
  const active = document.activeElement;
  const focusedTab = active?.dataset.tab;
  const editKey = active?.dataset.editKey;
  const selection = editKey && active.selectionStart != null ? [active.selectionStart, active.selectionEnd] : null;
  const scroll = editKey ? [active.scrollLeft, active.scrollTop] : null;
  if (!activeSource.trim()) {
    downloadButton.hidden = true;
    updateI20Status();
    setStatus('');
    return;
  }
  if (!questionnaireEntries.length) {
    downloadButton.hidden = true;
    updateI20Status();
    setStatus('Не удалось разобрать вставленный текст опросника.', true);
    return;
  }
  const state = adjustments;
  const history = previousHistoryOrder(state, undefined, { includeUnconfirmed: true });
  const fields = fieldsWithQuestionnaireHistory(fieldsWithQuestionnaireAliases(baseFields, state), history);
  const groups = new Map();
  for (const field of fields) {
    const section = ceacSection(pageKey(field));
    if (!section || !ceacPresentationField(field, section[0])) continue;
    const [rank, label] = section;
    if (!groups.has(rank)) groups.set(rank, { label, fields: new Map() });
    groups.get(rank).fields.set(questionnaireControl(field), field);
  }
  const i20Match = i20ApplicantMatch(i20Record, state, questionnaireEntries);
  updateI20Status(i20Match);
  const trip = ceacRuleContext(3, groups.get(3)?.fields || new Map(), state, questionnaireEntries);
  const personal = groups.get(1)?.fields;
  const choices = ceacSectionChoices(
    ceacRuleContext(1, personal || new Map(), state, questionnaireEntries), personal, trip, state, questionnaireEntries,
  );
  const i20Hints = i20HintValues(i20Match, state, questionnaireEntries, {
    visa: choices.visa, travelPlans: trip.get('rblSpecificTravel'),
  });
  const commentContexts = new Map();
  const homeAddress = ceacRuleContext(6, groups.get(6)?.fields || new Map(), state, questionnaireEntries, history);
  const workAddress = ceacRuleContext(12, groups.get(12)?.fields || new Map(), state, questionnaireEntries, history);
  const commentRows = new Map();
  const commentCells = new Map();
  const sectionBlocks = new Map();
  const securityRows = [];
  let visibleRows = 0;
  for (const [rank, { label, fields }] of [...groups].sort(([a], [b]) => a - b)) {
    const context = { ...ceacRuleContext(rank, fields, state, questionnaireEntries, history), ...choices };
    const addresses = new Map();
    for (const [city, region, country, fixedCountry] of addressControls(rank, fields)) {
      const location = { city, country: fixedCountry || context.get(country) };
      addresses.set(city, location);
      if (region) addresses.set(region, location);
    }
    const activeItems = new Map();
    commentRows.set(rank, activeItems);
    commentContexts.set(rank, context);
    const ordered = [...fields].map(([control, field]) => [control, field, ceacFieldLayout(field, rank)])
      .sort(([, left, a], [, right, b]) =>
        (a?.order ?? Number.MAX_SAFE_INTEGER) - (b?.order ?? Number.MAX_SAFE_INTEGER)
        || (left.order ?? 0) - (right.order ?? 0));
    const rowData = [];
    const dateGroups = new Map();
    const ssn = [];
    for (const [control, field, layout] of ordered) {
      if (field.type === 'checkbox') continue;
      const i20 = i20HintForField(i20Hints, rank, field);
      const sourceMatch = questionnaireMatch(field, history, questionnaireEntries);
      const match = sourceMatch && !sourceMatch.binding.manual ? sourceMatch : { binding: { manual: true }, entries: [] };
      const rule = ceacRule(rank, control);
      const visibility = match.binding.mode === 'security-explanation'
        ? (context) => context.get(match.binding.part) === 'Y' || Boolean(context.get(control))
        : ceacVisibilityRule(rank, control, rule, choices);
      if (match.binding.manual && !i20 && !layout && !visibility && !visibilityControllers.has(control)) continue;
      const applies = visibility?.(context, control);
      if (visibility && applies !== true) continue;
      const answers = questionnaireRowAnswers(match, null, state);
      let candidate = resolveQuestionnaireCandidate(field, match, answers, state, questionnaireEntries, history);
      let unrecognizedRussianRegion = false;
      if (match.binding.mode === 'phone' && /^\+8/.test(candidate)) {
        candidate = russianAddressPhone(candidate, questionnairePhoneCountry(control, context, homeAddress, workAddress));
      }
      if (control === 'ddlPPT_ISSUED_IN_CNTRY' && !candidate) {
        candidate = inferredPassportCountry(answers[0], context.get('tbxPPT_ISSUED_IN_STATE'));
      }
      if (candidate && !field.options.length) {
        const { city: cityControl, country: addressCountry } = addresses.get(control) || {};
        if (/city$/i.test(control)) {
          const place = questionnaireCityParts(candidate);
          const country = addressCountry || (place.country === 'RUSSIA' ? 'RUS' : place.country);
          candidate = normalizeRussianCity(place.city, country) || candidate;
        } else if (ds160ProvinceField.test(control) || /state\s*\/\s*province/i.test(field.title || '')) {
          const region = normalizeRussianRegion(candidate, addressCountry);
          if (region) candidate = region;
          else if (cityControl && !ceacEmpty(candidate) && !ceacNA(candidate) && !ceacNo(candidate)) {
            const place = questionnaireCityParts(context.get(cityControl));
            const regionFromCity = russianRegionForCity(place, addressCountry);
            if (regionFromCity !== null) {
              candidate = regionFromCity;
              unrecognizedRussianRegion = !candidate;
            }
          }
        }
      }
      const computed = questionnaireTextValue(field, match.binding, candidate, state);
      const option = field.options[questionnaireValueOption(field, candidate, match.binding)];
      const i20Default = i20?.useAsDefault ? i20.value : undefined;
      const derived = field.options.length ? i20Default ?? option?.value ?? '' : computed.value || '';
      const key = adjustmentKey(field, match.binding.historySource);
      const manual = Boolean(state[key]);
      const edited = state[key]?.option ?? derived;
      const value = /\/(?:tbxSocialMediaIdent|tbxAddSocialHand)$/.test(control) ? ceacSocialIdentifier(edited) : edited;
      const hideComments = match.binding.mode === 'security-answer' && value === 'N'
        || match.binding.mode === 'security-explanation' && context.get(match.binding.part) === 'N';
      const slot = control.match(/\/ctl(\d+)\//)?.[1];
      const inactive = Number(slot) > 0 && applies !== true && !value && !manual;
      const date = rule?.date && control.match(/^((?:.*\/)?)(?:ddl|tbx|txt|tb)(.+?)(?:_DTE)?(Day|Month|Year)$/);
      if (date && !match.binding.dateKey) {
        Object.assign(match.binding, { dateKey: date[1] + date[2] + ':date', datePart: date[3].toLowerCase() });
      }
      const onlyOlderWork = control === 'rblPreviouslyEmployed' && value === 'N' && history.dtlPrevEmpl.onlyOlderWork;
      const item = { field, match, rule, value, derived, answers, key, manual, inactive, hideComments, onlyOlderWork,
        i20, unrecognizedRussianRegion, translation: computed.pendingTranslation };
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
    let sharedListSource;
    const listSummaries = new Map();
    const rows = [];
    for (const data of rowData) {
      const item = data.ssn ? ssnItem(data.ssn.sort((a, b) => a.match.binding.part - b.match.binding.part), state) : data;
      const active = (item.parts ? [...item.parts.values()] : [item]).filter((part) => !part.inactive);
      if (!active.length) continue;
      visibleRows++;
      const row = item.parts ? dateRow(item.parts, rank) : fieldRow([item], rank);
      for (const part of active) {
        const control = questionnaireControl(part.field);
        activeItems.set(control, part);
        commentCells.set(rank + '|' + control, row.lastElementChild);
      }
      const listMode = item.match?.binding.mode;
      const sharedGroup = ['list-country', 'list-language'].includes(listMode) ? listMode
        : (listMode?.startsWith('list-social-') || listMode === 'social-additional-flag') ? 'list-social' : '';
      if (sharedGroup) {
        if (sharedListSource?.mode === sharedGroup && sharedListSource.inactive === item.inactive) {
          sharedListSource.cell.rowSpan++;
          row.deleteCell(1);
        } else sharedListSource = { mode: sharedGroup, inactive: item.inactive, cell: row.cells[1] };
        if (sharedGroup !== 'list-social' && !item.inactive) {
          if (!listSummaries.has(sharedGroup)) listSummaries.set(sharedGroup, { item, cell: row.lastElementChild, count: 0 });
          if (item.value) listSummaries.get(sharedGroup).count++;
        }
      } else sharedListSource = null;
      rows.push(row);
    }
    for (const [mode, { item, cell, count }] of listSummaries) {
      const entry = item.match.entries[0];
      const raw = entry?.raw ?? '';
      if (!raw.trim() || ceacEmpty(raw) || ceacNA(raw) || ceacNo(raw)) continue;
      const commas = raw.match(/,/g)?.length ?? 0;
      const needsListReview = !commas || count !== commas + 1;
      const line = document.createElement('div');
      line.setAttribute('data-informational', '');
      line.textContent = (mode === 'list-country' ? 'Стран: ' : 'Языков: ') + count + '.'
        + (needsListReview ? ' Перепроверьте список: разделите элементы запятыми и проверьте количество.' : '');
      cell.append(line);
    }
    if (rank >= securitySectionRank) {
      securityRows.push(...rows);
      continue;
    }
    if (!rows.length) continue;
    sectionBlocks.set(rank, sectionTable(rank, label, rows));
  }
  if (securityRows.length) sectionBlocks.set(securitySectionRank, sectionTable(securitySectionRank, 'Security', securityRows));
  const timeline = reviewQuestionnaire(commentRows, commentContexts, state, questionnaireEntries, i20Match, (rank, control, message, missing, { highlightSection = true } = {}) => {
    if (commentRows.get(rank)?.get(control)?.hideComments) return;
    const cell = commentCells.get(rank + '|' + control);
    if (missing) cell?.classList.add('is-missing-required');
    if (!message || !cell || [...cell.children].some((line) => line.textContent === message)) return;
    const line = document.createElement('div');
    line.toggleAttribute('data-no-section-highlight', !highlightSection);
    line.textContent = message;
    cell.append(line);
  }, scheduleRender);
  yesNoComments(commentRows, commentContexts, (rank, control, message, missing) => {
    if (commentRows.get(rank)?.get(control)?.hideComments) return;
    const cell = commentCells.get(rank + '|' + control);
    if (missing && cell) {
      cell.classList.add('is-missing-required');
      cell.setAttribute('data-individual-summary', '');
    }
    if (!message || !cell || [...cell.children].some((line) => line.textContent === message)) return;
    const line = document.createElement('div');
    line.textContent = message;
    cell.append(line);
  });
  addressGeocodingHints(commentRows, (rank, control, item, value, label) => {
    const cell = commentCells.get(rank + '|' + control);
    if (!cell) return;
    const line = document.createElement('div');
    line.className = 'geocoding-hint';
    line.setAttribute('data-informational', '');
    if (value) line.append(commentAction('Подставить значение из Open-Meteo', () => applyCommentValues([[item, value]])));
    const source = document.createElement('a');
    source.href = 'https://open-meteo.com/en/docs/geocoding-api';
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.textContent = 'Open-meteo:';
    line.append(source, ' ' + label);
    cell.append(line);
  }, scheduleRender);
  const sectionsWithData = new Set();
  for (const [rank, items] of commentRows) {
    if ([...items.values()].some(hasSectionFieldData)) sectionsWithData.add(Math.min(rank, securitySectionRank));
  }
  const sectionNotes = [...sectionBlocks].map(([rank, section]) => {
    const label = section.querySelector('.section-heading').textContent;
    const commentFields = [...section.querySelectorAll('tr:not(.is-inactive) > td.comment')];
    const fields = new Set();
    let hasWarning = false;
    for (const cell of commentFields) {
      const warnings = [...cell.children].filter(needsAttention);
      if (!warnings.length) continue;
      cell.classList.add('is-in-review-summary');
      hasWarning ||= warnings.some((line) => !line.hasAttribute('data-no-section-highlight'));
      fields.add(sectionsWithData.has(rank) || cell.hasAttribute('data-individual-summary')
        ? summaryFieldName(rank, cell.parentElement) : 'весь блок');
    }
    section.toggleAttribute('data-has-comments', hasWarning);
    return { label, fields: [...fields] };
  });
  renderActivityTimeline(activityTimeline, timeline, sectionNotes);
  if (visibleRows) renderQuestionnaireTabs(sectionBlocks, timeline, sectionNotes);
  else {
    sections.replaceChildren();
    tabs.replaceChildren();
    tabs.hidden = true;
  }
  downloadButton.hidden = !visibleRows;
  copyButton.hidden = !visibleRows;
  setStatus(visibleRows ? '' : 'В этом опроснике не нашлось полей из карты DS-160.', !visibleRows);
  if (editKey) {
    const editor = sections.querySelector(`[data-edit-key="${CSS.escape(editKey)}"]`);
    if (editor) {
      editor.focus({ preventScroll: true });
      if (selection) editor.setSelectionRange?.(...selection);
      [editor.scrollLeft, editor.scrollTop] = scroll;
    }
  } else if (focusedTab) {
    document.getElementById('tab-' + selectedTab)?.focus({ preventScroll: true });
  }
  return commentRows;
}

sourceInput.addEventListener('input', () => {
  syncSource();
  scheduleRender();
});
function openQuestionnaireTab(button) {
  activateQuestionnaireTab(button.dataset.tab);
  const offset = sections.getBoundingClientRect().top - tabs.getBoundingClientRect().bottom;
  if (offset < 0) window.scrollBy(0, offset);
}

tabs.addEventListener('click', (event) => {
  const button = event.target.closest('[role="tab"]');
  if (button) openQuestionnaireTab(button);
});
tabs.addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  const buttons = [...tabs.children];
  const index = buttons.indexOf(event.target);
  if (index < 0) return;
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1
    : (index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
  event.preventDefault();
  openQuestionnaireTab(buttons[next]);
  buttons[next].focus();
});
downloadButton.addEventListener('click', () => {
  clearTimeout(updateTimer);
  const activeRows = showQuestionnaire();
  if (!activeRows) return;
  const text = exportQuestionnaireText(questionnaireEntries, activeRows);
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = questionnaireFilename(activeRows);
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
copyButton.addEventListener('click', async () => {
  clearTimeout(updateTimer);
  const activeRows = showQuestionnaire();
  if (!activeRows) return;
  const text = exportQuestionnaireText(questionnaireEntries, activeRows);
  try {
    await navigator.clipboard.writeText(text);
    setStatus('Опросник скопирован в буфер обмена.');
  } catch {
    setStatus('Не удалось скопировать опросник. Разрешите доступ к буферу обмена.', true);
  }
});

async function loadI20(file) {
  syncSource();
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
    saveDraft();
  } catch (error) {
    if (signal.aborted) return;
    i20Message = error instanceof RangeError ? 'В PDF больше 30 страниц.'
      : error.message?.match(/^[А-ЯЁ]/u) ? error.message : 'Не удалось прочитать PDF I-20.';
  }
  if (i20Request === controller) i20Request = undefined;
  showQuestionnaire();
}

i20Button.addEventListener('click', () => {
  if (!i20Record) {
    i20File.click();
    return;
  }
  resetI20();
  saveDraft();
  showQuestionnaire();
});
i20File.addEventListener('change', () => {
  const file = i20File.files[0];
  i20File.value = '';
  if (file) loadI20(file);
});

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
    if (file) loadI20(file);
  });
}

allowDrop(i20Button);

restoreDraft();
showQuestionnaire();

for (const type of ['dragover', 'drop']) {
  document.addEventListener(type, (event) => {
    if (hasFiles(event)) event.preventDefault();
  });
}
