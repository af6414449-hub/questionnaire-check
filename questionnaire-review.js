import { estimateMonthlyIncomeUsd } from './income-rates.js';

// Проверки правого столбца. Даты и сравнения используют активные значения DS-160.
const historicCities = new Map([
  ['Санкт-Петербург', ['Leningrad', 'Ленинград']],
  ['Волгоград', ['Stalingrad', 'Сталинград']],
  ['Екатеринбург', ['Sverdlovsk', 'Свердловск']],
  ['Нижний Новгород', ['Gorky', 'Gorkiy', 'Gor’kiy', 'Горький']],
  ['Самара', ['Kuibyshev', 'Kuybyshev', 'Куйбышев']],
  ['Тверь', ['Kalinin', 'Калинин']],
  ['Бишкек', ['Frunze', 'Фрунзе']],
].flatMap(([city, aliases]) => aliases.map((alias) => [ceacAlnumText(alias), city])));

// Форматы из предоставленного справочника для проверки опросника.
const passportNumberFormats = new Map([
  ['RUS', [/^\d{9}$/, '9 цифр']],
  ['UZB', [/^F[A-Z]\d{7}$/, 'F, латинская буква и 7 цифр']],
  ['UKR', [/^GG\d{6}$/, 'GG и 6 цифр']],
  ['KGZ', [/^PE\d{7}$/, 'PE и 7 цифр']],
  ['TJK', [/^\d{9}$/, '9 цифр']],
  ['TKM', [/^A\d{7}$/, 'A и 7 цифр']],
  ['ARM', [/^AL\d{7}$/, 'AL и 7 цифр']],
  ['AZR', [/^C\d{8}$/, 'C и 8 цифр']],
  ['GRC', [/^AT\d{7}$/, 'AT и 7 цифр']],
  ['ISRL', [/^\d{8}$/, '8 цифр']],
  ['KAZ', [/^[A-Z]\d{8}$/, 'одна латинская буква и 8 цифр']],
]);
const russianTenYearPassportFormat = [/^7\d{8}$/, '9 цифр, первая — 7'];

function passportNumberFormatComment(value, issuer, issued, expires) {
  const format = passportNumberFormats.get(issuer);
  if (!format || ceacEmpty(value)) return '';
  const tenthAnniversary = issuer === 'RUS' && issued != null ? shiftCalendarMonths(issued, 120) : null;
  const tenYearPassport = tenthAnniversary != null && expires != null
    && (expires === tenthAnniversary || expires === tenthAnniversary - 86400000);
  const [pattern, description] = tenYearPassport ? russianTenYearPassportFormat : format;
  if (pattern.test(value.replace(/\s+/gu, '').toUpperCase())) return '';
  return 'По справочнику ' + (tenYearPassport ? 'для российского паспорта на 10 лет ожидается ' : 'страны выдачи ожидается ')
    + description + '. Сверьте номер с документом.';
}

function optionalBlankComment(field, control) {
  return /^(?:tbxAPP_SSN[123]|tbxAPP_TAX_ID|tbxAPP_MOBILE_TEL)$/.test(control)
    || (field.type === 'text' && /(?:_ADDR_STATE|_ISSUED_IN_STATE)$/i.test(control))
    || /(?:state\s*\/\s*province|street address.*line 2|postal zone|postal code|zip code)/i.test(field.title)
    || /(?:StateProvince|_PROVINCE|POSTAL_CD|PostalZIPCode|ZIPCode|ADDR_LN2|StreetAddress2|Addr2)$/i.test(control);
}

function currentWorkAgeComment(birth, start, occupation, employer, salary) {
  if (!birth || !start) return '';
  const school = /\b(?:school|college|university|academy|institute|lyceum|gymnasium|shkola|universitet|akademiya|institut|litsey|gimnaziya|kolledzh|tekhnikum|uchilishche)\b|(?:^|[^\p{L}])(?:школ|лице[йя]|гимнази|колледж|техникум|училищ|университет|академи|институт)/iu;
  const paidWork = Number(monthlyIncomeAmount(salary)) > 0;
  if (!paidWork && (occupation === 'S' || school.test(employer))) return '';
  if (start.latest >= shiftCalendarMonths(birth.earliest, 16 * 12)) return '';
  return 'Текущая работа началась до 16-летия. Сверьте дату начала работы и дату рождения; уточните, не указана ли вместо работы учёба.';
}

export function reviewQuestionnaire(rows, contexts, state, entries, i20Match, add, refresh) {
  const at = (rank, key) => rows.get(rank)?.get(key)?.value?.trim() || '';
  const source = (ref) => sourceQuestionnaireAnswer(state, ref, entries);
  const missingRequired = new Set();
  const activityNotes = [];
  const missing = (rank, control, message) => {
    if (missingRequired.has(rank + '|' + control)) add(rank, control, message, true);
  };
  const mark = (id, _label, message) => {
    if (!id) return;
    const [rank, control] = id.split('|');
    add(Number(rank), control, message);
  };
  const reviewContexts = new Map([...contexts].map(([rank, context]) => [
    rank, { ...context, get: (control) => at(rank, control) },
  ]));
  const activeFields = new Map([...rows].map(([rank, items]) => [
    rank, new Map([...items].map(([control, item]) => [control, item.field])),
  ]));
  reviewCeacConflicts(activeFields, reviewContexts, mark, (label, message, _refs, id) => mark(id, label, message), source);

  const socialLinksAnswer = source('5.7.1');
  const socialMoved = !ceacSocialMainEntries(socialLinksAnswer).length
    && ceacSocialAdditionalEntries(socialLinksAnswer).length > 0;

  for (const [rank, items] of rows) {
    for (const [control, item] of items) {
      const { field, match, rule, value } = item;
      const raw = match.entries.map((entry) => entry.raw ?? entry.answer).filter(Boolean);
      const exception = ceacExceptionControl(control, rule);
      const exempt = exception && raw.some(questionnaireOptionalPhone(control) ? questionnaireNoPhone : ceacNA);
      const validScope = !rule?.when || rule.when(contexts.get(rank), control) === true;
      const required = rule?.required ?? field.required;
      const unanswered = required && validScope && !exempt && ceacEmpty(value) && !item.translation && !item.i20?.value
        && !optionalBlankComment(field, control);
      if (unanswered) missingRequired.add(rank + '|' + control);
      const freeText = !field.options?.length && field.type !== 'radio';
      if (ceacDateSourceProblem(match, state, field) && !item.manual && !exempt) {
        if (rank === 12 && /EmpDateFrom/.test(control)) {
          activityNotes.push('Сверьте дату начала текущей деятельности в опроснике. Нужна действительная дата.');
        } else add(rank, control, 'Сверьте дату в опроснике. Ожидается действительная календарная дата.', unanswered);
      } else if (unanswered
          && !['tbxCURR_MONTHLY_SALARY', 'tbxExplainOtherPresentOccupation', 'tbxPREV_VISA_REFUSED_EXPL', 'ddlPayerRelationship'].includes(control)
          && !(socialMoved && /\/ddlSocialMedia$/.test(control))) {
        const onlyCountry = control === 'tbxPPT_ISSUED_IN_CITY' && raw.some((answer) => {
          const { country, city } = passportIssuancePlace(answer);
          return country && !city;
        });
        missing(rank, control, onlyCountry
          ? 'Указана только страна. Уточните город выдачи паспорта.'
          : exception
          ? 'Уточните значение или подтвердите, что поле не применимо либо данные неизвестны.'
          : 'Обязательное поле. Уточните значение.');
      }
      if (exempt) continue;
      const problem = ceacValueProblem(field, control, value);
      if (problem) add(rank, control, problem);
      if (/POSTAL|ZIP|postal|zip/i.test(control) && value && [...items.values()].some((other) => /(?:Country|CNTRY)/i.test(other.field?.id || other.field?.name || other.field?.title || '') && /^RUS$/i.test(other.value))) {
        if (!/^\d{6}$/.test(value)) add(rank, control, 'Для России индекс должен содержать 6 цифр. Проверьте значение.');
      }
      if (/city/i.test(control) || /\bcity\b/i.test(field.title)) {
        const modern = historicCities.get(ceacAlnumText(value));
        if (modern) add(rank, control, 'Вероятно, это устаревшее название города. Современное название — ' + modern + '. Сверьте с документом.');
      }
      if (freeText && /email/i.test(control) && value && !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/u.test(value)) {
        add(rank, control, 'Проверьте формат email.');
      }
      if (freeText && /(?:TEL|phone|tbxAddPhoneInfo)$/i.test(control) && !['phone', 'list-phone'].includes(match.binding.mode)) {
        add(rank, control, ceacPhoneComment(value));
      }
      if (/\/tbxSocialMediaIdent$/.test(control) && !value && raw.some((answer) => !ceacEmpty(answer) && !ceacNo(answer) && !ceacNA(answer))) {
        add(rank, control, 'Уточните адрес страницы профиля и платформу.');
      }
    }
  }

  const occupation = at(12, 'ddlPresentOccupation');
  const occupationSource = source('11.1');
  if (occupation === 'O' && !at(12, 'tbxExplainOtherPresentOccupation')) {
    missing(12, 'tbxExplainOtherPresentOccupation', 'Уточните у клиента фактический род деятельности и профессию.');
  } else if (occupation === 'O' && !ceacEmpty(occupationSource)) {
    add(12, 'ddlPresentOccupation', 'Сверьте категорию и пояснение по описанию деятельности клиента.', false, { highlightSection: false });
  } else if (occupation === 'N' && !at(12, 'tbxExplainOtherPresentOccupation')) {
    missing(12, 'tbxExplainOtherPresentOccupation', 'Уточните, чем заявитель занимается в период без работы.');
  }
  if (ceacCyrillic.test(at(12, 'tbxExplainOtherPresentOccupation'))) {
    add(12, 'tbxExplainOtherPresentOccupation', 'Проверьте английский перевод пояснения перед переносом в DS-160.');
  }
  const employer = at(12, 'tbxEmpSchName');
  if (occupationSource && employer && questionnaireKeyText(occupationSource) === questionnaireKeyText(source('11.2'))) {
    add(12, 'ddlPresentOccupation', 'В ответе указано название работодателя. Уточните должность и статус занятости.');
  }
  for (const [rank, control, item] of [
    [12, 'tbxDescribeDuties', rows.get(12)?.get('tbxDescribeDuties')],
    ...[...(rows.get(13) ?? [])].filter(([key]) => /\/tbDescribeDuties$/.test(key))
      .map(([key, data]) => [13, key, data]),
  ]) {
    const text = item?.value || item?.match.entries[0]?.raw;
    if (text && !ceacEmpty(text) && (text.match(/\p{L}+/gu)?.length ?? 0) < 4) {
      add(rank, control, 'Описание короткое. Уточните фактические задачи и обязанности.');
    }
  }
  const salary = source('11.6');
  const salaryItem = rows.get(12)?.get('tbxCURR_MONTHLY_SALARY');
  const hasTripSponsor = ['O', 'C'].includes(at(3, 'ddlWhoIsPaying'));
  if (salaryItem && !ceacNA(salary) && !hasTripSponsor) {
    const salaryMissing = missingRequired.has('12|tbxCURR_MONTHLY_SALARY');
    const salaryValue = at(12, 'tbxCURR_MONTHLY_SALARY');
    const amount = salaryItem.manual ? monthlyIncomeAmount(salaryValue) : monthlyIncomeAmount(salary);
    if (!salaryItem.manual && /\b(?:annual|yearly)\b|(?:в год|годов|\/\s*год)/iu.test(salary)) {
      add(12, 'tbxCURR_MONTHLY_SALARY', 'Указан годовой доход. Уточните месячную сумму в местной валюте.', salaryMissing);
    } else if (!amount && !ceacEmpty(salaryItem.manual ? salaryValue : salary)) {
      add(12, 'tbxCURR_MONTHLY_SALARY', 'Уточните одну месячную сумму и валюту. В поле DS-160 нужна сумма цифрами.', salaryMissing);
    } else if (!amount) {
      add(12, 'tbxCURR_MONTHLY_SALARY', 'Уточните месячный доход и валюту либо применимость поля.', salaryMissing);
    } else {
      const estimate = estimateMonthlyIncomeUsd(Number(amount), at(12, 'ddlEmpSchCountry'), refresh);
      if (estimate && estimate.usd < 1300) {
        const usd = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 }).format(estimate.usd);
        const rateDate = estimate.rateDate ? ' по курсу на ' + estimate.rateDate.toLocaleDateString('ru-RU', { timeZone: 'UTC' }) : '';
        add(12, 'tbxCURR_MONTHLY_SALARY', 'Месячный доход ниже 1 300 USD. Примерно ' + usd + ' USD при пересчёте из ' + estimate.currency + rateDate + '.');
      }
    }
  }

  const visaType = at(3, i20TripPrefix + 'ddlOtherPurpose');
  if (['B1-B2', 'B2-TM'].includes(visaType)) {
    for (const control of ['ddlARRIVAL_US_DTEDay', 'ddlDEPARTURE_US_DTEDay', 'ddlTRAVEL_DTEDay']) {
      if (rows.get(3)?.has(control)) add(3, control, 'Важно сверить эту дату с планом поездки.');
    }
  }

  const payer = at(3, 'ddlWhoIsPaying');
  const companionsAnswer = at(4, 'rblOtherPersonsTravelingWithYou');
  if (hasTripSponsor && ['Y', 'YES', 'ДА'].includes(companionsAnswer.toUpperCase())) {
    const companionControl = [...(rows.get(4)?.keys() ?? [])].find((control) => /\/tbxSurname$/.test(control))
      || 'rblOtherPersonsTravelingWithYou';
    add(4, companionControl, 'Проверьте, что сопровождающие не оформляются как F-2, если у заявителя есть собственный спонсор.');
  }
  if (payer === 'O' && !at(3, 'ddlPayerRelationship')) {
    missing(3, 'ddlPayerRelationship', 'Уточните, кем плательщик приходится заявителю.');
  }
  if (at(5, 'rblPREV_VISA_REFUSED_IND') === 'Y' && !at(5, 'tbxPREV_VISA_REFUSED_EXPL')) {
    missing(5, 'tbxPREV_VISA_REFUSED_EXPL', 'Уточните дату, страну и категорию визы либо обстоятельства отказа во въезде.');
  }
  const socialDeclaration = source('5.7');
  const socialLinks = source('5.7.1');
  const socialFilled = at(6, 'dtlSocial/ctl00/tbxSocialMediaIdent') || at(6, 'dtlAddSocial/ctl00/tbxAddSocialHand');
  const socialAnchor = rows.get(6)?.has('dtlSocial/ctl00/ddlSocialMedia') ? 'dtlSocial/ctl00/ddlSocialMedia'
    : rows.get(6)?.has('dtlAddSocial/ctl00/tbxAddSocialPlat') ? 'dtlAddSocial/ctl00/tbxAddSocialPlat' : '';
  if (!ceacEmpty(socialDeclaration) && !ceacNo(socialDeclaration) && !ceacNA(socialDeclaration)
      && !socialFilled && ceacEmpty(socialLinks)) {
    add(6, socialAnchor, 'В опроснике указаны соцсети. Уточните профили и ссылки.');
  } else if (ceacNo(socialDeclaration) && socialFilled) {
    add(6, socialAnchor, 'В опроснике одновременно указано отсутствие соцсетей и есть ссылка. Сверьте ответ.');
  }
  if (at(2, 'rblPermResOtherCntryInd') === 'Y' && /(?:^|\W)ВНЖ(?:$|\W)|временн/iu.test(source('2.4.1'))) {
    add(2, 'rblPermResOtherCntryInd', 'Уточните, является ли разрешение на проживание постоянным.');
  }
  const nationality = at(2, 'ddlAPP_NATL');
  const residence = at(6, 'ddlCountry');
  if (nationality && residence && nationality !== residence && at(2, 'rblPermResOtherCntryInd') === 'N') {
    add(6, 'ddlCountry', 'Страна проживания отличается от гражданства. Сверьте адрес и статус проживания.');
  }
  const passport = at(7, 'tbxPPT_NUM');
  if (rows.get(7)?.has('ddlPPT_ISSUED_IN_CNTRY') && ceacEmpty(at(7, 'ddlPPT_ISSUED_IN_CNTRY'))) {
    add(7, 'ddlPPT_ISSUED_IN_CNTRY', 'Не указана страна фактической выдачи паспорта. Уточните её.', true);
  }
  const nationalId = at(2, 'tbxAPP_NATIONAL_ID');
  if (passport && nationalId && ceacAlnumText(nationalId) === ceacAlnumText(passport)) {
    add(2, 'tbxAPP_NATIONAL_ID', 'Совпадает с номером паспорта.');
    add(7, 'tbxPPT_NUM', 'Совпадает с National Identification Number.');
  } else if (nationality === 'RUS' || [...(rows.get(2) ?? [])].some(([control, item]) =>
    control.endsWith('/ddlOTHER_NATL') && item.value === 'RUS')) {
    const passportNote = /^\d{4}$/.test(nationalId) ? 'Возможно, указана только серия паспорта.'
      : /^\d{6}$/.test(nationalId) ? 'Возможно, указан только номер паспорта без серии.'
      : passport && /^\d{9}$/.test(nationalId) ? 'Возможно, номер неполный. Проверьте, не пропущен ли 0 в начале.'
      : '';
    if (passportNote) add(2, 'tbxAPP_NATIONAL_ID', passportNote);
  }
  add(10, 'tbxSpouseSurname', ceacSpouseSurnameComment(at(10, 'tbxSpouseSurname'), at(1, 'tbxAPP_SURNAME')));

  const timeline = reviewPeriods(rows, at, source, i20Match, add, contexts.get(1)?.isUnder14);
  timeline.notes.push(...activityNotes);
  reviewContacts(rows, at, add);
  reviewAddressLines(rows, add);
  return timeline;
}

function addressWords(value) {
  const words = new Map();
  for (const token of value.normalize('NFKC').match(/[\p{L}\p{N}]+/gu) ?? []) {
    const key = questionnaireKeyText(token);
    if (!words.has(key)) words.set(key, { token, count: 0 });
    words.get(key).count++;
  }
  return words;
}

function reviewAddressLines(rows, add) {
  const format = (words) => words.map(({ token }) => '«' + token + '»').join(', ');
  for (const [rank, items] of rows) {
    const addresses = new Map();
    for (const [control, { value }] of items) {
      const line = control.match(ds160StreetLine)?.[1];
      if (!line || ceacEmpty(value)) continue;
      if (line === '1' && !/\d/u.test(value)) add(rank, control, 'В Line 1 нет номера дома. Проверьте адрес.');
      const words = addressWords(value);
      addresses.set(control, words);
      const repeats = [...words.values()].filter(({ count }) => count > 1);
      if (!repeats.length) continue;

      // The row already shows a repair or warning for a repeated phrase.
      const phrase = ceacRepeatedFragment(value)?.phrase;
      const covered = phrase ? addressWords(phrase) : new Map();
      const additional = repeats.filter(({ token }) => !covered.has(questionnaireKeyText(token)));
      if (additional.length) add(rank, control, 'В Line ' + line + ' повторяются ' + format(additional) + '. Проверьте адрес.');
    }

    for (const [control, words] of addresses) {
      if (!control.endsWith('1')) continue;
      const secondControl = control.slice(0, -1) + '2';
      const second = addresses.get(secondControl);
      if (!second) continue;
      const shared = [...words].filter(([key]) => second.has(key)).map(([, word]) => word);
      if (!shared.length) continue;
      const message = 'В Line 1 и Line 2 повторяются ' + format(shared) + '. Проверьте адрес.';
      add(rank, control, message);
      add(rank, secondControl, message);
    }
  }
}

function reviewPeriods(rows, at, source, i20Match, add, isUnder14 = false) {
  const timeline = { segments: [], gaps: [], notes: [] };
  const activityNote = (rank, control, message) => {
    if (rank === 12) timeline.notes.push(message);
    else add(rank, control, message);
  };
  const dates = new Map();
  for (const [rank, items] of rows) {
    for (const [control, { match, rule, value }] of items) {
      const { dateKey, mode } = match.binding;
      const datePart = match.binding.datePart ?? (mode?.startsWith('date-') ? mode.slice(5) : '');
      if (!dateKey || !datePart) continue;
      const key = rank + '|' + dateKey.replace(/_DTE:date$/, ':date');
      if (!dates.has(key)) dates.set(key, { control, required: rule?.date ?? fullCeacDate });
      dates.get(key)[datePart] = value;
    }
  }
  for (const [key, date] of dates) {
    const { year, month, day } = date;
    if (!(year && month && day)) continue;
    const numericMonth = /^\d+$/.test(month) ? Number(month) : i20Months.indexOf(month.toUpperCase()) + 1;
    date.timestamp = calendarDateKey(+year, numericMonth, +day) ? Date.UTC(+year, numericMonth - 1, +day) : undefined;
    if (date.timestamp != null) continue;
    activityNote(Number(key.split('|')[0]), date.control, 'Проверьте день, месяц и год. Такой календарной даты нет.');
  }
  const applicantBirth = dates.get('1|DOB:date')?.timestamp;
  if (applicantBirth != null) {
    for (const [stem, parent] of [['FathersDOB', 'отца'], ['MothersDOB', 'матери']]) {
      const birth = dates.get('9|' + stem + ':date');
      if (birth?.timestamp == null) continue;
      const difference = applicantBirth < shiftCalendarMonths(birth.timestamp, 15 * 12) ? 'меньше 15 лет'
        : applicantBirth > shiftCalendarMonths(birth.timestamp, 60 * 12) ? 'больше 60 лет' : '';
      if (difference) {
        add(9, birth.control, 'На дату рождения заявителя возраст ' + parent + ' — ' + difference + '. Сверьте обе даты рождения.');
      }
    }
  }
  const period = (rank, stem) => {
    const date = dates.get(rank + '|' + stem + ':date');
    if (!date?.year) return null;
    if (date.timestamp != null) return { date, earliest: date.timestamp, latest: date.timestamp };
    if (date.day || date.required.includes('day') || date.required.includes('month') && !date.month) return null;
    const month = Number(date.month) || i20Months.indexOf(date.month?.toUpperCase()) + 1;
    const year = Number(date.year);
    if (!calendarDateKey(year, month || 1, 1)) return null;
    return { date, earliest: Date.UTC(year, month ? month - 1 : 0, 1), latest: Date.UTC(year, month || 12, 0) };
  };
  const compare = (rank, first, second, message, sameDayInvalid = false) => {
    const start = period(rank, first);
    const end = period(rank, second);
    if (start && end && (sameDayInvalid ? start.earliest >= end.latest : start.earliest > end.latest)) {
      add(rank, end.date.control, message);
    }
    return { start, end };
  };
  const passport = compare(7, 'PPT_ISSUED', 'PPT_EXPIRE', 'Дата окончания должна быть позже даты выдачи.', true);
  const currentWorkStart = period(12, 'EmpDateFrom');
  const salaryItem = rows.get(12)?.get('tbxCURR_MONTHLY_SALARY');
  const currentWorkAgeNote = currentWorkAgeComment(period(1, 'DOB'), currentWorkStart, at(12, 'ddlPresentOccupation'),
    at(12, 'tbxEmpSchName') + ' ' + source('11.2'),
    salaryItem?.manual ? at(12, 'tbxCURR_MONTHLY_SALARY') : at(12, 'tbxCURR_MONTHLY_SALARY') || source('11.6'));
  if (currentWorkAgeNote) add(12, currentWorkStart.date.control, currentWorkAgeNote);
  add(7, 'tbxPPT_NUM', passportNumberFormatComment(at(7, 'tbxPPT_NUM'), at(7, 'ddlPPT_ISSUED_CNTRY'),
    passport.start?.date.timestamp, passport.end?.date.timestamp));
  const today = new Date();
  const todayKey = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  timeline.today = todayKey;
  if (passport.end && passport.end.latest < todayKey) {
    add(7, passport.end.date.control, 'По указанной дате паспорт просрочен. Сверьте документ.');
  }
  compare(3, 'ARRIVAL_US', 'DEPARTURE_US', 'Дата выезда раньше даты въезда.');

  const work = [];
  const continuity = [];
  const education = [];
  const representedJobs = new Set();
  let lastEducationEnd;
  for (const [prefix, startStem, endStem, label] of [
    ['dtlPrevEmpl', 'EmpDateFrom', 'EmpDateTo', 'работы'],
    ['dtlPrevEduc', 'SchoolFrom', 'SchoolTo', 'учёбы'],
  ]) {
    const periods = [];
    for (const key of dates.keys()) {
      if (!key.startsWith('13|' + prefix + '/') || !key.endsWith('/' + endStem + ':date')) continue;
      const base = key.slice(3, -endStem.length - ':date'.length);
      const { start, end } = compare(13, base + startStem, base + endStem, 'Окончание ' + label + ' раньше начала.');
      const nameControl = base + (prefix === 'dtlPrevEmpl' ? 'tbEmployerName' : 'tbxSchoolName');
      const name = at(13, nameControl) || rows.get(13)?.get(nameControl)?.match.entries[0]?.raw || '';
      if (prefix === 'dtlPrevEmpl') {
        const control = dates.get(key).control;
        const original = rows.get(13)?.get(control)?.match.binding.historySource;
        const slot = original?.match(/^dtlPrevEmpl\/ctl(\d+)\//)?.[1];
        if (slot != null) representedJobs.add(Number(slot));
      } else {
        if (!ceacEmpty(name)) education.push({ name, nameControl, start });
        if (end && end.earliest <= todayKey && (!start || start.earliest <= end.latest)) {
          const latest = Math.min(end.latest, todayKey);
          lastEducationEnd = Math.max(lastEducationEnd ?? latest, latest);
        }
      }
      if (start && end && start.earliest <= end.latest) {
        const entry = { rank: 13, start, end };
        periods.push(entry);
        if (prefix === 'dtlPrevEduc') continuity.push(entry);
        timeline.segments.push({ ...entry, name, kind: prefix === 'dtlPrevEmpl' ? 'work' : 'education' });
      }
    }
    if (prefix === 'dtlPrevEmpl') {
      const current = period(12, 'EmpDateFrom');
      const currentIsWork = at(12, 'ddlPresentOccupation') !== 'S';
      if (current && current.earliest <= todayKey) {
        const entry = { rank: 12, start: current, end: { earliest: todayKey, latest: todayKey } };
        timeline.segments.push({ ...entry, name: at(12, 'tbxEmpSchName') || source('11.2'), kind: 'current' });
        if (currentIsWork) periods.push(entry);
      } else if (current) {
        timeline.notes.push('Дата начала текущей деятельности в будущем. Сверьте её с клиентом.');
      } else if (!ceacEmpty(source('11.2')) || at(12, 'tbxEmpSchName')) {
        timeline.notes.push('Уточните дату начала текущей деятельности.');
      }
      work.push(...periods);
    }
    periods.sort((a, b) => a.start.earliest - b.start.earliest);
    let previous;
    for (const entry of periods) {
      if (previous && entry.start.latest < previous.end.earliest) {
        activityNote(entry.rank, entry.start.date.control, 'Периоды ' + label + ' пересекаются. Сверьте даты или подтвердите параллельную деятельность.');
      }
      if (!previous || entry.end.latest > previous.end.latest) previous = entry;
    }
  }
  if (!isUnder14 && (at(13, 'rblPreviouslyEmployed') !== 'N' || rows.get(13)?.get('rblPreviouslyEmployed')?.onlyOlderWork)) {
    // Учитываем записи из опросника сверх количества строк в карте CEAC.
    const from = ['12.7', ...previousEmploymentSource.find(([[key]]) => key === 'EmpDateFrom:date').slice(1).map((id) => '@' + id)];
    for (const [index, ref] of historySections.dtlPrevEmpl.ends.entries()) {
      if (representedJobs.has(index)) continue;
      const start = employmentSourceRange(source(from[index]));
      const end = employmentSourceRange(source(ref));
      if (start && end && start.earliest <= end.latest) {
        const entry = { rank: 13, start, end };
        const name = source(['12.1', '@240', '@409'][index]);
        work.push(entry);
        timeline.segments.push({ ...entry, name, kind: 'work' });
      }
    }
  }
  if (!isUnder14) reviewWorkContinuity([...work, ...continuity], lastEducationEnd, todayKey, timeline, add);
  const school = /\b(?:school|college|lyceum|gymnasium|shkola|litsey|gimnaziya|kolledzh|tekhnikum|uchilishche)\b|(?:^|[^\p{L}])(?:школ|лице[йя]|гимнази|колледж|техникум|училищ)/iu;
  const higher = /\b(?:university|academy|institute|universitet|akademiya|institut)\b|(?:^|[^\p{L}])(?:университет|академи|институт)/iu;
  const birth = period(1, 'DOB');
  const startedAtSchoolAge = birth && education.some(({ start }) => start
    && start.latest >= shiftCalendarMonths(birth.earliest, 180) && start.earliest < shiftCalendarMonths(birth.latest, 204));
  if (education.length && !education.some(({ name }) => school.test(name) && !higher.test(name)) && !startedAtSchoolAge) {
    const note = 'В списке учёбы не найдена школа или колледж. Уточните, нужно ли добавить эту запись.';
    timeline.notes.push(note);
    for (const { nameControl } of education) add(13, nameControl, note);
  }
  for (const key of dates.keys()) {
    if (!/^11\|DListSpouse\/ctl\d+\/DomEnd:date$/.test(key)) continue;
    const base = key.replace(/^11\||DomEnd:date$/g, '');
    compare(11, base + 'Dom', base + 'DomEnd', 'Дата окончания брака раньше даты его заключения.');
  }
  const arrival = period(3, 'TRAVEL');
  const i20 = i20Match?.page?.values;
  if (!arrival || !i20 || !rows.get(3)?.get('ddlTRAVEL_DTEDay')?.i20?.documentDates) return timeline;
  const earliest = i20CalendarDate(i20.get('EARLIEST ADMISSION DATE'), true);
  const latest = [
    i20.get('START OF CLASSES'), i20.get('PROGRAM START/END DATE')?.split(/\s+[-–—]\s+/u)[0],
  ].map((text) => i20CalendarDate(text, true)).filter((date) => date != null);
  if (earliest != null && latest.length && earliest <= Math.min(...latest)
      && (arrival.latest < earliest || arrival.earliest > Math.min(...latest))) {
    add(3, arrival.date.control, 'Планируемая дата выходит за окно по датам I-20. Сверьте её с клиентом.', true);
  }
  return timeline;
}

function employmentSourceRange(value) {
  if (ceacEmpty(value)) return null;
  const time = i20CalendarDate(value);
  if (time != null) return { earliest: time, latest: time };
  const partial = String(value).trim().match(/^(?:(0?[1-9]|1[0-2])[./-])?(\d{4})$/);
  if (!partial || !calendarDateKey(+partial[2], +partial[1] || 1, 1)) return null;
  return {
    earliest: Date.UTC(+partial[2], (+partial[1] || 1) - 1, 1),
    latest: Date.UTC(+partial[2], +partial[1] || 12, 0),
  };
}

function shiftCalendarMonths(timestamp, months) {
  const date = new Date(timestamp);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + months;
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return Date.UTC(year, month, Math.min(date.getUTCDate(), lastDay));
}

function reviewWorkContinuity(work, lastEducationEnd, today, timeline, add) {
  const boundary = shiftCalendarMonths(today, -60);
  timeline.fiveYearBoundary = boundary;
  timeline.boundary = boundary;
  const periods = work.filter(({ start, end }) => start.earliest <= today
    && end.earliest <= today && end.latest >= boundary)
    .sort((a, b) => a.start.earliest - b.start.earliest || b.end.latest - a.end.latest);
  let coveredUntil = boundary;
  let previous;
  const addGap = (next, end, message) => {
    if (end <= coveredUntil) return;
    const start = coveredUntil;
    const long = end > shiftCalendarMonths(start, 6);
    timeline.gaps.push({ start, end, severity: long ? 'long' : 'short', message: long ? message : '' });
    if (!long) return;
    if (previous?.end.date) add(previous.rank, previous.end.date.control, message);
    else if (next?.start.date && next.rank !== 12) add(next.rank, next.start.date.control, message);
  };
  for (const period of periods) {
    if (period.start.earliest > coveredUntil) addGap(period, period.start.earliest, previous
      ? 'Между местами работы больше 6 месяцев. Уточните деятельность в этот период.'
      : 'До начала работы в проверяемом периоде больше 6 месяцев. Уточните деятельность в это время.');
    const end = Math.min(period.end.latest, today);
    if (end > coveredUntil) {
      coveredUntil = end;
      previous = period;
    }
  }
  if (today > coveredUntil) {
    addGap(null, today, previous
      ? 'После окончания работы до сегодняшнего дня больше 6 месяцев. Уточните деятельность в этот период.'
      : 'В проверяемом периоде больше 6 месяцев без дат работы. Уточните деятельность и даты.');
  }
}

function reviewContacts(rows, at, add) {
  const workPhones = new Map();
  for (const [rank, control, name] of [
    [12, 'tbxWORK_EDUC_TEL', 'tbxEmpSchName'],
    ...[...(rows.get(13)?.keys() ?? [])].filter((key) => /\/tbEmployerPhone$/.test(key))
      .map((key) => [13, key, key.replace(/tbEmployerPhone$/, 'tbEmployerName')]),
  ]) {
    const phone = at(rank, control).replace(/\D/g, '');
    const employer = questionnaireKeyText(at(rank, name));
    if (!phone || !employer) continue;
    if (workPhones.has(phone) && workPhones.get(phone) !== employer) {
      add(rank, control, 'Такой же телефон указан у другого работодателя. Проверьте.');
    }
    workPhones.set(phone, employer);
  }
  const seenAddresses = new Set();
  const applicantSurname = ceacAlnumText(at(1, 'tbxAPP_SURNAME'));
  const homeCountry = questionnaireKeyText(at(6, 'ddlCountry'));
  const applicantPhones = new Set();
  const applicantEmails = new Set();
  for (const control of rows.get(6)?.keys() ?? []) {
    const value = at(6, control);
    if (/^(?:tbxAPP_(?:HOME|MOBILE|BUS)_TEL|dtlAddPhone\/ctl\d+\/tbxAddPhoneInfo)$/.test(control)) {
      applicantPhones.add(value.replace(/\D/g, ''));
    }
    if (/^(?:tbxAPP_EMAIL_ADDR|dtlAddEmail\/ctl\d+\/tbxAddEmailInfo)$/.test(control)) {
      applicantEmails.add(value.toLowerCase());
    }
  }
  applicantPhones.delete('');
  applicantEmails.delete('');
  for (const control of rows.get(15)?.keys() ?? []) {
    const value = at(15, control);
    if (/\/tbxADD_POC_SURNAME$/.test(control) && applicantSurname && ceacAlnumText(value) === applicantSurname) {
      add(15, control, 'Фамилия контакта совпадает с фамилией заявителя. Уточните, кем он ему приходится.');
    } else if (/\/tbxADD_POC_TEL$/.test(control) && applicantPhones.has(value.replace(/\D/g, ''))) {
      add(15, control, 'Телефон контакта совпадает с телефоном заявителя. Сверьте номер.');
    } else if (/\/tbxADD_POC_EMAIL_ADDR$/.test(control) && applicantEmails.has(value.toLowerCase())) {
      add(15, control, 'Email контакта совпадает с email заявителя. Сверьте адрес.');
    }
    if (/\/ddlADD_POC_ADDR_CTRY$/.test(control) && homeCountry && value
      && questionnaireKeyText(value) !== homeCountry) {
      add(15, control, 'Страна проживания контакта отличается от страны проживания заявителя. Сверьте адрес.');
    }
    if (!/\/tbxADD_POC_ADDR_LN1$/.test(control)) continue;
    const prefix = control.replace(/tbxADD_POC_ADDR_LN1$/, '');
    const street = at(15, control);
    const city = at(15, prefix + 'tbxADD_POC_ADDR_CITY');
    if (!street || !city) continue;
    const key = questionnaireKeyText([street, city, at(15, prefix + 'ddlADD_POC_ADDR_CTRY')].join('|'));
    if (seenAddresses.has(key)) add(15, control, 'У двух дополнительных контактов одинаковый адрес. Сверьте данные.');
    seenAddresses.add(key);
  }
}
