// Правила сопоставления и преобразования полей DS-160.
// DS-160 section number → technical control → questionnaire question.
// The first row of a repeatable block uses ctl00. Other rows need their own source answers.
const questionnaireBindings = {
  1: {
    tbxAPP_SURNAME: '1.2', tbxAPP_GIVEN_NAME: '1.3', tbxAPP_FULL_NAME_NATIVE: '1.4',
    rblOtherNames: '1.5', rblTelecodeQuestion: ['1.6', 'telecode'],
    ddlAPP_GENDER: '1.7', ddlAPP_MARITAL_STATUS: '1.8',
    'DOB:date': '1.9', tbxAPP_POB_CITY: '1.10', tbxAPP_POB_ST_PROVINCE: '1.11',
    ddlAPP_POB_CNTRY: ['1.12', 'country'],
  },
  2: {
    ddlAPP_NATL: ['2.1', 'nationality-country'], rblAPP_OTH_NATL_IND: '2.1.1',
    'dtlOTHER_NATL/ctl00/ddlOTHER_NATL': ['@66', 'nationality-country'],
    'dtlOTHER_NATL/ctl00/rblOTHER_PPT_IND': ['@67', 'passport-present'],
    'dtlOTHER_NATL/ctl00/tbxOTHER_PPT_NUM': ['@67', 'passport-number'],
    rblPermResOtherCntryInd: '2.4',
    'dtlOthPermResCntry/ctl00/ddlOthPermResCntry': ['2.4.1', 'residence-country'],
    tbxAPP_NATIONAL_ID: ['2.5', 'national-id'], tbxAPP_SSN1: ['2.6', 'ssn', 0],
    tbxAPP_SSN2: ['2.6', 'ssn', 1], tbxAPP_SSN3: ['2.6', 'ssn', 2],
    tbxAPP_TAX_ID: '2.7',
  },
  3: {
    'dlPrincipalAppTravel/ctl00/ddlPurposeOfTrip': ['3.1', 'visa-class'],
    'dlPrincipalAppTravel/ctl00/ddlOtherPurpose': ['3.1', 'visa-type'],
    'TRAVEL:date': '3.2',
    'ARRIVAL_US:date': '3.2',
    tbxTRAVEL_LOS: ['3.3', 'stay-count'], ddlTRAVEL_LOS_CD: ['3.3', 'stay-unit'],
    ddlWhoIsPaying: ['3.5', 'payer'],
    tbxStreetAddress1: [['3.4.2', '3.4.1'], 'street-address'],
    tbxCity: ['3.4.3', 'us-city'], ddlTravelState: ['3.4.4', 'us-state'], tbZIPCode: '3.4.5',
    ddlPayerRelationship: ['3.6', 'sponsor-relationship'],
    tbxPayerSurname: ['3.7', 'companion-name', 0], tbxPayerGivenName: ['3.7', 'companion-name', 1],
    tbxPayingCompany: '3.7', tbxPayerPhone: ['3.8', 'phone'], tbxPAYER_EMAIL_ADDR: '3.9',
    rblPayerAddrSameAsInd: '3.10', tbxPayerStreetAddress1: [['3.10.2', '3.10.1'], 'street-address'],
    tbxPayerStreetAddress2: '3.10.3', tbxPayerCity: '3.10.4', tbxPayerStateProvince: '3.10.5',
    tbxPayerPostalZIPCode: '3.10.6', ddlPayerCountry: ['3.10.7', 'country'],
  },
  4: {
    rblOtherPersonsTravelingWithYou: '3.11',
    'dlTravelCompanions/ctl00/tbxSurname': ['3.11.1', 'travel-companion-name', 1],
    'dlTravelCompanions/ctl00/tbxGivenName': ['3.11.1', 'travel-companion-name', 0],
    'dlTravelCompanions/ctl00/ddlTCRelationship': ['3.11.2', 'relationship'],
  },
  5: {
    rblPREV_US_TRAVEL_IND: '4.1', rblPREV_VISA_IND: '4.4',
    rblPREV_US_DRIVER_LIC_IND: '4.3',
    'dtlUS_DRIVER_LICENSE/ctl00/tbxUS_DRIVER_LICENSE': ['4.3.1', 'driver-license', 0],
    'dtlUS_DRIVER_LICENSE/ctl00/ddlUS_DRIVER_LICENSE_STATE': ['4.3.1', 'driver-license', 1],
    'PREV_VISA_ISSUED:date': '4.4.1', tbxPREV_VISA_FOIL_NUMBER: '4.4.2',
    rblPREV_VISA_SAME_TYPE_IND: '4.4.3',
    rblPREV_VISA_SAME_CNTRY_IND: ['4.4.4', 'same-visa-country'],
    rblPREV_VISA_TEN_PRINT_IND: '4.4.5', rblPREV_VISA_LOST_IND: '4.4.6',
    tbxPREV_VISA_LOST_YEAR: ['@110', 'year-with-explanation'], tbxPREV_VISA_LOST_EXPL: ['@110', 'loss-explanation'],
    rblPREV_VISA_CANCELLED_IND: '4.4.7', tbxPREV_VISA_CANCELLED_EXPL: '@113',
    // Both source questions cover only part of the wording of this DS-160 question.
    rblPREV_VISA_REFUSED_IND: [['4.5', '4.6'], 'refusal'],
    tbxPREV_VISA_REFUSED_EXPL: [['@397', '@116'], 'explanations'],
    rblIV_PETITION_IND: ['4.7', 'petition'],
    tbxIV_PETITION_EXPL: '@118',
  },
  6: {
    tbxAPP_ADDR_LN1: [['5.1.2', '5.1.1'], 'street-address'],
    tbxAPP_ADDR_LN2: '5.1.3', tbxAPP_ADDR_CITY: '5.1.4', tbxAPP_ADDR_STATE: '5.1.5',
    tbxAPP_ADDR_POSTAL_CD: '5.1.6', ddlCountry: ['5.1.7', 'country'],
    rblMailingAddrSame: ['5.2', 'mailing-address'],
    tbxMAILING_ADDR_LN1: [['5.2.2', '5.2.1'], 'street-address'],
    tbxMAILING_ADDR_LN2: '5.2.3', tbxMAILING_ADDR_CITY: '5.2.4', tbxMAILING_ADDR_STATE: '5.2.5',
    tbxMAILING_ADDR_POSTAL_CD: '5.2.6', ddlMailCountry: ['5.2.7', 'country'],
    tbxAPP_HOME_TEL: ['5.3', 'phone'], tbxAPP_MOBILE_TEL: ['5.4', 'phone'],
    tbxAPP_BUS_TEL: ['5.5', 'phone'], rblAddPhone: '5.5.1',
    tbxAPP_EMAIL_ADDR: '5.6', rblAddEmail: '5.6.1',
    rblAddSocial: ['5.7.1', 'social-additional-flag'],
  },
  7: {
    ddlPPT_TYPE: ['6.1', 'passport-type'],
    tbxPPT_NUM: ['6.2', 'passport-number'], tbxPPT_BOOK_NUM: '6.3', ddlPPT_ISSUED_CNTRY: ['6.4', 'country'],
    tbxPPT_ISSUED_IN_CITY: ['6.5', 'issuance-place', 1],
    tbxPPT_ISSUED_IN_STATE: '6.6',
    ddlPPT_ISSUED_IN_CNTRY: ['6.5', 'issuance-place', 0],
    'PPT_ISSUED:date': '6.7', 'PPT_EXPIRE:date': '6.8', rblLOST_PPT_IND: '6.9',
    'dtlLostPPT/ctl00/tbxLOST_PPT_NUM': ['6.9.1', 'passport-number'],
    'dtlLostPPT/ctl00/ddlLOST_PPT_NATL': ['6.9.2', 'country'],
    'dtlLostPPT/ctl00/tbxLOST_PPT_EXPL': '6.9.3',
  },
  8: {
    tbxUS_POC_SURNAME: '7.1', tbxUS_POC_GIVEN_NAME: '7.2', tbxUS_POC_ORGANIZATION: '7.3', tbxUS_POC_ORG_NAME: '7.3',
    ddlUS_POC_REL_TO_APP: ['7.4', 'contact-relationship'],
    tbxUS_POC_ADDR_LN1: [['7.5.2', '7.5.1'], 'street-address'],
    tbxUS_POC_ADDR_CITY: '7.5.3', ddlUS_POC_ADDR_STATE: ['7.5.4', 'us-state'],
    tbxUS_POC_ADDR_POSTAL_CD: '7.5.5', tbxUS_POC_HOME_TEL: ['7.6', 'phone'],
    tbxUS_POC_EMAIL_ADDR: '7.7',
  },
  9: {
    tbxFATHER_SURNAME: '8.1', tbxFATHER_GIVEN_NAME: '8.2', 'FathersDOB:date': '8.3',
    rblFATHER_LIVE_IN_US_IND: '8.4', ddlFATHER_US_STATUS: ['8.4.1', 'relative-status'],
    tbxMOTHER_SURNAME: '8.5', tbxMOTHER_GIVEN_NAME: '8.6',
    'MothersDOB:date': '8.7', rblMOTHER_LIVE_IN_US_IND: '8.8', ddlMOTHER_US_STATUS: ['8.8.1', 'relative-status'],
    rblUS_IMMED_RELATIVE_IND: '8.9', rblUS_OTHER_RELATIVE_IND: '8.10',
    'dlUSRelatives/ctl00/tbxUS_REL_SURNAME': '8.9.1', 'dlUSRelatives/ctl00/tbxUS_REL_GIVEN_NAME': '8.9.2',
    'dlUSRelatives/ctl00/ddlUS_REL_TYPE': ['8.9.3', 'relationship'],
    'dlUSRelatives/ctl00/ddlUS_REL_STATUS': ['8.9.4', 'relative-status'],
  },
  10: {
    tbxSpouseSurname: '9.1', tbxSpouseGivenName: '9.2', 'DOB:date': '9.3',
    ddlSpouseNatDropDownList: ['9.4', 'country'], tbxSpousePOBCity: '9.5',
    ddlSpousePOBCountry: ['9.6', 'country'], ddlSpouseAddressType: ['9.7', 'spouse-address'],
  },
  11: {
    'DListSpouse/ctl00/tbxSURNAME': '10.2', 'DListSpouse/ctl00/tbxGIVEN_NAME': '10.3',
    'DListSpouse/ctl00/DOB:date': '10.4', 'DListSpouse/ctl00/tbxSpousePOBCity': '10.6',
    'DListSpouse/ctl00/ddlSpousePOBCountry': ['10.5', 'country'], 'DListSpouse/ctl00/Dom:date': '10.7',
    'DListSpouse/ctl00/DomEnd:date': '10.8', 'DListSpouse/ctl00/tbxHowMarriageEnded': ['10.9', 'marriage-ended'],
    'DListSpouse/ctl00/ddlMarriageEnded_CNTRY': ['10.10', 'country'],
  },
  12: {
    ddlPresentOccupation: ['11.1', 'occupation'], tbxEmpSchName: '11.2',
    tbxExplainOtherPresentOccupation: ['11.1', 'occupation-explanation'],
    tbxEmpSchAddr1: [['11.3.2', '11.3.1'], 'street-address'],
    tbxEmpSchAddr2: '11.3.3', tbxEmpSchCity: '11.3.4', tbxWORK_EDUC_ADDR_STATE: '11.3.5',
    tbxWORK_EDUC_ADDR_POSTAL_CD: '11.3.6', ddlEmpSchCountry: ['11.3.7', 'country'],
    tbxWORK_EDUC_TEL: ['11.4', 'phone'], 'EmpDateFrom:date': '11.5',
    tbxCURR_MONTHLY_SALARY: ['11.6', 'monthly-income'], tbxDescribeDuties: '11.7',
  },
  13: {
    'dtlPrevEmpl/ctl00/tbEmployerName': '12.1',
    'dtlPrevEmpl/ctl00/tbEmployerStreetAddress1': [['12.2.2', '12.1.1'], 'street-address'],
    'dtlPrevEmpl/ctl00/tbEmployerStreetAddress2': '12.2.3',
    'dtlPrevEmpl/ctl00/tbEmployerCity': '12.2.4',
    'dtlPrevEmpl/ctl00/tbxPREV_EMPL_ADDR_STATE': '12.2.5',
    'dtlPrevEmpl/ctl00/tbxPREV_EMPL_ADDR_POSTAL_CD': '12.2.6',
    'dtlPrevEmpl/ctl00/DropDownList2': ['12.2.7', 'country'],
    'dtlPrevEmpl/ctl00/tbEmployerPhone': ['12.3', 'phone'],
    'dtlPrevEmpl/ctl00/tbJobTitle': '12.4',
    'dtlPrevEmpl/ctl00/tbSupervisorSurname': '12.5',
    'dtlPrevEmpl/ctl00/tbSupervisorGivenName': '12.6',
    'dtlPrevEmpl/ctl00/EmpDateFrom:date': '12.7', 'dtlPrevEmpl/ctl00/EmpDateTo:date': '12.8',
    'dtlPrevEmpl/ctl00/tbDescribeDuties': '12.9',
    'dtlPrevEduc/ctl00/tbxSchoolName': '13.1',
    'dtlPrevEduc/ctl00/tbxSchoolAddr1': [['13.2.2', '13.2.1'], 'street-address'],
    'dtlPrevEduc/ctl00/tbxSchoolCity': '13.2.3',
    'dtlPrevEduc/ctl00/tbxEDUC_INST_ADDR_STATE': '13.2.4',
    'dtlPrevEduc/ctl00/tbxEDUC_INST_POSTAL_CD': '13.2.5',
    'dtlPrevEduc/ctl00/ddlSchoolCountry': ['13.2.6', 'country'],
    'dtlPrevEduc/ctl00/tbxSchoolCourseOfStudy': ['13.3', 'course-of-study'],
    'dtlPrevEduc/ctl00/SchoolFrom:date': '13.4', 'dtlPrevEduc/ctl00/SchoolTo:date': '13.5',
  },
  14: {
    rblCLAN_TRIBE_IND: ['@288', 'default-no', undefined, /клан|племен/i],
    tbxCLAN_TRIBE_NAME: '@289',
    'dtlLANGUAGES/ctl00/tbxLANGUAGE_NAME': ['@290', 'single-item', undefined, /языками/i],
    'dtlCountriesVisited/ctl00/ddlCOUNTRIES_VISITED': ['14.2', 'single-country'],
    rblORGANIZATION_IND: ['14.3', 'organization-answer'],
    'dtlORGANIZATIONS/ctl00/tbxORGANIZATION_NAME': ['14.3', 'organization-details'],
    rblSPECIALIZED_SKILLS_IND: '14.4', tbxSPECIALIZED_SKILLS_EXPL: '@294',
    rblMILITARY_SERVICE_IND: ['14.5', 'default-no'],
    'dtlMILITARY_SERVICE/ctl00/ddlMILITARY_SVC_CNTRY': ['14.5.1', 'country'],
    'dtlMILITARY_SERVICE/ctl00/tbxMILITARY_SVC_BRANCH': '14.5.2',
    'dtlMILITARY_SERVICE/ctl00/tbxMILITARY_SVC_RANK': '14.5.3',
    'dtlMILITARY_SERVICE/ctl00/tbxMILITARY_SVC_SPECIALTY': '14.5.4',
    'dtlMILITARY_SERVICE/ctl00/MILITARY_SVC_FROM:date': '14.5.5',
    'dtlMILITARY_SERVICE/ctl00/MILITARY_SVC_TO:date': '14.5.6',
    rblINSURGENT_ORG_IND: ['14.6', 'default-no'], tbxINSURGENT_ORG_EXPL: '@303',
  },
  15: {},
  16: {
    tbxSevisID: ['16.1', 'sevis'], tbxNameOfSchool: '16.2',
    tbxSchoolCourseOfStudy: [['@329', '@330'], 'same-answer'],
    tbxSchoolStreetAddress1: [['16.4.2', '16.4.1'], 'street-address'],
    tbxSchoolCity: ['16.4.3', 'us-city'], ddlSchoolState: ['16.4.4', 'us-state'], tbxSchoolZIPCode: '16.4.5',
  },
};

// The archive contains these control names. Keep the comparison visible for the specialist.
const ceacSecurityBindings = [
  [17, 336, ['Disease', 'Disorder', 'Druguser']],
  [18, 342, ['Arrested', 'ControlledSubstances', 'Prostitution', 'MoneyLaundering', 'HumanTrafficking', 'AssistedSevereTrafficking', 'HumanTraffickingRelated']],
  [19, 356, ['IllegalActivity', 'TerroristActivity', 'TerroristSupport', 'TerroristOrg', 'TerroristRel', 'Genocide', 'Torture', 'ExViolence',
    'ChildSoldier', 'ReligiousFreedom', 'PopulationControls', 'Transplant']],
  [20, 380, ['ImmigrationFraud', 'Deport']],
  [21, 384, ['ChildCustody', 'VotingViolation', 'RenounceExp']],
];
for (const [rank, first, controls] of ceacSecurityBindings) {
  questionnaireBindings[rank] = {};
  controls.forEach((name, index) => {
    const questionId = first + 2 * index;
    questionnaireBindings[rank]['rbl' + name] = ['@' + questionId, 'security-answer', '@' + (questionId + 1)];
    const explain = name === 'Deport' ? 'Deport_EXPL' : name;
    questionnaireBindings[rank]['tbx' + explain] = ['@' + (questionId + 1), 'security-explanation', 'rbl' + name];
  });
}

const additionalContactReferences = [
  ['tbxADD_POC_SURNAME', '15.1', '15.6'],
  ['tbxADD_POC_GIVEN_NAME', '15.2', '15.7'],
  ['tbxADD_POC_ADDR_LN1', ['15.3.2', '15.3.1'], ['15.8.2', '15.8.1'], 'street-address'],
  ['tbxADD_POC_ADDR_LN2', '15.3.3', '15.8.3'],
  ['tbxADD_POC_ADDR_CITY', '15.3.4', '15.8.4'],
  ['tbxADD_POC_ADDR_STATE', '15.3.5', '15.8.5'],
  ['tbxADD_POC_ADDR_POSTAL_CD', '15.3.6', '15.8.6'],
  ['ddlADD_POC_ADDR_CTRY', '15.3.7', '15.8.7', 'country'],
  ['tbxADD_POC_TEL', '15.4', '15.9', 'phone'],
  ['tbxADD_POC_EMAIL_ADDR', '15.5', '15.10'],
];
for (const [control, first, second, mode] of additionalContactReferences) {
  for (const [index, reference] of [first, second].entries()) {
    questionnaireBindings[15][`dtlStudentAddPOC/ctl0${index}/${control}`] = mode ? [reference, mode] : reference;
  }
}

// The questionnaire gives these repeat rows separate IDs instead of question numbers.
const previousEmploymentSource = [
  [['tbEmployerName'], '240', '409'],
  [['tbEmployerStreetAddress1', 'street-address'], ['242', '241'], ['411', '410']],
  [['tbEmployerStreetAddress2'], '243', '412'],
  [['tbEmployerCity'], '244', '413'],
  [['tbxPREV_EMPL_ADDR_STATE'], '245', '414'],
  [['tbxPREV_EMPL_ADDR_POSTAL_CD'], '246', '415'],
  [['DropDownList2', 'country'], '247', '416'],
  [['tbEmployerPhone', 'phone'], '248', '417'],
  [['tbJobTitle'], '249', '418'],
  [['tbSupervisorSurname'], '250', '419'],
  [['tbSupervisorGivenName'], '251', '420'],
  [['EmpDateFrom:date'], '252', '421'],
  [['EmpDateTo:date'], '253', '422'],
  [['tbDescribeDuties'], '254', '423'],
];
const previousEducationSource = [
  [['tbxSchoolName'], '266', '278'],
  [['tbxSchoolAddr1', 'street-address'], ['268', '267'], ['280', '279']],
  [['tbxSchoolCity'], '269', '281'],
  [['tbxEDUC_INST_ADDR_STATE'], '270', '282'],
  [['tbxEDUC_INST_POSTAL_CD'], '271', '283'],
  [['ddlSchoolCountry', 'country'], '272', '284'],
  [['tbxSchoolCourseOfStudy'], '273', '285'],
  [['SchoolFrom:date'], '274', '286'],
  [['SchoolTo:date'], '275', '287'],
];
for (const [prefix, rows] of [['dtlPrevEmpl', previousEmploymentSource], ['dtlPrevEduc', previousEducationSource]]) {
  for (const [[control, mode], ...ids] of rows) {
    ids.forEach((id, index) => {
      const source = Array.isArray(id) ? id.map((item) => `@${item}`) : `@${id}`;
      questionnaireBindings[13][`${prefix}/ctl0${index + 1}/${control}`] = mode ? [source, mode] : source;
    });
  }
}

// Some controls in the source export only exposed their placeholder as a label.
const questionnaireQuestionLabels = {
  '1.9': 'Введите вашу дату рождения.*',
  '2.4.1': 'Если да, укажите в этом поле страну и основание пребывания в ней.',
  '3.2': 'Планируемая дата прибытия в США',
  '3.11.1': 'Фамилия и имя в соответствии с загранпаспортом',
  '3.11.2': 'Кем Вам приходится указанное лицо?',
  '5.3': 'Основной номер телефона',
  '5.4': 'Дополнительный номер телефона',
  '5.5': 'Рабочий номер телефона',
  '6.5': 'Страна и город, где паспорт был фактически выдан',
  '6.7': 'Дата выдачи', '6.8': 'Дата истечения',
  '8.1': 'Фамилия отца', '8.2': 'Имя отца', '8.3': 'Дата рождения отца',
  '8.5': 'Фамилия матери', '8.6': 'Имя матери', '8.7': 'Дата рождения матери',
  '9.1': 'Фамилия супруга(-и) (включая девичью) в соответствии с загранпаспортом',
  '9.2': 'Имя супруга(-и) в соответствии с загранпаспортом', '9.3': 'Дата рождения супруга(-и)',
  '11.4': 'Контактный номер телефона организации', '11.5': 'Дата начала текущей деятельности',
  '12.3': 'Номер телефона организации',
  '12.5': 'Фамилия руководителя на английском языке', '12.6': 'Имя руководителя на английском языке',
  '12.7': 'Дата начала работы', '12.8': 'Дата окончания работы',
  '13.4': 'Дата начала обучения', '13.5': 'Дата окончания обучения',
};

const questionnaireControl = (field) => {
  const control = String(field.name || field.id || '')
    .replace(/^.*?FormView1[_$]/i, '')
    .replace(/\$(?=.)/g, '/')
    .replace(/_(ctl\d+)_/gi, '/$1/');
  return /^rbl/i.test(control.split('/').pop()) ? control.replace(/_[01]$/, '') : control;
};

function questionnaireAliasControl(control) {
  const match = control.match(/^DListAlias\/ctl(\d+)\/tbx(SURNAME|GIVEN_NAME)$/i);
  return match && { aliasIndex: Number(match[1]), part: match[2].toUpperCase() === 'SURNAME' ? 0 : 1 };
}

function questionnaireAliasPairs(value) {
  if (emptyQuestionnaireAnswer(value)) return null;
  const entries = value.trim().split(/\s*(?:[,;]|\r?\n)\s*/);
  const name = "[A-Za-z]+(?:[-'’][A-Za-z]+)*";
  const pairPattern = new RegExp(`^(${name})\\s+(${name})$`);
  const compound = `${name}(?: +${name})*`;
  const compoundPattern = new RegExp(`^(${compound})\\s*\\|\\s*(${compound})$`);
  const pairs = entries.map((entry) => (entry.match(pairPattern) || entry.match(compoundPattern))?.slice(1));
  return pairs.every(Boolean) ? pairs : null;
}

function questionnaireAliasAnalysis(value, surname, givenNames) {
  const pairs = questionnaireAliasPairs(value);
  const firstEntry = String(value ?? '').trim().split(/[,;\r\n]/, 1)[0].trim();
  const firstPair = questionnaireAliasPairs(firstEntry)?.[0];
  if (firstEntry.includes('|')) return { pairs: pairs || (firstPair ? [firstPair] : []), partial: !pairs && Boolean(firstPair) };

  const tokens = firstEntry.split(/\s+/, 2);
  if (tokens.length === 2 && tokens.every((token) => /^[A-Za-z]+(?:[-'’][A-Za-z]+)*$/.test(token))) {
    const normalize = questionnaireKeyText;
    const names = normalize(givenNames).split(' ');
    const surnames = normalize(surname);
    const given = tokens.map((token) => names.includes(normalize(token)));
    const family = tokens.map((token) => normalize(token) === surnames);
    let givenIndex;
    if (given[0] !== given[1]) givenIndex = given[0] ? 0 : 1;
    else if (family[0] !== family[1]) givenIndex = family[0] ? 1 : 0;
    if (givenIndex !== undefined && !family[givenIndex] && !given[1 - givenIndex]) {
      return { pairs: [[tokens[1 - givenIndex], tokens[givenIndex]], ...(pairs?.slice(1) || [])], partial: !pairs };
    }
  }
  return { pairs: pairs || (firstPair ? [firstPair] : []), partial: !pairs && Boolean(firstPair) };
}

const questionnaireKeyText = (value) => String(value ?? '').trim().toLowerCase()
  .replace(/[’‘]/g, "'").replace(/ё/g, 'е').replace(/\s+/g, ' ');

// Common given names and passport spellings. Ambiguous pairs still need confirmation.
const travelCompanionGivenNames = new Set(`
  adam adil aida aidar aigul aigerim aizada akmal albert aleksandr aleksandra aleksei aleksey alex alexander alexandra alexei alexey
  alina aliya alisher anastasia anastasiia anastasiya andrei andrey anna anton antonina artem artiom artur ayana azamat aziz
  bakhtiyor boris daniel daniil darya daria denis diana dmitri dmitrii dmitry eduard ekaterina elena elizaveta elmira
  evgeni evgenia evgenii evgeniya evgeny fyodor fedor galina gennady georgi georgy grigory igor ilia ilya inna irina iryna ivan
  karina katarina kateryna kirill konstantin ksenia kseniia kseniya larisa lev lidiia liliia liudmila lubov liubov lyubov maksim
  marina maria mariia mariya mark matvei matvey maxim mikhail nadezhda natalia nataliia nataliya natalya nikita nikolai nikolay
  nurbol oleg olena oleksandr oleksandra oleksii olga oksana pavel petr polina pyotr raisa roman rustam sabina semen sergei sergey
  sofia sofiia sofiya stanislav svetlana tamara tatiana tatyana timur valeriy valery viktor viktoriia viktoriya vladimir yelena
  yulia yuliia yury yurii yuri yuriy yusuf zahra zarina zhanar zhanna zoia zoya

  абдулла аида айгуль айгерим айдар акмаль александр александра алексей алина алия алишер анастасия андрей анна антон артем артур
  азамат азиз бахтиер борис валерий виктор виктория владимир галина георгий григорий дарья даниил денис диана дмитрий евгений евгения
  екатерина елена елизавета жанна зарина зоя игорь илья инна ирина иван карина катерина кирилл константин ксения лариса лев лидия
  лилия любовь людмила максим марина мария марк матвей михаил надежда наталия наталья никита николай олег олена олександр ольга
  оксана павел петр полина раиса роман рустам сабина светлана семен сергей софия станислав тамара татьяна тимур федор эдуард эльмира юлия юрий
  данило іван ірина катерина лідія максим марія микола олексій петро сергій юрій

  alexis alice alicia amanda amy ana anais andré andrea andrew angela anne antonio beatriz ben benjamin carlos carmen cassandra
  charles charlotte christina christopher clara daniela david diego dominic edward eleanor elisa elizabeth ella emily emma eric ethan
  felix fernando francesca francis francois franz gabriel george giovanni giulia guy hannah hans harry helen henry ines isabel isabella
  jack jacob james jane janet jason jean jeanne jessica joan joana john jonas jonathan jose joseph juan julia julian julie laura
  leon leonardo leticia lia liam lisa louis louise luca lucas lucia luis manuel margaret mario marta martin mason martha
  marie mary mateo mia michael miguel monica nancy nick nicolas noah oliver olivia oscar patrick paula pedro peter philip
  raquel rebecca ricardo richard robert rosa ruth sam samuel sarah sean silvia simon sophia stephen susan thomas
  tom valentina valeria vanessa victor victoria vincent william wilhelm xavier yvonne zoe

  abdullah ahmad ahmed aisha ali amina amir aram armen arman arjun amit ananya arnav aruzhan asad ayse davit emine emre
  fatima gul gulnar hanna hassan hayk hussein ibrahim jazmin jiho jiwon karim leila leyla linh mahmoud mehmet mina
  mohammad mohammed mustafa narek noor nuray omar priya rahul rashid reza sabah sanjay selim tigran timucin vikram
  xiaoming xiaoyu yijun yuki yuna
  artsiom artsem artyom lizaveta katsiaryna dzmitry dzmity navum yauhen yauheniya yauheni dzianis vadzim volha iryna larysa
  liudmila natallia sviatlana tatstsiana uladzimir aleh aliaksandr aliaksei aliaksandra andrei anastasiya anton maksim marharyta
  maryia nataliya nina olga pavel petr polina roman syarhei sergey stanislav tatyana vadim valery viktar viktoryia yahor yaroslav
  zhanna zinaida mikhail mikita nadezhda nikita nikolai oleg oksana raisa semen sofia svetlana tamara timur viktor vladimir yulia yury
  veranika hanna ilya ivan kiryl kristina valeryia dziyana yuliya

  арцём арцем лізавета кацярына дзмітрый дзмітры навум яўген яўгенія дзяніс вадзім вольга ірына ларыса людміла наталля святлана
  таццяна уладзімір алег аляксандр аляксей андрэй анастасія антон максім маргарыта марыя ніна ольга павел пётр паліна раман сяргей
  станислав ягор яраслаў жанна зінаіда міхаіл мікіта
`.trim().split(/\s+/u).map(travelCompanionNameKey));
const travelCompanionSurnameEnding = /(?:chev|chuk|czuk|dze|enko|enka|anka|ets|avets|ovets|eva|ev|eu|yeu|ayeu|au|ou|ian|ic|ich|vich|iuk|ovich|ovych|ov|ova|oglu|shvili|ska|skaya|ski|skiy|sky|son|yan|yuk|zade|чук|дзе|енко|энка|анка|ец|авец|ева|ев|еў|оў|аў|ова|ов|оглу|ская|ский|швили|ян|юк|віч)$/u;

function travelCompanionNameKey(value) {
  return questionnaireKeyText(value).normalize('NFD').replace(/([a-z])\p{M}+/gu, '$1').normalize('NFC');
}

function travelCompanionNameParts(value) {
  const words = String(value ?? '').trim().split(/\s+/u);
  if (words.length !== 2 || !words.every((word) => /^\p{L}[\p{L}\p{M}]*(?:[-'’]\p{L}[\p{L}\p{M}]*)*$/u.test(word))) return null;
  const keys = words.map(travelCompanionNameKey);
  const knownNames = keys.map((key) => key.split('-').every((part) => travelCompanionGivenNames.has(part)));
  if (knownNames[0] !== knownNames[1]) return knownNames[0] ? words : words.reverse();
  if (knownNames[0]) return null;
  const surname = keys.map((key) => {
    const ending = key.match(travelCompanionSurnameEnding)?.[0];
    return Boolean(ending && key.length >= ending.length + 2);
  });
  if (surname[0] === surname[1]) return null;
  return surname[1] ? words : words.reverse();
}

function findQuestionnaireBinding(field, section, control = questionnaireControl(field)) {
  const controls = questionnaireBindings[section];
  if (!controls) return null;
  if (section === 1) {
    const alias = questionnaireAliasControl(control);
    if (alias) return { number: '1.5.1', mode: 'other-name', ...alias };
  }
  if (section === 5) {
    const visit = control.match(/^dtlPREV_US_VISIT\/ctl(\d+)\/(?:ddl|tbx)PREV_US_VISIT_(DTEDay|DTEMonth|DTEYear|LOS|LOS_CD)$/i);
    if (visit && Number(visit[1]) < 5) {
      const part = { dteday: 'day', dtemonth: 'month', dteyear: 'year', los: 'count', los_cd: 'unit' }[visit[2].toLowerCase()];
      return { number: '4.2', mode: 'past-us-visit', part, visitIndex: Number(visit[1]),
        ...(['day', 'month', 'year'].includes(part) ? { dateKey: `past-visit-${visit[1]}`, datePart: part } : {}) };
    }
  }
  const list = control.match(/^([^/]+)\/ctl(\d+)\/([^/]+)$/);
  const source = list && {
    dtlAddPhone: ['@138', 'list-phone'], dtlAddEmail: ['@141', 'list-email'],
    dtlLANGUAGES: ['@290', 'list-language'], dtlCountriesVisited: ['14.2', 'list-country'],
    dtlSocial: ['5.7.1', list[3] === 'ddlSocialMedia' ? 'list-social-platform' : 'list-social-handle'],
    dtlAddSocial: ['5.7.1', list[3] === 'tbxAddSocialPlat' ? 'list-social-additional-platform' : 'list-social-additional-handle'],
  }[list[1]];
  if (source && Number(list[2]) < (ceacRepeatCounts[list[1]] ?? 0)) {
    return { number: source[0], mode: source[1], part: Number(list[2]) };
  }
  const date = control.match(/^(.*\/)?(?:ddl|tbx|txt|tb)(.+?)(?:_DTE)?(Day|Month|Year)$/);
  const dateKey = date && `${date[1] || ''}${date[2]}:date`;
  if (dateKey && controls[dateKey]) return {
    number: controls[dateKey], mode: `date-${date[3].toLowerCase()}`, dateKey,
  };
  if (!Object.hasOwn(controls, control)) return null;
  const [number, mode, part, questionFilter] = [controls[control]].flat();
  return { number, mode, part, questionFilter };
}

const emptyQuestionnaireAnswer = (value) => /^(?:\[не заполнено\])?$/i.test(String(value ?? '').trim());

const questionnaireCountries = {
  азербайджан: 'AZERBAIJAN', армения: 'ARMENIA', барбадос: 'BARBADOS',
  беларусь: 'BELARUS', 'республика беларусь': 'BELARUS', белоруссия: 'BELARUS',
  болгария: 'BULGARIA', венгрия: 'HUNGARY', германия: 'GERMANY', грузия: 'GEORGIA',
  дания: 'DENMARK', израиль: 'ISRAEL', индия: 'INDIA', индонезия: 'INDONESIA',
  испания: 'SPAIN', италия: 'ITALY', казахстан: 'KAZAKHSTAN', камбоджа: 'CAMBODIA',
  камерун: 'CAMEROON', канада: 'CANADA', кипр: 'CYPRUS', киргизия: 'KYRGYZSTAN',
  кыргызстан: 'KYRGYZSTAN', китай: 'CHINA', латвия: 'LATVIA', литва: 'LITHUANIA',
  мальдивы: 'MALDIVES', марокко: 'MOROCCO', мексика: 'MEXICO', молдова: 'MOLDOVA',
  нидерланды: 'NETHERLANDS', норвегия: 'NORWAY', оаэ: 'UNITED ARAB EMIRATES',
  польша: 'POLAND', россия: 'RUSSIA', 'российская федерация': 'RUSSIA', рф: 'RUSSIA',
  сербия: 'SERBIA', словакия: 'SLOVAKIA', сша: 'UNITED STATES', таджикистан: 'TAJIKISTAN',
  тайланд: 'THAILAND', таиланд: 'THAILAND', туркменистан: 'TURKMENISTAN', турция: 'TURKEY',
  узбекистан: 'UZBEKISTAN', украина: 'UKRAINE', финляндия: 'FINLAND',
  черногория: 'MONTENEGRO', чехия: 'CZECH REPUBLIC', эстония: 'ESTONIA',
  'южная корея': 'KOREA, REPUBLIC OF (SOUTH)', зимбабве: 'ZIMBABWE',
};

const questionnaireChoices = {
  'marriage-ended': { развод: 'DIVORCE', 'признание недействительным': 'ANNULMENT' },
  'visa-class': { 'f1 - учебная виза': 'F', 'b1/b2 - туристическая виза': 'B', f1: 'F', 'b1/b2': 'B' },
  'visa-type': { 'f1 - учебная виза': 'F1-F1', 'b1/b2 - туристическая виза': 'B1-B2', f1: 'F1-F1', 'b1/b2': 'B1-B2' },
  payer: {
    'я оплачиваю поездку самостоятельно': 'S', 'оплачивает мой работодатель': 'P',
    'мой спонсор - другой человек': 'O', 'спонсор - работодатель из сша': 'U',
    'другая компания или организация': 'C',
  },
  'mailing-address': {
    да: 'Y', нет: 'N',
    'совпадает с фактическим адресом проживания': 'Y', 'указать другой адрес для получения корреспонденции': 'N',
  },
  'spouse-address': {
    'совпадает с фактическим': 'H', 'совпадает с адресом для получения корреспонденции': 'M',
    неизвестен: 'D', 'укажу отдельный адрес': 'O',
  },
  relationship: {
    отец: 'P', мать: 'P', родитель: 'P', муж: 'S', жена: 'S', супруг: 'S', супруга: 'S',
    сын: 'C', дочь: 'C', ребенок: 'C', родственник: 'R', друг: 'F', подруга: 'F',
    'деловой партнер': 'B', другое: 'O',
  },
  'sponsor-relationship': {
    ребенок: 'CHILD', родитель: 'PARENT', 'супруг/супруга': 'SPOUSE',
    друг: 'FRIEND', 'другой родственник': 'OTHER RELATIVE', другое: 'OTHER',
  },
  'contact-relationship': { 'представитель школы': 'SCHOOL OFFICIAL' },
  'relative-status': {
    'постоянный резидент': 'U.S. LEGAL PERMANENT RESIDENT (LPR)',
    студент: 'NONIMMIGRANT', 'туристический статус': 'NONIMMIGRANT',
  },
  'us-city': {
    атланта: 'Atlanta', бостон: 'Boston', даллас: 'Dallas', денвер: 'Denver', индианаполис: 'Indianapolis',
    'лос-анджелес': 'Los Angeles', майами: 'Miami', майми: 'Miami', ньюарк: 'Newark',
    'нью-йорк': 'New York', орландо: 'Orlando', остин: 'Austin', 'сан-диего': 'San Diego',
    'сан-франциско': 'San Francisco', сиэтл: 'Seattle', 'солт-лейк сити': 'Salt Lake City',
    тампа: 'Tampa', филадельфия: 'Philadelphia', хьюстон: 'Houston', чикаго: 'Chicago',
  },
  'us-state': {
    калифорния: 'CALIFORNIA', флорида: 'FLORIDA', техас: 'TEXAS', вашингтон: 'WASHINGTON',
    'нью-йорк': 'NEW YORK', массачусетс: 'MASSACHUSETTS', иллинойс: 'ILLINOIS',
    колорадо: 'COLORADO', джорджия: 'GEORGIA', 'нью-джерси': 'NEW JERSEY',
    пенсильвания: 'PENNSYLVANIA', юта: 'UTAH', индиана: 'INDIANA',
  },
  occupation: {
    образование: 'ED', учитель: 'ED', преподаватель: 'ED', юриспруденция: 'LP', юрист: 'LP', адвокат: 'LP',
    студент: 'S', студентка: 'S', учащийся: 'S', учащаяся: 'S', школьник: 'S', школьница: 'S',
    бизнес: 'B', предприниматель: 'B', предпринимательница: 'B', 'индивидуальный предприниматель': 'B', ип: 'B',
    'не работаю': 'N', 'не работает': 'N', 'не трудоустроен': 'N', 'не трудоустроена': 'N',
    безработный: 'N', безработная: 'N', 'временно не работаю': 'N',
    пенсионер: 'RT', пенсионерка: 'RT', 'на пенсии': 'RT', медицина: 'MH', врач: 'MH', доктор: 'MH',
    медсестра: 'MH', медбрат: 'MH', хирург: 'MH', терапевт: 'MH', стоматолог: 'MH',
    домохозяйка: 'H', домохозяин: 'H', инженер: 'EN', программирование: 'CS', программист: 'CS',
  },
};

function occupationChoice(value, field) {
  const key = questionnaireKeyText(value).replace(/[.!]+$/u, '').trim();
  return ownChoice(questionnaireChoices.occupation, key)
    ?? field.options?.find(({ label }) => questionnaireKeyText(label) === key)?.value
    ?? (/^врач[-–][а-яё]+$/iu.test(key) ? 'MH' : 'O');
}

const incomeCurrencyLabel = '[A-Z]{3}|(?:руб(?:лей|ля|ль)?|[рp])\\.?|тенге|доллар(?:ов|а)?|евро|сом(?:ов|они)?|сум(?:ов)?|дирхам(?:ов|а)?|лари|фунт(?:ов|а)?|юан(?:ь|ей|я)|[₽$€₸£¥₹₺₩₴₪₫₱₦฿]';
const incomeCurrencyPrefix = new RegExp('^(?:' + incomeCurrencyLabel + ')\\s*(?=\\d)', 'iu');
const incomeCurrencySuffix = new RegExp('(?<=\\d)\\s*(?:' + incomeCurrencyLabel + ')$', 'iu');
function monthlyIncomeAmount(value) {
  const amount = String(value ?? '').trim().replace(/\s*(?:в месяц|\/\s*мес\.?|per month|monthly)$/iu, '').trim()
    .replace(incomeCurrencyPrefix, '').replace(incomeCurrencySuffix, '').trim().replace(/\p{Zs}/gu, ' ');
  const whole = amount.replace(/[.,]00$/, '');
  if (!/^(?:\d+|\d{1,3}([ ,.])\d{3}(?:\1\d{3})*)$/u.test(whole)) return '';
  return whole.replace(/[ ,.]/g, '');
}

function questionnaireAnswerPart(raw, mode, partial) {
  if (!mode?.startsWith('date-')) return raw;
  if (ceacEmpty(raw)) return '';
  const date = String(raw).trim();
  const dmy = date.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  const ymd = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!dmy && !ymd) {
    const monthYear = date.match(/^(0?[1-9]|1[0-2])[./-](\d{4})$/);
    if (monthYear && partial?.includes('month') && !partial.includes('day')) {
      return { 'date-day': '', 'date-month': monthYear[1], 'date-year': monthYear[2] }[mode];
    }
    if (/^\d{4}$/.test(date) && partial?.length === 1 && partial[0] === 'year') return mode === 'date-year' ? date : '';
    return raw;
  }
  return dmy ? dmy[{ 'date-day': 1, 'date-month': 2, 'date-year': 3 }[mode]]
    : ymd[{ 'date-day': 3, 'date-month': 2, 'date-year': 1 }[mode]];
}

function pastUsVisit(value, index) {
  const item = value.split(/\s*(?:;|\r?\n)\s*|\s+(?=\d+\)\s*)/)
    .filter((line) => line.trim())[index]?.replace(/^\s*(?:\d+\)\s*|\d+\.\s+)/, '').trim();
  if (!item) return null;
  const parts = item.match(/^(\d{1,2})\s+([а-яё]+)\s+(\d{4})(?:\s*г\.?)?\s*[,—–-]\s*(.+)$/iu)
    || item.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})\s*[,—–-]\s*(.+)$/u);
  if (!parts) return null;
  const months = 'января февраля марта апреля мая июня июля августа сентября октября ноября декабря'.split(' ');
  const month = /^\d+$/.test(parts[2]) ? Number(parts[2]) : months.indexOf(questionnaireKeyText(parts[2])) + 1;
  const day = Number(parts[1]);
  const year = Number(parts[3]);
  if (!year || month < 1 || month > 12 || day < 1 || day > new Date(Date.UTC(year, month, 0)).getUTCDate()) return null;
  const stay = parts[4].trim().replace(/\.$/, '');
  const count = normalizeQuestionnaireValue({}, [stay], { mode: 'stay-count' });
  const unit = /^(?:меньше|менее|до)\s+24\s+час(?:ов|а)?$|^less than 24 hours$/i.test(stay)
    ? 'H' : normalizeQuestionnaireValue({}, [stay], { mode: 'stay-unit' });
  if (!unit) return null;
  return { day: String(day).padStart(2, '0'), month: 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ')[month - 1],
    year: parts[3], count, unit };
}

const usLicenseStateCodes = new Map(
  ('AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|DC District of Columbia|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming|AS American Samoa|GU Guam|PR Puerto Rico|VI U.S. Virgin Islands')
    .split('|').flatMap((record) => [[record.slice(0, 2).toLowerCase(), record.slice(0, 2)], [record.slice(3).toLowerCase(), record.slice(0, 2)]]),
);
const licenseState = (text) => {
  const key = questionnaireKeyText(text).replace(/^(?:штат|state(?: of)?)\s*[:=-]?\s+/i, '');
  const alias = ownChoice(questionnaireChoices['us-state'], key) || key;
  return usLicenseStateCodes.get(alias.toLowerCase()) || '';
};
function driverLicenseParts(value) {
  const unknown = /^(?:\[не заполнено\]|отсутствует|нет|не знаю|не помню|unknown|n\/a|[-—])?$/i;
  const text = value.trim().replace(/^(?:номер(?: прав)?|license(?: number)?)\s*[:№]\s*/i, '');
  const stateOnly = licenseState(text);
  if (stateOnly || unknown.test(text)) return { number: '', state: stateOnly, unknown: true };
  const pair = text.match(/^(.+?)\s*[,;\n]\s*(.+)$/u);
  if (pair) {
    const number = pair[1].trim();
    return { number: /^(?=.*\d)[\p{L}\d-]+$/u.test(number) ? number : '', state: licenseState(pair[2]), unknown: unknown.test(number) };
  }
  const space = text.indexOf(' ');
  if (space > -1) return driverLicenseParts(text.slice(0, space) + ',' + text.slice(space + 1));
  return { number: /^(?=.*\d)[\p{L}\d-]+$/u.test(text) ? text : '', state: '', unknown: false };
}

function splitVisaLoss(value) {
  const found = value.match(/(?:^|[^\d])((?:19|20)\d{2})(?!\d)/);
  if (!found) return { year: '', explanation: value };
  const at = found.index + found[0].length - 4;
  const before = value.slice(0, at).trim();
  const after = value.slice(at + 4)
    .replace(/^\s*(?:г(?:од[ау]?)?\.?|year)(?=\s|[.,:;—–-]|$)/i, '').replace(/^[\s.,:;—–-]+/, '');
  const prefix = /^(?:год[:\s]*|в|in)?$/i.test(before) ? '' : before
    .replace(/[\s,:;\-—–]+$/, '').replace(/\s+(?:в|in)$/i, '');
  return { year: found[1], explanation: [prefix, after].filter(Boolean).join(' ').trim() };
}

function organizationParticipation(value) {
  const text = String(value ?? '').trim();
  if (ceacEmpty(text) || /^(?:нет|no|n)[.!?]*$/iu.test(text)) return 'N';
  return /^y[.!?]*$/iu.test(text) || [...text].length > 1 ? 'Y' : 'N';
}

function organizationParticipationDetails(value) {
  if (organizationParticipation(value) !== 'Y') return '';
  return String(value).trim().replace(/^(?:да|yes|y)(?=$|[\s,.:;!?—–-])[\s,.:;!?—–-]*/iu, '');
}

const questionnaireQuotedName = /(«[^»]+»|“[^”]+”|"[^"]+")/gu;

function passportIssuancePlace(value) {
  const text = String(value ?? '').trim();
  const countryField = ceacFieldCatalog.pages['passport_visa_info.aspx']
    .find(({ name }) => name.endsWith('$ddlPPT_ISSUED_IN_CNTRY'));
  const countryOptions = ceacFieldCatalog.options[countryField.options];
  const countryCode = (name) => {
    const key = questionnaireKeyText(countryCandidate(name));
    if (!key) return '';
    if (key === 'united states') return 'USA';
    return countryOptions.find(([code, label]) => code
      && (key === questionnaireKeyText(code) || key === questionnaireKeyText(label)))?.[0] ?? '';
  };
  const country = countryCode(text);
  if (country) return { country, city: '' };
  const place = questionnaireCityParts(text, countryCode);
  if (place.country) return place;
  const parts = text.split(/[,;]/u);
  const city = parts.length === 2 ? stripSettlementType(parts[1]) : parts.length === 1 ? place.city : '';
  return { country: '', city };
}

function normalizeQuestionnaireValue(field, answers, binding = {}) {
  const { mode, part } = binding;
  const present = answers.filter((answer) => !emptyQuestionnaireAnswer(answer)).map((answer) => answer.trim());
  if (mode === 'street-address') return [answers[1], answers[0]]
    .filter((answer) => !emptyQuestionnaireAnswer(answer)).map((answer) => answer.trim()).join(' ');
  if (mode === 'explanations') return present.join('\n');
  if (mode === 'same-answer') return new Set(present.map(questionnaireKeyText)).size <= 1 ? present[0] || '' : '';
  if (mode === 'refusal' || mode === 'petition') {
    if (present.some((answer) => /^(?:да|yes|y)$/.test(questionnaireKeyText(answer)))) return 'Y';
    const expected = mode === 'refusal' ? 2 : 1;
    return present.length === expected && present.every((answer) => /^(?:нет|no|n)$/.test(questionnaireKeyText(answer))) ? 'N' : '';
  }
  const value = mode === 'us-city' ? questionnaireCityParts(present[0]).city : present[0] ?? '';
  const key = questionnaireKeyText(value);
  if (mode === 'organization-answer') return organizationParticipation(value);
  if (mode === 'organization-details') return organizationParticipationDetails(value);
  if (mode === 'national-id') {
    return value.replace(/№/g, ' ').normalize('NFKC')
      .replace(/\p{Script=Cyrillic}+/gu, ' ')
      .replace(/\b(?:series|serial|number)\b|\bno\.(?=\s|\d|$)/gi, '')
      .replace(/[^A-Z0-9]/gi, '');
  }
  if (/POSTAL|ZIP|postal|zip/i.test(questionnaireControl(field))) return value.replace(/\./g, '').trim();
  if (mode?.startsWith('list-')) return ceacListValue(value, mode, part, field);
  if (mode === 'social-additional-flag') return ceacSocialAdditionalEntries(value).length ? 'Y' : 'N';
  if (mode === 'has-countries') return ceacNo(value) ? 'N' : ceacListItems(value, 'list-country').length ? 'Y' : '';
  if (mode === 'sevis') return value.replace(/\s+/g, '').toUpperCase();
  if (mode === 'occupation') return ceacEmpty(value) ? '' : occupationChoice(value, field);
  if (mode === 'occupation-explanation') {
    return ceacEmpty(value) || occupationChoice(value, {}) === 'N' || /^(?:другое|other)$/i.test(key) ? '' : value;
  }
  if (mode === 'monthly-income') return monthlyIncomeAmount(value);
  if (mode === 'course-of-study' && /^(?:общее среднее образование|среднее общее образование|среднее образование|secondary general education|general secondary education)$/i.test(key)) return 'ACADEMIC';
  if (mode === 'always-no') return 'N';
  if (mode === 'default-no') return value ? (key === 'да' || key === 'yes' || key === 'y' ? 'Y' : 'N') : 'N';
  if (mode === 'specific-travel') {
    if (!key || /выберите|select/.test(key)) return '';
    return /^b1\s*[/–—-]\s*b2(?:\s|$)/i.test(key) ? 'Y' : 'N';
  }
  if (!value) return mode === 'telecode' ? 'N' : '';
  if (mode === 'passport-present') return /^[a-zа-я0-9 -]*\d[a-zа-я0-9 -]*$/i.test(value) ? 'Y' : '';
  if (mode === 'same-visa-country') return /^(нет|no|n)$/i.test(value) ? 'N' : '';
  if (mode === 'year-with-explanation') return splitVisaLoss(value).year;
  if (mode === 'loss-explanation') return splitVisaLoss(value).explanation;
  if (mode === 'past-us-visit') return pastUsVisit(value, binding.visitIndex)?.[part] || '';
  if (mode === 'single-item' || mode === 'single-country') {
    if (/[,;\n]/.test(value)) return '';
    return mode === 'single-country' ? countryCandidate(value) : value;
  }
  if (mode === 'driver-license') {
    const license = driverLicenseParts(value);
    return part === 0 ? license.number : license.state;
  }
  if (mode === 'telecode') return /^(?:нет|no|n)$/i.test(value) ? 'N' : /^\d[\d\s-]*$|^(?:да|yes|y)$/i.test(value) ? 'Y' : '';
  if (mode === 'explicit-yes-no') {
    const response = key.match(/^(да|нет|yes|no)(?=$|[,.:;\s])/i)?.[1];
    return ownChoice({ да: 'Y', yes: 'Y', нет: 'N', no: 'N' }, response) ?? '';
  }
  if (mode === 'ssn') {
    const ssn = value.match(/^(\d{3})[ -]?(\d{2})[ -]?(\d{4})$/);
    return ssn?.[part + 1] || '';
  }
  if (mode === 'phone') {
    if (!/^\+?[\d\s().-]+$/.test(value)) return '';
    const digits = value.replace(/\D/g, '');
    return digits ? (value.startsWith('+') ? '+' : '') + digits : '';
  }
  if (mode === 'passport-number') return value.replace(/\s+/gu, '');
  if (mode === 'passport-type' && /^(?:загранпаспорт|заграничный паспорт|паспорт гражданина рф для выезда за границу)$/i.test(key)) return 'R';
  if (mode === 'travel-companion-name') return travelCompanionNameParts(value)?.[part] ?? '';
  if (mode === 'companion-name') return value.match(/^([\p{L}'’-]+)\s+([\p{L}'’-]+)$/u)?.[part + 1] || '';
  if (mode === 'issuance-place') {
    const { country, city } = passportIssuancePlace(value);
    return part === 0 ? country : city;
  }
  if (mode === 'residence-country' || mode === 'nationality-country') return countryInQuestionnaireText(field, value);
  if (mode === 'country') return countryOptionFor(field, countryCandidate(value));
  if (mode === 'date-day') return /^(?:0?[1-9]|[12]\d|3[01])$/.test(value) ? value.padStart(2, '0') : '';
  if (mode === 'date-month') {
    const months = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');
    return /^\d{1,2}$/.test(value) ? months[Number(value) - 1] || '' : value;
  }
  if (mode === 'date-year') return /^\d{4}$/.test(value) ? value : '';
  if (mode === 'stay-count' || mode === 'stay-unit') {
    const stay = key.match(/^(\d+)\s*(год(?:а|ов)?|лет|years?|месяц(?:а|ев)?|months?|недел[яьи]|weeks?|день|дн(?:я|ей)|сут(?:ки|ок)|days?)$/u);
    if (!stay) return '';
    if (mode === 'stay-count') return stay[1];
    return /^[глy]/.test(stay[2]) ? 'Y' : /^[мm]/.test(stay[2]) ? 'M' : /^[нw]/.test(stay[2]) ? 'W' : 'D';
  }
  if (questionnaireChoices[mode]) return ownChoice(questionnaireChoices[mode], key) ?? value;
  if (!field.options?.length) return value;
  if (field.type === 'radio') return ownChoice({ да: 'Y', нет: 'N', yes: 'Y', no: 'N' }, key) ?? value;
  const gender = ownChoice({ мужской: 'MALE', женский: 'FEMALE', мужчина: 'MALE', женщина: 'FEMALE' }, key);
  if (questionnaireControl(field) === 'ddlAPP_GENDER') return gender ?? value;
  if (questionnaireControl(field) === 'ddlAPP_MARITAL_STATUS') {
    const status = value.match(/\(([A-Z ]+)\)$/i)?.[1] || value;
    return ownChoice({ windowed: 'WIDOWED', 'civil union': 'CIVIL UNION/DOMESTIC PARTNERSHIP', другое: 'OTHER' },
      questionnaireKeyText(status)) ?? status;
  }
  return value;
}

const ownChoice = (choices, key) => Object.hasOwn(choices, key) ? choices[key] : undefined;
const countryOfficialPrefix = /^(?:the\s+)?(?:(?:people's|democratic|islamic|socialist|united|bolivarian|plurinational|oriental|federative|arab|syrian|lao)\s+)*(?:republic|state|kingdom|commonwealth|federation|union|principality|sultanate|duchy)\s+of\s+(?:the\s+)?/u;
const countryOfficialSuffix = /\s+(?:republic|federation|kingdom|commonwealth|union|principality|sultanate)$/u;
// Название страны приводится к подписи списка: «UNITED STATES» → «UNITED STATES OF AMERICA».
function countryOptionFor(field, candidate) {
  if (!candidate || questionnaireValueOption(field, candidate) >= 0) return candidate;
  const key = questionnaireKeyText(candidate);
  const matches = (field?.options || []).filter(({ label }) => questionnaireKeyText(label).startsWith(key + ' '));
  return matches.length === 1 ? matches[0].label : candidate;
}

const countryCandidate = (value) => {
  const key = questionnaireKeyText(value);
  const direct = ownChoice(ceacCountryDictionary(), key);
  if (direct) return direct;
  const stripped = key.replace(countryOfficialPrefix, '').replace(countryOfficialSuffix, '').trim();
  if (stripped && stripped !== key) return ownChoice(ceacCountryDictionary(), stripped) ?? stripped;
  return value?.trim() ?? '';
};

function questionnaireValueOption(field, candidate, binding) {
  const key = questionnaireKeyText(candidate);
  if (!key) return -1;
  return field.options.findIndex((option) => {
    const value = questionnaireKeyText(option.value);
    const label = questionnaireKeyText(option.label);
    return value && (key === value || key === label
      || ((binding?.mode === 'date-month' || binding?.mode === 'past-us-visit' && binding.part === 'month') && /^\d{1,2}$/.test(value)
        && 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ')[Number(value) - 1] === key));
  });
}

const questionnaireModeHints = {
  'other-name': 'Пары из 1.5.1 разделяются запятыми. Первые два слова можно сопоставить с паспортными именем и фамилией.',
  'national-id': 'В подсказке остаются латинские буквы и цифры. Сверьте номер с документом.',
  telecode: 'Пусто или [не заполнено] → No, указанный телекод → Yes.',
  country: 'Название страны → соответствующий вариант DS-160.',
  'residence-country': 'Страна распознаётся даже внутри пояснения, например «Живу в России». Если названы разные страны, проверьте, какую выбрать.',
  'nationality-country': 'Страна распознаётся внутри ответа, например «Гражданство России». Однозначное сокращение тоже сопоставляется со списком DS-160.',
  ssn: 'SSN из 9 цифр → отдельные части 3–2–4.',
  'passport-present': 'Указан номер другого паспорта → Yes. При пустом ответе требуется проверка.',
  'same-visa-country': '«Нет» → No. При «Да» необходимо подтвердить, что это также основное место проживания.',
  'year-with-explanation': 'Используется четырёхзначный год в начале ответа.',
  'driver-license': 'Номер или штат из ответа в формате «номер, штат».',
  'past-us-visit': 'Из 4.2 берутся день, месяц, год и срок конкретной поездки. Неполные записи требуют проверки.',
  'loss-explanation': 'Обстоятельства утраты из общего ответа, без выделенного года.',
  'always-no': 'Фиксированный ответ: No.',
  'specific-travel': 'B1/B2 - туристическая виза → Yes. Другая указанная категория → No.',
  'single-country': 'Одна страна → вариант DS-160. Список стран требует разметки по строкам.',
  'single-item': 'Один элемент → значение текущей строки.',
  'visa-class': 'Категория визы опросника → класс визы DS-160.',
  'visa-type': 'Категория визы опросника → подкатегория DS-160.',
  'stay-count': 'Срок в виде «3 месяца» → число.',
  'stay-unit': 'Срок в виде «3 месяца» → единица времени.',
  'companion-name': 'Из двух слов берётся фамилия или имя по порядку в опроснике.',
  'issuance-place': 'Страна и город выделяются из общего ответа. Для надёжного распознавания их можно разделить запятой.',
  refusal: 'Да хотя бы в одном ответе → Yes. Два «Нет» → подсказка No. Проверьте, отзывалось ли заявление на въезд.',
  petition: 'Да → Yes. Нет → подсказка No. Проверьте, подавал ли кто-то петицию от вашего имени.',
  'passport-type': 'В DS-160 нужен тип паспорта: обычный, служебный, дипломатический или иной. Проверьте документ.',
  'street-address': 'Номер дома перед улицей. Корпус добавляется через дефис.',
  'monthly-income': 'Для числовой суммы пробелы между цифрами удаляются.',
  'mailing-address': '«Да» и совпадение адресов дают Yes. «Нет» и отдельный адрес дают No и открывают поля почтового адреса. Пустой ответ даёт Yes.',
  phone: 'Из номера убираются пробелы, скобки и дефисы, начальный + сохраняется. Если адрес относится к России, +8 перед десятью цифрами заменяется на +7.',
  'passport-number': 'Номер паспорта → без пробелов.',
  'travel-plans': 'Явный ответ переносится в DS-160. При пустом ответе для туристической визы B1/B2 используется Yes, для других указанных категорий — No.',
  'travel-companion-name': 'Имя и фамилия разбираются по словарю имён и типичным окончаниям фамилий. Если порядок неоднозначен, сверьте написание с паспортом.',
  'list-country': 'Список разбивается на отдельные страны. Названия сопоставляются с вариантами DS-160. Сверьте количество в комментарии.',
  'list-language': 'Список разбивается на отдельные языки. Для каждого используется английское название. Сверьте количество в комментарии.',
  'list-phone': 'Каждый номер переносится отдельно. Пробелы, скобки и дефисы удаляются, начальный + сохраняется.',
  'list-email': 'Каждый распознанный адрес переносится в отдельную строку.',
  'list-social-handle': 'В строку переносится ссылка на профиль: трекинговые параметры и якорь отбрасываются.',
  'list-social-platform': 'Платформа из списка DS-160. Ссылки на соцсети вне списка переносятся в блок Additional Social Media.',
  'list-social-additional-platform': 'Адрес соцсети до первого слэша после домена: https://example.com/.',
  'list-social-additional-handle': 'Полная ссылка на профиль без хвоста после знака вопроса.',
  'social-additional-flag': 'Yes, если в ответе есть ссылки на соцсети, которых нет в списке DS-160.',
  occupation: 'Краткий ответ сопоставляется с категорией DS-160. Если категория по описанию не определяется, выбирается Other и заполняется пояснение.',
  'occupation-explanation': 'При Other здесь используется описание текущей деятельности из опросника. Для поля на английском применяется перевод.',
  'security-answer': 'Явный «Да» или «Нет» переносится в список DS-160. Пустой ответ без пояснения даёт No. Уточнения отображаются справа.',
  'date-day': 'День из даты → вариант из списка DS-160.',
  'date-month': 'Номер месяца → вариант из списка DS-160.',
  'date-year': 'Год из даты → четыре цифры.',
};


// CEAC section paths are independent of session parameters.
const ceacSections = new Map([
  ['complete_personal.aspx', [1, 'Personal Information 1']],
  ['complete_personalcont.aspx', [2, 'Personal Information 2']],
  ['complete_travel.aspx', [3, 'Travel Information']],
  ['complete_travelcompanions.aspx', [4, 'Travel Companions Information']],
  ['complete_previousustravel.aspx', [5, 'Previous U.S. Travel Information']],
  ['complete_contact.aspx', [6, 'Address and Phone Information']],
  ['passport_visa_info.aspx', [7, 'Passport Information']],
  ['complete_uscontact.aspx', [8, 'U.S. Point of Contact Information']],
  ['complete_family1.aspx', [9, 'Family Information: Relatives']],
  ['complete_family2.aspx', [10, 'Family Information: Spouse']],
  ['complete_family4.aspx', [11, 'Family Information: Former Spouse']],
  ['complete_workeducation1.aspx', [12, 'Present Work/Education/Training Information']],
  ['complete_workeducation2.aspx', [13, 'Previous Work/Education/Training Information']],
  ['complete_workeducation3.aspx', [14, 'Additional Work/Education/Training Information']],
  ['complete_exchangevisitoraddcontact.aspx', [15, 'Additional Point of Contact Information']],
  ['complete_exchangevisitorstudentvisa.aspx', [16, 'SEVIS Information']],
  ...Array.from({ length: 5 }, (_, i) => ['complete_securityandbackground' + (i + 1) + '.aspx',
    [17 + i, 'Security and Background: Part ' + (i + 1)]]),
]);
const ceacPageName = (path) => String(path || '').toLowerCase().split(/[?#]/)[0].split('/').pop();
const ceacSection = (path) => ceacSections.get(ceacPageName(path));
const ceacQuestionnaireRank = (rank) => rank >= 1 && rank <= 21;

const dates = (label, stem, withDte = false) => [
  [`ddl${stem}${withDte ? '_DTE' : ''}Day`, `${label}: Day`],
  [`ddl${stem}${withDte ? '_DTE' : ''}Month`, `${label}: Month`],
  [`tbx${stem}Year`, `${label}: Year`],
];

const ceacRepeatingRows = {
  DListAlias: [['tbxSURNAME', 'Other Surnames Used'], ['tbxGIVEN_NAME', 'Other Given Names Used']],
  dtlOTHER_NATL: [['ddlOTHER_NATL'], ['rblOTHER_PPT_IND'], ['tbxOTHER_PPT_NUM']],
  dtlOthPermResCntry: [['ddlOthPermResCntry']],
  dlPrincipalAppTravel: [
    ['ddlPurposeOfTrip'], ['ddlOtherPurpose'],
    ['tbxPrincipleAppSurname', 'Principal Applicant Information: Surnames'],
    ['tbxPrincipleAppGivenName', 'Principal Applicant Information: Given Names'],
  ],
  dtlTravelLoc: [['tbxSPECTRAVEL_LOCATION', 'Location']],
  dlTravelCompanions: [['tbxSurname'], ['tbxGivenName'], ['ddlTCRelationship']],
  dtlPREV_US_VISIT: [
    ['ddlPREV_US_VISIT_DTEDay', 'Date Arrived: Day'], ['ddlPREV_US_VISIT_DTEMonth', 'Date Arrived: Month'],
    ['tbxPREV_US_VISIT_DTEYear', 'Date Arrived: Year'], ['tbxPREV_US_VISIT_LOS'], ['ddlPREV_US_VISIT_LOS_CD'],
  ],
  dtlUS_DRIVER_LICENSE: [['tbxUS_DRIVER_LICENSE'], ['ddlUS_DRIVER_LICENSE_STATE']],
  dtlAddPhone: [['tbxAddPhoneInfo']],
  dtlAddEmail: [['tbxAddEmailInfo']],
  dtlSocial: [['ddlSocialMedia'], ['tbxSocialMediaIdent']],
  dtlAddSocial: [['tbxAddSocialPlat'], ['tbxAddSocialHand']],
  DListSpouse: [
    ['tbxSURNAME'], ['tbxGIVEN_NAME'], ...dates('Date of Birth', 'DOB'),
    ['ddlSpouseNatDropDownList'], ['tbxSpousePOBCity'], ['ddlSpousePOBCountry'],
    ['ddlDomDay', 'Date of Marriage: Day'], ['ddlDomMonth', 'Date of Marriage: Month'], ['txtDomYear', 'Date of Marriage: Year'],
    ['ddlDomEndDay', 'Date Marriage Ended: Day'], ['ddlDomEndMonth', 'Date Marriage Ended: Month'],
    ['txtDomEndYear', 'Date Marriage Ended: Year'], ['tbxHowMarriageEnded'], ['ddlMarriageEnded_CNTRY'],
  ],
  dtlLostPPT: [
    ['tbxLOST_PPT_NUM', 'Lost Passport/Travel Document Number'], ['cbxLOST_PPT_NUM_UNKN_IND', 'Lost Passport Number: Do Not Know'],
    ['ddlLOST_PPT_NATL', 'Country/Authority that Issued the Lost Passport/Travel Document'],
    ['tbxLOST_PPT_EXPL', 'Lost Passport: Explain'],
  ],
  dlUSRelatives: [
    ['tbxUS_REL_SURNAME', "Relative's Surnames"], ['tbxUS_REL_GIVEN_NAME', "Relative's Given Names"],
    ['ddlUS_REL_TYPE', 'Relationship to You'], ['ddlUS_REL_STATUS', "Relative's Status"],
  ],
  dtlPrevEmpl: [
    ['tbEmployerName'], ['tbEmployerStreetAddress1'], ['tbEmployerStreetAddress2'], ['tbEmployerCity'],
    ['tbxPREV_EMPL_ADDR_STATE'], ['cbxPREV_EMPL_ADDR_STATE_NA', 'Employer State/Province: Does Not Apply'],
    ['tbxPREV_EMPL_ADDR_POSTAL_CD'], ['cbxPREV_EMPL_ADDR_POSTAL_CD_NA', 'Employer Postal Zone/ZIP Code: Does Not Apply'],
    ['DropDownList2'], ['tbEmployerPhone'], ['tbJobTitle'],
    ['tbSupervisorSurname', "Supervisor's Surnames"], ['cbxSupervisorSurname_NA', "Supervisor's Surnames: Do Not Know"],
    ['tbSupervisorGivenName', "Supervisor's Given Names"], ['cbxSupervisorGivenName_NA', "Supervisor's Given Names: Do Not Know"],
    ...dates('Employment Date From', 'EmpDateFrom'), ...dates('Employment Date To', 'EmpDateTo'),
    ['tbDescribeDuties'],
  ],
  dtlPrevEduc: [
    ['tbxSchoolName'], ['tbxSchoolAddr1'], ['tbxSchoolAddr2'], ['tbxSchoolCity'],
    ['tbxEDUC_INST_ADDR_STATE'], ['cbxEDUC_INST_ADDR_STATE_NA', 'School State/Province: Does Not Apply'],
    ['tbxEDUC_INST_POSTAL_CD'], ['cbxEDUC_INST_POSTAL_CD_NA', 'School Postal Zone/ZIP Code: Does Not Apply'],
    ['ddlSchoolCountry'], ['tbxSchoolCourseOfStudy'],
    ...dates('Date of Attendance From', 'SchoolFrom'), ...dates('Date of Attendance To', 'SchoolTo'),
  ],
  dtlStudentAddPOC: [
    ['tbxADD_POC_SURNAME', 'Surnames'], ['tbxADD_POC_GIVEN_NAME', 'Given Names'],
    ['tbxADD_POC_ADDR_LN1', 'Street Address (Line 1)'], ['tbxADD_POC_ADDR_LN2', 'Street Address (Line 2)'],
    ['tbxADD_POC_ADDR_CITY', 'City'], ['tbxADD_POC_ADDR_STATE', 'State/Province'],
    ['cbxADD_POC_ADDR_STATE_NA', 'State/Province: Does Not Apply'],
    ['tbxADD_POC_ADDR_POSTAL_CD', 'Postal Zone/ZIP Code'], ['cbxADD_POC_ADDR_POSTAL_CD_NA', 'Postal Code: Does Not Apply'],
    ['ddlADD_POC_ADDR_CTRY', 'Country/Region'], ['tbxADD_POC_TEL', 'Telephone Number'],
    ['cbxADD_POC_TEL_NA', 'Telephone Number: Does Not Apply'], ['tbxADD_POC_EMAIL_ADDR', 'Email Address'],
    ['cbxADD_POC_EMAIL_ADDR_NA', 'Email Address: Does Not Apply'],
  ],
  dtlLANGUAGES: [['tbxLANGUAGE_NAME']],
  dtlCountriesVisited: [['ddlCOUNTRIES_VISITED', 'Country/Region Visited']],
  dtlMILITARY_SERVICE: [
    ['ddlMILITARY_SVC_CNTRY'], ['tbxMILITARY_SVC_BRANCH'], ['tbxMILITARY_SVC_RANK'], ['tbxMILITARY_SVC_SPECIALTY'],
    ...dates('Date of Service From', 'MILITARY_SVC_FROM'), ...dates('Date of Service To', 'MILITARY_SVC_TO'),
  ],
};

const ceacPageRows = {
  1: [
    ['tbxAPP_SURNAME'], ['tbxAPP_GIVEN_NAME'], ['tbxAPP_FULL_NAME_NATIVE'],
    ['rblOtherNames'], ['DListAlias'],
    ['rblTelecodeQuestion'], ['tbxAPP_TelecodeSURNAME', 'Telecode Surnames'], ['tbxAPP_TelecodeGIVEN_NAME', 'Telecode Given Names'],
    ['ddlAPP_GENDER'], ['ddlAPP_MARITAL_STATUS'], ['tbxOtherMaritalStatus', 'Other Marital Status: Explain'],
    ...dates('Date of Birth', 'DOB'), ['tbxAPP_POB_CITY'], ['tbxAPP_POB_ST_PROVINCE'], ['ddlAPP_POB_CNTRY'],
  ],
  2: [
    ['ddlAPP_NATL'], ['rblAPP_OTH_NATL_IND'], ['dtlOTHER_NATL'], ['rblPermResOtherCntryInd'], ['dtlOthPermResCntry'],
    ['tbxAPP_NATIONAL_ID'], ['tbxAPP_SSN1'], ['tbxAPP_SSN2'], ['tbxAPP_SSN3'], ['tbxAPP_TAX_ID'],
  ],
  3: [
    ['dlPrincipalAppTravel'], ['rblSpecificTravel'],
    ...dates('Date of Arrival in U.S.', 'ARRIVAL_US', true), ['tbxARRIVAL_US_DTEYear'], ['tbxArriveFlight'], ['tbxArriveCity'],
    ...dates('Date of Departure from U.S.', 'DEPARTURE_US', true), ['tbxDEPARTURE_US_DTEYear'], ['tbxDepartFlight'], ['tbxDepartCity'],
    ['dtlTravelLoc'], ...dates('Intended Date of Arrival', 'TRAVEL', true), ['tbxTRAVEL_DTEYear'], ['tbxTRAVEL_LOS'], ['ddlTRAVEL_LOS_CD'],
    ['tbxStreetAddress1'], ['tbxStreetAddress2'], ['tbxCity'], ['ddlTravelState'], ['tbZIPCode'],
    ['ddlWhoIsPaying'], ['tbxPayerSurname'], ['tbxPayerGivenName'], ['tbxPayingCompany'], ['tbxPayerPhone'],
    ['tbxPAYER_EMAIL_ADDR'], ['ddlPayerRelationship'], ['tbxCompanyRelation'], ['rblPayerAddrSameAsInd'],
    ['tbxPayerStreetAddress1'], ['tbxPayerStreetAddress2'], ['tbxPayerCity'], ['tbxPayerStateProvince'],
    ['tbxPayerPostalZIPCode'], ['ddlPayerCountry'],
  ],
  4: [['rblOtherPersonsTravelingWithYou'], ['rblGroupTravel'], ['tbxGroupName', 'Group Name'], ['dlTravelCompanions']],
  5: [
    ['rblPREV_US_TRAVEL_IND'], ['dtlPREV_US_VISIT'], ['rblPREV_US_DRIVER_LIC_IND'], ['dtlUS_DRIVER_LICENSE'],
    ['rblPREV_VISA_IND'], ...dates('Date Last Visa Was Issued', 'PREV_VISA_ISSUED_DTE'), ['tbxPREV_VISA_FOIL_NUMBER'],
    ['rblPREV_VISA_SAME_TYPE_IND'], ['rblPREV_VISA_SAME_CNTRY_IND'], ['rblPREV_VISA_TEN_PRINT_IND'],
    ['rblPREV_VISA_LOST_IND'], ['tbxPREV_VISA_LOST_YEAR'], ['tbxPREV_VISA_LOST_EXPL', 'Lost or Stolen Visa: Explain'],
    ['rblPREV_VISA_CANCELLED_IND'], ['tbxPREV_VISA_CANCELLED_EXPL', 'Cancelled or Revoked Visa: Explain'],
    ['rblPREV_VISA_REFUSED_IND'], ['tbxPREV_VISA_REFUSED_EXPL', 'Visa or Admission Refusal: Explain'],
    ['rblIV_PETITION_IND'], ['tbxIV_PETITION_EXPL', 'Immigrant Petition: Explain'],
  ],
  6: [
    ['tbxAPP_ADDR_LN1'], ['tbxAPP_ADDR_LN2'], ['tbxAPP_ADDR_CITY'], ['tbxAPP_ADDR_STATE'], ['tbxAPP_ADDR_POSTAL_CD'], ['ddlCountry'],
    ['rblMailingAddrSame'], ['tbxMAILING_ADDR_LN1'], ['tbxMAILING_ADDR_LN2'], ['tbxMAILING_ADDR_CITY'],
    ['tbxMAILING_ADDR_STATE'], ['tbxMAILING_ADDR_POSTAL_CD'], ['ddlMailCountry'],
    ['tbxAPP_HOME_TEL'], ['tbxAPP_MOBILE_TEL'], ['tbxAPP_BUS_TEL'], ['rblAddPhone'], ['dtlAddPhone'],
    ['tbxAPP_EMAIL_ADDR'], ['rblAddEmail'], ['dtlAddEmail'], ['dtlSocial'],
    ['rblAddSocial', 'Do you wish to provide information about presence on any other websites or applications?'], ['dtlAddSocial'],
  ],
  7: [
    ['ddlPPT_TYPE'], ['tbxPptOtherExpl', 'Other Passport/Travel Document Type: Explain'],
    ['tbxPPT_NUM'], ['tbxPPT_BOOK_NUM'], ['cbexPPT_BOOK_NUM_NA', 'Passport Book Number: Does Not Apply'],
    ['ddlPPT_ISSUED_CNTRY'], ['tbxPPT_ISSUED_IN_CITY', 'Place of Issuance: City'],
    ['tbxPPT_ISSUED_IN_STATE', 'Place of Issuance: State/Province'],
    ['ddlPPT_ISSUED_IN_CNTRY', 'Place of Issuance: Country/Region'],
    ...dates('Issuance Date', 'PPT_ISSUED', true), ...dates('Expiration Date', 'PPT_EXPIRE', true),
    ['cbxPPT_EXPIRE_NA'], ['rblLOST_PPT_IND'], ['dtlLostPPT'],
  ],
  8: [
    ['tbxUS_POC_SURNAME', 'Contact Person: Surnames'], ['tbxUS_POC_GIVEN_NAME', 'Contact Person: Given Names'],
    ['cbxUS_POC_NAME_NA', 'Contact Person: Do Not Know'],
    ['tbxUS_POC_ORGANIZATION', 'Organization Name'], ['tbxUS_POC_ORG_NAME', 'Organization Name'],
    ['cbxUS_POC_ORG_NA_IND', 'Organization Name: Do Not Know'],
    ['ddlUS_POC_REL_TO_APP'], ['tbxUS_POC_ADDR_LN1'], ['tbxUS_POC_ADDR_LN2'], ['tbxUS_POC_ADDR_CITY'],
    ['ddlUS_POC_ADDR_STATE'], ['tbxUS_POC_ADDR_POSTAL_CD'], ['tbxUS_POC_HOME_TEL'],
    ['tbxUS_POC_EMAIL_ADDR', 'Email Address'], ['cbexUS_POC_EMAIL_ADDR_NA', 'Email Address: Does Not Apply'],
  ],
  9: [
    ['tbxFATHER_SURNAME', "Father's Surnames"], ['cbxFATHER_SURNAME_UNK_IND', "Father's Surnames: Do Not Know"],
    ['tbxFATHER_GIVEN_NAME', "Father's Given Names"], ['cbxFATHER_GIVEN_NAME_UNK_IND', "Father's Given Names: Do Not Know"],
    ...dates("Father's Date of Birth", 'FathersDOB'), ['cbxFATHER_DOB_UNK_IND', "Father's Date of Birth: Do Not Know"],
    ['rblFATHER_LIVE_IN_US_IND', 'Is your father in the U.S.?'], ['ddlFATHER_US_STATUS', "Father's Status in the U.S."],
    ['tbxMOTHER_SURNAME', "Mother's Surnames"], ['cbxMOTHER_SURNAME_UNK_IND', "Mother's Surnames: Do Not Know"],
    ['tbxMOTHER_GIVEN_NAME', "Mother's Given Names"], ['cbxMOTHER_GIVEN_NAME_UNK_IND', "Mother's Given Names: Do Not Know"],
    ...dates("Mother's Date of Birth", 'MothersDOB'), ['cbxMOTHER_DOB_UNK_IND', "Mother's Date of Birth: Do Not Know"],
    ['rblMOTHER_LIVE_IN_US_IND', 'Is your mother in the U.S.?'], ['ddlMOTHER_US_STATUS', "Mother's Status in the U.S."],
    ['rblUS_IMMED_RELATIVE_IND', 'Do you have any immediate relatives, not including parents, in the U.S.?'],
    ['dlUSRelatives'], ['rblUS_OTHER_RELATIVE_IND', 'Do you have any other relatives in the U.S.?'],
  ],
  10: [
    ['tbxSpouseSurname'], ['tbxSpouseGivenName'], ...dates("Spouse's Date of Birth", 'DOB'),
    ['ddlSpouseNatDropDownList'], ['tbxSpousePOBCity', "Spouse's City of Birth"],
    ['cbexSPOUSE_POB_CITY_NA', "Spouse's City of Birth: Do Not Know"],
    ['ddlSpousePOBCountry', "Spouse's Country/Region of Birth"], ['ddlSpouseAddressType'],
  ],
  11: [['tbxNumberOfPrevSpouses'], ['DListSpouse']],
  12: [
    ['ddlPresentOccupation'], ['tbxExplainOtherPresentOccupation', 'Present Occupation: Explain'], ['tbxEmpSchName'],
    ['tbxEmpSchAddr1'], ['tbxEmpSchAddr2'], ['tbxEmpSchCity'], ['tbxWORK_EDUC_ADDR_STATE'],
    ['cbxWORK_EDUC_ADDR_STATE_NA', 'State/Province: Does Not Apply'],
    ['tbxWORK_EDUC_ADDR_POSTAL_CD'], ['cbxWORK_EDUC_ADDR_POSTAL_CD_NA', 'Postal Zone/ZIP Code: Does Not Apply'],
    ['tbxWORK_EDUC_TEL'], ['ddlEmpSchCountry'], ...dates('Start Date', 'EmpDateFrom'),
    ['tbxCURR_MONTHLY_SALARY'], ['cbxCURR_MONTHLY_SALARY_NA', 'Monthly Income: Does Not Apply'], ['tbxDescribeDuties'],
  ],
  13: [
    ['rblPreviouslyEmployed', 'Were you previously employed?'], ['dtlPrevEmpl'],
    ['rblOtherEduc', 'Have you attended any educational institutions at a secondary level or above?'], ['dtlPrevEduc'],
  ],
  15: [['dtlStudentAddPOC']],
  14: [
    ['rblCLAN_TRIBE_IND', 'Do you belong to a clan or tribe?'], ['tbxCLAN_TRIBE_NAME', 'Clan or Tribe Name'],
    ['dtlLANGUAGES'], ['rblCOUNTRIES_VISITED_IND', 'Have you traveled to any countries/regions within the last five years?'],
    ['dtlCountriesVisited'], ['rblORGANIZATION_IND', 'Have you belonged to, contributed to, or worked for any professional, social, or charitable organization?'],
    ['dtlORGANIZATIONS'],
    ['rblSPECIALIZED_SKILLS_IND', 'Do you have any specialized skills or training?'],
    ['tbxSPECIALIZED_SKILLS_EXPL', 'Specialized Skills or Training: Explain'],
    ['rblMILITARY_SERVICE_IND', 'Have you ever served in the military?'], ['dtlMILITARY_SERVICE'],
    ['rblINSURGENT_ORG_IND', 'Have you ever served in or been involved with a paramilitary unit, vigilante unit, rebel group, guerrilla group, or insurgent organization?'],
    ['tbxINSURGENT_ORG_EXPL', 'Involvement With Any of These Organizations: Explain'],
  ],
  16: [
    ['tbxSevisID', 'SEVIS ID'], ['tbxPrincipalSevisID', 'Principal Applicant SEVIS ID'],
    ['tbxNameOfSchool'], ['tbxSchoolCourseOfStudy'], ['tbxSchoolStreetAddress1'], ['tbxSchoolStreetAddress2'],
    ['tbxSchoolCity'], ['ddlSchoolState'], ['tbxSchoolZIPCode'],
  ],
};
const indexCeacRows = (rows) => new Map(rows.map(([id, title], index) => [id, { index, title }]));
const ceacPageRowIndex = new Map(Object.entries(ceacPageRows).map(([rank, rows]) => [Number(rank), indexCeacRows(rows)]));
const ceacRepeatRowIndex = new Map(Object.entries(ceacRepeatingRows).map(([prefix, rows]) => [prefix, indexCeacRows(rows)]));

function ceacFieldLayout(field, rank) {
  const control = questionnaireControl(field);
  const [prefix, repeat, part] = control.split('/');
  const pageRow = ceacPageRowIndex.get(rank)?.get(prefix);
  if (!pageRow) return null;
  const repeatRows = ceacRepeatRowIndex.get(prefix);
  if (!repeatRows || !/^ctl\d+$/.test(repeat || '')) return { order: pageRow.index * 1e6, title: pageRow.title };
  const row = repeatRows.get(part);
  return { order: pageRow.index * 1e6 + Number(repeat.slice(3)) * 1000 + (row?.index ?? 999), title: row?.title };
}

function ceacPresentationTitle(field, rank) {
  if (field.customTitle) return field.title;
  return ceacFieldLayout(field, rank)?.title || '';
}

function ceacPresentationField(field, rank) {
  if (rank !== 7) return true;
  // CEAC's auxiliary country widgets sit outside the passport form's FormView1.
  return !/^ctl00\/SiteContentPlaceHolder\/(ddlNationality|ddlPPT_ISSUED_CNTRY)$/i.test(questionnaireControl(field));
}


// The catalogue combines observations from several CEAC branches.
const ceacRules = new Map();
const ceacRepeatCounts = {
  dtlTravelLoc: 30, dtlAddPhone: 10, dtlAddEmail: 10, dtlSocial: 10, dtlAddSocial: 10,
  dtlPrevEduc: 10, dtlPrevEmpl: 2, dtlLANGUAGES: 10, dtlCountriesVisited: 30,
};
let ceacFieldCatalog;

function ceacCatalogFields(fields, state = {}) {
  const known = new Set(fields.map((field) => pageKey(field) + '|' + questionnaireControl(field)));
  const baseline = [];
  for (const [page, saved] of Object.entries(ceacFieldCatalog?.pages || {})) {
    const address = 'https://ceac.state.gov/GenNIV/General/complete/' + page;
    for (const field of saved) {
      const control = questionnaireControl(field);
      const repeat = control.match(/^([^/]+)\/ctl00\//);
      const countKey = 'ds160-adjustment:/genniv/general/complete/complete_family4.aspx|tbxNumberOfPrevSpouses';
      const countEdit = state[countKey];
      const spouseCount = countEdit?.revision === (state.questionnaireRevision || '') ? Number(countEdit.answers?.[0]) : 0;
      const count = repeat?.[1] === 'DListSpouse' && Number.isInteger(spouseCount)
        ? Math.max(1, Math.min(50, spouseCount)) : ceacRepeatCounts[repeat?.[1]] || 1;
      for (let index = 0; index < count; index++) {
        const slot = 'ctl' + String(index).padStart(2, '0');
        const name = repeat ? field.name.replace('$ctl00$', '$' + slot + '$') : field.name;
        const id = repeat ? field.id.replace('_ctl00_', '_' + slot + '_') : field.id;
        const key = pageKey({ address }) + '|' + questionnaireControl({ name, id });
        if (known.has(key) || index && saved.some((row) => row.name === name)) continue;
        known.add(key);
        const options = ceacFieldCatalog.options[field.options].map(([value, label, optionId]) => ({
          value, label, ...(optionId && { id: repeat ? optionId.replace('_ctl00_', '_' + slot + '_') : optionId, name }),
        }));
        const part = control.split('/').at(-1);
        const title = field.title || ceacRule(pageRank('', page), control)?.label || part;
        baseline.push({
          ...field, address, name, id, key: address + '|catalog|' + id, options,
          title: repeat ? title + ' (' + (index + 1) + ')' : title,
          pageTitle: ceacSection(page)?.[1], catalog: true, derived: index > 0,
          order: field.order + index / 50, required: index ? false : field.required,
        });
      }
    }
  }
  return [...baseline, ...fields];
}

function ceacRule(rank, control) {
  return ceacRules.get(rank + '|' + control)
    ?? ceacRules.get(rank + '|' + control.replace(/\/ctl\d+\//, '/*/'));
}

function ceacRequirements(rank, rows, { when, date, optional = false } = {}) {
  for (const [control, label, exception] of rows) {
    ceacRules.set(rank + '|' + control, { label, exception, when, date, required: !optional });
  }
}

const ceacNo = (value) => /^(?:no|n|нет)(?:$|[,.])/i.test(questionnaireKeyText(value));
const ceacYes = (value) => /^(?:yes|y|да)(?:$|[,.])/i.test(questionnaireKeyText(value));
const ceacNA = (value) => /^(?:n\/?a|does not apply|do not know|not applicable|не применимо|не знаю|не помню|отсутствует)$/i.test(questionnaireKeyText(value));
const ceacEmpty = (value) => emptyQuestionnaireAnswer(value)
  || /^(?:\?+|[-—–]+|заполню позже|уточню позже|11[./-]11[./-]1111|1111-11-11|sone|select one)$/i.test(questionnaireKeyText(value));
const ceacWhen = (control, value = 'Y') => (context) => {
  const answer = context.get(control);
  const expected = [value].flat();
  if (answer) return expected.includes(answer);
  // Пустой ответ на вопрос да/нет считаем «нет»: в DS-160 такой вопрос всё равно требует выбора.
  return context.yesNo?.(control) ? expected.includes('N') : undefined;
};
const ceacAll = (...predicates) => (context, control) => {
  const result = predicates.map((predicate) => predicate(context, control));
  return result.includes(false) ? false : result.includes(undefined) ? undefined : true;
};
const ceacForVisa = (...types) => ({ visa }) => visa ? types.includes(visa) : undefined;
const ceacRepeat = (minimum = 1, count) => (context, control) => {
  const [prefix, slot] = control.split('/');
  return Number(slot.slice(3)) < Math.max(minimum, count?.(context) ?? 0, context.repeatCount(prefix));
};
const withCeacRepeat = (prefix, rows) => rows.map(([control, label, exception]) => [prefix + '/*/' + control, label, exception]);
function ceacDateRequirements(rank, stem, label, parts, { style, prefix, when, exception } = {}) {
  for (const [part, title] of [['Day', 'день'], ['Month', 'месяц'], ['Year', 'год']]) {
    const name = (part === 'Year' ? style === 'txt' ? 'txt' : 'tbx' : 'ddl') + stem
      + (part !== 'Year' && style === 'dte' ? '_DTE' : '') + part;
    ceacRequirements(rank, [[prefix ? prefix + '/*/' + name : name, label + ' (' + title + ')', exception]],
      { when, date: parts, optional: !parts.includes(part.toLowerCase()) });
  }
}

const fullCeacDate = ['day', 'month', 'year'];
const monthYear = ['month', 'year'];
const yearOnly = ['year'];
ceacRequirements(1, [
  ['tbxAPP_SURNAME', 'Фамилия по паспорту'], ['tbxAPP_GIVEN_NAME', 'Имя по паспорту'],
  ['tbxAPP_FULL_NAME_NATIVE', 'Полное имя на родном языке', 'cbexAPP_FULL_NAME_NATIVE_NA'],
  ['ddlAPP_GENDER', 'Пол'], ['ddlAPP_MARITAL_STATUS', 'Семейное положение'],
  ['rblOtherNames', 'Использовались ли другие имена?'], ['rblTelecodeQuestion', 'Есть ли телекод имени?'],
  ['tbxAPP_POB_CITY', 'Город рождения'], ['tbxAPP_POB_ST_PROVINCE', 'Регион рождения', 'cbexAPP_POB_ST_PROVINCE_NA'],
  ['ddlAPP_POB_CNTRY', 'Страна рождения'],
]);
ceacDateRequirements(1, 'DOB', 'Дата рождения', fullCeacDate);
ceacRequirements(1, [['tbxAPP_TelecodeSURNAME', 'Телекод фамилии'], ['tbxAPP_TelecodeGIVEN_NAME', 'Телекод имени']],
  { when: ceacWhen('rblTelecodeQuestion') });
ceacRequirements(1, [['tbxOtherMaritalStatus', 'Поясните семейное положение']], { when: ceacWhen('ddlAPP_MARITAL_STATUS', 'O') });
ceacRequirements(1, withCeacRepeat('DListAlias', [['tbxSURNAME', 'Другая фамилия'], ['tbxGIVEN_NAME', 'Другое имя']]),
  { when: ceacAll(ceacWhen('rblOtherNames'), ceacRepeat(1, (c) => c.aliasCount)) });

ceacRequirements(2, [
  ['ddlAPP_NATL', 'Гражданство'], ['rblAPP_OTH_NATL_IND', 'Есть ли другое гражданство?'],
  ['rblPermResOtherCntryInd', 'Есть ли постоянное резидентство в другой стране?'],
  ['tbxAPP_NATIONAL_ID', 'Национальный идентификационный номер', 'cbexAPP_NATIONAL_ID_NA'],
  ...['1', '2', '3'].map((p) => ['tbxAPP_SSN' + p, 'Номер социального страхования США', 'cbexAPP_SSN_NA']),
  ['tbxAPP_TAX_ID', 'Номер налогоплательщика США', 'cbexAPP_TAX_ID_NA'],
]);
ceacRequirements(2, withCeacRepeat('dtlOTHER_NATL', [['ddlOTHER_NATL', 'Другое гражданство']]),
  { when: ceacAll(ceacWhen('rblAPP_OTH_NATL_IND'), ceacRepeat()) });
ceacRequirements(2, withCeacRepeat('dtlOTHER_NATL', [['rblOTHER_PPT_IND', 'Есть ли паспорт другого гражданства?']]),
  { when: ceacAll(ceacWhen('rblAPP_OTH_NATL_IND'), ceacRepeat()) });
ceacRequirements(2, withCeacRepeat('dtlOthPermResCntry', [['ddlOthPermResCntry', 'Страна постоянного резидентства']]),
  { when: ceacAll(ceacWhen('rblPermResOtherCntryInd'), ceacRepeat()) });
ceacRequirements(2, withCeacRepeat('dtlOTHER_NATL', [['tbxOTHER_PPT_NUM', 'Номер паспорта другого гражданства']]), {
  when: (context, control) => ceacAll(ceacWhen('rblAPP_OTH_NATL_IND'), ceacWhen(control.replace(/tbxOTHER_PPT_NUM$/, 'rblOTHER_PPT_IND')))(context),
});

const detailedTrip = ceacWhen('rblSpecificTravel');
const approximateTrip = ceacWhen('rblSpecificTravel', 'N');
const personPayer = ceacWhen('ddlWhoIsPaying', 'O');
const companyPayer = ceacWhen('ddlWhoIsPaying', 'C');
const sponsor = ceacWhen('ddlWhoIsPaying', ['O', 'C']);
const sponsorAddress = (context) => {
  if (companyPayer(context)) return true;
  return ceacAll(personPayer, ceacWhen('rblPayerAddrSameAsInd', 'N'))(context);
};
ceacRequirements(3, [
  ['rblSpecificTravel', 'Есть ли конкретные планы поездки?'], ['ddlWhoIsPaying', 'Кто оплачивает поездку?'],
  ['dlPrincipalAppTravel/ctl00/ddlPurposeOfTrip', 'Категория визы'],
]);
ceacRequirements(3, [['dlPrincipalAppTravel/ctl00/ddlOtherPurpose', 'Подкатегория визы']],
  { when: ({ get }) => Boolean(get('dlPrincipalAppTravel/ctl00/ddlPurposeOfTrip')) });
ceacRequirements(3, withCeacRepeat('dlPrincipalAppTravel', [
  ['tbxPrincipleAppSurname', 'Фамилия основного заявителя'], ['tbxPrincipleAppGivenName', 'Имя основного заявителя'],
]), { when: ceacForVisa('F2') });
ceacDateRequirements(3, 'TRAVEL_DTE', 'Планируемое прибытие в США', monthYear, { when: approximateTrip });
ceacDateRequirements(3, 'ARRIVAL_US_DTE', 'Дата прибытия в США', fullCeacDate, { when: detailedTrip });
ceacDateRequirements(3, 'DEPARTURE_US_DTE', 'Дата отъезда из США', fullCeacDate, { when: detailedTrip });
ceacRequirements(3, [['tbxTRAVEL_LOS', 'Срок пребывания'], ['ddlTRAVEL_LOS_CD', 'Единица срока пребывания']], { when: approximateTrip });
ceacRequirements(3, [
  ['tbxArriveCity', 'Город прибытия'], ['tbxDepartCity', 'Город отъезда'],
  ['tbxStreetAddress1', 'Улица и номер дома в США'], ['tbxCity', 'Город проживания в США'], ['ddlTravelState', 'Штат проживания в США'],
], { when: detailedTrip });
ceacRequirements(3, [['tbxArriveFlight', 'Рейс прибытия'], ['tbxDepartFlight', 'Рейс отъезда'],
  ['tbxStreetAddress2', 'Квартира или строка 2 адреса в США'], ['tbZIPCode', 'Почтовый индекс в США']],
{ when: detailedTrip, optional: true });
ceacRequirements(3, withCeacRepeat('dtlTravelLoc', [['tbxSPECTRAVEL_LOCATION', 'Место посещения']]),
  { when: ceacAll(detailedTrip, ceacRepeat()) });
ceacRequirements(3, [
  ['tbxPayerSurname', 'Фамилия плательщика'], ['tbxPayerGivenName', 'Имя плательщика'],
  ['tbxPAYER_EMAIL_ADDR', 'Email плательщика', 'cbxDNAPAYER_EMAIL_ADDR_NA'],
  ['ddlPayerRelationship', 'Кем вам приходится плательщик'], ['rblPayerAddrSameAsInd', 'Совпадает ли адрес плательщика с вашим?'],
], { when: personPayer });
ceacRequirements(3, [['tbxPayingCompany', 'Название компании-плательщика'], ['tbxCompanyRelation', 'Как вы связаны с компанией-плательщиком?']], { when: companyPayer });
ceacRequirements(3, [['tbxPayerPhone', 'Телефон плательщика']], { when: sponsor });
ceacRequirements(3, [
  ['tbxPayerStreetAddress1', 'Улица и номер дома плательщика'], ['tbxPayerCity', 'Город плательщика'],
  ['tbxPayerStateProvince', 'Регион плательщика', 'cbxDNAPayerStateProvince'],
  ['tbxPayerPostalZIPCode', 'Индекс плательщика', 'cbxDNAPayerPostalZIPCode'], ['ddlPayerCountry', 'Страна плательщика'],
], { when: sponsorAddress });
ceacRequirements(3, [['tbxPayerStreetAddress2', 'Квартира или строка 2 адреса плательщика']], { when: sponsorAddress, optional: true });

const withCompanions = ceacWhen('rblOtherPersonsTravelingWithYou');
ceacRequirements(4, [['rblOtherPersonsTravelingWithYou', 'Есть ли попутчики?']]);
ceacRequirements(4, [['rblGroupTravel', 'Вы едете в составе группы или организации?']], { when: withCompanions });
ceacRequirements(4, [['tbxGroupName', 'Название группы или организации']], { when: ceacAll(withCompanions, ceacWhen('rblGroupTravel')) });
ceacRequirements(4, withCeacRepeat('dlTravelCompanions', [
  ['tbxSurname', 'Фамилия попутчика'], ['tbxGivenName', 'Имя попутчика'], ['ddlTCRelationship', 'Кем вам приходится попутчик'],
]), { when: ceacAll(withCompanions, ceacWhen('rblGroupTravel', 'N'), ceacRepeat()) });

const previousVisit = ceacAll(ceacWhen('rblPREV_US_TRAVEL_IND'), ceacRepeat());
ceacDateRequirements(5, 'PREV_US_VISIT_DTE', 'Дата прошлой поездки', yearOnly, { prefix: 'dtlPREV_US_VISIT', when: previousVisit });
ceacRequirements(5, withCeacRepeat('dtlPREV_US_VISIT', [
  ['tbxPREV_US_VISIT_LOS', 'Срок прошлой поездки'], ['ddlPREV_US_VISIT_LOS_CD', 'Единица срока прошлой поездки'],
]), { when: previousVisit });
ceacRequirements(5, withCeacRepeat('dtlUS_DRIVER_LICENSE', [
  ['tbxUS_DRIVER_LICENSE', 'Номер водительских прав США', 'cbxUS_DRIVER_LICENSE_NA'],
  ['ddlUS_DRIVER_LICENSE_STATE', 'Штат выдачи прав США'],
]), { when: ceacAll(ceacWhen('rblPREV_US_DRIVER_LIC_IND'), ceacRepeat()) });
const previousVisa = ceacWhen('rblPREV_VISA_IND');
ceacDateRequirements(5, 'PREV_VISA_ISSUED_DTE', 'Дата выдачи предыдущей визы', fullCeacDate, { when: previousVisa });
ceacRequirements(5, [['tbxPREV_VISA_FOIL_NUMBER', 'Номер предыдущей визы', 'cbxPREV_VISA_FOIL_NUMBER_NA']], { when: previousVisa });
ceacRequirements(5, [['tbxPREV_VISA_LOST_YEAR', 'Год утраты визы'], ['tbxPREV_VISA_LOST_EXPL', 'Пояснение об утрате визы']],
  { when: ceacAll(previousVisa, ceacWhen('rblPREV_VISA_LOST_IND')) });
ceacRequirements(5, [['tbxPREV_VISA_CANCELLED_EXPL', 'Пояснение об аннулировании визы']], { when: ceacAll(previousVisa, ceacWhen('rblPREV_VISA_CANCELLED_IND')) });
ceacRequirements(5, [['tbxPREV_VISA_REFUSED_EXPL', 'Пояснение об отказе']], { when: ceacWhen('rblPREV_VISA_REFUSED_IND') });
ceacRequirements(5, [['tbxIV_PETITION_EXPL', 'Пояснение об иммиграционной петиции']], { when: ceacWhen('rblIV_PETITION_IND') });

ceacRequirements(6, [
  ['tbxAPP_ADDR_LN1', 'Домашний адрес'], ['tbxAPP_ADDR_CITY', 'Город проживания'],
  ['tbxAPP_ADDR_STATE', 'Регион проживания', 'cbexAPP_ADDR_STATE_NA'],
  ['tbxAPP_ADDR_POSTAL_CD', 'Индекс места проживания', 'cbexAPP_ADDR_POSTAL_CD_NA'], ['ddlCountry', 'Страна проживания'],
  ['tbxAPP_HOME_TEL', 'Основной телефон'], ['tbxAPP_MOBILE_TEL', 'Дополнительный телефон', 'cbexAPP_MOBILE_TEL_NA'],
  ['tbxAPP_EMAIL_ADDR', 'Электронная почта'], ['rblMailingAddrSame', 'Совпадает ли почтовый адрес с домашним?'],
  ['rblAddPhone', 'Есть ли другие телефоны?'], ['rblAddEmail', 'Есть ли другие адреса электронной почты?'],
]);
ceacRequirements(6, [['tbxAPP_BUS_TEL', 'Рабочий телефон', 'cbexAPP_BUS_TEL_NA']], { optional: true });
ceacRequirements(6, [
  ['tbxMAILING_ADDR_LN1', 'Почтовый адрес'], ['tbxMAILING_ADDR_CITY', 'Город почтового адреса'],
  ['tbxMAILING_ADDR_STATE', 'Регион почтового адреса', 'cbexMAILING_ADDR_STATE_NA'],
  ['tbxMAILING_ADDR_POSTAL_CD', 'Индекс почтового адреса', 'cbexMAILING_ADDR_POSTAL_CD_NA'], ['ddlMailCountry', 'Страна почтового адреса'],
], { when: ceacWhen('rblMailingAddrSame', 'N') });
ceacRequirements(6, [['tbxMAILING_ADDR_LN2', 'Строка 2 почтового адреса']], { when: ceacWhen('rblMailingAddrSame', 'N'), optional: true });
for (const [prefix, flag, rows] of [
  ['dtlAddPhone', 'rblAddPhone', [['tbxAddPhoneInfo', 'Прежний телефон']]],
  ['dtlAddEmail', 'rblAddEmail', [['tbxAddEmailInfo', 'Прежний email']]],
  ['dtlAddSocial', 'rblAddSocial', [['tbxAddSocialPlat', 'Дополнительная соцсеть'], ['tbxAddSocialHand', 'Имя аккаунта']]],
]) {
  ceacRequirements(6, withCeacRepeat(prefix, rows), { when: ceacAll(ceacWhen(flag), ceacRepeat()) });
}
ceacRequirements(6, withCeacRepeat('dtlSocial', [['ddlSocialMedia', 'Платформа']]), { when: ceacRepeat() });
ceacRequirements(6, withCeacRepeat('dtlSocial', [['tbxSocialMediaIdent', 'Имя аккаунта']]), {
  when: (c, control) => {
    const platform = c.get(control.replace(/tbxSocialMediaIdent$/, 'ddlSocialMedia'));
    return ceacRepeat()(c, control) && Boolean(platform && platform !== 'NONE');
  },
});

ceacRequirements(7, [
  ['ddlPPT_TYPE', 'Тип паспорта'], ['tbxPPT_NUM', 'Номер паспорта'],
  ['tbxPPT_ISSUED_IN_CITY', 'Город выдачи паспорта'], ['rblLOST_PPT_IND', 'Был ли утрачен паспорт?'],
]);
ceacRequirements(7, [['tbxPPT_BOOK_NUM', 'Номер паспортной книжки', 'cbexPPT_BOOK_NUM_NA']], { optional: true });
ceacDateRequirements(7, 'PPT_ISSUED', 'Дата выдачи паспорта', fullCeacDate, { style: 'dte' });
ceacDateRequirements(7, 'PPT_EXPIRE', 'Дата окончания паспорта', fullCeacDate, { style: 'dte', exception: 'cbxPPT_EXPIRE_NA' });
ceacRequirements(7, withCeacRepeat('dtlLostPPT', [
  ['tbxLOST_PPT_NUM', 'Номер утраченного паспорта', 'cbxLOST_PPT_NUM_UNKN_IND'],
  ['tbxLOST_PPT_EXPL', 'Пояснение об утрате паспорта'],
]), { when: ceacAll(ceacWhen('rblLOST_PPT_IND'), ceacRepeat()) });
ceacRequirements(8, [
  ['tbxUS_POC_ADDR_LN1', 'Улица и номер дома контакта в США'], ['tbxUS_POC_ADDR_CITY', 'Город контакта в США'],
  ['ddlUS_POC_ADDR_STATE', 'Штат контакта в США'], ['tbxUS_POC_HOME_TEL', 'Телефон контакта в США'],
  ['tbxUS_POC_EMAIL_ADDR', 'Email контакта в США', 'cbexUS_POC_EMAIL_ADDR_NA'],
]);

for (const [parent, label] of [['FATHER', 'отца'], ['MOTHER', 'матери']]) {
  ceacRequirements(9, [
    ['tbx' + parent + '_SURNAME', 'Фамилия ' + label, 'cbx' + parent + '_SURNAME_UNK_IND'],
    ['tbx' + parent + '_GIVEN_NAME', 'Имя ' + label, 'cbx' + parent + '_GIVEN_NAME_UNK_IND'],
  ]);
  ceacDateRequirements(9, parent === 'MOTHER' ? 'MothersDOB' : 'FathersDOB', 'Дата рождения ' + label, fullCeacDate,
    { exception: 'cbx' + parent + '_DOB_UNK_IND' });
  ceacRequirements(9, [['ddl' + parent + '_US_STATUS', 'Статус ' + label + ' в США']],
    { when: ceacWhen('rbl' + parent + '_LIVE_IN_US_IND') });
}
ceacRequirements(9, [['rblUS_OTHER_RELATIVE_IND', 'Есть ли другие родственники в США?']],
  { when: ceacWhen('rblUS_IMMED_RELATIVE_IND', 'N') });
ceacRequirements(9, withCeacRepeat('dlUSRelatives', [
  ['tbxUS_REL_SURNAME', 'Фамилия родственника'], ['tbxUS_REL_GIVEN_NAME', 'Имя родственника'],
  ['ddlUS_REL_TYPE', 'Степень родства'], ['ddlUS_REL_STATUS', 'Статус родственника в США'],
]), { when: ceacAll(ceacWhen('rblUS_IMMED_RELATIVE_IND'), ceacRepeat()) });
ceacRequirements(10, Object.keys(questionnaireBindings[10]).map((control) => [control, control]),
  { when: ({ marital }) => marital ? marital === 'MARRIED' : undefined, optional: true });
const formerSpouse = ({ marital }) => marital ? marital === 'DIVORCED' : undefined;
const formerSpouseSlot = ceacAll(formerSpouse, ceacRepeat(1, (c) => Number(c.get('tbxNumberOfPrevSpouses')) || 0));
ceacRequirements(11, [['tbxNumberOfPrevSpouses', 'Число бывших супругов']], { when: formerSpouse });
ceacRequirements(11, withCeacRepeat('DListSpouse', [
  ['tbxSURNAME', 'Фамилия бывшего супруга'], ['tbxGIVEN_NAME', 'Имя бывшего супруга'],
  ['ddlSpouseNatDropDownList', 'Гражданство бывшего супруга'], ['tbxSpousePOBCity', 'Город рождения бывшего супруга', 'cbxSPOUSE_POB_CITY_NA'],
  ['ddlSpousePOBCountry', 'Страна рождения бывшего супруга'], ['tbxHowMarriageEnded', 'Как закончился брак?'],
  ['ddlMarriageEnded_CNTRY', 'Страна расторжения брака'],
]), { when: formerSpouseSlot });
for (const [stem, label, style] of [['DOB', 'Дата рождения бывшего супруга'], ['Dom', 'Дата брака', 'txt'], ['DomEnd', 'Дата расторжения брака', 'txt']]) {
  ceacDateRequirements(11, stem, label, fullCeacDate, { prefix: 'DListSpouse', when: formerSpouseSlot, style });
}

const activeOccupation = ({ get }) => {
  const value = get('ddlPresentOccupation');
  return value ? !['N', 'H', 'RT'].includes(value) : undefined;
};
ceacRequirements(12, [
  ['tbxEmpSchName', 'Название работодателя или учебного заведения'], ['tbxEmpSchAddr1', 'Улица и номер дома'],
  ['tbxEmpSchCity', 'Город'], ['tbxWORK_EDUC_ADDR_STATE', 'Регион', 'cbxWORK_EDUC_ADDR_STATE_NA'],
  ['tbxWORK_EDUC_ADDR_POSTAL_CD', 'Индекс', 'cbxWORK_EDUC_ADDR_POSTAL_CD_NA'], ['tbxWORK_EDUC_TEL', 'Контактный телефон'],
  ['tbxDescribeDuties', 'Описание обязанностей'],
], { when: activeOccupation });
ceacRequirements(12, [['tbxEmpSchAddr2', 'Строка 2 адреса'], ['ddlEmpSchCountry', 'Страна']], { when: activeOccupation, optional: true });
ceacRequirements(12, [['tbxCURR_MONTHLY_SALARY', 'Месячный доход', 'cbxCURR_MONTHLY_SALARY_NA']],
  { when: (c) => activeOccupation(c) && c.get('ddlPresentOccupation') !== 'S' });
ceacRequirements(12, [['tbxExplainOtherPresentOccupation', 'Уточните род деятельности']],
  { when: ceacWhen('ddlPresentOccupation', ['N', 'O']) });
ceacDateRequirements(12, 'EmpDateFrom', 'Начало текущей деятельности', yearOnly, { when: activeOccupation });

const previousWork = ({ history }, control) => Number(control.split('/')[1].slice(3)) < Math.min(2, history?.dtlPrevEmpl.indices.length ?? 0);
const previousSchool = ({ history, repeatCount }, control) => Number(control.split('/')[1].slice(3))
  < Math.max(history?.dtlPrevEduc.indices.length ?? 0, repeatCount('dtlPrevEduc'));
ceacRequirements(13, withCeacRepeat('dtlPrevEmpl', [
  ['tbEmployerName', 'Работодатель'], ['tbEmployerStreetAddress1', 'Улица и номер дома работодателя'], ['tbEmployerCity', 'Город работодателя'],
  ['tbxPREV_EMPL_ADDR_STATE', 'Регион работодателя', 'cbxPREV_EMPL_ADDR_STATE_NA'],
  ['tbxPREV_EMPL_ADDR_POSTAL_CD', 'Индекс работодателя', 'cbxPREV_EMPL_ADDR_POSTAL_CD_NA'],
  ['tbEmployerPhone', 'Телефон работодателя'], ['tbJobTitle', 'Должность'],
  ['tbSupervisorSurname', 'Фамилия руководителя', 'cbxSupervisorSurname_NA'],
  ['tbSupervisorGivenName', 'Имя руководителя', 'cbxSupervisorGivenName_NA'], ['tbDescribeDuties', 'Описание обязанностей'],
]), { when: previousWork });
ceacRequirements(13, withCeacRepeat('dtlPrevEduc', [
  ['tbxSchoolName', 'Учебное заведение'], ['tbxSchoolAddr1', 'Улица и номер дома учебного заведения'], ['tbxSchoolCity', 'Город учебного заведения'],
  ['tbxEDUC_INST_ADDR_STATE', 'Регион учебного заведения', 'cbxEDUC_INST_ADDR_STATE_NA'],
  ['tbxEDUC_INST_POSTAL_CD', 'Индекс учебного заведения', 'cbxEDUC_INST_POSTAL_CD_NA'], ['tbxSchoolCourseOfStudy', 'Направление обучения'],
]), { when: previousSchool });
for (const [prefix, stem, label, parts, when] of [
  ['dtlPrevEmpl', 'EmpDateFrom', 'Начало работы', yearOnly, previousWork], ['dtlPrevEmpl', 'EmpDateTo', 'Окончание работы', yearOnly, previousWork],
  ['dtlPrevEduc', 'SchoolFrom', 'Начало учёбы', monthYear, previousSchool], ['dtlPrevEduc', 'SchoolTo', 'Окончание учёбы', monthYear, previousSchool],
]) ceacDateRequirements(13, stem, label, parts, { prefix, when });

ceacRequirements(14, [['tbxCLAN_TRIBE_NAME', 'Название клана или племени']], { when: ceacWhen('rblCLAN_TRIBE_IND') });
ceacRequirements(14, withCeacRepeat('dtlLANGUAGES', [['tbxLANGUAGE_NAME', 'Язык']]), { when: ceacRepeat() });
ceacRequirements(14, withCeacRepeat('dtlCountriesVisited', [['ddlCOUNTRIES_VISITED', 'Посещённая страна']]), { when: ceacAll(ceacWhen('rblCOUNTRIES_VISITED_IND'), ceacRepeat()) });
ceacRequirements(14, withCeacRepeat('dtlORGANIZATIONS', [['tbxORGANIZATION_NAME', 'Название организации']]), { when: ceacAll(ceacWhen('rblORGANIZATION_IND'), ceacRepeat()) });
ceacRequirements(14, [['tbxSPECIALIZED_SKILLS_EXPL', 'Пояснение о специальных навыках']], { when: ceacWhen('rblSPECIALIZED_SKILLS_IND') });
ceacRequirements(14, [['tbxINSURGENT_ORG_EXPL', 'Пояснение об участии в подразделениях']], { when: ceacWhen('rblINSURGENT_ORG_IND') });
const military = ceacAll(ceacWhen('rblMILITARY_SERVICE_IND'), ceacRepeat());
ceacRequirements(14, withCeacRepeat('dtlMILITARY_SERVICE', [
  ['ddlMILITARY_SVC_CNTRY', 'Страна службы'], ['tbxMILITARY_SVC_BRANCH', 'Род войск'],
  ['tbxMILITARY_SVC_RANK', 'Звание или должность'], ['tbxMILITARY_SVC_SPECIALTY', 'Военная специальность'],
]), { when: military });
for (const [stem, title] of [['MILITARY_SVC_FROM', 'Начало службы'], ['MILITARY_SVC_TO', 'Окончание службы']]) {
  ceacDateRequirements(14, stem, title, monthYear, { prefix: 'dtlMILITARY_SERVICE', when: military });
}
ceacRequirements(15, withCeacRepeat('dtlStudentAddPOC', [
  ['tbxADD_POC_SURNAME', 'Фамилия контакта'], ['tbxADD_POC_GIVEN_NAME', 'Имя контакта'],
  ['tbxADD_POC_ADDR_LN1', 'Улица и номер дома контакта'], ['tbxADD_POC_ADDR_CITY', 'Город контакта'],
  ['tbxADD_POC_ADDR_STATE', 'Регион контакта', 'cbxADD_POC_ADDR_STATE_NA'],
  ['tbxADD_POC_ADDR_POSTAL_CD', 'Индекс контакта', 'cbxADD_POC_ADDR_POSTAL_CD_NA'],
  ['tbxADD_POC_TEL', 'Телефон контакта', 'cbxADD_POC_TEL_NA'], ['tbxADD_POC_EMAIL_ADDR', 'Email контакта', 'cbxADD_POC_EMAIL_ADDR_NA'],
]), { when: ceacForVisa('F1') });
ceacRequirements(16, [['tbxSevisID', 'SEVIS ID заявителя']], { when: ceacForVisa('F1', 'F2') });
ceacRequirements(16, [['tbxPrincipalSevisID', 'SEVIS ID основного заявителя']], { when: ceacForVisa('F2') });
ceacRequirements(16, [
  ['tbxNameOfSchool', 'Название учебного заведения'], ['tbxSchoolCourseOfStudy', 'Курс обучения'],
  ['tbxSchoolStreetAddress1', 'Улица и номер дома учебного заведения'], ['tbxSchoolCity', 'Город учебного заведения'],
  ['ddlSchoolState', 'Штат учебного заведения'], ['tbxSchoolZIPCode', 'Индекс учебного заведения'],
], { when: ceacForVisa('F1') });
ceacRequirements(16, [['tbxSchoolStreetAddress2', 'Строка 2 адреса учебного заведения']], { when: ceacForVisa('F1'), optional: true });

questionnaireBindings[14].rblCOUNTRIES_VISITED_IND = ['14.2', 'has-countries'];

const ceacLanguageNames = {
  русский: 'RUSSIAN', английский: 'ENGLISH', белорусский: 'BELARUSIAN', кабардинский: 'KABARDIAN',
  'кабардино-черкесский': 'KABARDIAN', 'кабардинский (черкесский)': 'KABARDIAN',
  испанский: 'SPANISH', французский: 'FRENCH', немецкий: 'GERMAN', китайский: 'CHINESE',
  армянский: 'ARMENIAN', грузинский: 'GEORGIAN', азербайджанский: 'AZERBAIJANI', казахский: 'KAZAKH',
  киргизский: 'KYRGYZ', кыргызский: 'KYRGYZ', таджикский: 'TAJIK', туркменский: 'TURKMEN', узбекский: 'UZBEK',
  украинский: 'UKRAINIAN', татарский: 'TATAR', башкирский: 'BASHKIR', чеченский: 'CHECHEN',
  осетинский: 'OSSETIAN', бурятский: 'BURYAT', монгольский: 'MONGOLIAN', якутский: 'YAKUT',
  польский: 'POLISH', чешский: 'CZECH', словацкий: 'SLOVAK', словенский: 'SLOVENIAN',
  сербский: 'SERBIAN', хорватский: 'CROATIAN', болгарский: 'BULGARIAN', румынский: 'ROMANIAN',
  литовский: 'LITHUANIAN', латышский: 'LATVIAN', эстонский: 'ESTONIAN', финский: 'FINNISH',
  шведский: 'SWEDISH', норвежский: 'NORWEGIAN', датский: 'DANISH', венгерский: 'HUNGARIAN',
  итальянский: 'ITALIAN', португальский: 'PORTUGUESE', греческий: 'GREEK', нидерландский: 'DUTCH', голландский: 'DUTCH',
  турецкий: 'TURKISH', арабский: 'ARABIC', иврит: 'HEBREW', персидский: 'PERSIAN', фарси: 'PERSIAN',
  хинди: 'HINDI', урду: 'URDU', бенгальский: 'BENGALI', японский: 'JAPANESE', корейский: 'KOREAN',
  вьетнамский: 'VIETNAMESE', тайский: 'THAI', индонезийский: 'INDONESIAN', малайский: 'MALAY', эсперанто: 'ESPERANTO',
  'mandarin chinese': 'MANDARIN CHINESE', 'бразильский португальский': 'BRAZILIAN PORTUGUESE',
  'мандаринский китайский': 'MANDARIN CHINESE', кантонский: 'CANTONESE',
  deutsch: 'GERMAN', français: 'FRENCH', español: 'SPANISH', italiano: 'ITALIAN', português: 'PORTUGUESE',
};
const ceacCountryNames = {
  'russian federation': 'RUSSIA',
  ...questionnaireCountries, 'соединенные штаты': 'UNITED STATES', 'соединенные штаты америки': 'UNITED STATES',
  'объединенные арабские эмираты': 'UNITED ARAB EMIRATES', великобритания: 'UNITED KINGDOM',
  'соединенное королевство': 'UNITED KINGDOM', 'чешская республика': 'CZECH REPUBLIC',
  франция: 'FRANCE', австрия: 'AUSTRIA', швейцария: 'SWITZERLAND', австралия: 'AUSTRALIA',
  'новая зеландия': 'NEW ZEALAND', 'северная македония': 'NORTH MACEDONIA',
  'шри-ланка': 'SRI LANKA', 'шри ланка': 'SRI LANKA', голландия: 'NETHERLANDS',
  люксембург: 'LUXEMBOURG', кения: 'KENYA', оман: 'OMAN',
};
let countryDictionary;
function ceacCountryDictionary() {
  if (countryDictionary) return countryDictionary;
  const field = ceacFieldCatalog.pages['complete_workeducation3.aspx']
    .find(({ id }) => id.endsWith('_ddlCOUNTRIES_VISITED'));
  const labels = new Map(ceacFieldCatalog.options[field.options].map(([, label]) => [questionnaireKeyText(label), label]));
  const english = new Intl.DisplayNames('en', { type: 'region', fallback: 'none' });
  const russian = new Intl.DisplayNames('ru', { type: 'region', fallback: 'none' });
  const names = { ...ceacCountryNames };
  for (const first of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    for (const second of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
      const code = first + second;
      const label = labels.get(questionnaireKeyText(english.of(code)));
      const local = russian.of(code);
      if (!label || !local) continue;
      const key = questionnaireKeyText(local);
      names[key] ??= label;
      names[key.replaceAll('-', ' ')] ??= label;
    }
  }
  countryDictionary = names;
  return countryDictionary;
}

const countryMentionKey = (value) => questionnaireKeyText(value).replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const countryInflectionEndings = [
  [/ия$/u, ['ии', 'ию']], [/ея$/u, ['ее', 'еи', 'ею']], [/ая$/u, ['ой', 'ую']],
  [/(?<=[гкхжчшщ])а$/u, ['е', 'и', 'у']], [/а$/u, ['е', 'ы', 'у']],
  [/ь$/u, ['и', 'е', 'я']], [/й$/u, ['е', 'я']], [/[ыи]$/u, ['ах', 'ов']],
  [/(?<=[бвгджзклмнпрстфхцчшщ])$/u, ['е', 'а']],
];
let countryMentions;

function countryInQuestionnaireText(field, value) {
  const exact = countryOptionFor(field, countryCandidate(value));
  if (!exact || questionnaireValueOption(field, exact) >= 0) return exact;
  if (!countryMentions) {
    const aliases = new Map([
      ['соединенных штатах', 'UNITED STATES'], ['соединенных штатов', 'UNITED STATES'],
      ['объединенных арабских эмиратах', 'UNITED ARAB EMIRATES'],
      ['объединенных арабских эмиратов', 'UNITED ARAB EMIRATES'],
      ['russian federation', 'RUSSIA'],
    ]);
    for (const [name, label] of Object.entries(ceacCountryDictionary())) {
      const key = countryMentionKey(name);
      aliases.set(key, label);
      aliases.set(countryMentionKey(label), label);
      if (key.length < 4 || !/^[а-я ]+$/u.test(key)) continue;
      const ending = countryInflectionEndings.find(([pattern]) => pattern.test(key));
      if (!ending) continue;
      const [pattern, suffixes] = ending;
      const stem = key.replace(pattern, '').replace(/ая(?= )/gu, 'ой');
      for (const suffix of suffixes) {
        if (!aliases.has(stem + suffix)) aliases.set(stem + suffix, label);
      }
    }
    const alternatives = [...aliases.keys()].sort((a, b) => b.length - a.length);
    countryMentions = { aliases, pattern: new RegExp('(?<!\\S)(?:' + alternatives.join('|') + ')(?!\\S)', 'gu') };
  }
  const { aliases, pattern } = countryMentions;
  const text = countryMentionKey(value);
  const labels = new Set([...text.matchAll(pattern)].map(([name]) => aliases.get(name)));
  if (!labels.size) {
    const fragments = [text, ...[...text.matchAll(/(?:^| )(?:в|на|из|гражданство) ([\p{L}]{5,})(?= |$)/gu)].map(([, name]) => name)];
    for (const fragment of fragments) {
      if (fragment.length < 5) continue;
      for (const [name, label] of aliases) {
        if (name.startsWith(fragment)) labels.add(label);
      }
    }
  }
  return labels.size === 1 ? [...labels][0] : '';
}

const settlementType = [
  /пос[её]лок городского типа|рабочий пос[её]лок|насел[её]нный пункт/,
  /pos(?:e|yo|io)lok gorodskogo tipa|rabochiy pos(?:e|yo|io)lok|naselenn(?:yy|yi|y) punkt/,
  /город|gorod|село|selo|деревня|derevn(?:ya|ia)|пос[её]лок|pos(?:e|yo|io)lok/,
  /станица|stanitsa|хутор|khutor|hutor|аул|aul|кишлак|kishlak|п\.?г\.?т|p\.?g\.?t|рп|rp|ст-ца/,
  /(?:г|с|д|п|х)\.?|(?:g|s|d|p|пос|pos|ст|kh)\./,
].map((pattern) => pattern.source).join('|');
const settlementTypePrefix = new RegExp('^(?:' + settlementType + '|city of|village of|town of)(?=$|[\\s,.:;–—]|(?<=\\.))[\\s,.:;–—]*', 'iu');
const settlementTypeSuffix = new RegExp('(?:^|[\\s,;]+)(?:' + settlementType + ')[\\s,.:;]*$', 'iu');
const cityNamesSharedWithCountries = new Set([
  'DJIBOUTI', 'GIBRALTAR', 'HONG KONG SAR', 'HOLY SEE (VATICAN CITY)', 'LUXEMBOURG', 'MACAU', 'MACAU SAR',
  'MONACO', 'SAN MARINO', 'SINGAPORE',
]);

function stripSettlementType(value) {
  const text = String(value ?? '').trim();
  return ceacEmpty(text) ? '' : text.replace(settlementTypePrefix, '').replace(settlementTypeSuffix, '').trim();
}

let cityCountryNames;
// Часть адреса, которая обозначает район, а не населённый пункт.
const cityDistrictPart = /^(?:[\p{L}\p{M}'’-]+\s+){0,3}(?:район|р-н|rayon|raion|district|округ|уезд|волость)$/iu;

function questionnaireCityParts(value, countryOption) {
  const text = stripSettlementType(value).split(/\s*[,;]+\s*/)
    .filter((part) => part && !cityDistrictPart.test(part.trim())).join(', ');
  if (!text) return { country: '', city: '' };
  cityCountryNames ??= new Map([
    ...Object.entries(ceacCountryDictionary()).flatMap(([name, label]) => [
      [countryMentionKey(name), label], [countryMentionKey(label), label],
      [countryMentionKey(romanizeRussianForQuestionnaire(name)), label],
    ]),
    ['rossia', 'RUSSIA'], ['russian federation', 'RUSSIA'],
    ['usa', 'UNITED STATES'], ['u s a', 'UNITED STATES'],
    ['uk', 'UNITED KINGDOM'], ['uae', 'UNITED ARAB EMIRATES'],
  ]);
  const findCountry = (part, allowPrefix = false) => {
    const key = countryMentionKey(part);
    let label = cityCountryNames.get(key);
    if (!label && allowPrefix && key.length >= 5) {
      const matches = new Set([...cityCountryNames].filter(([name]) => name.startsWith(key)).map(([, name]) => name));
      if (matches.size === 1) [label] = matches;
    }
    return countryOption ? countryOption(part) || (label ? countryOption(label) : '') : label || '';
  };
  const country = findCountry(text);
  if (country) return { country, city: cityNamesSharedWithCountries.has(country) ? text : '' };

  const breaks = [...text.matchAll(/\s*[,;]+\s*|\s+[–—]\s+|\s+/gu)];
  // Match the longest country name at either end, including labels containing commas.
  for (const { 0: separator, index } of [...breaks].reverse()) {
    const rest = text.slice(index + separator.length);
    if (/^city(?=$|[\s,;])(?!\s+of\b)/iu.test(rest)) continue; // Mexico City, Panama City Beach
    const country = findCountry(text.slice(0, index), /[,;–—]/u.test(separator));
    if (country) return { country, city: stripSettlementType(rest) };
  }
  for (const { 0: separator, index } of breaks) {
    const country = findCountry(text.slice(index + separator.length), /[,;–—]/u.test(separator));
    if (country) return { country, city: stripSettlementType(text.slice(0, index)) };
  }
  return { country: '', city: text };
}

const ceacListTokens = (value) => String(value || '').split(/[;,\s]+/u).filter(Boolean);

function ceacListNames(value, names, options = []) {
  const dictionary = new Map(Object.entries(names));
  for (const word of Object.values(names)) dictionary.set(ceacListTokens(questionnaireKeyText(word)).join(' '), word);
  for (const { label, value } of options) {
    if (value && !/^(?:sone|select one|none)$/i.test(value)) {
      dictionary.set(ceacListTokens(questionnaireKeyText(label)).join(' '), label);
    }
  }
  const longest = Math.max(1, ...[...dictionary.keys()].map((key) => key.split(' ').length));
  const items = [];
  for (const chunk of String(value || '').split(/[;\r\n]+/)) {
    if (ceacEmpty(chunk) || ceacNA(chunk) || ceacNo(chunk)) continue;
    const words = ceacListTokens(chunk);
    for (let at = 0; at < words.length;) {
      let end = Math.min(words.length, at + longest);
      let match;
      while (end > at) {
        const key = questionnaireKeyText(words.slice(at, end).join(' '));
        match = dictionary.get(key);
        if (match) break;
        end--;
      }
      if (match) {
        items.push(match);
        at = end;
      } else {
        const word = words[at++];
        if (!/^(?:и|and|\/|&|-|—)$/i.test(word)) items.push(word);
      }
    }
  }
  return items;
}

function ceacPhoneCandidate(value) {
  const digits = String(value).replace(/\D/g, '');
  if (!/^\+?[\d\s().-]+$/.test(value) || digits.length < 7 || digits.length > 15) return '';
  return value.startsWith('+') ? '+' + digits : digits;
}

function ceacPhoneList(value) {
  const items = [];
  for (const chunk of String(value || '').split(/[,;\r\n]+|\s+(?=\+)/u)) {
    const text = chunk.trim();
    if (ceacEmpty(text) || ceacNA(text) || ceacNo(text)) continue;
    const tokens = text.split(/\s+/);
    if (tokens.length > 1 && tokens.every(ceacPhoneCandidate)) {
      items.push(...tokens);
      continue;
    }
    // Whitespace within a formatted number is retained. A complete unformatted
    // number, or a full 7/8-prefixed sequence, is a boundary only outside it.
    const formatted = /\+?[78][\s.-]*\(?\d{3}\)?[\s.-]*\d{3}[\s.-]*\d{2}[\s.-]*\d{2}(?=\s|$)/g;
    const matches = text.match(formatted);
    if (matches?.length && text.replace(formatted, '').trim() === '') {
      items.push(...matches);
      continue;
    }
    if (ceacPhoneCandidate(text)) {
      items.push(text);
      continue;
    }
    const trailing = tokens.findIndex((token, index) => index > 0 && ceacPhoneCandidate(token)
      && ceacPhoneCandidate(tokens.slice(0, index).join(' ')) && tokens.slice(index).every(ceacPhoneCandidate));
    const leading = tokens.findIndex((token) => !ceacPhoneCandidate(token));
    if (leading > 0 && ceacPhoneCandidate(tokens.slice(leading).join(' '))) {
      items.push(...tokens.slice(0, leading), tokens.slice(leading).join(' '));
    } else if (trailing > 0) items.push(tokens.slice(0, trailing).join(' '), ...tokens.slice(trailing));
    else items.push(text);
  }
  return items;
}

function ceacListItems(value, mode, field = {}) {
  if (mode === 'list-phone') return ceacPhoneList(value);
  if (mode === 'list-language') {
    const names = String(value || '').replace(/(?<!\p{L})языки?(?!\p{L})/giu, ' ');
    return ceacListNames(names, ceacLanguageNames);
  }
  if (mode === 'list-country') return ceacListNames(value, {
    ...ceacCountryDictionary(), дубай: 'UNITED ARAB EMIRATES', dubai: 'UNITED ARAB EMIRATES',
    dubay: 'UNITED ARAB EMIRATES', эмираты: 'UNITED ARAB EMIRATES',
  }, field.options || []);
  if (mode === 'list-email') return ceacListTokens(value).map((item) => item.replace(/^[<(]|[>)]$/g, ''))
    .filter((item) => !ceacEmpty(item) && !ceacNA(item) && !ceacNo(item) && !/^(?:и|and)$/i.test(item));
  return [];
}

// Соцсети: разбор ответа 5.7.1, проверка ссылок и сборка полной ссылки для DS-160.
const ceacSocialPlatforms = {
  'instagram.com': 'INST', 'facebook.com': 'FCBK', 'fb.com': 'FCBK', 'vk.com': 'VKON', 'vk.ru': 'VKON', 'vkontakte.ru': 'VKON',
  'youtube.com': 'YTUB', 'twitter.com': 'TWIT', 'x.com': 'TWIT', 'linkedin.com': 'LINK', 'reddit.com': 'RDDT',
  'pinterest.com': 'PTST', 'tumblr.com': 'TUMB', 'myspace.com': 'MYSP', 'flickr.com': 'FLKR', 'ask.fm': 'ASKF',
  'douban.com': 'DUBN', 'twoo.com': 'TWOO', 'vine.co': 'VINE', 'youku.com': 'YUKU', 'weibo.com': 'SWBO',
  't.qq.com': 'TWBO', 'qzone.qq.com': 'QZNE', 'plus.google.com': 'GOGL',
};
// Префикс пути, без которого адрес не ведёт на страницу профиля.
const ceacSocialProfilePath = { LINK: 'in', RDDT: 'u|user', FLKR: 'people', DUBN: 'people', VINE: 'u', YUKU: 'i' };
// Шаблон ссылки для голого идентификатора — по коду платформы DS-160.
const ceacSocialLinkFormat = {
  INST: 'https://www.instagram.com/{handle}', FCBK: 'https://www.facebook.com/{handle}', VKON: 'https://vk.com/{handle}',
  YTUB: 'https://www.youtube.com/@{handle}', TWIT: 'https://x.com/{handle}', LINK: 'https://www.linkedin.com/in/{handle}',
  RDDT: 'https://www.reddit.com/user/{handle}', PTST: 'https://www.pinterest.com/{handle}', TUMB: 'https://www.tumblr.com/{handle}',
  MYSP: 'https://myspace.com/{handle}', FLKR: 'https://www.flickr.com/people/{handle}', ASKF: 'https://ask.fm/{handle}',
  DUBN: 'https://www.douban.com/people/{handle}', TWOO: 'https://www.twoo.com/{handle}', VINE: 'https://vine.co/u/{handle}',
  YUKU: 'https://www.youku.com/i/{handle}', SWBO: 'https://weibo.com/{handle}', TWBO: 'https://t.qq.com/{handle}',
  QZNE: 'https://qzone.qq.com/{handle}', GOGL: 'https://plus.google.com/{handle}',
};
// Названия платформ из ответа 5.7 — по ним определяется соцсеть голого идентификатора.
const ceacSocialNames = {
  INST: ['instagram', 'инстаграм', 'инстаграмм'], FCBK: ['facebook', 'фейсбук', 'фэйсбук', 'fb'],
  VKON: ['vk', 'вк', 'вконтакте', 'vkontakte'], YTUB: ['youtube', 'ютуб', 'ютюб'],
  TWIT: ['twitter', 'твиттер', 'x.com', 'x'], LINK: ['linkedin', 'линкедин'], RDDT: ['reddit', 'реддит'],
  PTST: ['pinterest', 'пинтерест'], TUMB: ['tumblr', 'тамблер'], MYSP: ['myspace', 'майспейс'],
  FLKR: ['flickr', 'фликр'], ASKF: ['ask.fm', 'аск фм'], DUBN: ['douban', 'доубан'], TWOO: ['twoo', 'туу'],
  VINE: ['vine', 'вайн'], YUKU: ['youku', 'юку'], SWBO: ['sina weibo', 'weibo', 'вейбо'],
  TWBO: ['tencent weibo', 'тэнсент вэйбо'], QZNE: ['qzone', 'qq'], GOGL: ['google+', 'google plus', 'гугл плюс'],
};
// Сегменты пути, которые ведут на публикацию, ленту или служебную страницу, а не на профиль.
const ceacSocialPostSegments = {
  reel: 'reel', reels: 'reel', feed: 'ленту', feeds: 'ленту', p: 'публикацию', post: 'публикацию',
  posts: 'публикацию', permalink: 'публикацию', status: 'публикацию', statuses: 'публикацию',
  story: 'историю', stories: 'историю', watch: 'видео', video: 'видео', videos: 'видео',
  photo: 'фото', photos: 'фото', album: 'альбом', albums: 'альбом', group: 'группу', groups: 'группу',
  event: 'событие', events: 'событие', share: 'share-ссылку', 'profile.php': 'служебную страницу profile.php',
};
const ceacSocialHandle = /^@?[a-z0-9][a-z0-9._-]*$/i;
const ceacSocialSkip = /^(?:none|no|n|нет)$/i;
const ceacSocialFragment = /^[?&=/#.]|=/;
const ceacSocialEscape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, (char) => '\\' + char);
// Точка с коротким доменом верхнего уровня или путь — ссылка; «ivan.petrov» без слэша — идентификатор.
const ceacSocialLinkLike = (token) => /^https?:\/\//i.test(token)
  || (ceacLinkToken.test(token) && (/[/?#]/.test(token) || /\.[a-z]{2,3}$/i.test(token)));

function ceacSocialPlatformCodes(text) {
  const value = String(text || '');
  if (ceacEmpty(value) || ceacNA(value) || ceacNo(value)) return [];
  const found = [];
  for (const [code, names] of Object.entries(ceacSocialNames)) {
    for (const name of names) {
      const match = new RegExp('(?<![\\p{L}\\p{N}])' + ceacSocialEscape(name) + '(?![\\p{L}\\p{N}])', 'iu').exec(value);
      if (match) { found.push({ code, index: match.index }); break; }
    }
  }
  return found.sort((a, b) => a.index - b.index).map((item) => item.code);
}

function ceacSocialPostSegment(pathname) {
  for (const segment of String(pathname || '').split('/').filter(Boolean)) {
    const label = ownChoice(ceacSocialPostSegments, segment.toLowerCase());
    if (label) return label;
  }
  return '';
}

function ceacSocialProfileHandle(platform, pathname) {
  const prefix = ownChoice(ceacSocialProfilePath, platform);
  const pattern = prefix ? new RegExp('^/(?:' + prefix + ')/(@?[a-z0-9._-]+)/?$', 'i')
    : platform === 'YTUB' ? /^\/(@[a-z0-9._-]+)\/?$/i : /^\/(@?[a-z0-9._-]+)\/?$/i;
  return pathname.match(pattern)?.[1] || '';
}

// Путь профиля: у платформ с одним сегментом хвост после первого сегмента обрезается.
function ceacSocialProfilePathname(platform, pathname) {
  if (ownChoice(ceacSocialProfilePath, platform) || platform === 'YTUB') return pathname;
  const segments = String(pathname || '').split('/').filter(Boolean);
  return segments.length > 1 ? '/' + segments[0] : pathname;
}

function ceacSocialLinkEntry(token) {
  const entry = { token, kind: 'link', platform: '', handle: '', link: '', pathname: '', post: '', host: '', trimmed: false, extra: '', name: '' };
  let url;
  try { url = new URL(/^https?:\/\//i.test(token) ? token : 'https://' + token); } catch { return entry; }
  if (!/^https?:$/.test(url.protocol)) return entry;
  entry.host = url.host;
  entry.pathname = url.pathname;
  entry.post = ceacSocialPostSegment(url.pathname);
  entry.platform = ownChoice(ceacSocialPlatforms, url.hostname.replace(/^(?:www|m)\./, '')) || '';
  const pathname = entry.platform && !entry.post ? ceacSocialProfilePathname(entry.platform, url.pathname) : '';
  entry.trimmed = Boolean(pathname) && pathname !== url.pathname;
  entry.handle = pathname ? ceacSocialProfileHandle(entry.platform, pathname) : '';
  // В DS-160 нужен адрес страницы профиля: без трекинговых параметров и без лишних слэшей.
  entry.link = entry.handle ? 'https://' + url.host + pathname.replace(/\/+$/, '') : '';
  return entry;
}

// Соцсети, которых нет в списке DS-160: платформа указывается названием, ссылка собирается по шаблону.
const ceacSocialExtraPlatforms = {
  telegram: { name: 'Telegram', aliases: ['telegram', 'телеграм', 'телеграмм', 'тг', 'tg'], link: 'https://t.me/{handle}' },
  tiktok: { name: 'TikTok', aliases: ['tiktok', 'тикток', 'тик ток', 'tik tok', 'tik-tok'], link: 'https://www.tiktok.com/@{handle}' },
  threads: { name: 'Threads', aliases: ['threads', 'тредс'], link: 'https://www.threads.com/@{handle}' },
  whatsapp: { name: 'WhatsApp', aliases: ['whatsapp', 'ватсап', 'вацап'], link: 'https://wa.me/{handle}' },
  viber: { name: 'Viber', aliases: ['viber', 'вайбер'], link: 'https://viber.com/{handle}' },
};
const ceacSocialExtraAliases = new Map(Object.entries(ceacSocialExtraPlatforms)
  .flatMap(([key, { aliases }]) => aliases.map((alias) => [questionnaireKeyText(alias), key])));
const ceacSocialExtraKey = (token) => ceacSocialExtraAliases.get(questionnaireKeyText(token).replace(/[:：;.,-]+$/u, '').trim()) || '';
// Многословные названия склеиваем, чтобы они не попадали в разбор по словам.
const ceacSocialExtraCollapse = /(?<![\p{L}\p{N}])(?:тик\s+ток|tik\s+tok|tik-tok)(?![\p{L}\p{N}])/giu;

// Разбор ответа 5.7.1. Позиции сохраняются: нераспознанные фрагменты дают запись без аккаунта.
function ceacSocialParse(value, platformCodes) {
  const codes = platformCodes ?? ceacSocialPlatformCodes(sourceQuestionnaireAnswer({}, '5.7', questionnaireEntries));
  const blank = (token, kind) => ({ token, kind, platform: '', handle: '', link: '', pathname: '', post: '', host: '', trimmed: false, extra: '', name: '' });
  const tokens = String(value || '').replace(ceacSocialExtraCollapse, 'tiktok').trim().split(/[\s,;]+/).filter(Boolean)
    .filter((token) => !ceacEmpty(token) && !ceacNA(token) && !ceacNo(token) && !ceacSocialSkip.test(token));
  const entries = [];
  let pending = null;
  for (const token of tokens) {
    const extraKey = ceacSocialExtraKey(token);
    if (extraKey) {
      pending = { ...blank(token, 'platform'), extra: extraKey, name: ceacSocialExtraPlatforms[extraKey].name };
      entries.push(pending);
      continue;
    }
    const entry = ceacSocialLinkLike(token) ? ceacSocialLinkEntry(token)
      : ceacSocialHandle.test(token) ? { ...blank(token, 'handle'), handle: token.replace(/^@/, '') }
        : blank(token, 'other');
    if (pending && (entry.kind === 'handle' || (entry.kind === 'link' && !entry.platform))) {
      const template = ceacSocialExtraPlatforms[pending.extra].link;
      pending.token += ' ' + token;
      pending.handle = entry.handle || '';
      pending.link = entry.kind === 'handle' ? template.replace('{handle}', entry.handle) : ceacSocialAdditionalHandle(entry.token);
      pending = null;
      continue;
    }
    if (entry.kind === 'link' && entry.platform) pending = null;
    entries.push(entry);
  }
  const used = new Set(entries.map((entry) => entry.platform).filter(Boolean));
  const pool = codes.filter((code) => !used.has(code));
  for (const entry of entries) {
    if (entry.kind !== 'handle' || entry.extra) continue;
    const code = pool.shift() || '';
    const template = ownChoice(ceacSocialLinkFormat, code);
    entry.platform = code;
    entry.link = template ? template.replace('{handle}', entry.handle) : '';
  }
  for (const entry of entries) entry.account = Boolean(entry.link);
  return entries;
}

function ceacSocialAccounts(value, platformCodes) {
  return ceacSocialParse(value, platformCodes).map((entry) => entry.account
    ? { platform: entry.platform, handle: entry.handle, url: entry.token, link: entry.link } : null);
}

// Основной список DS-160: платформа есть в списке анкеты. Соцсети вне списка сюда не попадают.
const ceacSocialMainEntries = (value, platformCodes) => ceacSocialParse(value, platformCodes)
  .filter((entry) => !entry.extra && !(entry.kind === 'link' && !entry.platform));
// Блок Additional Social Media: соцсети, которых нет в списке DS-160.
const ceacSocialAdditionalEntries = (value, platformCodes) => ceacSocialParse(value, platformCodes)
  .filter((entry) => entry.extra || (entry.kind === 'link' && !entry.platform));
function ceacSocialMainAccounts(value, platformCodes) {
  return ceacSocialMainEntries(value, platformCodes).map((entry) => entry.account
    ? { platform: entry.platform, handle: entry.handle, url: entry.token, link: entry.link } : null);
}
// Платформа для блока Additional: адрес до первого слэша после домена.
function ceacSocialAdditionalPlatform(token) {
  const text = String(token || '').trim();
  if (!text) return '';
  try {
    const url = new URL(/^https?:\/\//i.test(text) ? text : 'https://' + text);
    return /^https?:$/.test(url.protocol) ? url.protocol + '//' + url.host + '/' : '';
  } catch { return ''; }
}
// Идентификатор для блока Additional: полная ссылка без хвоста после знака вопроса.
function ceacSocialAdditionalHandle(token) {
  const text = String(token || '').trim();
  const cut = text.indexOf('?');
  return cut === -1 ? text : text.slice(0, cut);
}

// Полная ссылка для одного значения — в том числе для ручной правки строки идентификатора.
function ceacSocialIdentifier(value) {
  const text = String(value || '');
  const entry = ceacSocialParse(text)[0];
  return entry?.account ? entry.link : text;
}

function ceacSocialEntryComments(entry) {
  const comments = [];
  const text = String(entry?.token || '');
  if (entry?.extra) {
    comments.push('Соцсеть «' + entry.name + '» не входит в список DS-160 — перенесена в блок Additional Social Media.');
    if (!entry.link) comments.push('Укажите идентификатор или ссылку на профиль.');
    return comments;
  }
  if (entry?.kind === 'other') {
    if (ceacSocialFragment.test(text)) {
      comments.push('Не удалось разобрать фрагмент «' + text + '» — проверьте, не разорвана ли ссылка.');
    }
    return comments;
  }
  if (ceacCyrillic.test(text)) comments.push('В ссылке кириллица — замените на латиницу.');
  const path = String(entry?.pathname || '');
  if (/\/share\//i.test(path)) {
    comments.push('Ссылка /share/: идентификатор чувствителен к регистру. Это не ссылка на профиль — впишите имя аккаунта вручную.');
    return comments;
  }
  if (/\/in\//i.test(path)) comments.push('Ссылка /in/: идентификатор чувствителен к регистру — сохраните регистр букв.');
  if (entry.kind === 'handle') {
    comments.push(entry.account
      ? 'В опроснике указан идентификатор без ссылки — подставлена ссылка на профиль.'
      : 'Идентификатор «' + text + '» без ссылки: не удалось определить соцсеть — укажите ссылку целиком.');
  } else if (entry.post) {
    comments.push('Ссылка ведёт на ' + entry.post + ', а не на страницу профиля — укажите ссылку на профиль.');
  } else if (!entry.platform) {
    comments.push('Соцсеть по ссылке не входит в список DS-160 — ссылка перенесена в блок Additional Social Media.');
    if (/(?:^|\.)(?:ok\.ru|odnoklassniki\.ru)$/i.test(String(entry.host || ''))) {
      comments.push('Одноклассники: проверьте, что в Additional Social Media Handle указана полная ссылка на профиль.');
    }
  } else if (!entry.account) {
    comments.push('Ссылка не похожа на страницу профиля — проверьте адрес.');
  }
  if (entry.trimmed) comments.push('Хвост ссылки после первого сегмента обрезан — оставлен адрес профиля.');
  return comments;
}

function ceacListValue(value, mode, index, field) {
  if (mode === 'list-social-platform' || mode === 'list-social-handle') {
    const account = ceacSocialMainAccounts(value)[index];
    return (mode === 'list-social-handle' ? account?.link : account?.platform) || '';
  }
  if (mode === 'list-social-additional-platform') {
    const entry = ceacSocialAdditionalEntries(value)[index];
    return entry?.extra ? entry.name : ceacSocialAdditionalPlatform(entry?.token);
  }
  if (mode === 'list-social-additional-handle') {
    const entry = ceacSocialAdditionalEntries(value)[index];
    const link = entry?.extra ? entry.link : ceacSocialAdditionalHandle(entry?.token);
    return field?.maxLength > 0 && link.length > field.maxLength ? '' : link;
  }
  const item = ceacListItems(value, mode, field)[index] || '';
  if (mode === 'list-phone') return ceacPhoneCandidate(item);
  if (mode === 'list-email') return /^[^\s@,;]+@[^\s@,;.]+(?:\.[^\s@,;.]+)+$/.test(item) ? item : '';
  return item;
}

function ceacContactListProgress(binding, value) {
  const { mode, part } = binding || {};
  const social = mode === 'list-social-platform' || mode === 'list-social-handle';
  if ((!social && mode !== 'list-phone' && mode !== 'list-email') || ceacEmpty(value) || ceacNA(value) || ceacNo(value)) return '';
  const count = social ? ceacSocialAccounts(value).filter(Boolean).length : ceacListItems(value, mode).length;
  return part < count ? `${part + 1}/${count}` : '';
}

// Проверки для столбца «Комментарий» — подсказки по заполнению анкеты.
// Ожидаемое число цифр после кода страны: число или строка с длинами через запятую и диапазонами.
const ceacPhoneCodeLengths = {
  '1': 10, '7': 10, '20': '8-10', '27': '5-9',
  '30': 10, '31': '9,11', '32': '8-9', '33': 9,
  '34': 9, '36': '8-9', '39': '6-12', '40': '6,9',
  '41': 9, '43': '4-13', '44': '9-10', '45': 8,
  '46': '7-9', '48': '7,9', '49': '5-15', '52': 10,
  '55': '10-11', '61': 9, '62': '7-12', '63': '6,8-10',
  '64': '8-10', '65': 8, '66': '8-9', '81': '9-10',
  '82': '5-6,8-10', '84': '9-10', '86': '7-11', '90': 10,
  '91': 10, '92': '9-10', '93': 9, '94': 9,
  '98': '6-7,10', '212': 9, '213': '8-9', '216': 8,
  '218': 9, '234': 10, '254': '7-9', '255': 9,
  '256': 9, '260': 9, '263': '9-10', '297': 7,
  '298': 6, '350': 8, '351': 9, '352': '4-11',
  '353': '7-10', '355': '8-9', '372': '7-8', '375': 9,
  '380': 9, '381': '7-12', '385': '8-9', '386': 8,
  '387': '8-9', '389': 8, '420': 9, '421': '6-7,9',
  '886': '8-11', '960': 7, '961': '7-8', '962': '8-9',
  '963': '8-9', '964': '8-10', '965': 8, '966': 9,
  '967': '7-9', '968': 8, '971': '8-9', '972': '8-9,11-12',
  '974': 8, '976': '8-10', '977': '8,10', '992': 9,
  '993': 8, '994': 9, '995': 9, '996': 9,
  '998': 9
};
const ceacCyrillic = /\p{Script=Cyrillic}/u;
const ceacLinkToken = /^(?:https?:\/\/)?[^\s/]+\.[a-z]{2,}(?:\/\S*)?$/i;

function ceacRepeatedFragment(value) {
  const text = String(value || '');
  const match = text.match(/(?<![\p{L}\p{N}])([\p{L}\p{N}]+(?:[^\S\r\n]+[\p{L}\p{N}]+){0,19})[^\S\r\n,]*,?[^\S\r\n]+\1(?![\p{L}\p{N}])/iu);
  if (match && /\p{L}/u.test(match[1])) {
    return { phrase: match[1], value: text.slice(0, match.index) + match[1] + text.slice(match.index + match[0].length) };
  }
  const tokens = [...text.matchAll(/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu)];
  if (tokens.length < 4) return null;
  const keys = tokens.map(([word]) => questionnaireKeyText(word));
  // Compare matching runs at different offsets, limiting each run to disjoint occurrences.
  const runs = new Uint32Array(tokens.length + 1);
  let longest = 1;
  let phrase;
  for (let left = tokens.length - 2; left >= 0; left--) {
    for (let right = left + 1; right < tokens.length; right++) {
      runs[right] = keys[left] === keys[right] ? 1 + runs[right + 1] : 0;
      const length = Math.min(runs[right], right - left);
      if (length <= longest) continue;
      const last = tokens[left + length - 1];
      const fragment = text.slice(tokens[left].index, last.index + last[0].length);
      if (!/\p{L}/u.test(fragment)) continue;
      longest = length;
      phrase = fragment;
    }
  }
  return phrase ? { phrase } : null;
}

// Допустимые длины номера после кода страны: «10», «8-10» или «8,10,11».
const ceacPhoneLengths = (value) => String(value).split(',').flatMap((part) => {
  const range = /^(\d+)-(\d+)$/.exec(part.trim());
  if (!range) return [Number(part.trim())];
  const from = Number(range[1]);
  const to = Number(range[2]);
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
}).sort((a, b) => a - b);
const ceacPhoneLengthText = (lengths) => {
  if (lengths.length === 1) return String(lengths[0]);
  if (lengths.every((n, index) => index === 0 || n === lengths[index - 1] + 1)) return lengths[0] + '–' + lengths.at(-1);
  return lengths.slice(0, -1).join(', ') + ' или ' + lengths.at(-1);
};

function ceacPhoneComment(value) {
  const text = String(value || '').trim();
  if (!text) return '';
  const digits = text.replace(/\D/g, '');
  if (!digits) return 'Формат номера не распознан — проверьте вручную.';
  if (digits.length < 7 || digits.length > 15) return `Номер вне диапазона E.164: ${digits.length} цифр, нужно 7–15.`;
  if (!text.startsWith('+')) return '';
  for (let length = 3; length >= 1; length--) {
    const code = digits.slice(0, length);
    const expected = ceacPhoneCodeLengths[code];
    if (expected === undefined) continue;
    const actual = digits.length - length;
    const allowed = ceacPhoneLengths(expected);
    return allowed.includes(actual) ? '' : `Код +${code}: нужно ${ceacPhoneLengthText(allowed)} цифр после кода, сейчас ${actual}.`;
  }
  return '';
}

function ceacCyrillicComment(value, subject) {
  return ceacCyrillic.test(String(value || '')) ? `${subject}: кириллица не допускается.` : '';
}

function ceacAlnumText(value) {
  return String(value || '').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
}

function ceacSpouseSurnameComment(spouse, applicant) {
  const text = String(spouse || '').trim();
  if (!text || !applicant || text.includes(',')) return '';
  return ceacAlnumText(text) === ceacAlnumText(applicant)
    ? 'Фамилия супруги совпадает с фамилией заявителя — девичья фамилия не указана.'
    : '';
}

function ceacRuleContext(rank, rows, state, entries, history, live = false) {
  const values = new Map();
  const source = (ref) => sourceQuestionnaireAnswer(state, ref, entries);
  const get = (control) => {
    if (values.has(control)) return values.get(control);
    const field = rows.get(control);
    if (!field) return '';
    const match = questionnaireMatch(field, history, entries);
    const edit = loadAdjustment(state, field, match?.binding.historySource);
    const answers = questionnaireRowAnswers(match, edit, state);
    const manual = questionnaireManualOption(edit, answers, match?.binding);
    const defaultPlans = live && control === 'rblSpecificTravel' && ceacEmpty(answers[0])
      ? questionnaireDefaultTravelPlans(state, entries, rows.get(i20TripPrefix + 'ddlOtherPurpose')?.liveChoice) : undefined;
    const candidate = manual ?? defaultPlans ?? resolveQuestionnaireCandidate(field, match, answers, state, entries, history);
    const option = (field.options || [])[questionnaireValueOption({ ...field, options: field.options || [] }, candidate, match?.binding)];
    let value = option?.value ?? (field.options?.length ? '' : candidate);
    if (live && field.liveChoice && /^(?:radio|select)$/.test(field.type)) value = field.liveChoice;
    if (field.type === 'checkbox') value = field.liveChecked || edit?.checked === true ? 'Y' : '';
    if (ceacEmpty(value)) value = '';
    values.set(control, value);
    return value;
  };
  const savedVisa = state['ds160-adjustment:' + i20TravelPath + '|' + i20TripPrefix + 'ddlOtherPurpose'];
  const visa = questionnaireVisaKind(rank === 3 && live ? get(i20TripPrefix + 'ddlOtherPurpose') : '')
    || questionnaireVisaKind(savedVisa?.revision === (state.questionnaireRevision || '') ? savedVisa.option : '')
    || questionnaireVisaKind(source('3.1'));
  const marital = String(source('1.8')).match(/\(([^)]+)\)$/)?.[1]?.toUpperCase()
    || ownChoice({ разведен: 'DIVORCED', разведена: 'DIVORCED', разведенa: 'DIVORCED', married: 'MARRIED', divorced: 'DIVORCED' }, questionnaireKeyText(source('1.8'))) || '';
  const counts = new Map();
  const repeatCount = (prefix) => {
    if (!counts.has(prefix)) {
      let count = 0;
      for (const [control, field] of rows) {
        const parts = control.split('/');
        if (parts[0] !== prefix || !/^ctl\d+$/.test(parts[1] || '') || field.type === 'checkbox') continue;
        if (get(control)) count = Math.max(count, Number(parts[1].slice(3)) + 1);
      }
      counts.set(prefix, count);
    }
    return counts.get(prefix);
  };
  const yesNo = (control) => {
    const field = rows.get(control);
    if (field?.type !== 'radio' || field.options?.length !== 2) return false;
    const values = field.options.map((option) => option.value);
    return values.includes('Y') && values.includes('N');
  };
  return { get, yesNo, visa, marital, repeatCount, history, aliasCount: sourceQuestionnaireAliases(state, source('1.5.1'), entries).pairs.length };
}

function ceacDateSourceProblem(match, state, field) {
  const binding = match?.binding;
  const raw = match?.entries[0]?.raw;
  if (!binding?.mode?.startsWith('date-') || ceacEmpty(raw) || ceacNA(raw)) return false;
  if (loadAdjustment(state, field, binding.historySource)) return false;
  const dmy = raw.trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  const ymd = raw.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (dmy) return !calendarDateKey(+dmy[3], +dmy[2], +dmy[1]);
  if (ymd) return !calendarDateKey(+ymd[1], +ymd[2], +ymd[3]);
  const parts = binding.partialDate || fullCeacDate;
  return !(parts.length === 1 && /^\d{4}$/.test(raw.trim())
    || parts.length === 2 && /^(?:0?[1-9]|1[0-2])[./-]\d{4}$/.test(raw.trim()));
}

function ceacExceptionControl(control, rule) {
  if (!rule?.exception) return '';
  return control.replace(/[^/]+$/, rule.exception);
}

function ceacValueProblem(field, control, value) {
  if (!value || !['text', 'textarea', 'tel', 'number', 'email', 'date'].includes(field.type)) return '';
  if (field.maxLength >= 0 && value.length > field.maxLength) return 'Допустимо до ' + field.maxLength + ' символов.';
  if (field.minLength > 0 && value.length < field.minLength) return 'Нужно минимум ' + field.minLength + ' символов.';
  if (field.pattern) {
    try {
      if (!new RegExp('^(?:' + field.pattern + ')$', 'v').test(value)) return 'Значение не соответствует формату поля CEAC.';
    } catch {}
  }
  if (/\/?tbx(?:Principal)?SevisID$/i.test(control) && !/^N[0-9]{10}$/.test(value)) return 'Проверьте SEVIS ID по документу. После N должно быть 10 цифр.';
  if (/EXPL(?:AIN)?$|tbxHowMarriageEnded$/i.test(control) && !/^[A-Z0-9#$*%&;!@^?><().', \-\r\n]+$/i.test(value)) {
    return 'В пояснении есть символы, которые CEAC отклоняет.';
  }
  return '';
}

function reviewCeacConflicts(byPage, contexts, mark, check, source) {
  const at = (rank, control) => contexts.get(rank)?.get(control) || '';
  const duplicates = (rank, pattern, label, normalize, keyFor) => {
    const seen = new Set();
    for (const control of byPage.get(rank)?.keys() || []) {
      if (!pattern.test(control)) continue;
      const rule = ceacRule(rank, control);
      if (rule?.when && rule.when(contexts.get(rank), control) !== true) continue;
      const value = at(rank, control);
      if (ceacEmpty(value) || ceacNA(value)) continue;
      const key = keyFor?.(control, value) ?? normalize(value);
      if (key && seen.has(key)) mark(rank + '|' + control, label, label + ' уже указан(а). Сверьте повторяющиеся записи.');
      if (key) seen.add(key);
    }
  };
  const normalized = questionnaireKeyText;
  const nationality = at(2, 'ddlAPP_NATL');
  for (const control of byPage.get(2)?.keys() || []) {
    if (/^dtlOTHER_NATL\/ctl\d+\/ddlOTHER_NATL$/.test(control) && nationality && at(2, control) === nationality) {
      mark('2|' + control, 'Другое гражданство', 'Выбранная страна совпадает с основным гражданством.');
    }
  }
  duplicates(5, /^dtlPREV_US_VISIT\/ctl\d+\/tbxPREV_US_VISIT_DTEYear$/, 'Дата поездки', normalized, (control, value) => {
    const prefix = control.replace(/tbxPREV_US_VISIT_DTEYear$/, 'ddlPREV_US_VISIT_DTE');
    return [at(5, prefix + 'Day'), at(5, prefix + 'Month'), value].join('|');
  });
  duplicates(5, /^dtlUS_DRIVER_LICENSE\/ctl\d+\/tbxUS_DRIVER_LICENSE$/, 'Номер водительских прав', normalized);
  duplicates(6, /^(?:tbxAPP_(?:HOME|MOBILE|BUS)_TEL|dtlAddPhone\/ctl\d+\/tbxAddPhoneInfo)$/, 'Телефон', (value) => value.replace(/\D/g, ''));
  duplicates(6, /^(?:tbxAPP_EMAIL_ADDR|dtlAddEmail\/ctl\d+\/tbxAddEmailInfo)$/, 'Email', normalized);
  duplicates(6, /^(?:dtlSocial\/ctl\d+\/tbxSocialMediaIdent|dtlAddSocial\/ctl\d+\/tbxAddSocialHand)$/, 'Аккаунт соцсети', normalized, (control, value) => {
    const platform = at(6, control.replace(/tbxSocialMediaIdent$/, 'ddlSocialMedia').replace(/tbxAddSocialHand$/, 'tbxAddSocialPlat'));
    return platform ? normalized(platform + '|' + value.replace(/^@/, '')) : '';
  });
  duplicates(7, /^dtlLostPPT\/ctl\d+\/tbxLOST_PPT_NUM$/, 'Номер утраченного паспорта', normalized);
  for (const [pattern, label, address] of [
    [/^dtlPrevEmpl\/ctl\d+\/tbEmployerName$/, 'Работодатель', 'tbEmployerStreetAddress1'],
    [/^dtlPrevEduc\/ctl\d+\/tbxSchoolName$/, 'Учебное заведение', 'tbxSchoolAddr1'],
  ]) {
    duplicates(13, pattern, label, normalized, (control, value) => {
      const street = at(13, control.replace(/[^/]+$/, address));
      const dates = [...(byPage.get(13)?.keys() || [])].filter((key) =>
        key.startsWith(control.replace(/[^/]+$/, '')) && /(?:DateFrom|DateTo|SchoolFrom|SchoolTo)Year$/.test(key))
        .map((key) => at(13, key));
      return street && dates.length === 2 && dates.every(Boolean) ? normalized([value, street, ...dates].join('|')) : '';
    });
  }
  duplicates(14, /^dtlLANGUAGES\/ctl\d+\/tbxLANGUAGE_NAME$/, 'Язык', normalized);
  duplicates(14, /^dtlCountriesVisited\/ctl\d+\/ddlCOUNTRIES_VISITED$/, 'Страна', normalized);
  duplicates(15, /^dtlStudentAddPOC\/ctl\d+\/tbxADD_POC_SURNAME$/, 'Дополнительный контакт', normalized, (control, value) => {
    const prefix = control.replace(/[^/]+$/, '');
    const given = at(15, prefix + 'tbxADD_POC_GIVEN_NAME');
    const address = at(15, prefix + 'tbxADD_POC_ADDR_LN1');
    return given && address ? normalized([value, given, address].join('|')) : '';
  });
  if (contexts.get(11)?.marital === 'DIVORCED') {
    const expected = Number(at(11, 'tbxNumberOfPrevSpouses'));
    const populated = new Set();
    for (const control of byPage.get(11)?.keys() || []) {
      const match = control.match(/^DListSpouse\/(ctl\d+)\/tbx(?:SURNAME|GIVEN_NAME)$/);
      if (match && at(11, control)) populated.add(match[1]);
    }
    if (expected > 0 && expected !== populated.size) mark('11|tbxNumberOfPrevSpouses', 'Число бывших супругов',
      'Указано ' + expected + ', записей с именами — ' + populated.size + '. Дополните или исправьте число записей.');
    duplicates(11, /^DListSpouse\/ctl\d+\/tbxSURNAME$/, 'Запись бывшего супруга', normalized, (control, value) => {
      const given = at(11, control.replace(/tbxSURNAME$/, 'tbxGIVEN_NAME'));
      const year = at(11, control.replace(/tbxSURNAME$/, 'tbxDOBYear'));
      return given && year ? normalized([value, given, year].join('|')) : '';
    });
  }
  const relation = at(8, 'ddlUS_POC_REL_TO_APP');
  const organization = at(8, 'tbxUS_POC_ORGANIZATION') || at(8, 'tbxUS_POC_ORG_NAME');
  const onlyOrganization = organization && !at(8, 'tbxUS_POC_SURNAME') && !at(8, 'tbxUS_POC_GIVEN_NAME');
  if (onlyOrganization && ['S', 'R', 'C'].includes(relation)) {
    mark('8|ddlUS_POC_REL_TO_APP', 'Связь с контактом в США',
      'При выборе только организации CEAC отклоняет Spouse, Relative и Friend. Уточните контакт и связь с ним.');
  }
  if (byPage.has(8) && !organization && !at(8, 'tbxUS_POC_SURNAME') && !at(8, 'tbxUS_POC_GIVEN_NAME')) {
    check('Контакт в США', 'Укажите контактное лицо или организацию. Если данные есть в I-20, сверьтесь с документом.', [], '8|tbxUS_POC_ORGANIZATION');
  }
  if (byPage.has(16) && !contexts.get(16)?.visa && /f\s*-?[12]/i.test(source('@427'))) {
    check('Категория визы', 'Уточните F-1 или F-2. От этого зависит состав SEVIS и дополнительных контактов.', [], '3|dlPrincipalAppTravel/ctl00/ddlOtherPurpose');
  }
  for (const [prefix, ref, rank, mode] of [
    ['dtlAddPhone', '@138', 6, 'list-phone'], ['dtlAddEmail', '@141', 6, 'list-email'], ['dtlSocial', '5.7.1', 6, 'social'],
    ['dtlLANGUAGES', '@290', 14, 'list-language'], ['dtlCountriesVisited', '14.2', 14, 'list-country'],
  ]) {
    if (prefix === 'dtlAddPhone' && at(6, 'rblAddPhone') !== 'Y'
        || prefix === 'dtlAddEmail' && at(6, 'rblAddEmail') !== 'Y') continue;
    const group = byPage.get(rank);
    const control = [...(group?.keys() || [])].find((item) => item.startsWith(prefix + '/'));
    const items = mode === 'social' ? ceacSocialMainAccounts(source(ref)) : ceacListItems(source(ref), mode, group?.get(control));
    const count = items.filter(Boolean).length;
    if (mode === 'list-phone' && items.some((item) => !ceacPhoneCandidate(item)) || mode === 'list-email'
        && items.some((_, index) => !ceacListValue(source(ref), mode, index))) {
      check('Прежние контакты', 'Часть записей не удалось однозначно разобрать. Разделите их переносами строк или запятыми и проверьте формат.',
        [ref], control ? rank + '|' + control : undefined);
    }
    if (count > ceacRepeatCounts[prefix]) {
      check('Повторяющиеся записи', 'В опроснике ' + count + ' записей. В схеме подготовлено ' + ceacRepeatCounts[prefix] + '. Сверьте оставшиеся записи в CEAC.',
        [ref], control ? rank + '|' + control : undefined);
    }
  }
  const additionalSocial = ceacSocialAdditionalEntries(source('5.7.1'));
  if (additionalSocial.length > ceacRepeatCounts.dtlAddSocial) {
    const control = [...(byPage.get(6)?.keys() || [])].find((item) => item.startsWith('dtlAddSocial/'));
    check('Повторяющиеся записи', 'В опроснике ' + additionalSocial.length + ' записей. В схеме подготовлено '
      + ceacRepeatCounts.dtlAddSocial + '. Сверьте оставшиеся записи в CEAC.', ['5.7.1'], control ? '6|' + control : undefined);
  }
}


const shortPageLabel = (label) => String(label || '').replace(/^Nonimmigrant Visa\s*-\s*/i, '').trim() || 'Раздел';
const pageKey = (field) => {
  try {
    const url = new URL(field.address);
    const path = url.pathname.toLowerCase();
    return ceacSection(path) ? path : path + url.search.toLowerCase();
  } catch {
    return (field.address || field.pageTitle || 'Без раздела').toLowerCase();
  }
};
const pageRank = (label, key = '') => {
  const section = ceacSection(key);
  if (section) return section[0];
  const title = shortPageLabel(label);
  if (/^(?:Family Information:\s*)?(?:Former|Previous) Spouse(?: Information)?$/i.test(title)
      && /^\/genniv\/general\/complete\//i.test(key)) return 11;
  return 100;
};

let questionnaireEntries = [];
let questionnaireMetadata = [];
const parseQuestionnaireLabel = (label) => {
  const prefix = label.match(/^\s*(\d+(?:\.\d+)+)\.?\s+/);
  return { number: prefix?.[1] || '', question: prefix ? label.slice(prefix[0].length).trim() : label.trim() };
};
const parseQuestionnaire = (text, review = false) => {
  const entries = [];
  let parentNumber = '';
  for (const line of String(text || '').split(/\r?\n/)) {
    const tab = line.indexOf('\t');
    if (tab >= 1 && line.slice(0, tab).trim()) {
      const label = parseQuestionnaireLabel(line.slice(0, tab));
      if (review && label.number) parentNumber = label.number;
      entries.push({ ...label, ...(review ? { parentNumber } : {}), answer: line.slice(tab + 1) });
      continue;
    }
    const header = review && line.match(/^\s*[📋🎫❓]\uFE0F?\s*(Укажите для кого вы заполняете анкету|Укажите тип визы|Была помощь при заполнении)[*?]*:\s*(.*)$/iu);
    if (header) {
      entries.push({ number: '', question: header[1], answer: header[2] });
      continue;
    }
    const previous = entries.at(-1);
    if (previous?.number === '4.2' && /^\s*(?:\d+[.)]\s+)?\d{1,2}(?:\s+[а-яё]|[./-]\d)/i.test(line)) {
      previous.answer += '\n' + line;
    }
  }
  return entries;
};
const parseQuestionnaireSource = (text, review = false) => {
  try {
    const data = JSON.parse(text);
    if (Array.isArray(data.fields)) return data.fields.map((field) => ({
      ...parseQuestionnaireLabel(String(field.title || '')),
      id: String(field.questionId || field.name?.match(/^answers\[(\d+)\]/)?.[1] || field.id || ''),
      answer: String(field.value ?? ''),
      options: field.options || [],
    }));
  } catch {}
  return parseQuestionnaire(text, review);
};
const questionnaireLabelKey = (label) => questionnaireKeyText(label).replace(/[*.?!:]+$/g, '').trim();
const questionnaireEntryByLabel = (entries, label) => {
  if (!label) return null;
  const key = questionnaireLabelKey(label);
  const matches = entries.filter((entry) => questionnaireLabelKey(entry.question) === key);
  return matches.length === 1 ? matches[0] : null;
};
const questionnaireEntriesFor = (binding, reviewEntries) => {
  const entries = reviewEntries ?? questionnaireEntries;
  return [binding.number].flat().map((reference) => {
    const id = reference.startsWith('@') ? reference.slice(1) : '';
    const source = id
      ? questionnaireMetadata.find((entry) => entry.id === id)
      : questionnaireMetadata.find((entry) => entry.number === reference
        && (!binding.questionFilter || binding.questionFilter.test(entry.question)));
    const number = id ? source?.number : reference;
    const matchesQuestion = (entry) => entry?.number === number
      && (!binding.questionFilter || binding.questionFilter.test(entry.question));
    const sameNumber = number ? entries.filter(matchesQuestion) : [];
    const repeatedSourceNumber = number && questionnaireMetadata.filter((entry) => entry.number === number).length > 1;
    const parentNumbers = (reviewEntries ? [source?.condition].flat().filter(Boolean) : [])
      .map(({ questionId }) => questionnaireMetadata.find((entry) => entry.id === questionId)?.number).filter(Boolean);
    const pasted = (source && entries.find((entry) => entry.id === source.id))
      || (sameNumber.length === 1 && (!repeatedSourceNumber || binding.questionFilter) ? sameNumber[0] : null)
      || (binding.numberOnly ? null : questionnaireEntryByLabel(source
        ? entries.filter((entry) => (!entry.number || entry.number === number)
          && (number || !parentNumbers.length || parentNumbers.includes(entry.parentNumber))) : entries, source?.question));
    const question = source?.question || pasted?.question || questionnaireQuestionLabels[number];
    if (!question) return null;
    const raw = pasted?.answer ?? '';
    const conditions = [source?.condition].flat().filter(Boolean);
    const conditionHint = conditions.map(({ questionId, option }) => {
      const parent = questionnaireMetadata.find((entry) => entry.id === questionId);
      return `Условие: ${parent?.number || parent?.question || questionId} → ${option}`;
    }).join('\n');
    return {
      id: source?.id,
      number,
      raw,
      question,
      sourceEntry: pasted,
      provided: Boolean(pasted),
      hint: [number ? `${number}. ${question}` : question, conditionHint].filter(Boolean).join('\n'),
      answer: questionnaireAnswerPart(raw, binding.mode, binding.partialDate),
      options: pasted?.options?.length ? pasted.options : source?.options,
    };
  });
};

function questionnaireMatch(field, historyOrder, reviewEntries) {
  const section = pageRank(field.pageTitle || '', pageKey(field));
  const control = questionnaireControl(field);
  if (section === 3 && control === 'rblSpecificTravel') {
    const answer = questionnaireTravelPlansSource(reviewEntries);
    const question = 'Have you made specific travel plans?';
    const sourceEntries = (reviewEntries ?? questionnaireEntries).filter(isTravelPlansQuestion);
    const raw = sourceEntries[0]?.answer ?? '';
    const options = sourceEntries[0]?.options?.length ? sourceEntries[0].options
      : [{ value: 'Y', text: 'Yes' }, { value: 'N', text: 'No' }];
    return { binding: { mode: 'travel-plans' }, entries: [{ question, hint: question, raw, answer, options, sourceEntries, provided: Boolean(answer) }] };
  }
  const sourceControl = section === 13 ? historySourceControl(control, historyOrder) : control;
  const rule = ceacRule(section, control);
  const manual = rule && /^(?:text|textarea|select|radio|tel|email|number|date)$/.test(field.type)
    ? { binding: { manual: true }, entries: [{ question: rule.label, answer: '', hint: rule.label }] } : null;
  if (!sourceControl) return manual;
  const binding = findQuestionnaireBinding(field, section, sourceControl);
  if (!binding) return manual;
  if (binding.dateKey) binding.partialDate = rule?.date;
  const destination = section === 13 && historySlot(control);
  if (destination) {
    binding.historySource = sourceControl;
    if (binding.dateKey) {
      // Source controls follow the original record; date keys group the displayed row.
      binding.dateKey = historySlotPrefix(destination[1], Number(destination[2])) + binding.dateKey.split('/').at(-1);
    }
  }
  if (binding.mode === 'always-no') return { binding, entries: [] };
  const entries = questionnaireEntriesFor(section === 15 ? { ...binding, numberOnly: true } : binding, reviewEntries);
  if (!entries.every(Boolean)) return null;
  return { binding, entries };
}

const questionnaireCheckboxTargets = {
  'dtlUS_DRIVER_LICENSE/ctl00/cbxUS_DRIVER_LICENSE_NA': 'dtlUS_DRIVER_LICENSE/ctl00/tbxUS_DRIVER_LICENSE',
  cbexAPP_FULL_NAME_NATIVE_NA: 'tbxAPP_FULL_NAME_NATIVE',
  cbexAPP_POB_ST_PROVINCE_NA: 'tbxAPP_POB_ST_PROVINCE',
  cbexAPP_NATIONAL_ID_NA: 'tbxAPP_NATIONAL_ID',
  cbexAPP_SSN_NA: 'tbxAPP_SSN1',
  cbexAPP_TAX_ID_NA: 'tbxAPP_TAX_ID',
  cbexAPP_ADDR_STATE_NA: 'tbxAPP_ADDR_STATE',
  cbexAPP_ADDR_POSTAL_CD_NA: 'tbxAPP_ADDR_POSTAL_CD',
  cbexAPP_MOBILE_TEL_NA: 'tbxAPP_MOBILE_TEL',
  cbexAPP_BUS_TEL_NA: 'tbxAPP_BUS_TEL',
  cbexPPT_BOOK_NUM_NA: 'tbxPPT_BOOK_NUM',
  cbexSPOUSE_POB_CITY_NA: 'tbxSpousePOBCity',
  cbxWORK_EDUC_ADDR_STATE_NA: 'tbxWORK_EDUC_ADDR_STATE',
  cbxWORK_EDUC_ADDR_POSTAL_CD_NA: 'tbxWORK_EDUC_ADDR_POSTAL_CD',
  cbxCURR_MONTHLY_SALARY_NA: 'tbxCURR_MONTHLY_SALARY',
};
const questionnaireOptionalPhone = (control) => ['tbxAPP_MOBILE_TEL', 'tbxAPP_BUS_TEL'].includes(control);
const questionnaireBlankPhone = (value) => emptyQuestionnaireAnswer(value) || /^[-—–]+$/.test(String(value).trim());
const questionnaireNoPhone = (value) => ceacNA(value)
  || /^(?:no|нет(?: (?:номера|телефона|(?:рабочего|дополнительного) телефона))?|не имеется)[.!]?$/i.test(questionnaireKeyText(value));
for (const index of [0, 1]) {
  const block = `dtlStudentAddPOC/ctl0${index}/`;
  for (const field of ['ADDR_STATE', 'ADDR_POSTAL_CD', 'TEL', 'EMAIL_ADDR']) {
    questionnaireCheckboxTargets[`${block}cbxADD_POC_${field}_NA`] = `${block}tbxADD_POC_${field}`;
  }
}

const adjustmentKey = (field, control = questionnaireControl(field)) => `ds160-adjustment:${pageKey(field)}|${control}`;

function loadAdjustment(state, field, sourceControl) {
  const part = state[adjustmentKey(field, sourceControl)];
  return part?.revision === (state.questionnaireRevision || '') ? part : null;
}

const historySections = {
  dtlPrevEmpl: { ends: ['12.8', '@253', '@422'], stem: 'EmpDateTo', employment: true },
  dtlPrevEduc: { ends: ['13.5', '@275', '@287'], stem: 'SchoolTo', employment: false },
};
const historySlot = (control) => control.match(/^(dtlPrevEmpl|dtlPrevEduc)\/ctl(\d+)\/(.+)$/);
const historySlotPrefix = (prefix, index) => `${prefix}/ctl${String(index).padStart(2, '0')}/`;

function historySourceControl(control, order) {
  const slot = historySlot(control);
  if (!slot || !order?.[slot[1]]?.hasEntries) return control;
  const section = order[slot[1]];
  const destination = Number(slot[2]);
  const position = section.destinations ? section.destinations.get(destination) : destination;
  const index = section.indices[position];
  return index == null ? null : historySlotPrefix(slot[1], index) + slot[3];
}

function calendarDateKey(year, month, day) {
  if (!Number.isInteger(year) || year < 1000 || year > 9999
      || !Number.isInteger(month) || month < 1 || month > 12
      || !Number.isInteger(day) || day < 1 || day > new Date(year, month, 0).getDate()) return null;
  return year * 10000 + month * 100 + day;
}

const emptyEmploymentAnswers = new Set([
  'no', 'n', 'net', 'none', 'nil', 'нет', 'нету', 'нет данных', 'не заполнено', 'не указано',
  'не было', 'не работаю', 'без опыта работы', 'нет опыта работы', 'нет предыдущих мест работы',
  'no employment', 'no previous employment', 'no work experience',
]);

function hasEmploymentDetail(answer) {
  if (ceacEmpty(answer)) return false;
  const text = questionnaireKeyText(answer).replace(/\(а\)/gu, 'а')
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').replace(/\s*\/\s*/gu, '/');
  return Boolean(text) && text !== 'н/д' && !ceacNA(text) && !emptyEmploymentAnswers.has(text)
    && !/^(?:(?:ранее|никогда) )?не работал[аи]?(?: ранее)?$/u.test(text);
}

function previousHistoryOrder(state, deviceDate = new Date(), { includeUnconfirmed = false, liveFields } = {}) {
  const path = '/genniv/general/complete/complete_workeducation2.aspx';
  const year = deviceDate.getFullYear() - 5;
  const month = deviceDate.getMonth() + 1;
  const boundary = calendarDateKey(year, month, Math.min(deviceDate.getDate(), new Date(year, month, 0).getDate()));
  const today = calendarDateKey(deviceDate.getFullYear(), month, deviceDate.getDate());
  const destinations = new Map();
  for (const field of liveFields || []) {
    const slot = historySlot(questionnaireControl(field));
    if (!slot) continue;
    if (!destinations.has(slot[1])) destinations.set(slot[1], new Set());
    destinations.get(slot[1]).add(Number(slot[2]));
  }
  const controls = Object.entries(questionnaireBindings[13]);
  const sourceAnswer = (number) => questionnaireEntriesFor({ number })[0]?.answer ?? '';
  const validAdjustment = (control) => {
    const row = state[`ds160-adjustment:${path}|${control}`];
    return row?.revision === (state.questionnaireRevision || '') ? row : null;
  };
  const months = 'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ');

  return Object.fromEntries(Object.entries(historySections).map(([prefix, config]) => {
    const entries = [];
    const hasDetail = config.employment ? hasEmploymentDetail : (answer) => !emptyQuestionnaireAnswer(answer);
    config.ends.forEach((source, index) => {
      const base = historySlotPrefix(prefix, index);
      const dataPresent = controls.some(([control, binding]) => {
        if (!control.startsWith(base)) return false;
        const refs = Array.isArray(binding) ? binding[0] : binding;
        return [refs].flat().some((reference) => hasDetail(sourceAnswer(reference)));
      });
      const edited = Object.keys(state).some((key) => {
        if (!key.startsWith(`ds160-adjustment:${path}|${base}`)) return false;
        const adjustment = validAdjustment(key.slice(key.indexOf('|') + 1));
        return (config.employment && hasDetail(adjustment?.option)) || adjustment?.answers?.some(hasDetail);
      });
      if (!dataPresent && !edited) return;

      const rawEnd = sourceAnswer(source);
      const [day, monthText, yearText] = ['day', 'month', 'year'].map((part) => {
        const stem = config.stem + part[0].toUpperCase() + part.slice(1);
        const override = validAdjustment(base + (part === 'year' ? 'tbx' : 'ddl') + stem);
        return String(override?.option ?? override?.answers?.[0] ?? questionnaireAnswerPart(rawEnd, 'date-' + part,
          config.employment ? yearOnly : monthYear)).trim();
      });
      const numericalMonth = /^\d{1,2}$/.test(monthText) ? Number(monthText) : months.indexOf(monthText.toLowerCase()) + 1;
      const year = Number(yearText);
      const month = monthText ? numericalMonth : 0;
      const full = /^\d{4}$/.test(yearText) && /^\d{1,2}$/.test(day)
        ? calendarDateKey(year, month, Number(day)) : null;
      const validPartial = /^\d{4}$/.test(yearText) && !day && (!monthText || month >= 1 && month <= 12);
      const earliest = full ?? (validPartial ? calendarDateKey(year, month || 1, 1) : null);
      const latest = full ?? (validPartial ? calendarDateKey(year, month || 12, new Date(year, month || 12, 0).getDate()) : null);
      entries.push({ index, earliest, latest });
    });

    const eligible = entries.filter(({ earliest, latest }) => !config.employment || earliest != null && earliest >= boundary && latest <= today)
      .sort((a, b) => (b.latest ?? 0) - (a.latest ?? 0) || a.index - b.index)
      .map(({ index }) => index);
    const unconfirmed = config.employment ? entries.filter(({ earliest, latest, index }) => !eligible.includes(index)
      && (earliest == null || latest >= boundary && earliest <= today)).map(({ index }) => index) : [];
    return [prefix, {
      hasEntries: entries.length > 0,
      onlyOlderWork: config.employment && entries.length > 0
        && entries.every(({ latest }) => latest != null && latest < boundary),
      indices: includeUnconfirmed ? [...eligible, ...unconfirmed] : eligible,
      unconfirmed,
      ...(liveFields && { destinations: new Map([...(destinations.get(prefix) || [])].map((slot, index) => [slot, index])) }),
    }];
  }));
}

const sharedQuestionnaireSources = new Set(['1.5', '1.5.1', '3.1', '4.1', '4.2', '4.3', '4.3.1', '@110', '@138', '@141', '5.7.1', '@290']);
const sharedQuestionnaireKey = (number) => sharedQuestionnaireSources.has(number) ? `ds160-adjustment:source:${number}` : '';
function savedSharedAnswer(state, number) {
  const row = state[sharedQuestionnaireKey(number)];
  return row?.revision === (state.questionnaireRevision || '') ? row.answer : undefined;
}

function sourceQuestionnaireAnswer(state, number, entries) {
  return savedSharedAnswer(state, number) ?? questionnaireEntriesFor({ number }, entries)[0]?.answer ?? '';
}

function sourceQuestionnaireAliases(state, value, entries) {
  return questionnaireAliasAnalysis(value,
    sourceQuestionnaireAnswer(state, '1.2', entries), sourceQuestionnaireAnswer(state, '1.3', entries));
}

function driverLicenseCheckboxValue(state) {
  if (!/^(да|yes|y)$/i.test(questionnaireKeyText(sourceQuestionnaireAnswer(state, '4.3')))) return undefined;
  const license = driverLicenseParts(sourceQuestionnaireAnswer(state, '4.3.1'));
  return license.unknown ? true : license.number ? false : undefined;
}

const blankQuestionnaireChoices = {
  rblGroupTravel: 'N', rblOtherPersonsTravelingWithYou: 'N', rblMailingAddrSame: 'Y',
  rblAddPhone: 'N', rblAddEmail: 'N', rblAddSocial: 'N', rblSPECIALIZED_SKILLS_IND: 'N',
};

function russianAddressPhone(value, country) {
  return country === 'RUS' && /^\+8[3489]\d{9}$/.test(value) ? '+7' + value.slice(2) : value;
}

function questionnairePhoneCountry(control, context, home, work) {
  if (control === 'tbxPayerPhone') {
    if (context.get('ddlWhoIsPaying') !== 'O' || context.get('rblPayerAddrSameAsInd') !== 'Y') {
      return context.get('ddlPayerCountry');
    }
    const homeCountry = home.get('ddlCountry');
    return home.get('rblMailingAddrSame') === 'Y' || homeCountry === home.get('ddlMailCountry') ? homeCountry : '';
  }
  if (control === 'tbxWORK_EDUC_TEL') return context.get('ddlEmpSchCountry');
  if (control === 'tbxAPP_BUS_TEL') return work.get('ddlEmpSchCountry') || home.get('ddlCountry');
  if (/^tbxAPP_(?:HOME|MOBILE)_TEL$/.test(control)) return home.get('ddlCountry');
  if (control.endsWith('/tbEmployerPhone')) return context.get(control.replace(/[^/]+$/, 'DropDownList2'));
  if (control.endsWith('/tbxADD_POC_TEL')) return context.get(control.replace(/[^/]+$/, 'ddlADD_POC_ADDR_CTRY'));
  return '';
}

// Название учебного заведения указывает на школу или лицей: направление обучения — ACADEMIC.
const isSecondarySchoolName = (value) => {
  const key = questionnaireKeyText(value);
  if (!key) return false;
  const higher = /\b(?:university|academy|institute|universitet|akademiya|institut)\b|(?:^|[^\p{L}])(?:университет|академи|институт|університет|академ|інститут)/iu;
  if (higher.test(key)) return false;
  return /\b(?:school|lyceum|gymnasium|shkola|litsey|gimnaziya|kolledzh|tekhnikum|uchilishche)\b|(?:^|[^\p{L}])(?:школ|лице[йя]|гимнази|колледж|техникум|училищ|ліцэй|гімназ|каледж|тэхнікум|вучылішч)/iu.test(key);
};

function resolveQuestionnaireCandidate(field, match, answers, state = {}, entries, history) {
  const control = questionnaireControl(field);
  if (control === 'rblPreviouslyEmployed' && history?.dtlPrevEmpl?.onlyOlderWork) return 'N';
  if (match?.binding.mode === 'security-answer') {
    const [answer] = answers;
    if (emptyQuestionnaireAnswer(answer)) {
      return emptyQuestionnaireAnswer(sourceQuestionnaireAnswer(state, match.binding.part, entries)) ? 'N' : '';
    }
    const choice = questionnaireKeyText(answer).match(/^(да|нет|yes|no|y|n)(?=$|[,.:;!?\s])/u)?.[1];
    return ownChoice({ да: 'Y', yes: 'Y', y: 'Y', нет: 'N', no: 'N', n: 'N' }, choice) ?? '';
  }
  if (answers.every(ceacEmpty)) {
    if (control === 'rblPreviouslyEmployed' && history?.dtlPrevEmpl) return history.dtlPrevEmpl.hasEntries ? 'Y' : 'N';
    if (control === 'rblOtherEduc' && history?.dtlPrevEduc?.hasEntries) return 'Y';
    const fallback = ownChoice(blankQuestionnaireChoices, control);
    if (fallback) return fallback;
  }
  if (match?.binding.mode === 'travel-plans') {
    return ceacYes(answers[0]) ? 'Y' : ceacNo(answers[0]) ? 'N'
      : ceacEmpty(answers[0]) ? questionnaireDefaultTravelPlans(state, entries) : '';
  }
  if (match?.binding.mode === 'other-name') {
    const used = sourceQuestionnaireAnswer(state, '1.5', entries);
    if (!/^(?:да|yes|y)$/.test(questionnaireKeyText(used))) return '';
    const { pairs } = sourceQuestionnaireAliases(state, answers[0], entries);
    return pairs[match.binding.aliasIndex]?.[match.binding.part] ?? '';
  }
  if (match?.binding.mode === 'past-us-visit' && !/^(да|yes|y)$/i.test(questionnaireKeyText(sourceQuestionnaireAnswer(state, '4.1')))) return '';
  if (match?.binding.mode === 'driver-license' && /^(нет|no|n)$/i.test(questionnaireKeyText(sourceQuestionnaireAnswer(state, '4.3')))) return '';
  if (match?.binding.mode === 'course-of-study') {
    const sibling = historySourceControl(control.replace(/tbxSchoolCourseOfStudy$/, 'tbxSchoolName'), history);
    const siblingBinding = sibling ? findQuestionnaireBinding({}, 13, sibling) : null;
    const name = siblingBinding ? sourceQuestionnaireAnswer(state, siblingBinding.number, entries) : '';
    if (isSecondarySchoolName(name)) return 'ACADEMIC';
  }
  const rule = ceacRule(pageRank(field.pageTitle || '', pageKey(field)), questionnaireControl(field));
  if (rule?.exception && answers.some(ceacNA) || ceacDateSourceProblem(match, state, field)) return '';
  return match
    ? normalizeQuestionnaireValue(field, answers, match.binding) : '';
}

function questionnaireRowAnswers(match, adjustment, state = {}) {
  const shared = savedSharedAnswer(state, match?.binding.number);
  if (shared !== undefined) return [shared];
  const fallback = match?.entries.map((entry) => entry.answer) || [];
  return adjustment?.answers?.length === fallback.length ? [...adjustment.answers] : fallback;
}

function questionnaireManualOption(adjustment, answers, binding) {
  if (['always-no', 'specific-travel'].includes(binding?.mode)) return null;
  const saved = adjustment?.answers;
  return saved?.length === answers.length && saved.every((item, index) => item === answers[index]) ? adjustment.option : null;
}


// Russian BGN/PCGN 1947 in its ASCII form for DS-160.
// https://geonames.nga.mil/geonames/GNSSearch/GNSDocs/romanization/ROMANIZATION_OF_RUSSIAN.pdf
function romanizeRussianForQuestionnaire(value) {
  const letters = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l',
    м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts',
    ч: 'ch', ш: 'sh', щ: 'shch', ъ: '"', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya',
  };
  return value.normalize('NFC').replace(/[а-яё]+/giu, (word) => {
    const upperWord = word === word.toUpperCase();
    return [...word].map((character, index) => {
      const lower = character.toLowerCase();
      const followsVowelOrSign = index === 0 || /[аеёиоуыэюяйъь]/i.test(word[index - 1]);
      const latin = lower === 'е' || lower === 'ё' ? (followsVowelOrSign ? 'ye' : 'e') : letters[lower];
      if (upperWord) return latin.toUpperCase();
      return character === lower ? latin : latin.charAt(0).toUpperCase() + latin.slice(1);
    }).join('');
  });
}

const ds160CityNames = new Map([
  ['москва', 'Moscow'], ['moskva', 'Moscow'], ['санкт-петербург', 'Saint Petersburg'], ['екатеринбург', 'Yekaterinburg'],
  ['нижний новгород', 'Nizhny Novgorod'], ['ростов-на-дону', 'Rostov-on-Don'], ['новосибирск', 'Novosibirsk'],
  ['казань', 'Kazan'], ['волгоград', 'Volgograd'], ['владивосток', 'Vladivostok'], ['калининград', 'Kaliningrad'],
  ['сочи', 'Sochi'], ['челябинск', 'Chelyabinsk'], ['уфа', 'Ufa'], ['омск', 'Omsk'], ['самара', 'Samara'],
  ['красноярск', 'Krasnoyarsk'], ['хабаровск', 'Khabarovsk'], ['минск', 'Minsk'],
  ['дубай', 'Dubai'], ['dubay', 'Dubai'],
]);
const ds160CityPattern = new RegExp('(?<!\\p{L})(?:' + [...ds160CityNames.keys()].join('|') + ')(?!\\p{L})', 'giu');
const ds160StreetType = /\b(?:STREET|AVENUE|SQUARE|EMBANKMENT|DRIVE|BOULEVARD|LANE|ROAD|HIGHWAY|PARKWAY|ALLEY|PASSAGE|COURT|PLACE|TERRACE|CRESCENT|WAY)\b/u;
const ds160ProvinceType = /\b(?:AUTONOMOUS REGION|AUTONOMOUS DISTRICT|FEDERAL DISTRICT|REPUBLIC|REGION|PROVINCE|KRAI|DISTRICT|TERRITORY|STATE|OKRUG|COUNTY)\b/u;
const ds160EmployerForms = { ИП: 'Individual Entrepreneur', IP: 'Individual Entrepreneur', ООО: 'LLC', ОАО: 'JSC', ЗАО: 'CJSC', ПАО: 'PJSC' };
const ds160StreetLine = /(?:street(?:address)?|addr(?:ess)?(?:_?ln|_?line)?)([12])$/i;
const ds160ProvinceField = /(?:state|province)$/i;
const ds160ApartmentLines = new Set([
  'tbxAPP_ADDR_LN2', 'tbxStreetAddress2', 'tbxPayerStreetAddress2', 'tbxMAILING_ADDR_LN2',
]);

function suffixQuestionnaireAddressType(value, type, province = false) {
  const suffix = value.match(new RegExp(type.source + '$', 'u'));
  if (suffix) return value;
  const part = value.match(type);
  if (!part) return value;
  const left = value.slice(0, part.index).trim();
  let right = value.slice(part.index + part[0].length).trim();
  if (province && (!left || left === 'THE')) right = right.replace(/^OF\s+/u, '');
  return [province && left === 'THE' ? '' : left, right, part[0]].filter(Boolean).join(' ');
}

function normalizeCeacText(value, streetLine, province) {
  const cleaned = value.normalize('NFKD').replace(/\p{M}/gu, '')
    .replace(/[’‘ʼ′]/gu, "'").replace(/[‐‑‒–—−]/gu, '-')
    .replace(/[^A-Za-z0-9'&-]+/gu, ' ').trim().toUpperCase();
  if (streetLine === '1') return suffixQuestionnaireAddressType(cleaned.replace(/\bEMABNKMENT\b/g, 'EMBANKMENT')
    .replace(/\bMICRODISTRICT\s+(\d+(?:ST|ND|RD|TH)?)\b/g, '$1 MICRODISTRICT'), ds160StreetType);
  if (province) return suffixQuestionnaireAddressType(
    cleaned.replace(/\bOBLAST\b/g, 'REGION').replace(/\bKRAY\b/g, 'KRAI'), ds160ProvinceType, true,
  );
  return cleaned;
}

function englishAddressForQuestionnaire(value, streetLine) {
  let house = '';
  let address = value
    .replace(/(?<![\p{L}\d])(\d+[\p{L}]?)\s*[, ]*\s*(?:корпус|корп\.?|korpus|korp\.?|[кk]\.?)\s*(?:№\s*)?(\d+[\p{L}]?)(?![\p{L}\d])/giu, '$1-$2')
    .replace(/(?<![\p{L}\d])(?:дом|dom|д\.)(?!\p{L})[.\s]*(?:№\s*)?(\d+[\p{L}]?(?:[/-]\d+[\p{L}]?)*)/iu, (_, number) => {
    house = number;
    return '';
  });
  address = address
    .replace(/(?<!\p{L})(?:дом|dom)(?!\p{L})[.]?/giu, '')
    .replace(/(?<!\p{L})(?:офис|office|оф)(?!\p{L})[.]?\s*(?=\s|[\d,;]|$)/giu, ' office ')
    .replace(/(?<!\p{L})(?:апартаменты|квартира|apt|кв)(?!\p{L})[.]?\s*(?=\s|[\d,;]|$)/giu, ' apt. ')
    .replace(/\s+([,;])/g, '$1')
    .replace(/([,;])(?:\s*[,;])+/g, '$1')
    .replace(/^[\s,;]+|[\s,;]+$/g, '')
    .replace(/[ \t]+/g, ' ');
  if (!house && streetLine === '1') {
    const trailing = address.match(/^(.*?)[\s,;]+[№#]?\s*(\d+\p{L}?(?:[/-]\d+\p{L}?)*)([\s,;]+(?:apt\.|office)\s+\S.*)?$/iu);
    if (trailing) {
      const [, street, number, unit = ''] = trailing;
      const beginsWithHouse = /^\d+\p{L}?(?:[/-]\d+\p{L}?)*(?=\s|[,;]|$)(?!\s+(?:лет|годов|годовщины)(?=\s|$))/iu.test(street);
      const numberBelongsToStreetOrUnit = /(?:^|[\s,;])(?:apt\.|office|мкр(?:-н)?\.?|микрорайон|microdistrict|route|highway|шоссе)$/iu.test(street.trim());
      if (!beginsWithHouse && !numberBelongsToStreetOrUnit && /\p{L}/u.test(street)) {
        house = number;
        address = street + unit;
      }
    }
  }
  return [house, address].filter(Boolean).join(' ');
}

function englishAddressOrdinal(digits) {
  const lastTwo = Number(digits.slice(-2));
  const suffix = lastTwo >= 11 && lastTwo <= 13 ? 'th' : { 1: 'st', 2: 'nd', 3: 'rd' }[digits.at(-1)] || 'th';
  return digits + suffix;
}

function englishTextForQuestionnaire(value, control, streetLine) {
  const geography = streetLine || /city|province|region|state|addr/i.test(control);
  let translated = streetLine ? englishAddressForQuestionnaire(value, streetLine) : value;
  if (geography) {
    translated = translated
      .replace(ds160CityPattern, (city) => ds160CityNames.get(city.toLowerCase()))
      .replace(/(?<!\p{L})(?:микрорайон(?:а|е)?|мкр(?:-н)?\.?|микр-н\.?|mikroray(?:o|io)n|mikroraion)(?!\p{L})/giu, 'Microdistrict')
      .replace(/(?<![\p{L}\d])(\d+)-(?:ый|ий|ой|ая|яя|ое|ее|й|я|е|ye|ya|y)(?![\p{L}\d])/giu, (_, digits) => englishAddressOrdinal(digits))
      .replace(/(?<!\p{L})трет(?:ий|ья|ье)(?!\p{L})/giu, 'Third')
      .replace(/(?<!\p{L})(?:ул\.|ul\.)\s*/giu, 'Street ')
      .replace(/(?<!\p{L})(?:улица|ulitsa)(?!\p{L})/giu, 'Street')
      .replace(/(?<!\p{L})(?:проспект|prospekt|пр-т)(?!\p{L})/giu, 'Avenue')
      .replace(/(?<!\p{L})(?:площадь|ploshchad)(?!\p{L})/giu, 'Square')
      .replace(/(?<!\p{L})(?:набережная|naberezhnaya)(?!\p{L})/giu, 'Embankment')
      .replace(/(?<!\p{L})(?:проезд|proyezd)(?!\p{L})/giu, 'Drive')
      .replace(/(?<!\p{L})(?:бульвар|bulvar)(?!\p{L})/giu, 'Boulevard')
      .replace(/(?<!\p{L})(?:переулок|pereulok)(?!\p{L})/giu, 'Lane')
      .replace(/(?<!\p{L})(?:шоссе|shosse)(?!\p{L})/giu, 'Highway')
      .replace(/(?<!\p{L})(?:область|oblast['’]?)(?!\p{L})/giu, 'Region')
      .replace(/(?<!\p{L})(?:край|krai|kray)(?!\p{L})/giu, 'Krai')
      .replace(/(?<!\p{L})(?:республика|respublika)(?!\p{L})/giu, 'Republic');
  }
  return /[а-яё]/i.test(translated) ? romanizeRussianForQuestionnaire(translated) : translated;
}
const employerCityStems = { московск: 'Moscow', 'санкт-петербургск': 'Saint Petersburg', петербургск: 'Saint Petersburg', казанск: 'Kazan' };
const employerCityAdjective = new RegExp(
  `(?<![\\p{L}-])(${Object.keys(employerCityStems).join('|')})(?:ая|ий|ое|ие)(?![\\p{L}-])`, 'giu',
);

function englishEmployerName(value) {
  const limited = /(?<![\p{L}\p{N}])(?:ООО|общество\s+с\s+ограниченной\s+ответственностью)(?![\p{L}\p{N}])/iu.test(value);
  const translated = value
    .replace(/(?<![\p{L}\p{N}])самозанят(?:ый|ая)(?![\p{L}\p{N}])/giu, 'Self-Employed')
    .replace(/(?<![\p{L}\p{N}])(?:общество\s+с\s+ограниченной\s+ответственностью|ООО)(?![\p{L}\p{N}])/giu, '')
    .replace(/(?<![\p{L}\p{N}])публичное\s+акционерное\s+общество(?![\p{L}\p{N}])/giu, 'PJSC')
    .replace(/(?<![\p{L}\p{N}])(?:IP|ИП|ОАО|ЗАО|ПАО)(?![\p{L}\p{N}])/giu,
      (form) => ds160EmployerForms[form.toUpperCase()])
    .replace(employerCityAdjective, (_, city) => employerCityStems[city.toLowerCase()])
    .replace(ds160CityPattern, (city) => ds160CityNames.get(city.toLowerCase()));
  return [translated.trim(), limited ? 'LLC' : ''].filter(Boolean).join(' ');
}

function isCurrentSchoolName(control, value, state) {
  return /^tbxEmpSchName$/i.test(control)
    && /студент|школ|лицей|университет|институт|академи|колледж|school|university|college/i.test(
      value + ' ' + sourceQuestionnaireAnswer(state, '11.1'));
}

const questionnaireMilitaryField = /(?:^|\/)tbxMILITARY_SVC_(BRANCH|RANK|SPECIALTY)$/i;
const questionnaireMilitaryTerms = {
  BRANCH: { 'росгвардия': 'NATIONAL GUARD', 'национальная гвардия': 'NATIONAL GUARD' },
  RANK: { 'рядовой': 'PRIVATE' },
  SPECIALTY: { 'стрелок': 'RIFLEMAN' },
};

function prefersQuestionnaireTranslation(field, value, control, currentSchool) {
  if (!/[а-яё]/i.test(value)) return false;
  if (questionnaireMilitaryField.test(control)) return true;
  const longText = /schoolname|institutionname|jobtitle|otheroccupation|duties|explain|_expl|comment|remark|description|st_province|addr_state|issued_in_state|state\/?province|\bother\b/i.test(`${control} ${field.title || ''}`);
  return field.type === 'textarea' || field.type === 'text' && (/CourseOfStudy$/i.test(control) || currentSchool || longText);
}

function questionnaireTextValue(field, binding, source, state) {
  const ordinaryText = field.type === 'text' || field.type === 'textarea';
  const control = questionnaireControl(field);
  const exact = ['passport-number', 'phone', 'national-id', 'ssn', 'driver-license', 'list-phone', 'list-email', 'list-social-handle'].includes(binding?.mode)
    || /email|(?:tel|phone|telecode|postal(?:_cd)?|zip(?:code)?|ssn|passport.*(?:no|num)|PPT_(?:BOOK_)?NUM|FULL_NAME_NATIVE|_ID)(?:_\d+)?$/i.test(control);
  if (!source || !ordinaryText || exact || field.options?.length) return { value: source };
  const militaryPart = control.match(questionnaireMilitaryField)?.[1]?.toUpperCase();
  const militaryTerm = questionnaireMilitaryTerms[militaryPart]?.[source.trim().toLowerCase().replace(/\s+/g, ' ')];
  if (militaryTerm) return { value: militaryTerm, operation: 'translation' };
  if (/city$/i.test(control)) source = questionnaireCityParts(source).city;
  if (ds160ApartmentLines.has(control)) {
    const apartment = /^(?:Apt\.?\s+)?(\d+)$/i.exec(source.trim());
    if (apartment) return { value: 'Apt. ' + apartment[1] };
  }
  const organizationDetails = binding?.mode === 'organization-details';
  if (organizationDetails) {
    source = source.replace(questionnaireQuotedName,
      (quoted) => quoted[0] + romanizeRussianForQuestionnaire(quoted.slice(1, -1)) + quoted.at(-1));
  }
  const streetLine = control.match(ds160StreetLine)?.[1];
  const province = ds160ProvinceField.test(control) || /state\s*\/\s*province/i.test(field.title || '');
  const currentSchool = isCurrentSchoolName(control, source, state);
  if (currentSchool || /(?:^|\/)(?:tbxSchoolName|tbxInstitutionName)$/i.test(control)) {
    source = source.replace(/(?<![\p{L}\p{N}])им(?:\.(?=\s|\p{L}|$)|(?=\s|$))/giu, 'named after ')
      .replace(/\s+/g, ' ').trim();
  }
  const employerName = !currentSchool && /(?:^|\/)(?:tbEmployerName|tbxEmpSchName)(?:_\d+)?$/i.test(control);
  const employerText = employerName ? englishEmployerName(source) : source;
  const untranslatedLanguage = binding?.mode === 'list-language' && /(?:(?!\p{Script=Latin})\p{L})/u.test(source);
  const translateOrganization = organizationDetails && ceacCyrillic.test(source);
  if (employerName || (!translateOrganization && !untranslatedLanguage && !prefersQuestionnaireTranslation(field, source, control, currentSchool))) {
    const english = englishTextForQuestionnaire(employerText, control, streetLine);
    const value = normalizeCeacText(english, streetLine, province);
    return { value, operation: value !== source ? 'translit' : undefined };
  }
  const key = `ds160-translation:${pageKey(field)}|${binding?.historySource || control}`;
  const revision = state.questionnaireRevision || '';
  const saved = state[key];
  if (saved?.revision === revision && saved.source === source && saved.text) {
    return { value: normalizeCeacText(saved.text, streetLine, province), operation: 'translation' };
  }
  return { value: binding?.mode === 'occupation-explanation' ? source : '',
    pendingTranslation: { key, source, revision, protectQuotedNames: translateOrganization } };
}


const i20TravelPath = '/genniv/general/complete/complete_travel.aspx';
const i20TripPrefix = 'dlPrincipalAppTravel/ctl00/';
const i20Months = 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');

function i20CalendarDate(value, american = false) {
  const text = String(value || '').trim();
  const named = text.match(/^(\d{1,2})\s+([A-Z]+)\s+(\d{4})$/i);
  const namedUs = text.match(/^([A-Z]+)\s+(\d{1,2}),?\s+(\d{4})$/i);
  const iso = text.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
  const numeric = text.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);
  const monthNumber = (name) => i20Months.indexOf(name.toUpperCase().slice(0, 3)) + 1;
  const [year, month, day] = named ? [+named[3], monthNumber(named[2]), +named[1]]
    : namedUs ? [+namedUs[3], monthNumber(namedUs[1]), +namedUs[2]]
      : iso ? [+iso[1], +iso[2], +iso[3]]
        : numeric ? [+numeric[3], +(american ? numeric[1] : numeric[2]), +(american ? numeric[2] : numeric[1])] : [];
  return calendarDateKey(year, month, day) ? Date.UTC(year, month - 1, day) : null;
}

function i20ApplicantMatch(record, state, entries) {
  const tables = record?.tables || [];
  const keyName = (value) => questionnaireKeyText(value).normalize('NFKC').replace(/[‐‑–]/g, '-').replace(/\s*-\s*/g, '-');
  const compactName = (value) => keyName(value).normalize('NFD')
    .replace(/[\p{M}\s'’\-]/gu, '');
  const surname = keyName(sourceQuestionnaireAnswer(state, '1.2', entries));
  const given = keyName(sourceQuestionnaireAnswer(state, '1.3', entries));
  const key = JSON.stringify([surname, given]);
  const valuesFor = ({ rows }) => new Map(rows.filter(({ value }) => value).map(({ field, value, section }) =>
    [section === 'Основной студент' ? field + ' (основной студент)' : field, String(value).trim()]));
  if (!tables.length || !surname || !given) return { candidates: [], key };
  const pages = tables.map((table) => ({ number: table.number, values: valuesFor(table) }));
  const exactMatches = pages.filter(({ values }) =>
    keyName(values.get('SURNAME/PRIMARY NAME')) === surname && keyName(values.get('GIVEN NAME')) === given);
  const dob = i20CalendarDate(sourceQuestionnaireAnswer(state, '1.9', entries));
  const matches = exactMatches.length || dob == null ? exactMatches : pages.filter(({ values }) =>
    compactName(values.get('SURNAME/PRIMARY NAME')) === compactName(surname)
    && compactName(values.get('GIVEN NAME')) === compactName(given)
    && i20CalendarDate(values.get('DATE OF BIRTH'), true) === dob);
  const sameBirth = matches.length > 1 && dob != null
    ? matches.filter(({ values }) => i20CalendarDate(values.get('DATE OF BIRTH'), true) === dob) : [];
  const candidates = sameBirth.length ? sameBirth : matches;
  const selected = record.selection?.key === key && candidates.find(({ number }) => number === record.selection.number);
  const page = candidates.length === 1 ? candidates[0] : selected || undefined;
  const principal = page && i20PrincipalPage(pages, page);
  return { candidates, key, page, principal };
}

function i20PrincipalPage(pages, dependent) {
  const id = dependent.values.get('SEVIS ID (основной студент)')?.toUpperCase();
  if (!/^N\d{10}$/.test(id || '')) return undefined;
  const school = questionnaireKeyText(dependent.values.get('SCHOOL NAME'));
  const matches = pages.filter(({ number, values }) => {
    if (number === dependent.number || values.get('SEVIS ID')?.toUpperCase() !== id
        || questionnaireVisaKind(values.get('CLASS OF ADMISSION')) === 'F2') return false;
    const principalSchool = questionnaireKeyText(values.get('SCHOOL NAME'));
    return !school || !principalSchool || school === principalSchool;
  });
  return matches.length === 1 ? matches[0] : undefined;
}

function questionnaireVisaKind(value) {
  const text = String(value || '').trim().toUpperCase().replace(/[–—]/g, '-');
  if (/^B\s*-?\s*1\s*[/\-]\s*B\s*-?\s*2(?:$|[\s(])/.test(text)) return 'B1/B2';
  return text.match(/(?:^|[\s(])([A-Z])\s*-?\s*(\d[A-Z]?)(?:$|[\s)(-])/)?.slice(1).join('') || '';
}

const isTravelPlansQuestion = ({ question }) =>
  /^(?:have you made specific travel plans|(?:есть ли (?:у вас )?)?конкретные планы поездки|у вас есть конкретные планы поездки)\??$/iu.test(question.trim());

function questionnaireTravelPlansSource(entries = questionnaireEntries) {
  const values = new Set(entries.filter(isTravelPlansQuestion)
    .map(({ answer }) => ceacYes(answer) ? 'Y' : ceacNo(answer) ? 'N' : '').filter(Boolean));
  return values.size > 1 ? 'ambiguous' : [...values][0] || '';
}

function questionnaireDefaultTravelPlans(state, entries, liveVisa) {
  const saved = state['ds160-adjustment:' + i20TravelPath + '|' + i20TripPrefix + 'ddlOtherPurpose'];
  const visa = questionnaireVisaKind(liveVisa)
    || questionnaireVisaKind(saved && saved.revision === (state.questionnaireRevision || '') ? saved.option : '')
    || questionnaireVisaKind(sourceQuestionnaireAnswer(state, '3.1', entries));
  const header = sourceQuestionnaireAnswer(state, '@427', entries);
  const kind = visa || questionnaireVisaKind(header) || (/\bB1\/B2\b/i.test(header) ? 'B1/B2' : '');
  if (kind) return kind === 'B1/B2' ? 'Y' : 'N';
  return /\bF1\/F2\b/i.test(header) ? 'N' : '';
}

function i20SchoolAddress(value) {
  const text = String(value || '').trim();
  const match = text.match(/^(?<street>[\s\S]+)[,\n]\s*(?<city>[^,\n]+?)(?:\s*,\s*|\s+)(?<state>[A-Z]{2})(?:\s*,\s*|\s+)(?<zip>\d{5})(?:-\d{4})?(?:\s*,?\s*(?:USA|US|UNITED STATES))?$/i);
  if (!match || !licenseState(match.groups.state)) return {};
  const { street, city, state, zip } = match.groups;
  return { street: street.replace(/[\s,]+$/, '').replace(/\s+/g, ' '), city: city.trim(), state: state.toUpperCase(), zip };
}

function i20SchoolName(value) {
  return String(value || '').split(/\r?\n/).map((line) => line.trim()).filter(Boolean).slice(0, 2).join(' ');
}

function i20HintValues(match, state, entries, { travelPlans, visa } = {}) {
  const values = match.page?.values;
  const hints = new Map();
  if (!values) return hints;
  const read = (field) => values.get(field) || '';
  const add = (rank, control, value, extra = {}) => {
    if (value) hints.set(rank + '|' + control, { value: String(value), ...extra });
  };
  const date = (rank, stem, time) => {
    if (time == null) return;
    const value = new Date(time);
    const iso = value.toISOString().slice(0, 10);
    for (const [prefix, part, formatted] of [
      ['ddl', 'Day', String(value.getUTCDate()).padStart(2, '0')],
      ['ddl', 'Month', i20Months[value.getUTCMonth()]], ['tbx', 'Year', value.getUTCFullYear()],
    ]) {
      add(rank, prefix + stem + part, formatted, {
        dateKey: stem.replace(/_DTE$/, '') + ':date', datePart: part.toLowerCase(), dateValue: iso,
      });
    }
  };
  const docVisa = questionnaireVisaKind(read('CLASS OF ADMISSION'));
  const applicationVisa = visa || questionnaireVisaKind(sourceQuestionnaireAnswer(state, '3.1', entries)) || docVisa;
  add(1, 'tbxAPP_SURNAME', read('SURNAME/PRIMARY NAME'));
  add(1, 'tbxAPP_GIVEN_NAME', read('GIVEN NAME'));
  add(1, 'tbxAPP_POB_CITY', read('CITY OF BIRTH'));
  add(1, 'ddlAPP_POB_CNTRY', countryCandidate(read('COUNTRY OF BIRTH')));
  date(1, 'DOB', i20CalendarDate(read('DATE OF BIRTH'), true));
  add(2, 'ddlAPP_NATL', countryCandidate(read('COUNTRY OF CITIZENSHIP')));

  const relationship = questionnaireKeyText(read('RELATIONSHIP TO STUDENT'));
  if (docVisa === 'F1' || docVisa === 'F2') {
    add(3, i20TripPrefix + 'ddlPurposeOfTrip', 'F');
    const type = docVisa === 'F1' ? 'F1-F1'
      : /^(?:child|son|daughter)$/.test(relationship) ? 'F2-CH'
        : /^(?:spouse|husband|wife)$/.test(relationship) ? 'F2-SP' : '';
    add(3, i20TripPrefix + 'ddlOtherPurpose', type);
  }
  const hasPrincipal = docVisa === 'F2' || !docVisa && Boolean(relationship || read('SEVIS ID (основной студент)'));
  if (hasPrincipal) {
    add(3, i20TripPrefix + 'tbxPrincipleAppSurname', read('SURNAME/PRIMARY NAME (основной студент)'));
    add(3, i20TripPrefix + 'tbxPrincipleAppGivenName', read('GIVEN NAME (основной студент)'));
    add(16, 'tbxPrincipalSevisID', read('SEVIS ID (основной студент)'));
  }
  if (['F1', 'F2'].includes(applicationVisa) || hasPrincipal) add(16, 'tbxSevisID', read('SEVIS ID'));

  const schoolName = i20SchoolName(read('SCHOOL NAME'));
  const address = i20SchoolAddress(read('SCHOOL ADDRESS'));
  if (applicationVisa === 'F1' && (docVisa === 'F1' || !docVisa && !hasPrincipal)) {
    const school = (id, value) => add(16, id, value, { preferred: true });
    school('tbxNameOfSchool', schoolName);
    school('tbxSchoolCourseOfStudy', read('MAJOR 1').replace(/\s+\d{2}\.\d{4}\s*$/, '').replace(/\s+/g, ' '));
    school('tbxSchoolStreetAddress1', address.street);
    school('tbxSchoolCity', address.city);
    school('ddlSchoolState', address.state);
    school('tbxSchoolZIPCode', address.zip);
  }
  const readContact = (field) => read(field) || match.principal?.values.get(field) || '';
  const contactSchool = schoolName || i20SchoolName(match.principal?.values.get('SCHOOL NAME'));
  const contactAddress = i20SchoolAddress(readContact('SCHOOL ADDRESS'));
  const official = readContact('SCHOOL OFFICIAL TO CONTACT UPON ARRIVAL').split(/\r?\n/, 1)[0].trim().split(/\s+/);
  add(8, 'ddlUS_POC_REL_TO_APP', 'School Official', { useAsDefault: true });
  if (official.length >= 2) {
    add(8, 'tbxUS_POC_SURNAME', official.at(-1));
    add(8, 'tbxUS_POC_GIVEN_NAME', official.slice(0, -1).join(' '));
  }
  for (const id of ['tbxUS_POC_ORGANIZATION', 'tbxUS_POC_ORG_NAME']) add(8, id, contactSchool);
  add(8, 'tbxUS_POC_ADDR_LN1', contactAddress.street);
  add(8, 'tbxUS_POC_ADDR_CITY', contactAddress.city);
  add(8, 'ddlUS_POC_ADDR_STATE', contactAddress.state);
  add(8, 'tbxUS_POC_ADDR_POSTAL_CD', contactAddress.zip);
  if (official.length >= 2) add(8, 'cbxUS_POC_NAME_NA', 'N', { label: 'Снять Do Not Know для контактного лица' });
  if (contactSchool) add(8, 'cbxUS_POC_ORG_NA_IND', 'N', { label: 'Снять Do Not Know для организации' });

  if (travelPlans !== 'N' || !['F1', 'F2', 'M1', 'M2'].includes(applicationVisa) || applicationVisa !== docVisa) return hints;
  const dateFields = ['EARLIEST ADMISSION DATE', 'START OF CLASSES', 'PROGRAM START/END DATE'];
  if (dateFields.some(read)) {
    hints.set('3|ddlTRAVEL_DTEDay', {
      documentDates: dateFields.map((label) => ({ label, value: read(label) })),
    });
  }
  return hints;
}

function i20HintForField(hints, rank, field) {
  const control = questionnaireControl(field);
  const key = rank + '|' + control;
  const source = hints.get(key) || (rank === 1 ? hints.get(key.replace(/DOB_DTE/, 'DOB'))
    : rank === 3 ? hints.get(key.replace('tbxPrincipalApp', 'tbxPrincipleApp')) : undefined);
  if (!source) return null;
  if (source.documentDates) return source;
  if (field.type === 'checkbox') {
    if (!field.liveChecked) return null;
    return { ...source, value: false, id: field.id, name: field.name, type: field.type, source: 'i20', hintOnly: true };
  }
  const option = field.options?.length
    ? field.options[questionnaireValueOption(field, source.value, source.datePart ? { mode: 'date-' + source.datePart } : undefined)]
    : null;
  if (field.options?.length && !option) return null;
  const value = option ? String(option.value) : source.value;
  const preferred = Boolean(source.preferred) && !ceacValueProblem(field, control, value);
  return { ...source, value, label: option?.label || source.value, id: field.id, name: field.name, type: field.type,
    source: 'i20', preferred, hintOnly: !preferred };
}


function fieldsWithQuestionnaireAliases(fields, state) {
  const used = questionnaireKeyText(sourceQuestionnaireAnswer(state, '1.5'));
  const answer = sourceQuestionnaireAnswer(state, '1.5.1');
  if (!/^(?:да|yes|y)$/.test(used) && emptyQuestionnaireAnswer(answer)) return fields;
  const count = sourceQuestionnaireAliases(state, answer).pairs.length || 1;
  const personal = fields.filter((field) => ceacSection(pageKey(field))?.[0] === 1);
  const present = new Set(personal.map(questionnaireControl));
  const anchor = personal.find((field) => questionnaireControl(field) === 'rblOtherNames') ?? personal[0];
  const address = anchor?.address || 'https://ceac.state.gov/GenNIV/General/complete/complete_personal.aspx';
  const pageTitle = anchor?.pageTitle || 'Personal Information 1';
  const result = [...fields];
  for (let index = 0; index < count; index++) {
    const row = `ctl${String(index).padStart(2, '0')}`;
    for (const [part, label] of [['SURNAME', 'Other Surnames Used'], ['GIVEN_NAME', 'Other Given Names Used']]) {
      const control = `DListAlias/${row}/tbx${part}`;
      if (present.has(control)) continue;
      const segments = ['ctl00', 'SiteContentPlaceHolder', 'FormView1', ...control.split('/')];
      const id = segments.join('_');
      result.push({
        key: `${address}|alias-preview|${id}`, name: segments.join('$'), id, address, pageTitle,
        title: label, type: 'text', options: [], maxLength: 33, questionnairePreview: true,
      });
    }
  }
  return result;
}

function fieldsWithQuestionnaireHistory(fields, order) {
  const result = [...fields];
  for (const [prefix, { indices }] of Object.entries(order)) {
    const controls = new Map(fields.filter((field) => ceacSection(pageKey(field))?.[0] === 13)
      .map((field) => [questionnaireControl(field), field]).filter(([control]) => control.startsWith(prefix + '/')));
    const example = [...controls.keys()][0];
    if (!example) continue;
    const template = example.split('/')[1];
    for (let index = 0; index < indices.length; index++) {
      const slot = historySlotPrefix(prefix, index);
      const target = slot.split('/')[1];
      for (const [control, field] of controls) {
        if (!control.startsWith(`${prefix}/${template}/`) || controls.has(slot + control.split('/')[2])) continue;
        const replaceSlot = (value) => value?.replace(`$${template}$`, `$${target}$`).replace(`_${template}_`, `_${target}_`);
        const id = replaceSlot(field.id);
        result.push({
          ...field, id, name: replaceSlot(field.name), selector: id ? '#' + id : '',
          key: `${field.address}|history-preview|${slot}${control.split('/')[2]}`, questionnairePreview: true,
        });
      }
    }
  }
  return result;
}

questionnaireMetadata = [{"id":"45","blockId":"11","number":"1.1","question":"Выберите город, в котором будет проходить собеседование.","type":"list","options":[{"text":"Заполню позже","value":"Заполню позже"},{"text":"Азербайджан, Баку","value":"Азербайджан, Баку"},{"text":"Армения, Ереван","value":"Армения, Ереван"},{"text":"Бельгия, Брюссель","value":"Бельгия, Брюссель"},{"text":"Болгария, София","value":"Болгария, София"},{"text":"Босния и Герцеговина, Сараево","value":"Босния и Герцеговина, Сараево"},{"text":"Вьетнам, Ханой","value":"Вьетнам, Ханой"},{"text":"Вьетнам, Хошимин","value":"Вьетнам, Хошимин"},{"text":"Грузия, Тбилиси","value":"Грузия, Тбилиси"},{"text":"Израиль, Тель-Авив","value":"Израиль, Тель-Авив"},{"text":"Испания, Мадрид","value":"Испания, Мадрид"},{"text":"Казахстан, Алматы","value":"Казахстан, Алматы"},{"text":"Казахстан, Астана","value":"Казахстан, Астана"},{"text":"Кыргызстан, Бишкек","value":"Кыргызстан, Бишкек"},{"text":"Латвия, Рига","value":"Латвия, Рига"},{"text":"Литва, Вильнюс","value":"Литва, Вильнюс"},{"text":"Молдова, Кишинёв","value":"Молдова, Кишинёв"},{"text":"Объединенные Арабские Эмираты, Абу-Даби","value":"Объединенные Арабские Эмираты, Абу-Даби"},{"text":"Объединенные Арабские Эмираты, Дубай","value":"Объединенные Арабские Эмираты, Дубай"},{"text":"Польша, Варшава","value":"Польша, Варшава"},{"text":"Польша, Краков","value":"Польша, Краков"},{"text":"Португалия, Лиссабон","value":"Португалия, Лиссабон"},{"text":"Румыния, Бухарест","value":"Румыния, Бухарест"},{"text":"Сербия, Белград","value":"Сербия, Белград"},{"text":"Словакия, Братислава","value":"Словакия, Братислава"},{"text":"Словения, Любляна","value":"Словения, Любляна"},{"text":"Таджикистан, Душанбе","value":"Таджикистан, Душанбе"},{"text":"Туркменистан, Ашхабад","value":"Туркменистан, Ашхабад"},{"text":"Турция, Анкара","value":"Турция, Анкара"},{"text":"Турция, Стамбул","value":"Турция, Стамбул"},{"text":"Узбекистан, Ташкент","value":"Узбекистан, Ташкент"},{"text":"Черногория, Подгорица","value":"Черногория, Подгорица"},{"text":"Эстония, Таллин","value":"Эстония, Таллин"},{"text":"Греция, Афины","value":"Греция, Афины"},{"text":"Египет, Каир","value":"Египет, Каир"}],"required":true},{"id":"46","blockId":"11","number":"1.2","question":"Ваша фамилия в соответствии с загранпаспортом","type":"text","options":[],"required":true},{"id":"47","blockId":"11","number":"1.3","question":"Имя в соответствии с загранпаспортом","type":"text","options":[],"required":true},{"id":"48","blockId":"11","number":"1.4","question":"Ваше полное Ф.И.О. на родном языке","type":"text","options":[],"required":true},{"id":"49","blockId":"11","number":"1.5","question":"Вы использовали другие фамилии и имена?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":true},{"id":"50","blockId":"11","number":"1.5.1","question":"Укажите все другие фамилии и имена, которые вы использовали буквами английского алфавита.","type":"text","options":[],"condition":{"type":"answer","questionId":"49","option":"Да"},"required":false},{"id":"51","blockId":"11","number":"1.6","question":"Укажите телекод для имени (при наличии).","type":"text","options":[],"required":false},{"id":"52","blockId":"11","number":"1.7","question":"Выберите ваш пол.","type":"list","options":[{"text":"Мужской","value":"Мужской"},{"text":"Женский","value":"Женский"}],"required":true},{"id":"53","blockId":"11","number":"1.8","question":"Выберите ваше семейное положение.","type":"list","options":[{"text":"Женат/Замужем (MARRIED)","value":"Женат/Замужем (MARRIED)"},{"text":"Гражданский брак (COMMON LAW MARRIAGE)","value":"Гражданский брак (COMMON LAW MARRIAGE)"},{"text":"Гражданский союз (CIVIL UNION)","value":"Гражданский союз (CIVIL UNION)"},{"text":"Холост/Не замужем (SINGLE)","value":"Холост/Не замужем (SINGLE)"},{"text":"Вдова/вдовец (WINDOWED)","value":"Вдова/вдовец (WINDOWED)"},{"text":"Разведен/Разведена (DIVORCED)","value":"Разведен/Разведена (DIVORCED)"},{"text":"Раздельное проживания при наличии брака (LEGALLY SEPARATED)","value":"Раздельное проживания при наличии брака (LEGALLY SEPARATED)"},{"text":"Другое","value":"Другое"}],"required":true},{"id":"54","blockId":"11","number":"1.9","question":"Введите вашу дату рождения.","type":"date","options":[],"required":true,"maxLength":"10"},{"id":"55","blockId":"11","number":"1.10","question":"Введите город вашего рождения.","type":"text","options":[],"required":true},{"id":"56","blockId":"11","number":"1.11","question":"Введите регион вашего рождения.","type":"text","options":[],"required":true},{"id":"57","blockId":"11","number":"1.12","question":"Выберите страну вашего рождения.","type":"list","options":[{"text":"Азербайджан","value":"Азербайджан"},{"text":"Армения","value":"Армения"},{"text":"Венгрия","value":"Венгрия"},{"text":"Германия","value":"Германия"},{"text":"Грузия","value":"Грузия"},{"text":"Дания","value":"Дания"},{"text":"Израиль","value":"Израиль"},{"text":"Индонезия","value":"Индонезия"},{"text":"Испания","value":"Испания"},{"text":"Италия","value":"Италия"},{"text":"Казахстан","value":"Казахстан"},{"text":"Канада","value":"Канада"},{"text":"Кипр","value":"Кипр"},{"text":"Киргизия","value":"Киргизия"},{"text":"Китай","value":"Китай"},{"text":"Латвия","value":"Латвия"},{"text":"Литва","value":"Литва"},{"text":"Мальдивы","value":"Мальдивы"},{"text":"Марокко","value":"Марокко"},{"text":"Мексика","value":"Мексика"},{"text":"Молдова","value":"Молдова"},{"text":"Нидерланды","value":"Нидерланды"},{"text":"Норвегия","value":"Норвегия"},{"text":"ОАЭ","value":"ОАЭ"},{"text":"Польша","value":"Польша"},{"text":"Республика Беларусь","value":"Республика Беларусь"},{"text":"Россия","value":"Россия"},{"text":"Сербия","value":"Сербия"},{"text":"Словакия","value":"Словакия"},{"text":"Таджикистан","value":"Таджикистан"},{"text":"Тайланд","value":"Тайланд"},{"text":"Туркменистан","value":"Туркменистан"},{"text":"Турция","value":"Турция"},{"text":"Узбекистан","value":"Узбекистан"},{"text":"Украина","value":"Украина"},{"text":"Финляндия","value":"Финляндия"},{"text":"Черногория","value":"Черногория"},{"text":"Чехия","value":"Чехия"},{"text":"Эстония","value":"Эстония"},{"text":"Южная Корея","value":"Южная Корея"},{"text":"Камерун","value":"Камерун"}],"required":true},{"id":"64","blockId":"12","number":"2.1","question":"Страна гражданства","type":"list","options":[{"text":"Азербайджан","value":"Азербайджан"},{"text":"Армения","value":"Армения"},{"text":"Беларусь","value":"Беларусь"},{"text":"Германия","value":"Германия"},{"text":"Грузия","value":"Грузия"},{"text":"Израиль","value":"Израиль"},{"text":"Индия","value":"Индия"},{"text":"Казахстан","value":"Казахстан"},{"text":"Кыргызстан","value":"Кыргызстан"},{"text":"Латвия","value":"Латвия"},{"text":"Литва","value":"Литва"},{"text":"Молдова","value":"Молдова"},{"text":"Россия","value":"Россия"},{"text":"Таджикистан","value":"Таджикистан"},{"text":"Туркменистан","value":"Туркменистан"},{"text":"Узбекистан","value":"Узбекистан"},{"text":"Украина","value":"Украина"},{"text":"Болгария","value":"Болгария"},{"text":"Турция","value":"Турция"},{"text":"Эстония","value":"Эстония"},{"text":"Камерун","value":"Камерун"}],"required":false},{"id":"65","blockId":"12","number":"2.1.1","question":"Есть ли (было ли) у вас гражданство другой страны?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"66","blockId":"12","number":"2.2","question":"Если да, укажите в этом поле, граждаство какой страны, даже если на данный момент другого гражданства уже нет.","type":"list","options":[{"text":"Азербайджан","value":"Азербайджан"},{"text":"Армения","value":"Армения"},{"text":"Беларусь","value":"Беларусь"},{"text":"Германия","value":"Германия"},{"text":"Израиль","value":"Израиль"},{"text":"Индия","value":"Индия"},{"text":"Казахстан","value":"Казахстан"},{"text":"Кыргызстан","value":"Кыргызстан"},{"text":"Латвия","value":"Латвия"},{"text":"Литва","value":"Литва"},{"text":"Молдова","value":"Молдова"},{"text":"Россия","value":"Россия"},{"text":"Таджикистан","value":"Таджикистан"},{"text":"Туркменистан","value":"Туркменистан"},{"text":"Узбекистан","value":"Узбекистан"},{"text":"Украина","value":"Украина"},{"text":"Грузия","value":"Грузия"}],"condition":{"type":"answer","questionId":"65","option":"Да"},"required":false},{"id":"67","blockId":"12","number":"2.3","question":"Если есть действующий паспорт другой страны гражданства из п. 2.2 выше, укажите его номер","type":"text","options":[],"condition":{"type":"answer","questionId":"65","option":"Да"},"required":false},{"id":"69","blockId":"12","number":"2.4","question":"Являетесь ли вы постоянным жителем (резидентом) страны/региона, отличного от страны/региона вашего происхождения (гражданства), указанных выше?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"70","blockId":"12","number":"2.4.1","question":"Если да, укажите в этом поле страну и основание пребывания в ней.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"69","option":"Да"},"required":false},{"id":"71","blockId":"12","number":"2.5","question":"Серия и номер национального паспорта (страны вашего гражданства из п. 2.1 выше)","type":"text","options":[],"required":false},{"id":"72","blockId":"12","number":"2.6","question":"SSN (номер социального страхования США, если есть)","type":"text","options":[],"required":false},{"id":"73","blockId":"12","number":"2.7","question":"US Taxpayer ID Num (номер налогоплательщика США, если есть)","type":"text","options":[],"required":false},{"id":"74","blockId":"14","number":"3.1","question":"Категория визы, на которую Вы подаётесь","type":"list","options":[{"text":"F1 - учебная виза","value":"F1 - учебная виза"},{"text":"B1/B2 - туристическая виза","value":"B1/B2 - туристическая виза"}],"required":false},{"id":"75","blockId":"14","number":"3.2","question":"Планируемая дата прибытия в США","type":"date","options":[],"required":false,"maxLength":"10"},{"id":"76","blockId":"14","number":"3.3","question":"Планируемый срок пребывания в США","type":"text","options":[],"required":false},{"id":"77","blockId":"14","number":"3.4","question":"Определили вы уже планируемый адрес пребывания в США или нет?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"78","blockId":"14","number":"3.4.1","question":"Номер дома, корпуса, строения, литера","type":"text","options":[],"condition":{"type":"answer","questionId":"77","option":"Да"},"required":false},{"id":"79","blockId":"14","number":"3.4.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"condition":{"type":"answer","questionId":"77","option":"Да"},"required":false},{"id":"80","blockId":"14","number":"3.4.3","question":"Город","type":"list","options":[{"text":"Атланта","value":"Атланта"},{"text":"Бостон","value":"Бостон"},{"text":"Даллас","value":"Даллас"},{"text":"Денвер","value":"Денвер"},{"text":"Индианаполис","value":"Индианаполис"},{"text":"Лос-Анджелес","value":"Лос-Анджелес"},{"text":"Майами","value":"Майами"},{"text":"Майми","value":"Майми"},{"text":"Ньюарк","value":"Ньюарк"},{"text":"Нью-Йорк","value":"Нью-Йорк"},{"text":"Орландо","value":"Орландо"},{"text":"Остин","value":"Остин"},{"text":"Сан-Диего","value":"Сан-Диего"},{"text":"Сан-Франциско","value":"Сан-Франциско"},{"text":"Сиэтл","value":"Сиэтл"},{"text":"Солт-Лейк Сити","value":"Солт-Лейк Сити"},{"text":"Тампа","value":"Тампа"},{"text":"Филадельфия","value":"Филадельфия"},{"text":"Хьюстон","value":"Хьюстон"},{"text":"Чикаго","value":"Чикаго"}],"condition":{"type":"answer","questionId":"77","option":"Да"},"required":false},{"id":"81","blockId":"14","number":"3.4.4","question":"Штат","type":"text","options":[],"condition":{"type":"answer","questionId":"77","option":"Да"},"required":false},{"id":"82","blockId":"14","number":"3.4.5","question":"Индекс","type":"text","options":[],"condition":{"type":"answer","questionId":"77","option":"Да"},"required":false},{"id":"83","blockId":"14","number":"3.5","question":"Кто оплачивает поездку?","type":"list","options":[{"text":"Я оплачиваю поездку самостоятельно","value":"Я оплачиваю поездку самостоятельно"},{"text":"Оплачивает мой работодатель","value":"Оплачивает мой работодатель"},{"text":"Мой спонсор - другой человек","value":"Мой спонсор - другой человек"},{"text":"Спонсор - работодатель из США","value":"Спонсор - работодатель из США"},{"text":"Другая компания или организация","value":"Другая компания или организация"}],"required":false},{"id":"84","blockId":"14","number":"3.6","question":"Если ваш спонсор - физическое лицо (не организация), укажите ваши отношения с ним.","type":"list","options":[{"text":"Ребенок","value":"Ребенок"},{"text":"Родитель","value":"Родитель"},{"text":"Супруг/Супруга","value":"Супруг/Супруга"},{"text":"Друг","value":"Друг"},{"text":"Другой родственник","value":"Другой родственник"},{"text":"Другое","value":"Другое"}],"condition":{"type":"answer","questionId":"83","option":"Мой спонсор - другой человек"},"required":false},{"id":"85","blockId":"14","number":"3.7","question":"Фамилия и имя спонсора в соответствии с загранпаспортом / Наименование организации","type":"text","options":[],"condition":{"type":"answer","questionId":"83","option":"У меня есть спонсор"},"required":false},{"id":"86","blockId":"14","number":"3.8","question":"Номер телефона спонсора","type":"text","options":[],"condition":{"type":"answer","questionId":"83","option":"У меня есть спонсор"},"required":false},{"id":"87","blockId":"14","number":"3.9","question":"Email спонсора","type":"text","options":[],"condition":{"type":"answer","questionId":"83","option":"У меня есть спонсор"},"required":false},{"id":"88","blockId":"14","number":"3.10","question":"Совпадает ли адрес спонсора с Вашим адресом?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"83","option":"У меня есть спонсор"},"required":false},{"id":"89","blockId":"14","number":"3.10.1","question":"Номер дома, корпуса, строения, литера - спонсора","type":"text","options":[],"condition":{"type":"answer","questionId":"88","option":"Нет"},"required":false},{"id":"90","blockId":"14","number":"3.10.2","question":"Название улицы, площади и т.д. - спонсора","type":"text","options":[],"condition":{"type":"answer","questionId":"88","option":"Нет"},"required":false},{"id":"91","blockId":"14","number":"3.10.3","question":"Номер квартиры, офиса и т.д.","type":"text","options":[],"condition":{"type":"answer","questionId":"88","option":"Нет"},"required":false},{"id":"92","blockId":"14","number":"3.10.4","question":"Город спонсора","type":"text","options":[],"condition":{"type":"answer","questionId":"88","option":"Нет"},"required":false},{"id":"93","blockId":"14","number":"3.10.5","question":"Субъект / регион / провинция спонсора","type":"text","options":[],"condition":{"type":"answer","questionId":"88","option":"Нет"},"required":false},{"id":"94","blockId":"14","number":"3.10.6","question":"Индекс спонсора","type":"text","options":[],"condition":{"type":"answer","questionId":"88","option":"Нет"},"required":false},{"id":"95","blockId":"14","number":"3.10.7","question":"Страна спонсора","type":"text","options":[],"condition":{"type":"answer","questionId":"88","option":"Нет"},"required":false},{"id":"96","blockId":"14","number":"3.11","question":"Есть ли другие люди, которые поедут с Вами?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"97","blockId":"14","number":"3.11.1","question":"Фамилия и имя в соответствии с загранпаспортом","type":"textarea","options":[],"condition":{"type":"answer","questionId":"96","option":"Да"},"required":false},{"id":"98","blockId":"14","number":"3.11.2","question":"Кем Вам приходится указанное лицо?","type":"textarea","options":[],"condition":{"type":"answer","questionId":"96","option":"Да"},"required":false},{"id":"99","blockId":"15","number":"4.1","question":"Посещали ли Вы США?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"100","blockId":"15","number":"4.2","question":"Дата прибытия и продолжительность пребывания","type":"textarea","options":[],"condition":{"type":"answer","questionId":"99","option":"Да"},"required":false},{"id":"101","blockId":"15","number":"4.3","question":"Есть ли / были ли у Вас когда-нибудь водительские права США?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"99","option":"Да"},"required":false},{"id":"102","blockId":"15","number":"4.3.1","question":"Если у вас было водительское удостоверение США, напишите его номер и штат выдачи.","type":"text","options":[],"condition":{"type":"answer","questionId":"101","option":"Да"},"required":false},{"id":"103","blockId":"15","number":"4.4","question":"Выдавали ли Вам американскую визу?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"104","blockId":"15","number":"4.4.1","question":"Дата выдачи последней американской визы","type":"date","options":[],"condition":{"type":"answer","questionId":"103","option":"Да"},"required":false},{"id":"105","blockId":"15","number":"4.4.2","question":"Номер последней американской визы","type":"text","options":[],"condition":{"type":"answer","questionId":"103","option":"Да"},"required":false},{"id":"106","blockId":"15","number":"4.4.3","question":"Сейчас Вы подаётесь на визу той же категории?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"103","option":"Да"},"required":false},{"id":"107","blockId":"15","number":"4.4.4","question":"Будете ли вы проходить собеседование в той же стране, где вам была ранее выдана виза в США?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"103","option":"Да"},"required":false},{"id":"108","blockId":"15","number":"4.4.5","question":"Сдавали ли Вы отпечатки 10 пальцев при подаче на визу США?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"103","option":"Да"},"required":false},{"id":"109","blockId":"15","number":"4.4.6","question":"Теряли ли Вы вашу визу или была ли она у Вас украдена?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"103","option":"Да"},"required":false},{"id":"110","blockId":"15","number":"","question":"Если да, напишите год и обстоятельства в этом поле.","type":"text","options":[],"condition":{"type":"answer","questionId":"109","option":"Да"},"required":false},{"id":"111","blockId":"15","number":"4.4.7","question":"Аннулировали или отзывали ли Вашу визу?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"103","option":"Да"},"required":false},{"id":"113","blockId":"15","number":"","question":"Если да, расскажите подробнее в этом поле.","type":"text","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"111","option":"Да"},"required":false},{"id":"114","blockId":"15","number":"4.5","question":"Отказывали ли Вам в заявлении на визу США?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"115","blockId":"15","number":"4.6","question":"Отказывали ли Вам во въезде на территорию США?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"116","blockId":"15","number":"","question":"Если да, расскажите в этом поле подробнее как это произошло","type":"text","options":[],"condition":{"type":"answer","questionId":"115","option":"Да"},"required":false},{"id":"117","blockId":"15","number":"4.7","question":"Подавали ли Вы иммиграционную петицию на визу США?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"118","blockId":"15","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"text","options":[],"condition":{"type":"answer","questionId":"117","option":"Да"},"required":false},{"id":"119","blockId":"17","number":"5.1.1","question":"Номер дома, корпуса, строения, литера","type":"text","options":[],"required":false},{"id":"120","blockId":"17","number":"5.1.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"required":false},{"id":"121","blockId":"17","number":"5.1.3","question":"Номер квартиры","type":"text","options":[],"required":false},{"id":"122","blockId":"17","number":"5.1.4","question":"Город","type":"text","options":[],"required":false},{"id":"123","blockId":"17","number":"5.1.5","question":"Субъект / регион / провинция","type":"text","options":[],"required":false},{"id":"124","blockId":"17","number":"5.1.6","question":"Индекс","type":"text","options":[],"required":false},{"id":"125","blockId":"17","number":"5.1.7","question":"Страна","type":"text","options":[],"required":false},{"id":"126","blockId":"17","number":"5.2","question":"Адрес для получения корреспонденции","type":"list","options":[{"text":"Совпадает с фактическим адресом проживания","value":"Совпадает с фактическим адресом проживания"},{"text":"Указать другой адрес для получения корреспонденции","value":"Указать другой адрес для получения корреспонденции"}],"required":false},{"id":"127","blockId":"17","number":"5.2.1","question":"Номер дома, корпуса, строения, литера","type":"text","options":[],"condition":{"type":"answer","questionId":"126","option":"Указать другой адрес для получения корреспонденции"},"required":false},{"id":"128","blockId":"17","number":"5.2.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"condition":{"type":"answer","questionId":"126","option":"Указать другой адрес для получения корреспонденции"},"required":false},{"id":"129","blockId":"17","number":"5.2.3","question":"Номер квартиры","type":"text","options":[],"condition":{"type":"answer","questionId":"126","option":"Указать другой адрес для получения корреспонденции"},"required":false},{"id":"130","blockId":"17","number":"5.2.4","question":"Город","type":"text","options":[],"condition":{"type":"answer","questionId":"126","option":"Указать другой адрес для получения корреспонденции"},"required":false},{"id":"131","blockId":"17","number":"5.2.5","question":"Субъект / регион / провинция","type":"text","options":[],"condition":{"type":"answer","questionId":"126","option":"Указать другой адрес для получения корреспонденции"},"required":false},{"id":"132","blockId":"17","number":"5.2.6","question":"Индекс","type":"text","options":[],"condition":{"type":"answer","questionId":"126","option":"Указать другой адрес для получения корреспонденции"},"required":false},{"id":"133","blockId":"17","number":"5.2.7","question":"Страна","type":"text","options":[],"condition":{"type":"answer","questionId":"126","option":"Указать другой адрес для получения корреспонденции"},"required":false},{"id":"134","blockId":"17","number":"5.3","question":"Основной номер телефона","type":"text","options":[],"required":false},{"id":"135","blockId":"17","number":"5.4","question":"Дополнительный номер телефона","type":"text","options":[],"required":false},{"id":"136","blockId":"17","number":"5.5","question":"Рабочий номер телефона","type":"text","options":[],"required":false},{"id":"137","blockId":"17","number":"5.5.1","question":"Использовали ли Вы другие телефоны за последние 5 лет?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"138","blockId":"17","number":"","question":"Если да, укажите все ранее используемые номера телефонов в этом поле.","type":"text","options":[],"condition":{"type":"answer","questionId":"137","option":"Да"},"required":false},{"id":"139","blockId":"17","number":"5.6","question":"Email","type":"text","options":[],"required":false},{"id":"140","blockId":"17","number":"5.6.1","question":"Использовали ли Вы другие адреса электронной почты за последние 5 лет?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"141","blockId":"17","number":"","question":"Если да, укажите все ранее используемые адреса электронной почты в этом поле","type":"textarea","options":[],"condition":{"type":"answer","questionId":"140","option":"Да"},"required":false},{"id":"142","blockId":"17","number":"5.7","question":"В каких социальных сетях у Вас есть аккаунт?","type":"textarea","options":[],"required":false},{"id":"143","blockId":"17","number":"5.7.1","question":"Укажите cсылки на ваши социальные сети","type":"textarea","options":[],"required":false},{"id":"148","blockId":"18","number":"6.1","question":"Вид документа","type":"list","options":[{"text":"Заграничный паспорт","value":"Заграничный паспорт"},{"text":"Национальный паспорт","value":"Национальный паспорт"}],"required":false},{"id":"149","blockId":"18","number":"6.2","question":"Серия и номер паспорта","type":"text","options":[],"required":false},{"id":"150","blockId":"18","number":"6.3","question":"Номер бланка паспорта (если применимо)","type":"text","options":[],"required":false},{"id":"151","blockId":"18","number":"6.4","question":"Государство, выдавшее заграничный паспорт","type":"list","options":[{"text":"Азербайджан","value":"Азербайджан"},{"text":"Армения","value":"Армения"},{"text":"Беларусь","value":"Беларусь"},{"text":"Германия","value":"Германия"},{"text":"Израиль","value":"Израиль"},{"text":"Индия","value":"Индия"},{"text":"Казахстан","value":"Казахстан"},{"text":"Кыргызстан","value":"Кыргызстан"},{"text":"Латвия","value":"Латвия"},{"text":"Литва","value":"Литва"},{"text":"Молдова","value":"Молдова"},{"text":"Россия","value":"Россия"},{"text":"Таджикистан","value":"Таджикистан"},{"text":"Туркменистан","value":"Туркменистан"},{"text":"Узбекистан","value":"Узбекистан"},{"text":"Украина","value":"Украина"},{"text":"Грузия","value":"Грузия"},{"text":"Эстония","value":"Эстония"},{"text":"Болгария","value":"Болгария"}],"required":false},{"id":"152","blockId":"18","number":"6.5","question":"Страна и город, где паспорт был фактически выдан","type":"text","options":[],"required":false},{"id":"153","blockId":"18","number":"6.6","question":"Область / регион / провинция выдачи","type":"text","options":[],"required":false},{"id":"154","blockId":"18","number":"6.7","question":"Дата выдачи","type":"date","options":[],"required":false,"maxLength":"10"},{"id":"155","blockId":"18","number":"6.8","question":"Дата истечения","type":"date","options":[],"required":false,"maxLength":"10"},{"id":"156","blockId":"18","number":"6.9","question":"Теряли ли Вы паспорт или был ли он украден?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"157","blockId":"18","number":"6.9.1","question":"Номер паспорта, который был потерян или украден","type":"text","options":[],"condition":{"type":"answer","questionId":"156","option":"Да"},"required":false},{"id":"158","blockId":"18","number":"6.9.2","question":"Государство, выдавшее утраченный паспорт","type":"list","options":[{"text":"Азербайджан","value":"Азербайджан"},{"text":"Армения","value":"Армения"},{"text":"Беларусь","value":"Беларусь"},{"text":"Германия","value":"Германия"},{"text":"Израиль","value":"Израиль"},{"text":"Индия","value":"Индия"},{"text":"Казахстан","value":"Казахстан"},{"text":"Кыргызстан","value":"Кыргызстан"},{"text":"Латвия","value":"Латвия"},{"text":"Литва","value":"Литва"},{"text":"Молдова","value":"Молдова"},{"text":"Россия","value":"Россия"},{"text":"Таджикистан","value":"Таджикистан"},{"text":"Туркменистан","value":"Туркменистан"},{"text":"Узбекистан","value":"Узбекистан"},{"text":"Украина","value":"Украина"}],"condition":{"type":"answer","questionId":"156","option":"Да"},"required":false},{"id":"159","blockId":"18","number":"6.9.3","question":"Обстоятельства утраты паспорта","type":"text","options":[],"condition":{"type":"answer","questionId":"156","option":"Да"},"required":false},{"id":"160","blockId":"19","number":"7.1","question":"Фамилия контактного лица","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"161","blockId":"19","number":"7.2","question":"Имя контактного лица","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"162","blockId":"19","number":"7.3","question":"Название организации","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"163","blockId":"19","number":"7.4","question":"Кем Вам приходится контактное лицо?","type":"list","options":[{"text":"Представитель школы","value":"Представитель школы"}],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"164","blockId":"19","number":"7.5.1","question":"Номер дома контактного лица","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"165","blockId":"19","number":"7.5.2","question":"Название улицы, площади и т.д. контактного лица","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"166","blockId":"19","number":"7.5.3","question":"Город контактного лица","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"167","blockId":"19","number":"7.5.4","question":"Штат контактного лица","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"168","blockId":"19","number":"7.5.5","question":"Индекс контактного лица","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"169","blockId":"19","number":"7.6","question":"Номер телефона","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"170","blockId":"19","number":"7.7","question":"Email","type":"text","options":[],"condition":{"type":"answer","questionId":"424","option":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"},"required":false},{"id":"171","blockId":"20","number":"8.1","question":"Фамилия отца","type":"text","options":[],"required":false},{"id":"172","blockId":"20","number":"8.2","question":"Имя отца","type":"text","options":[],"required":false},{"id":"173","blockId":"20","number":"8.3","question":"Дата рождения отца","type":"date","options":[],"required":false,"maxLength":"10"},{"id":"174","blockId":"20","number":"8.4","question":"Ваш отец находится в США?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"175","blockId":"20","number":"8.4.1","question":"В каком статусе в США находится ваш отец?","type":"text","options":[],"condition":{"type":"answer","questionId":"174","option":"Да"},"required":false},{"id":"176","blockId":"20","number":"8.5","question":"Фамилия матери","type":"text","options":[],"required":false},{"id":"177","blockId":"20","number":"8.6","question":"Имя матери","type":"text","options":[],"required":false},{"id":"178","blockId":"20","number":"8.7","question":"Дата рождения матери","type":"date","options":[],"required":false,"maxLength":"10"},{"id":"179","blockId":"20","number":"8.8","question":"Ваша мать находится в США?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"180","blockId":"20","number":"8.8.1","question":"В каком статусе в США находитсся ваша мать?","type":"text","options":[],"condition":{"type":"answer","questionId":"179","option":"Да"},"required":false},{"id":"181","blockId":"20","number":"8.9","question":"Есть ли у Вас близкие родственники в США, не считая родителей?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"182","blockId":"20","number":"8.9.1","question":"Фамилия родственника в соответствии с загранпаспортом","type":"text","options":[],"condition":{"type":"answer","questionId":"181","option":"Да"},"required":false},{"id":"183","blockId":"20","number":"8.9.2","question":"Имя родственника в соответствии с загранпаспортом","type":"text","options":[],"condition":{"type":"answer","questionId":"181","option":"Да"},"required":false},{"id":"184","blockId":"20","number":"8.9.3","question":"Степень родства","type":"text","options":[{"text":"Жених / Невеста","value":"Жених / Невеста"},{"text":"Дядя / Тетя","value":"Дядя / Тетя"},{"text":"Двоюродный брат / сестра","value":"Двоюродный брат / сестра"}],"condition":{"type":"answer","questionId":"181","option":"Да"},"required":false},{"id":"185","blockId":"20","number":"8.9.4","question":"Статус пребывания родственника в США","type":"list","options":[{"text":"Постоянный резидент","value":"Постоянный резидент"},{"text":"Студент","value":"Студент"},{"text":"Туристический статус","value":"Туристический статус"},{"text":"Ожидание рассмотрения миграционного кейса (в т.ч. полит убежища)","value":"Ожидание рассмотрения миграционного кейса (в т.ч. полит убежища)"}],"condition":{"type":"answer","questionId":"181","option":"Да"},"required":false},{"id":"186","blockId":"20","number":"8.10","question":"Есть ли у Вас другие родственники в США, не относящиеся к вышеназванным категориям?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"187","blockId":"21","number":"9.1","question":"Фамилия супруга(-и) (включая девичью) в соответствии с загранспаспортом","type":"text","options":[],"required":false},{"id":"188","blockId":"21","number":"9.2","question":"Имя супруга(-и) в соответствии с загранспаспортом","type":"text","options":[],"required":false},{"id":"189","blockId":"21","number":"9.3","question":"Дата рождения супруга(-и)","type":"date","options":[],"required":false},{"id":"190","blockId":"21","number":"9.4","question":"Страна гражданства супруга(-и)","type":"list","options":[{"text":"Азербайджан","value":"Азербайджан"},{"text":"Армения","value":"Армения"},{"text":"Беларусь","value":"Беларусь"},{"text":"Германия","value":"Германия"},{"text":"Израиль","value":"Израиль"},{"text":"Индия","value":"Индия"},{"text":"Казахстан","value":"Казахстан"},{"text":"Кыргызстан","value":"Кыргызстан"},{"text":"Латвия","value":"Латвия"},{"text":"Литва","value":"Литва"},{"text":"Молдова","value":"Молдова"},{"text":"Россия","value":"Россия"},{"text":"Таджикистан","value":"Таджикистан"},{"text":"Туркменистан","value":"Туркменистан"},{"text":"Узбекистан","value":"Узбекистан"},{"text":"Украина","value":"Украина"},{"text":"Болгария","value":"Болгария"},{"text":"Турция","value":"Турция"},{"text":"Грузия","value":"Грузия"},{"text":"Эстония","value":"Эстония"}],"required":false},{"id":"191","blockId":"21","number":"9.5","question":"Город рождения супруга(-и)","type":"text","options":[],"required":false},{"id":"192","blockId":"21","number":"9.6","question":"Страна рождения супруга(-и)","type":"text","options":[],"required":false},{"id":"193","blockId":"21","number":"9.7","question":"Адрес проживания супруга(-и)","type":"list","options":[{"text":"Совпадает с фактическим","value":"Совпадает с фактическим"},{"text":"Совпадает с адресом для получения корреспонденции","value":"Совпадает с адресом для получения корреспонденции"},{"text":"Неизвестен","value":"Неизвестен"},{"text":"Укажу отдельный адрес","value":"Укажу отдельный адрес"}],"required":false},{"id":"194","blockId":"21","number":"9.7.1","question":"Номер дома, корпуса, строения, литера","type":"text","options":[],"condition":{"type":"answer","questionId":"193","option":"Укажу отдельный адрес"},"required":false},{"id":"195","blockId":"21","number":"9.7.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"condition":{"type":"answer","questionId":"193","option":"Укажу отдельный адрес"},"required":false},{"id":"196","blockId":"21","number":"9.7.3","question":"Номер квартиры","type":"text","options":[],"condition":{"type":"answer","questionId":"193","option":"Укажу отдельный адрес"},"required":false},{"id":"197","blockId":"21","number":"9.7.4","question":"Город","type":"text","options":[],"condition":{"type":"answer","questionId":"193","option":"Укажу отдельный адрес"},"required":false},{"id":"198","blockId":"21","number":"9.7.5","question":"Субъект / регион / провинция","type":"text","options":[],"condition":{"type":"answer","questionId":"193","option":"Укажу отдельный адрес"},"required":false},{"id":"199","blockId":"21","number":"9.7.6","question":"Индекс","type":"text","options":[],"condition":{"type":"answer","questionId":"193","option":"Укажу отдельный адрес"},"required":false},{"id":"200","blockId":"21","number":"9.7.7","question":"Страна","type":"text","options":[],"condition":{"type":"answer","questionId":"193","option":"Укажу отдельный адрес"},"required":false},{"id":"201","blockId":"22","number":"10.1","question":"Есть ли у вас бывший супруг (супруга)?","type":"list","options":[{"text":"Нет","value":"Нет"},{"text":"Да, я в разводе","value":"Да, я в разводе"}],"required":false},{"id":"202","blockId":"22","number":"10.2","question":"Фамилия бывшего(-ей) супруга(-и) (включая девичью) в соответствии с загранспаспортом","type":"text","options":[],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"203","blockId":"22","number":"10.3","question":"Имя бывшего(-ей) супруга(-и) (включая девичью) в соответствии с загранспаспортом","type":"text","options":[],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"204","blockId":"22","number":"10.4","question":"Дата рождения бывшего(-ей) супруга(-и)","type":"date","options":[],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"205","blockId":"22","number":"10.5","question":"Страна рождения бывшего(-ей) супруга(-и)","type":"list","options":[{"text":"Азербайджан","value":"Азербайджан"},{"text":"Армения","value":"Армения"},{"text":"Беларусь","value":"Беларусь"},{"text":"Германия","value":"Германия"},{"text":"Израиль","value":"Израиль"},{"text":"Индия","value":"Индия"},{"text":"Казахстан","value":"Казахстан"},{"text":"Кыргызстан","value":"Кыргызстан"},{"text":"Латвия","value":"Латвия"},{"text":"Литва","value":"Литва"},{"text":"Молдова","value":"Молдова"},{"text":"Россия","value":"Россия"},{"text":"Таджикистан","value":"Таджикистан"},{"text":"Туркменистан","value":"Туркменистан"},{"text":"Узбекистан","value":"Узбекистан"},{"text":"Украина","value":"Украина"},{"text":"Болгария","value":"Болгария"},{"text":"Камерун","value":"Камерун"}],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"206","blockId":"22","number":"10.6","question":"Город рождения бывшего(-ей) супруга(-и)","type":"text","options":[],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"207","blockId":"22","number":"10.7","question":"Дата заключения брака","type":"date","options":[],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"208","blockId":"22","number":"10.8","question":"Дата расторжения брака","type":"date","options":[],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"209","blockId":"22","number":"10.9","question":"Основание расторжения брака","type":"list","options":[{"text":"Развод","value":"Развод"},{"text":"Признание недействительным","value":"Признание недействительным"}],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"210","blockId":"22","number":"10.10","question":"Страна, где брак был расторгнут","type":"list","options":[{"text":"Азербайджан","value":"Азербайджан"},{"text":"Армения","value":"Армения"},{"text":"Беларусь","value":"Беларусь"},{"text":"Германия","value":"Германия"},{"text":"Израиль","value":"Израиль"},{"text":"Индия","value":"Индия"},{"text":"Казахстан","value":"Казахстан"},{"text":"Кыргызстан","value":"Кыргызстан"},{"text":"Латвия","value":"Латвия"},{"text":"Литва","value":"Литва"},{"text":"Молдова","value":"Молдова"},{"text":"Россия","value":"Россия"},{"text":"Таджикистан","value":"Таджикистан"},{"text":"Туркменистан","value":"Туркменистан"},{"text":"Узбекистан","value":"Узбекистан"},{"text":"Украина","value":"Украина"},{"text":"Болгария","value":"Болгария"},{"text":"Эстония","value":"Эстония"},{"text":"Черногория","value":"Черногория"}],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"211","blockId":"24","number":"11.1","question":"Основной род деятельности","type":"textarea","options":[],"required":true},{"id":"212","blockId":"24","number":"11.2","question":"Полное наименование вашего работодателя (включая свое ИП) / текущего учебного заведения","type":"textarea","options":[],"required":true},{"id":"213","blockId":"24","number":"11.3.1","question":"Номер дома, корпуса, строения, литера - организации или учебного заведения","type":"text","options":[],"required":true},{"id":"214","blockId":"24","number":"11.3.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"required":true},{"id":"215","blockId":"24","number":"11.3.3","question":"Номер квартиры, офиса и т.д.","type":"text","options":[],"required":true},{"id":"216","blockId":"24","number":"11.3.4","question":"Город","type":"text","options":[],"required":true},{"id":"217","blockId":"24","number":"11.3.5","question":"Субъект / регион / провинция","type":"text","options":[],"required":true},{"id":"218","blockId":"24","number":"11.3.6","question":"Индекс","type":"text","options":[],"required":false},{"id":"219","blockId":"24","number":"11.3.7","question":"Страна","type":"text","options":[],"required":true},{"id":"220","blockId":"24","number":"11.4","question":"Контактный номер телефона организации","type":"text","options":[],"required":true},{"id":"221","blockId":"24","number":"11.5","question":"Дата начала текущей деятельности","type":"date","options":[],"required":true},{"id":"222","blockId":"24","number":"11.6","question":"Месячный доход от данного вида деятельности в местной валюте","type":"text","options":[],"required":false},{"id":"223","blockId":"24","number":"11.7","question":"Опишите Ваши обязанности максимально подробно.","type":"textarea","options":[],"required":false},{"id":"224","blockId":"25","number":"12.1","question":"Наименование работодателя","type":"text","options":[],"required":false},{"id":"225","blockId":"25","number":"12.1.1","question":"Номер дома, корпуса, строения, литера","type":"text","options":[],"required":false},{"id":"226","blockId":"25","number":"12.2.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"required":false},{"id":"227","blockId":"25","number":"12.2.3","question":"Номер квартиры, офиса и т.д.","type":"text","options":[],"required":false},{"id":"228","blockId":"25","number":"12.2.4","question":"Город","type":"text","options":[],"required":false},{"id":"229","blockId":"25","number":"12.2.5","question":"Субъект / регион / провинция","type":"text","options":[],"required":false},{"id":"230","blockId":"25","number":"12.2.6","question":"Индекс","type":"text","options":[],"required":false},{"id":"231","blockId":"25","number":"12.2.7","question":"Страна","type":"text","options":[],"required":false},{"id":"232","blockId":"25","number":"12.3","question":"Номер телефона организации","type":"text","options":[],"required":false},{"id":"233","blockId":"25","number":"12.4","question":"Должность","type":"text","options":[],"required":false},{"id":"234","blockId":"25","number":"12.5","question":"Фамилия руководителя на английском языке","type":"text","options":[],"required":false},{"id":"235","blockId":"25","number":"12.6","question":"Имя руководителя на английском языке","type":"text","options":[],"required":false},{"id":"236","blockId":"25","number":"12.7","question":"Дата начала работы","type":"date","options":[],"required":false},{"id":"237","blockId":"25","number":"12.8","question":"Дата окончания работы","type":"date","options":[],"required":false},{"id":"238","blockId":"25","number":"12.9","question":"Опишите ваши обязанности","type":"textarea","options":[],"required":false},{"id":"239","blockId":"25","number":"","question":"Добавить еще опыт работы?","type":"list","options":[{"text":"Да, добавить еще один блок","value":"Да, добавить еще один блок"},{"text":"Нет, на этом всё","value":"Нет, на этом всё"}],"required":false},{"id":"240","blockId":"25","number":"","question":"Наименование работодателя 2","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"241","blockId":"25","number":"","question":"Номер дома, корпуса, строения, литера - 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"242","blockId":"25","number":"","question":"Название улицы, площади и т.д. 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"243","blockId":"25","number":"","question":"Номер квартиры, офиса и т.д. 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"244","blockId":"25","number":"","question":"Город 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"245","blockId":"25","number":"","question":"Субъект / регион / провинция 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"246","blockId":"25","number":"","question":"Индекс 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"247","blockId":"25","number":"","question":"Страна 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"248","blockId":"25","number":"","question":"Номер телефона организации 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"249","blockId":"25","number":"","question":"Должность у 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"250","blockId":"25","number":"","question":"Фамилия руководителя на английском языке. Для 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"251","blockId":"25","number":"","question":"Имя руководителя на английском языке. Для 2 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"252","blockId":"25","number":"","question":"Дата начала работы для 2 работодателя","type":"date","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"253","blockId":"25","number":"","question":"Дата окончания работы. Для 2 работодателя","type":"date","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"254","blockId":"25","number":"","question":"Опишите ваши обязанности для 2 работодателя","type":"textarea","options":[],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"255","blockId":"26","number":"13.1","question":"Наименование учебного заведения (средняя школа / лицей)","type":"text","options":[],"required":false},{"id":"256","blockId":"26","number":"13.2.1","question":"Номер дома, корпуса, строения, литера","type":"text","options":[],"required":false},{"id":"257","blockId":"26","number":"13.2.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"required":false},{"id":"258","blockId":"26","number":"13.2.3","question":"Город","type":"text","options":[],"required":false},{"id":"259","blockId":"26","number":"13.2.4","question":"Субъект / регион / провинция","type":"text","options":[],"required":false},{"id":"260","blockId":"26","number":"13.2.5","question":"Индекс","type":"text","options":[],"required":false},{"id":"261","blockId":"26","number":"13.2.6","question":"Страна","type":"text","options":[],"required":false},{"id":"262","blockId":"26","number":"13.3","question":"Специальность по диплому (если есть)","type":"text","options":[],"required":false},{"id":"263","blockId":"26","number":"13.4","question":"Дата начала обучения","type":"date","options":[],"required":false},{"id":"264","blockId":"26","number":"13.5","question":"Дата окончания обучения","type":"date","options":[],"required":false},{"id":"265","blockId":"26","number":"","question":"Добавить второе учебное заведение?","type":"list","options":[{"text":"Да, добавить еще одно учебное заведение","value":"Да, добавить еще одно учебное заведение"},{"text":"Нет, на этом всё","value":"Нет, на этом всё"}],"required":false},{"id":"266","blockId":"26","number":"","question":"Наименование 2 учебного заведения (средняя школа / лицей)","type":"text","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"267","blockId":"26","number":"","question":"Номер дома, корпуса, строения, литера 2 учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"268","blockId":"26","number":"","question":"Название улицы, площади и т.д. 2 учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"269","blockId":"26","number":"","question":"Город 2 учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"270","blockId":"26","number":"","question":"Субъект / регион / провинция 2 учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"271","blockId":"26","number":"","question":"Индекс 2 учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"272","blockId":"26","number":"","question":"Страна 2 учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"273","blockId":"26","number":"","question":"Специальность по диплому (если есть) 2 учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"274","blockId":"26","number":"","question":"Дата начала обучения для 2 учебного заведения","type":"date","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"275","blockId":"26","number":"","question":"Дата окончания обучения для 2 учебного заведения","type":"date","options":[],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"277","blockId":"26","number":"","question":"Добавить третье учебное заведение?","type":"list","options":[{"text":"Да, добавить третье учебное заведение","value":"Да, добавить третье учебное заведение"},{"text":"Нет, на этом всё","value":"Нет, на этом всё"}],"condition":{"type":"answer","questionId":"265","option":"Да, добавить еще одно учебное заведение"},"required":false},{"id":"278","blockId":"26","number":"","question":"Наименование 3-го учебного заведения (средняя школа / лицей)","type":"text","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"279","blockId":"26","number":"","question":"Номер дома, корпуса, строения, литера 3-го учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"280","blockId":"26","number":"","question":"Название улицы, площади и т.д. 3-го учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"281","blockId":"26","number":"","question":"Город 3-го учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"282","blockId":"26","number":"","question":"Субъект / регион / провинция 3-го учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"283","blockId":"26","number":"","question":"Индекс 3-го учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"284","blockId":"26","number":"","question":"Страна 3-го учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"285","blockId":"26","number":"","question":"Специальность по диплому (если есть) 3-го учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"286","blockId":"26","number":"","question":"Дата начала обучения 3-го учебного заведения","type":"date","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"287","blockId":"26","number":"","question":"Дата окончания обучения 3-го учебного заведения","type":"date","options":[],"condition":{"type":"answer","questionId":"277","option":"Да, добавить третье учебное заведение"},"required":false},{"id":"288","blockId":"27","number":"14.1","question":"Вы принадлежите к какому-либо клану или племени?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"289","blockId":"27","number":"","question":"Укажите к какому-либо клану или племени вы принадлежите","type":"text","options":[],"condition":{"type":"answer","questionId":"288","option":"Да"},"required":false},{"id":"290","blockId":"27","number":"14.1","question":"Какими языками Вы владеете?","type":"text","options":[],"required":false},{"id":"291","blockId":"27","number":"14.2","question":"Какие страны Вы посещали за последние 5 лет?","type":"text","options":[],"required":false},{"id":"292","blockId":"27","number":"14.3","question":"Участвовали ли Вы или содействовали деятельности профессиональной, общественной или благотворительной организации?","type":"textarea","options":[],"required":false},{"id":"293","blockId":"27","number":"14.4","question":"Есть ли у Вас навыки или опыт в области вооружения, взрывчатых веществ, ядерной, биологической или химической областях?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"294","blockId":"27","number":"","question":"Опишите подробнее","type":"textarea","options":[],"condition":{"type":"answer","questionId":"293","option":"Да"},"required":false},{"id":"295","blockId":"27","number":"14.5","question":"Проходили ли Вы службу в армии?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"296","blockId":"27","number":"14.5.1","question":"Страна прохождения службы","type":"text","options":[],"condition":{"type":"answer","questionId":"295","option":"Да"},"required":false},{"id":"297","blockId":"27","number":"14.5.2","question":"Род войск","type":"text","options":[],"condition":{"type":"answer","questionId":"295","option":"Да"},"required":false},{"id":"298","blockId":"27","number":"14.5.3","question":"Воинское звание","type":"text","options":[],"condition":{"type":"answer","questionId":"295","option":"Да"},"required":false},{"id":"299","blockId":"27","number":"14.5.4","question":"Военная специальность","type":"text","options":[],"condition":{"type":"answer","questionId":"295","option":"Да"},"required":false},{"id":"300","blockId":"27","number":"14.5.5","question":"Дата начала службы","type":"date","options":[],"condition":{"type":"answer","questionId":"295","option":"Да"},"required":false},{"id":"301","blockId":"27","number":"14.5.6","question":"Дата окончания службы","type":"date","options":[],"condition":{"type":"answer","questionId":"295","option":"Да"},"required":false},{"id":"302","blockId":"27","number":"14.6","question":"Вы служили, были членом или иным образом были вовлечены в деятельность военизированных подразделений, \"дружин бдительности\", повстанческих групп?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"303","blockId":"27","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"302","option":"Да"},"required":false},{"id":"304","blockId":"28","number":"15.1","question":"Фамилия в соответствии с загранпаспортом","type":"text","options":[],"required":false},{"id":"305","blockId":"28","number":"15.2","question":"Имя в соответствии с загранпаспортом","type":"text","options":[],"required":false},{"id":"306","blockId":"28","number":"15.3.1","question":"Номер дома, корпуса, строения, литера","type":"text","options":[],"required":false},{"id":"307","blockId":"28","number":"15.3.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"required":false},{"id":"308","blockId":"28","number":"15.3.3","question":"Номер квартиры","type":"text","options":[],"required":false},{"id":"309","blockId":"28","number":"15.3.4","question":"Город","type":"text","options":[],"required":false},{"id":"310","blockId":"28","number":"15.3.5","question":"Субъект / регион / провинция","type":"text","options":[],"required":false},{"id":"311","blockId":"28","number":"15.3.6","question":"Индекс","type":"text","options":[],"required":false},{"id":"312","blockId":"28","number":"15.3.7","question":"Страна","type":"text","options":[],"required":false},{"id":"313","blockId":"28","number":"15.4","question":"Номер телефона","type":"text","options":[],"required":false},{"id":"314","blockId":"28","number":"15.5","question":"Email","type":"text","options":[],"required":false},{"id":"315","blockId":"29","number":"15.6","question":"Фамилия в соответствии с загранпаспортом","type":"text","options":[],"required":false},{"id":"316","blockId":"29","number":"15.7","question":"Имя в соответствии с загранпаспортом","type":"text","options":[],"required":false},{"id":"317","blockId":"29","number":"15.8.1","question":"Номер дома, корпуса, строения, литера","type":"text","options":[],"required":false},{"id":"318","blockId":"29","number":"15.8.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"required":false},{"id":"319","blockId":"29","number":"15.8.3","question":"Номер квартиры","type":"text","options":[],"required":false},{"id":"320","blockId":"29","number":"15.8.4","question":"Город","type":"text","options":[],"required":false},{"id":"321","blockId":"29","number":"15.8.5","question":"Субъект / регион / провинция","type":"text","options":[],"required":false},{"id":"322","blockId":"29","number":"15.8.6","question":"Индекс","type":"text","options":[],"required":false},{"id":"323","blockId":"29","number":"15.8.7","question":"Страна","type":"text","options":[],"required":false},{"id":"324","blockId":"29","number":"15.9","question":"Номер телефона","type":"text","options":[],"required":false},{"id":"325","blockId":"29","number":"15.10","question":"Email","type":"text","options":[],"required":false},{"id":"326","blockId":"30","number":"","question":"Вы будете заполнять данные SEVIS?","type":"list","options":[{"text":"Нет, я переслал форму i-20 менеджеру","value":"Нет, я переслал форму i-20 менеджеру"},{"text":"Да, я заполню информацию самостоятельно","value":"Да, я заполню информацию самостоятельно"}],"required":true},{"id":"327","blockId":"30","number":"16.1","question":"SEVIS ID","type":"text","options":[],"condition":{"type":"answer","questionId":"326","option":"Да, я заполню информацию самостоятельно"},"required":false},{"id":"328","blockId":"30","number":"16.2","question":"Наименование учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"326","option":"Да, я заполню информацию самостоятельно"},"required":false},{"id":"329","blockId":"30","number":"16.3","question":"Название курса","type":"text","options":[],"condition":{"type":"answer","questionId":"326","option":"Да, я заполню информацию самостоятельно"},"required":false},{"id":"330","blockId":"30","number":"16.3","question":"Название курса","type":"text","options":[],"condition":{"type":"answer","questionId":"326","option":"Да, я заполню информацию самостоятельно"},"required":false},{"id":"331","blockId":"30","number":"16.4.1","question":"Номер дома, корпуса, строения, литера учебного заведения","type":"text","options":[],"condition":{"type":"answer","questionId":"326","option":"Да, я заполню информацию самостоятельно"},"required":false},{"id":"332","blockId":"30","number":"16.4.2","question":"Название улицы, площади и т.д.","type":"text","options":[],"condition":{"type":"answer","questionId":"326","option":"Да, я заполню информацию самостоятельно"},"required":false},{"id":"333","blockId":"30","number":"16.4.3","question":"Город","type":"text","options":[],"condition":{"type":"answer","questionId":"326","option":"Да, я заполню информацию самостоятельно"},"required":false},{"id":"334","blockId":"30","number":"16.4.4","question":"Штат","type":"text","options":[],"condition":{"type":"answer","questionId":"326","option":"Да, я заполню информацию самостоятельно"},"required":false},{"id":"335","blockId":"30","number":"16.4.5","question":"Индекс","type":"text","options":[],"condition":{"type":"answer","questionId":"326","option":"Да, я заполню информацию самостоятельно"},"required":false},{"id":"336","blockId":"31","number":"17.1","question":"Есть ли у Вас инфекционное заболевание, имеющее значение для общественного здравоохранения?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"337","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"336","option":"Да"},"required":false},{"id":"338","blockId":"31","number":"17.2","question":"Страдаете ли Вы психическим или физическим расстройством, которое представляет или может представлять угрозу Вашей безопасности или благополучию или других лиц?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"339","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"338","option":"Да"},"required":false},{"id":"340","blockId":"31","number":"17.3","question":"Страдаете / страдали ли Вы когда-либо от наркотической зависимости или злоупотребления наркотическими веществами?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"341","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"text","options":[],"condition":{"type":"answer","questionId":"340","option":"Да"},"required":false},{"id":"342","blockId":"31","number":"17.4","question":"Были ли Вы арестованы или осуждены за какое-либо правонарушение или преступление, даже если Вы были освобождены от ответственности в результате помилования, амнистии или других аналогичных действий?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"343","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"342","option":"Да"},"required":false},{"id":"344","blockId":"31","number":"17.5","question":"Нарушали ли Вы какой-либо закон, касающийся веществ, контролируемых в обороте, или участвовали в заговоре с целью его нарушения ?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"345","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"344","option":"Да"},"required":false},{"id":"346","blockId":"31","number":"17.6","question":"Вы едете в США с целью занятия проституцией или незаконной коммерческой деятельностью, либо Вы занимались проституцией или склоняли кого-либо к занятию проституцией в течение последних 10 лет?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"347","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"346","option":"Да"},"required":false},{"id":"348","blockId":"31","number":"17.7","question":"Были ли Вы когда-нибудь вовлечены в отмывание денег или стремитесь ли Вы в этом участвовать?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"349","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"348","option":"Да"},"required":false},{"id":"350","blockId":"31","number":"17.8","question":"Совершали ли Вы или вступали в сговор с целью совершения преступления торговли людьми в Соединенных Штатах или за пределами Соединенных Штатов?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"351","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"350","option":"Да"},"required":false},{"id":"352","blockId":"31","number":"17.9","question":"Приходиось ли Вам сознательно помогать, подстрекать, содействовать или вступать в сговор с человеком, который совершил или сговорился совершить преступление торговли людьми в Соединенных Штатах или за пределами Соединенных Штатов?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"353","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"352","option":"Да"},"required":false},{"id":"354","blockId":"31","number":"17.10","question":"Являетесь ли Вы супругом, сыном или дочерью человека, который совершил преступление, связанное с торговлей людьми, или вступил в сговор с целью совершения такого преступления в США или за пределами США, и получали ли Вы в течение последних пяти лет сознательную выгоду от деятельности по торговле людьми?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"355","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"354","option":"Да"},"required":false},{"id":"356","blockId":"31","number":"17.11","question":"Вы пытаетесь участвовать в шпионаже, саботаже, нарушениях экспортного контроля или любой другой незаконной деятельности, находясь в Соединенных Штатах?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"357","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"356","option":"Да"},"required":false},{"id":"358","blockId":"31","number":"17.12","question":"Вы пытаетесь участвовать в террористической деятельности, находясь в Соединенных Штатах, или когда-либо участвовали в террористической деятельности?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"359","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"358","option":"Да"},"required":false},{"id":"360","blockId":"31","number":"17.13","question":"Оказывали ли Вы или намереваетесь оказывать финансовую помощь или другую поддержку террористам или террористическим организациям?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"361","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"360","option":"Да"},"required":false},{"id":"362","blockId":"31","number":"17.14","question":"Являетесь ли Вы членом или представителем террористической организации?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"363","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"362","option":"Да"},"required":false},{"id":"364","blockId":"31","number":"17.15","question":"Являетесь ли Вы супругом, сыном или дочерью лица, которое участвовало в террористической деятельности, в том числе оказывало финансовую помощь или другую поддержку террористам или террористическим организациям за последние пять лет?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"365","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"364","option":"Да"},"required":false},{"id":"366","blockId":"31","number":"17.16","question":"Приходиось ли Вам отдавать приказ, подстрекать, совершать, оказывать содействие или иным образом участвовали в геноциде?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"367","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"366","option":"Да"},"required":false},{"id":"368","blockId":"31","number":"17.17","question":"Приходилось ли Вам когда-либо совершать, отдавать приказ, подстрекать, оказывать содействие или иным образом участвовать в пытках?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"369","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"368","option":"Да"},"required":false},{"id":"370","blockId":"31","number":"17.18","question":"Приходилось ли Вам когда-либо совершать, отдавать приказ, подстрекать, оказывать содействие или иным образом участвовать во внесудебных казнях, политических убийствах или других подобных актах насилия?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"371","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"370","option":"Да"},"required":false},{"id":"372","blockId":"31","number":"17.19","question":"Вы когда-нибудь участвовали в вербовке или использовании детей-солдат?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"373","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"372","option":"Да"},"required":false},{"id":"374","blockId":"31","number":"17.20","question":"Были ли Вы, будучи государственным должностным лицом, ответственными за совершение или непосредственно совершали в любое время особо серьезные нарушения религиозной свободы?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"375","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"374","option":"Да"},"required":false},{"id":"376","blockId":"31","number":"17.21","question":"Приходилось ли Вам принимать непосредственное участие в установлении или применении мер контроля населения, заставляя женщину подвергаться аборту против ее свободного выбора либо мужчину или женщину пройти стерилизацию против его или ее свободной воли?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"377","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"376","option":"Да"},"required":false},{"id":"378","blockId":"31","number":"17.22","question":"Вы когда-нибудь принимали непосредственное участие в принудительной трансплантации человеческих органов или тканей тела?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"379","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"378","option":"Да"},"required":false},{"id":"380","blockId":"31","number":"17.23","question":"Стремились ли Вы когда-нибудь получить или помочь другим лицам в получении визы, разрешения на въезд в Соединенные Штаты или любых других иммиграционных льгот в Соединенных Штатах путем обмана, умышленного введения в заблуждение или других незаконных средств?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"381","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"380","option":"Да"},"required":false},{"id":"382","blockId":"31","number":"17.24","question":"Вас когда-нибудь выселяли или депортировали из какой-либо страны?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"383","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"382","option":"Да"},"required":false},{"id":"384","blockId":"31","number":"17.25","question":"Отказывали ли Вы когда-либо в опеке над ребенком-гражданином США за пределами США лицу, которому суд США предоставил законную опеку?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"385","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"384","option":"Да"},"required":false},{"id":"386","blockId":"31","number":"17.26","question":"Голосовали ли Вы в США в нарушение какого-либо закона или подзаконного акта?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"387","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"386","option":"Да"},"required":false},{"id":"388","blockId":"31","number":"17.27","question":"Вы когда-нибудь отказывались от гражданства США в целях избежания уплаты налогов?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"389","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"388","option":"Да"},"required":false},{"id":"390","blockId":"31","number":"17.28","question":"Обучались ли вы в государственной начальной школе по студенческому (F) статусу или в государственной средней школе после 30 ноября 1996 года без оплаты обучения (без возмещения затрат школы)?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"391","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"390","option":"Да"},"required":false},{"id":"392","blockId":"31","number":"17.29","question":"Вы когда-либо были объектом слушания по делу о высылке или депортации?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"393","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"392","option":"Да"},"required":false},{"id":"394","blockId":"31","number":"17.30","question":"Пропускали ли вы слушание по делу о возможности депортации или недопустимости въезда за последние пять лет?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false},{"id":"395","blockId":"31","number":"","question":"Если да, расскажите в этом поле подробнее.","type":"textarea","options":[],"condition":{"type":"answer","questionId":"394","option":"Да"},"required":false},{"id":"396","blockId":"11","number":"","question":"Опишите ваше семейное положение","type":"text","options":[],"condition":{"type":"answer","questionId":"53","option":"Другое"},"required":false},{"id":"397","blockId":"15","number":"","question":"Если да, то расскажите подробнее","type":"text","options":[],"condition":{"type":"answer","questionId":"114","option":"Да"},"required":false},{"id":"398","blockId":"22","number":"","question":"Есть ли у вас еще бывшие супруги?","type":"list","options":[{"text":"Да, я добавлю информацию еще по одному супругу (супруге)","value":"Да, я добавлю информацию еще по одному супругу (супруге)"},{"text":"Нет","value":"Нет"}],"condition":{"type":"answer","questionId":"201","option":"Да, я в разводе"},"required":false},{"id":"399","blockId":"22","number":"","question":"Фамилия бывшего(-ей) супруга(-и) (включая девичью) в соответствии с загранспаспортом","type":"text","options":[],"condition":{"type":"answer","questionId":"398","option":"Да, я добавлю информацию еще по одному супругу (супруге)"},"required":false},{"id":"400","blockId":"22","number":"","question":"Имя бывшего(-ей) супруга(-и) (включая девичью) в соответствии с загранспаспортом","type":"text","options":[],"condition":{"type":"answer","questionId":"398","option":"Да, я добавлю информацию еще по одному супругу (супруге)"},"required":false},{"id":"401","blockId":"22","number":"","question":"Дата рождения бывшего(-ей) супруга(-и)","type":"date","options":[],"condition":{"type":"answer","questionId":"398","option":"Да, я добавлю информацию еще по одному супругу (супруге)"},"required":false},{"id":"402","blockId":"22","number":"","question":"Страна рождения бывшего(-ей) супруга(-и)","type":"text","options":[],"condition":{"type":"answer","questionId":"398","option":"Да, я добавлю информацию еще по одному супругу (супруге)"},"required":false},{"id":"403","blockId":"22","number":"","question":"Город рождения бывшего(-ей) супруга(-и)","type":"text","options":[],"condition":{"type":"answer","questionId":"398","option":"Да, я добавлю информацию еще по одному супругу (супруге)"},"required":false},{"id":"404","blockId":"22","number":"","question":"Дата заключения брака","type":"date","options":[],"condition":{"type":"answer","questionId":"398","option":"Да, я добавлю информацию еще по одному супругу (супруге)"},"required":false},{"id":"405","blockId":"22","number":"","question":"Дата расторжения брака","type":"date","options":[],"condition":{"type":"answer","questionId":"398","option":"Да, я добавлю информацию еще по одному супругу (супруге)"},"required":false},{"id":"406","blockId":"22","number":"","question":"Основание расторжения брака","type":"text","options":[],"condition":{"type":"answer","questionId":"398","option":"Да, я добавлю информацию еще по одному супругу (супруге)"},"required":false},{"id":"407","blockId":"22","number":"","question":"Страна, где брак был расторгнут","type":"text","options":[],"condition":{"type":"answer","questionId":"398","option":"Да, я добавлю информацию еще по одному супругу (супруге)"},"required":false},{"id":"408","blockId":"25","number":"","question":"Добавить 3-го работодателя?","type":"list","options":[{"text":"Да, добавить","value":"Да, добавить"},{"text":"Нет, на этом всё","value":"Нет, на этом всё"}],"condition":{"type":"answer","questionId":"239","option":"Да, добавить еще один блок"},"required":false},{"id":"409","blockId":"25","number":"","question":"Наименование 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"410","blockId":"25","number":"","question":"Номер дома, корпуса, строения, литера 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"411","blockId":"25","number":"","question":"Название улицы, площади и т.д. 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"412","blockId":"25","number":"","question":"Номер квартиры, офиса и т.д. 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"413","blockId":"25","number":"","question":"Город 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"414","blockId":"25","number":"","question":"Субъект / регион / провинция 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"415","blockId":"25","number":"","question":"Индекс 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"416","blockId":"25","number":"","question":"Страна 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"417","blockId":"25","number":"","question":"Номер телефона организации 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"418","blockId":"25","number":"","question":"Должность у 3 работодателя","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"419","blockId":"25","number":"","question":"Фамилия руководителя на английском языке","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"420","blockId":"25","number":"","question":"Имя руководителя на английском языке","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"421","blockId":"25","number":"","question":"Дата начала работы","type":"date","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"422","blockId":"25","number":"","question":"Дата окончания работы","type":"date","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"423","blockId":"25","number":"","question":"Опишите ваши обязанности","type":"text","options":[],"condition":{"type":"answer","questionId":"408","option":"Да, добавить"},"required":false},{"id":"424","blockId":"19","number":"","question":"Если вы хотите самостоятельно заполнить информацию о контактном лице в США - выберите вариант \"Самостоятельно\" ниже:","type":"list","options":[{"text":"Нет, прошу взять информацию из моей формы i-20","value":"Нет, прошу взять информацию из моей формы i-20"},{"text":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно","value":"Да, я хочу заполнить информацию о контактном лице в США самостоятельно"}],"required":false},{"id":"426","blockId":"35","number":"","question":"Укажите для кого вы заполняете анкету","type":"list","options":[{"text":"Я заявитель, заполняю анкету для себя","value":"Я заявитель, заполняю анкету для себя"},{"text":"Я заполняю анкету для ребенка до 14 лет","value":"Я заполняю анкету для ребенка до 14 лет"}],"required":true},{"id":"427","blockId":"33","number":"","question":"Укажите тип визы, на который заполняется анкета","type":"list","options":[{"text":"Учебная виза F1/F2","value":"Учебная виза F1/F2"},{"text":"Туристическая виза B1/B2","value":"Туристическая виза B1/B2"},{"text":"Виза талантов (О1)","value":"Виза талантов (О1)"},{"text":"Виза для членов семьи обладателя визы талантов (О3)","value":"Виза для членов семьи обладателя визы талантов (О3)"}],"required":false},{"id":"428","blockId":"34","number":"","question":"Помогал ли вам кто то при заполнении анкеты?","type":"list","options":[{"text":"Да","value":"Да"},{"text":"Нет","value":"Нет"}],"required":false}];

ceacFieldCatalog = {"pages":{"complete_personal.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_SURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_SURNAME","type":"text","title":"Surnames","order":1,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_GIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_GIVEN_NAME","type":"text","title":"Given Names","order":2,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_FULL_NAME_NATIVE","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_FULL_NAME_NATIVE","type":"text","title":"Full Name in Native Alphabet","order":3,"maxLength":100,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexAPP_FULL_NAME_NATIVE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexAPP_FULL_NAME_NATIVE_NA","type":"checkbox","title":"Does Not Apply/Technology Not Available","order":4,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblOtherNames_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblOtherNames","type":"radio","title":"Have you ever used other names (i.e., maiden, religious, professional, alias, etc.)?","order":5,"maxLength":-1,"minLength":-1,"snapshot":true,"options":1},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblTelecodeQuestion_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblTelecodeQuestion","type":"radio","title":"Do you have a telecode that represents your name?","order":9,"maxLength":-1,"minLength":-1,"snapshot":true,"options":2},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlAPP_GENDER","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlAPP_GENDER","type":"select","title":"Sex","order":13,"snapshot":true,"options":3},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlAPP_MARITAL_STATUS","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlAPP_MARITAL_STATUS","type":"select","title":"Marital Status","order":14,"snapshot":true,"options":4},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlDOBDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlDOBDay","type":"select","title":"Date of Birth","order":16,"snapshot":true,"options":5},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlDOBMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlDOBMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":17,"snapshot":true,"options":6},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDOBYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDOBYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":18,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_POB_CITY","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_POB_CITY","type":"text","title":"City","order":19,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_POB_ST_PROVINCE","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_POB_ST_PROVINCE","type":"text","title":"State/Province","order":20,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexAPP_POB_ST_PROVINCE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexAPP_POB_ST_PROVINCE_NA","type":"checkbox","title":"","order":21,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlAPP_POB_CNTRY","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlAPP_POB_CNTRY","type":"select","title":"Country/Region","order":22,"snapshot":true,"options":7},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListAlias_ctl00_tbxSURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$DListAlias$ctl00$tbxSURNAME","type":"text","title":"Other Surnames Used (maiden, religious, professional, aliases, etc.)","order":7,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListAlias_ctl00_tbxGIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$DListAlias$ctl00$tbxGIVEN_NAME","type":"text","title":"Other Given Names Used","order":8,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_TelecodeSURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_TelecodeSURNAME","type":"text","title":"Telecode Surnames","order":17,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_TelecodeGIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_TelecodeGIVEN_NAME","type":"text","title":"Telecode Given Names","order":18,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxOtherMaritalStatus","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxOtherMaritalStatus","type":"textarea","title":"","order":19,"maxLength":4000,"snapshot":true,"options":0}],"complete_personalcont.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlAPP_NATL","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlAPP_NATL","type":"select","title":"Country/Region of Origin (Nationality)","order":1,"snapshot":true,"options":8},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblAPP_OTH_NATL_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblAPP_OTH_NATL_IND","type":"radio","title":"Do you hold or have you held any nationality other than the one indicated above on nationality?","order":2,"maxLength":-1,"minLength":-1,"snapshot":true,"options":9},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPermResOtherCntryInd_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPermResOtherCntryInd","type":"radio","title":"Are you a permanent resident of a country/region other than your country/region of origin (nationality) indicated above?","order":8,"maxLength":-1,"minLength":-1,"snapshot":true,"options":10},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_NATIONAL_ID","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_NATIONAL_ID","type":"text","title":"National Identification Number","order":11,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexAPP_NATIONAL_ID_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexAPP_NATIONAL_ID_NA","type":"checkbox","title":"","order":12,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_SSN1","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_SSN1","type":"text","title":"U.S. Social Security Number","order":13,"maxLength":3,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_SSN2","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_SSN2","type":"text","title":"U.S. Social Security Number: 2","order":14,"maxLength":2,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_SSN3","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_SSN3","type":"text","title":"U.S. Social Security Number: 4","order":15,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexAPP_SSN_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexAPP_SSN_NA","type":"checkbox","title":"","order":16,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_TAX_ID","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_TAX_ID","type":"text","title":"U.S. Taxpayer ID Number","order":17,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexAPP_TAX_ID_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexAPP_TAX_ID_NA","type":"checkbox","title":"","order":18,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlOTHER_NATL_ctl00_ddlOTHER_NATL","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlOTHER_NATL$ctl00$ddlOTHER_NATL","type":"select","title":"Other Country/Region of Origin (Nationality)","order":4,"snapshot":true,"options":11},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlOTHER_NATL_ctl00_rblOTHER_PPT_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlOTHER_NATL$ctl00$rblOTHER_PPT_IND","type":"radio","title":"Do you hold a passport for the other country/region of origin (nationality) indicated above?","order":5,"maxLength":-1,"minLength":-1,"snapshot":true,"options":12},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlOTHER_NATL_ctl00_tbxOTHER_PPT_NUM","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlOTHER_NATL$ctl00$tbxOTHER_PPT_NUM","type":"text","title":"Passport Number","order":7,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlOthPermResCntry_ctl00_ddlOthPermResCntry","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlOthPermResCntry$ctl00$ddlOthPermResCntry","type":"select","title":"Other Permanent Resident Country/Region","order":10,"options":13}],"complete_contact.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_ADDR_LN1","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_ADDR_LN1","type":"text","title":"Street Address (Line 1)","order":1,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_ADDR_LN2","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_ADDR_LN2","type":"text","title":"Street Address (Line 2)","order":2,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_ADDR_CITY","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_ADDR_CITY","type":"text","title":"City","order":3,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_ADDR_STATE","type":"text","title":"State/Province","order":4,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexAPP_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexAPP_ADDR_STATE_NA","type":"checkbox","title":"State/Province: Does Not Apply","order":5,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_ADDR_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_ADDR_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":6,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexAPP_ADDR_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexAPP_ADDR_POSTAL_CD_NA","type":"checkbox","title":"Postal Zone/ZIP Code: Does Not Apply","order":7,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlCountry","type":"select","title":"Country/Region","order":8,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblMailingAddrSame_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblMailingAddrSame","type":"radio","title":"Is your Mailing Address the same as your Home Address?","order":9,"maxLength":-1,"minLength":-1,"snapshot":true,"options":14},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_HOME_TEL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_HOME_TEL","type":"text","title":"Primary Phone Number","order":19,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_MOBILE_TEL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_MOBILE_TEL","type":"text","title":"Secondary Phone Number","order":20,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexAPP_MOBILE_TEL_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexAPP_MOBILE_TEL_NA","type":"checkbox","title":"Secondary Phone Number: Does Not Apply","order":21,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_BUS_TEL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_BUS_TEL","type":"text","title":"Work Phone Number","order":22,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexAPP_BUS_TEL_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexAPP_BUS_TEL_NA","type":"checkbox","title":"Work Phone Number: Does Not Apply","order":23,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblAddPhone_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblAddPhone","type":"radio","title":"Have you used any other phone numbers in the last five years?","order":24,"maxLength":-1,"minLength":-1,"snapshot":true,"options":15},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAPP_EMAIL_ADDR","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAPP_EMAIL_ADDR","type":"text","title":"Email Address","order":29,"maxLength":50,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblAddEmail_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblAddEmail","type":"radio","title":"Have you used any other email addresses in the last five years?","order":30,"maxLength":-1,"minLength":-1,"snapshot":true,"options":16},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddEmail_ctl00_tbxAddEmailInfo","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddEmail$ctl00$tbxAddEmailInfo","type":"text","title":"Additional Email Address","order":32,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddEmail_ctl01_tbxAddEmailInfo","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddEmail$ctl01$tbxAddEmailInfo","type":"text","title":"Additional Email Address","order":33,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddEmail_ctl02_tbxAddEmailInfo","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddEmail$ctl02$tbxAddEmailInfo","type":"text","title":"Additional Email Address","order":34,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl00_ddlSocialMedia","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl00$ddlSocialMedia","type":"select","title":"Social Media Provider/Platform","order":35,"snapshot":true,"options":17},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl00_tbxSocialMediaIdent","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl00$tbxSocialMediaIdent","type":"text","title":"Social Media Identifier","order":34,"maxLength":50,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl01_ddlSocialMedia","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl01$ddlSocialMedia","type":"select","title":"Social Media Provider/Platform","order":35,"snapshot":true,"options":17},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl01_tbxSocialMediaIdent","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl01$tbxSocialMediaIdent","type":"text","title":"Social Media Identifier","order":36,"maxLength":50,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl02_ddlSocialMedia","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl02$ddlSocialMedia","type":"select","title":"Social Media Provider/Platform","order":37,"snapshot":true,"options":17},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl02_tbxSocialMediaIdent","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl02$tbxSocialMediaIdent","type":"text","title":"Social Media Identifier","order":38,"maxLength":50,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl03_ddlSocialMedia","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl03$ddlSocialMedia","type":"select","title":"Social Media Provider/Platform","order":39,"options":17},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl03_tbxSocialMediaIdent","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl03$tbxSocialMediaIdent","type":"text","title":"Social Media Identifier","order":40,"maxLength":50,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblAddSocial_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblAddSocial","type":"radio","title":"","order":43,"maxLength":-1,"minLength":-1,"snapshot":true,"options":18},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddSocial_ctl00_tbxAddSocialPlat","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddSocial$ctl00$tbxAddSocialPlat","type":"text","title":"Additional Social Media Platform","order":45,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddSocial_ctl00_tbxAddSocialHand","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddSocial$ctl00$tbxAddSocialHand","type":"text","title":"Additional Social Media Handle","order":46,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddPhone_ctl00_tbxAddPhoneInfo","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddPhone$ctl00$tbxAddPhoneInfo","type":"text","title":"Additional Phone Number","order":26,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl04_ddlSocialMedia","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl04$ddlSocialMedia","type":"select","title":"Social Media Provider/Platform","order":41,"options":17},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlSocial_ctl04_tbxSocialMediaIdent","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlSocial$ctl04$tbxSocialMediaIdent","type":"text","title":"Social Media Identifier","order":42,"maxLength":50,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddSocial_ctl01_tbxAddSocialPlat","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddSocial$ctl01$tbxAddSocialPlat","type":"text","title":"Additional Social Media Platform","order":47,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddSocial_ctl01_tbxAddSocialHand","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddSocial$ctl01$tbxAddSocialHand","type":"text","title":"Additional Social Media Handle","order":48,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddSocial_ctl02_tbxAddSocialPlat","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddSocial$ctl02$tbxAddSocialPlat","type":"text","title":"Additional Social Media Platform","order":49,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddSocial_ctl02_tbxAddSocialHand","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddSocial$ctl02$tbxAddSocialHand","type":"text","title":"Additional Social Media Handle","order":50,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxMAILING_ADDR_LN1","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxMAILING_ADDR_LN1","type":"text","title":"Street Address (Line 1)","order":11,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxMAILING_ADDR_LN2","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxMAILING_ADDR_LN2","type":"text","title":"Street Address (Line 2)","order":12,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxMAILING_ADDR_CITY","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxMAILING_ADDR_CITY","type":"text","title":"City","order":13,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxMAILING_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxMAILING_ADDR_STATE","type":"text","title":"State/Province","order":14,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexMAILING_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexMAILING_ADDR_STATE_NA","type":"checkbox","title":"","order":15,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxMAILING_ADDR_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxMAILING_ADDR_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":16,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexMAILING_ADDR_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexMAILING_ADDR_POSTAL_CD_NA","type":"checkbox","title":"","order":17,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlMailCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlMailCountry","type":"select","title":"Country/Region","order":18,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddPhone_ctl01_tbxAddPhoneInfo","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddPhone$ctl01$tbxAddPhoneInfo","type":"text","title":"Additional Phone Number","order":27,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddPhone_ctl02_tbxAddPhoneInfo","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddPhone$ctl02$tbxAddPhoneInfo","type":"text","title":"Additional Phone Number","order":28,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddPhone_ctl03_tbxAddPhoneInfo","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddPhone$ctl03$tbxAddPhoneInfo","type":"text","title":"Additional Phone Number","order":48,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlAddPhone_ctl04_tbxAddPhoneInfo","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlAddPhone$ctl04$tbxAddPhoneInfo","type":"text","title":"Additional Phone Number","order":49,"maxLength":15,"minLength":5,"snapshot":true,"options":0}],"complete_travel.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlPrincipalAppTravel_ctl00_ddlPurposeOfTrip","name":"ctl00$SiteContentPlaceHolder$FormView1$dlPrincipalAppTravel$ctl00$ddlPurposeOfTrip","type":"select","title":"Purpose of Trip to the U.S.","order":1,"snapshot":true,"options":19},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlPrincipalAppTravel_ctl00_ddlOtherPurpose","name":"ctl00$SiteContentPlaceHolder$FormView1$dlPrincipalAppTravel$ctl00$ddlOtherPurpose","type":"select","title":"Specify","order":2,"snapshot":true,"options":20},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblSpecificTravel_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblSpecificTravel","type":"radio","title":"Have you made specific travel plans?","order":5,"maxLength":-1,"minLength":-1,"snapshot":true,"options":21},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlARRIVAL_US_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlARRIVAL_US_DTEDay","type":"select","title":"Date of Arrival in U.S.","order":7,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlARRIVAL_US_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlARRIVAL_US_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":8,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxARRIVAL_US_DTEYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxARRIVAL_US_DTEYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":9,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxArriveFlight","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxArriveFlight","type":"text","title":"Arrival Flight (if known)","order":10,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxArriveCity","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxArriveCity","type":"text","title":"Arrival City","order":11,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlDEPARTURE_US_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlDEPARTURE_US_DTEDay","type":"select","title":"Date of Departure from U.S.","order":12,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlDEPARTURE_US_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlDEPARTURE_US_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":13,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDEPARTURE_US_DTEYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDEPARTURE_US_DTEYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":14,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDepartFlight","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDepartFlight","type":"text","title":"Departure Flight (if known)","order":15,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDepartCity","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDepartCity","type":"text","title":"Departure City","order":16,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlTravelLoc_ctl00_tbxSPECTRAVEL_LOCATION","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlTravelLoc$ctl00$tbxSPECTRAVEL_LOCATION","type":"text","title":"Location: 1","order":17,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlTravelLoc_ctl01_tbxSPECTRAVEL_LOCATION","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlTravelLoc$ctl01$tbxSPECTRAVEL_LOCATION","type":"text","title":"Location: 2","order":16,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlTravelLoc_ctl02_tbxSPECTRAVEL_LOCATION","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlTravelLoc$ctl02$tbxSPECTRAVEL_LOCATION","type":"text","title":"Location: 3","order":17,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlTravelLoc_ctl03_tbxSPECTRAVEL_LOCATION","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlTravelLoc$ctl03$tbxSPECTRAVEL_LOCATION","type":"text","title":"Location: 4","order":18,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlTravelLoc_ctl04_tbxSPECTRAVEL_LOCATION","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlTravelLoc$ctl04$tbxSPECTRAVEL_LOCATION","type":"text","title":"Location: 5","order":19,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxStreetAddress1","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxStreetAddress1","type":"text","title":"Street Address (Line 1)","order":21,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxStreetAddress2","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxStreetAddress2","type":"text","title":"Street Address (Line 2)","order":22,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxCity","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxCity","type":"text","title":"City","order":23,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlTravelState","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlTravelState","type":"select","title":"State","order":24,"snapshot":true,"options":24},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbZIPCode","name":"ctl00$SiteContentPlaceHolder$FormView1$tbZIPCode","type":"text","title":"ZIP Code","order":25,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlWhoIsPaying","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlWhoIsPaying","type":"select","title":"Person/Entity Paying for Your Trip","order":26,"snapshot":true,"options":25},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlTRAVEL_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlTRAVEL_DTEDay","type":"select","title":"Intended Date of Arrival","order":7,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlTRAVEL_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlTRAVEL_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":8,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxTRAVEL_DTEYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxTRAVEL_DTEYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":9,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxTRAVEL_LOS","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxTRAVEL_LOS","type":"text","title":"Intended Length of Stay in U.S.: number","order":10,"maxLength":3,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlTRAVEL_LOS_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlTRAVEL_LOS_CD","type":"select","title":"Intended Length of Stay in U.S.: type","order":11,"snapshot":true,"options":26},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPayerSurname","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPayerSurname","type":"text","title":"Surnames of Person Paying for Trip","order":22,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPayerGivenName","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPayerGivenName","type":"text","title":"Given Names of Person Paying for Trip","order":23,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPayerPhone","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPayerPhone","type":"text","title":"Other Person: Telephone Number","order":24,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPAYER_EMAIL_ADDR","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPAYER_EMAIL_ADDR","type":"text","title":"Other Person: Email Address (Does Not Apply)","order":25,"maxLength":50,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxDNAPAYER_EMAIL_ADDR_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxDNAPAYER_EMAIL_ADDR_NA","type":"checkbox","title":"Other Person: Email Address (Does Not Apply)","order":26,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPayerRelationship","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPayerRelationship","type":"select","title":"Relationship to You","order":27,"snapshot":true,"options":27},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPayerAddrSameAsInd_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPayerAddrSameAsInd","type":"radio","title":"Is the address of the party paying for your trip the same as your Home or Mailing Address?","order":28,"maxLength":-1,"minLength":-1,"snapshot":true,"options":28},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPayerStreetAddress1","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPayerStreetAddress1","type":"text","title":"Address of Person Paying: Street Address (Line 1)","order":30,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPayerStreetAddress2","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPayerStreetAddress2","type":"text","title":"Address of Person Paying: Street Address (Line 2)","order":31,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPayerCity","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPayerCity","type":"text","title":"Address of Person Paying: City","order":32,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPayerStateProvince","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPayerStateProvince","type":"text","title":"Address of Person Paying: State/Province","order":33,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxDNAPayerStateProvince","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxDNAPayerStateProvince","type":"checkbox","title":"Address of Person Paying: State/Province (Does Not Apply)","order":34,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPayerPostalZIPCode","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPayerPostalZIPCode","type":"text","title":"Address of Person Paying: Postal Zone/ZIP Code","order":35,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxDNAPayerPostalZIPCode","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxDNAPayerPostalZIPCode","type":"checkbox","title":"Address of Person Paying: Postal Zone/ZIP Code (Does Not Apply)","order":36,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPayerCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPayerCountry","type":"select","title":"Address of Person Paying: Country/Region","order":37,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPayingCompany","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPayingCompany","type":"text","title":"Name of Company/Organization Paying for Trip Relationship to You","order":13,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxCompanyRelation","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxCompanyRelation","type":"text","title":"Other Company/Organization: Relationship to You","order":15,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlPrincipalAppTravel_ctl00_tbxPrincipleAppSurname","name":"ctl00$SiteContentPlaceHolder$FormView1$dlPrincipalAppTravel$ctl00$tbxPrincipleAppSurname","type":"text","title":"Principal Applicant Information: Surnames","order":3,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlPrincipalAppTravel_ctl00_tbxPrincipleAppGivenName","name":"ctl00$SiteContentPlaceHolder$FormView1$dlPrincipalAppTravel$ctl00$tbxPrincipleAppGivenName","type":"text","title":"Principal Applicant Information: Given Names","order":4,"maxLength":33,"minLength":-1,"snapshot":true,"options":0}],"complete_travelcompanions.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblOtherPersonsTravelingWithYou_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblOtherPersonsTravelingWithYou","type":"radio","title":"Are there other persons traveling with you?","order":1,"maxLength":-1,"minLength":-1,"snapshot":true,"options":29},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblGroupTravel_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblGroupTravel","type":"radio","title":"Are you traveling as part of a group or organization?","order":3,"maxLength":-1,"minLength":-1,"snapshot":true,"options":30},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl00_tbxSurname","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl00$tbxSurname","type":"text","title":"Surnames of Person Traveling With You","order":5,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl00_tbxGivenName","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl00$tbxGivenName","type":"text","title":"Given Names of Person Traveling With You","order":6,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl00_ddlTCRelationship","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl00$ddlTCRelationship","type":"select","title":"Relationship with Person","order":7,"snapshot":true,"options":31},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxGroupName","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxGroupName","type":"text","title":"Group Name","order":5,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl01_tbxSurname","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl01$tbxSurname","type":"text","title":"Surnames of Person Traveling With You","order":6,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl01_tbxGivenName","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl01$tbxGivenName","type":"text","title":"Given Names of Person Traveling With You","order":7,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl01_ddlTCRelationship","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl01$ddlTCRelationship","type":"select","title":"Relationship with Person","order":8,"snapshot":true,"options":31},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl02_tbxSurname","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl02$tbxSurname","type":"text","title":"Surnames of Person Traveling With You","order":9,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl02_tbxGivenName","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl02$tbxGivenName","type":"text","title":"Given Names of Person Traveling With You","order":10,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl02_ddlTCRelationship","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl02$ddlTCRelationship","type":"select","title":"Relationship with Person","order":11,"snapshot":true,"options":31},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl03_tbxSurname","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl03$tbxSurname","type":"text","title":"Surnames of Person Traveling With You","order":12,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl03_tbxGivenName","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl03$tbxGivenName","type":"text","title":"Given Names of Person Traveling With You","order":13,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlTravelCompanions_ctl03_ddlTCRelationship","name":"ctl00$SiteContentPlaceHolder$FormView1$dlTravelCompanions$ctl03$ddlTCRelationship","type":"select","title":"Relationship with Person","order":14,"snapshot":true,"options":31}],"complete_previousustravel.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPREV_US_TRAVEL_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPREV_US_TRAVEL_IND","type":"radio","title":"Have you ever been in the U.S.?","order":1,"maxLength":-1,"minLength":-1,"snapshot":true,"options":32},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPREV_VISA_IND","type":"radio","title":"Have you ever been issued a U.S. Visa?","order":18,"maxLength":-1,"minLength":-1,"snapshot":true,"options":33},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_REFUSED_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPREV_VISA_REFUSED_IND","type":"radio","title":"Have you ever been refused a U.S. Visa, or been refused admission to the United States, or withdrawn your application for admission at the port of entry?","order":38,"maxLength":-1,"minLength":-1,"snapshot":true,"options":34},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblIV_PETITION_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblIV_PETITION_IND","type":"radio","title":"Has anyone ever filed an immigrant petition on your behalf with the United States Citizenship and Immigration Services?","order":40,"maxLength":-1,"minLength":-1,"snapshot":true,"options":35},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxIV_PETITION_EXPL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxIV_PETITION_EXPL","type":"textarea","title":"Explain","order":33,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPREV_VISA_REFUSED_EXPL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPREV_VISA_REFUSED_EXPL","type":"textarea","title":"Explain","order":30,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPREV_VISA_ISSUED_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPREV_VISA_ISSUED_DTEDay","type":"select","title":"Date Last Visa Was Issued","order":20,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPREV_VISA_ISSUED_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPREV_VISA_ISSUED_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":21,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPREV_VISA_ISSUED_DTEYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPREV_VISA_ISSUED_DTEYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":22,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPREV_VISA_FOIL_NUMBER","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPREV_VISA_FOIL_NUMBER","type":"text","title":"Visa Number","order":23,"maxLength":12,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxPREV_VISA_FOIL_NUMBER_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxPREV_VISA_FOIL_NUMBER_NA","type":"checkbox","title":"Do Not Know","order":24,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_SAME_TYPE_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPREV_VISA_SAME_TYPE_IND","type":"radio","title":"Are you applying for the same type of visa?","order":25,"maxLength":-1,"minLength":-1,"snapshot":true,"options":36},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_SAME_CNTRY_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPREV_VISA_SAME_CNTRY_IND","type":"radio","title":"Are you applying in the same country or location where the visa above was issued, and is this country or location your place of principal of residence?","order":27,"maxLength":-1,"minLength":-1,"snapshot":true,"options":37},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_TEN_PRINT_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPREV_VISA_TEN_PRINT_IND","type":"radio","title":"Have you been ten-printed?","order":29,"maxLength":-1,"minLength":-1,"snapshot":true,"options":38},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_LOST_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPREV_VISA_LOST_IND","type":"radio","title":"Has your U.S. Visa ever been lost or stolen?","order":31,"maxLength":-1,"minLength":-1,"snapshot":true,"options":39},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_CANCELLED_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPREV_VISA_CANCELLED_IND","type":"radio","title":"Has your U.S. Visa ever been cancelled or revoked?","order":35,"maxLength":-1,"minLength":-1,"snapshot":true,"options":40},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPREV_VISA_CANCELLED_EXPL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPREV_VISA_CANCELLED_EXPL","type":"textarea","title":"Explain","order":37,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl00_ddlPREV_US_VISIT_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl00$ddlPREV_US_VISIT_DTEDay","type":"select","title":"Visit 1. Date Arrived","order":3,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl00_ddlPREV_US_VISIT_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl00$ddlPREV_US_VISIT_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":4,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl00_tbxPREV_US_VISIT_DTEYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl00$tbxPREV_US_VISIT_DTEYear","type":"text","title":"Date Arrived","order":5,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl00_tbxPREV_US_VISIT_LOS","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl00$tbxPREV_US_VISIT_LOS","type":"text","title":"Visit 1. Length of Stay: number","order":6,"maxLength":3,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl00_ddlPREV_US_VISIT_LOS_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl00$ddlPREV_US_VISIT_LOS_CD","type":"select","title":"Visit 1. Length of Stay: type","order":7,"snapshot":true,"options":41},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPREV_US_DRIVER_LIC_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPREV_US_DRIVER_LIC_IND","type":"radio","title":"Do you or did you ever hold a U.S. Driver’s License?","order":13,"maxLength":-1,"minLength":-1,"snapshot":true,"options":42},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPREV_VISA_LOST_YEAR","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPREV_VISA_LOST_YEAR","type":"text","title":"Year","order":33,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPREV_VISA_LOST_EXPL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPREV_VISA_LOST_EXPL","type":"textarea","title":"Explain","order":34,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl01_ddlPREV_US_VISIT_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl01$ddlPREV_US_VISIT_DTEDay","type":"select","title":"Visit 2. Date Arrived: Day","order":8,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl01_ddlPREV_US_VISIT_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl01$ddlPREV_US_VISIT_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":9,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl01_tbxPREV_US_VISIT_DTEYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl01$tbxPREV_US_VISIT_DTEYear","type":"text","title":"Date Arrived","order":10,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl01_tbxPREV_US_VISIT_LOS","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl01$tbxPREV_US_VISIT_LOS","type":"text","title":"Visit 2. Length of Stay: number","order":11,"maxLength":3,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl01_ddlPREV_US_VISIT_LOS_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl01$ddlPREV_US_VISIT_LOS_CD","type":"select","title":"Visit 2. Length of Stay: type","order":12,"snapshot":true,"options":41},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlUS_DRIVER_LICENSE_ctl00_tbxUS_DRIVER_LICENSE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlUS_DRIVER_LICENSE$ctl00$tbxUS_DRIVER_LICENSE","type":"text","title":"Driver's License Number","order":15,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlUS_DRIVER_LICENSE_ctl00_cbxUS_DRIVER_LICENSE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlUS_DRIVER_LICENSE$ctl00$cbxUS_DRIVER_LICENSE_NA","type":"checkbox","title":"Do Not Know","order":16,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlUS_DRIVER_LICENSE_ctl00_ddlUS_DRIVER_LICENSE_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlUS_DRIVER_LICENSE$ctl00$ddlUS_DRIVER_LICENSE_STATE","type":"select","title":"State of Driver's License","order":17,"snapshot":true,"options":24},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl02_ddlPREV_US_VISIT_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl02$ddlPREV_US_VISIT_DTEDay","type":"select","title":"","order":33,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl02_ddlPREV_US_VISIT_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl02$ddlPREV_US_VISIT_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":34,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl02_tbxPREV_US_VISIT_DTEYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl02$tbxPREV_US_VISIT_DTEYear","type":"text","title":"Date Arrived","order":35,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl02_tbxPREV_US_VISIT_LOS","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl02$tbxPREV_US_VISIT_LOS","type":"text","title":"","order":36,"maxLength":3,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl02_ddlPREV_US_VISIT_LOS_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl02$ddlPREV_US_VISIT_LOS_CD","type":"select","title":"","order":37,"snapshot":true,"options":41},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl03_ddlPREV_US_VISIT_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl03$ddlPREV_US_VISIT_DTEDay","type":"select","title":"","order":38,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl03_ddlPREV_US_VISIT_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl03$ddlPREV_US_VISIT_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":39,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl03_tbxPREV_US_VISIT_DTEYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl03$tbxPREV_US_VISIT_DTEYear","type":"text","title":"Date Arrived","order":40,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl03_tbxPREV_US_VISIT_LOS","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl03$tbxPREV_US_VISIT_LOS","type":"text","title":"","order":41,"maxLength":3,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl03_ddlPREV_US_VISIT_LOS_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl03$ddlPREV_US_VISIT_LOS_CD","type":"select","title":"","order":42,"snapshot":true,"options":41},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl04_ddlPREV_US_VISIT_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl04$ddlPREV_US_VISIT_DTEDay","type":"select","title":"","order":43,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl04_ddlPREV_US_VISIT_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl04$ddlPREV_US_VISIT_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":44,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl04_tbxPREV_US_VISIT_DTEYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl04$tbxPREV_US_VISIT_DTEYear","type":"text","title":"Date Arrived","order":45,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl04_tbxPREV_US_VISIT_LOS","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl04$tbxPREV_US_VISIT_LOS","type":"text","title":"","order":46,"maxLength":3,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPREV_US_VISIT_ctl04_ddlPREV_US_VISIT_LOS_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPREV_US_VISIT$ctl04$ddlPREV_US_VISIT_LOS_CD","type":"select","title":"","order":47,"snapshot":true,"options":41},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlUS_DRIVER_LICENSE_ctl01_tbxUS_DRIVER_LICENSE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlUS_DRIVER_LICENSE$ctl01$tbxUS_DRIVER_LICENSE","type":"text","title":"Driver's License Number","order":48,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlUS_DRIVER_LICENSE_ctl01_cbxUS_DRIVER_LICENSE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlUS_DRIVER_LICENSE$ctl01$cbxUS_DRIVER_LICENSE_NA","type":"checkbox","title":"Do Not Know","order":49,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlUS_DRIVER_LICENSE_ctl01_ddlUS_DRIVER_LICENSE_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlUS_DRIVER_LICENSE$ctl01$ddlUS_DRIVER_LICENSE_STATE","type":"select","title":"State of Driver's License","order":50,"snapshot":true,"options":24}],"passport_visa_info.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPPT_TYPE","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPPT_TYPE","type":"select","title":"Passport/Travel Document Type","order":1,"snapshot":true,"options":43},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPPT_NUM","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPPT_NUM","type":"text","title":"Passport/Travel Document Number","order":3,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexPPT_BOOK_NUM_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexPPT_BOOK_NUM_NA","type":"checkbox","title":"","order":5,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPPT_ISSUED_CNTRY","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPPT_ISSUED_CNTRY","type":"select","title":"Country/Authority that Issued Passport/Travel Document","order":6,"snapshot":true,"options":44},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPPT_ISSUED_IN_CITY","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPPT_ISSUED_IN_CITY","type":"text","title":"City","order":7,"maxLength":25,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPPT_ISSUED_IN_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPPT_ISSUED_IN_STATE","type":"text","title":"State/Province","order":8,"maxLength":25,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPPT_ISSUED_IN_CNTRY","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPPT_ISSUED_IN_CNTRY","type":"select","title":"Country/Region","order":9,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPPT_ISSUED_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPPT_ISSUED_DTEDay","type":"select","title":"Issuance Date","order":10,"snapshot":true,"options":5},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPPT_ISSUED_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPPT_ISSUED_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":11,"snapshot":true,"options":45},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPPT_ISSUEDYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPPT_ISSUEDYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":12,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPPT_EXPIRE_DTEDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPPT_EXPIRE_DTEDay","type":"select","title":"Expiration Date","order":13,"snapshot":true,"options":5},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPPT_EXPIRE_DTEMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPPT_EXPIRE_DTEMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":14,"snapshot":true,"options":45},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPPT_EXPIREYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPPT_EXPIREYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":15,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxPPT_EXPIRE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxPPT_EXPIRE_NA","type":"checkbox","title":"No Expiration","order":16,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblLOST_PPT_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblLOST_PPT_IND","type":"radio","title":"Have you ever lost a passport or had one stolen?","order":17,"maxLength":-1,"minLength":-1,"snapshot":true,"options":46},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPPT_BOOK_NUM","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPPT_BOOK_NUM","type":"text","title":"Passport Book Number","order":4,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPptOtherExpl","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPptOtherExpl","type":"textarea","title":"Explain","order":2,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLostPPT_ctl00_tbxLOST_PPT_NUM","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLostPPT$ctl00$tbxLOST_PPT_NUM","type":"text","title":"Passport/Travel Document Number","order":19,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLostPPT_ctl00_cbxLOST_PPT_NUM_UNKN_IND","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLostPPT$ctl00$cbxLOST_PPT_NUM_UNKN_IND","type":"checkbox","title":"Do Not Know","order":20,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLostPPT_ctl00_ddlLOST_PPT_NATL","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLostPPT$ctl00$ddlLOST_PPT_NATL","type":"select","title":"Country/Authority that Issued Passport/Travel Document","order":21,"snapshot":true,"options":44},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLostPPT_ctl00_tbxLOST_PPT_EXPL","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLostPPT$ctl00$tbxLOST_PPT_EXPL","type":"textarea","title":"Explain","order":22,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLostPPT_ctl01_tbxLOST_PPT_NUM","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLostPPT$ctl01$tbxLOST_PPT_NUM","type":"text","title":"Passport/Travel Document Number","order":21,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLostPPT_ctl01_cbxLOST_PPT_NUM_UNKN_IND","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLostPPT$ctl01$cbxLOST_PPT_NUM_UNKN_IND","type":"checkbox","title":"Do Not Know","order":22,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLostPPT_ctl01_ddlLOST_PPT_NATL","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLostPPT$ctl01$ddlLOST_PPT_NATL","type":"select","title":"Country/Authority that Issued Passport/Travel Document","order":23,"snapshot":true,"options":44},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLostPPT_ctl01_tbxLOST_PPT_EXPL","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLostPPT$ctl01$tbxLOST_PPT_EXPL","type":"textarea","title":"Explain","order":24,"maxLength":4000,"snapshot":true,"options":0}],"complete_uscontact.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxUS_POC_SURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxUS_POC_SURNAME","type":"text","title":"Surnames","order":1,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxUS_POC_GIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxUS_POC_GIVEN_NAME","type":"text","title":"Given Names","order":2,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxUS_POC_NAME_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxUS_POC_NAME_NA","type":"checkbox","title":"Do Not Know","order":3,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxUS_POC_ORG_NA_IND","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxUS_POC_ORG_NA_IND","type":"checkbox","title":"Do Not Know","order":5,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlUS_POC_REL_TO_APP","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlUS_POC_REL_TO_APP","type":"select","title":"Relationship to You","order":6,"snapshot":true,"options":47},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxUS_POC_ADDR_LN1","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxUS_POC_ADDR_LN1","type":"text","title":"U.S. Street Address (Line 1)","order":7,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxUS_POC_ADDR_LN2","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxUS_POC_ADDR_LN2","type":"text","title":"U.S. Street Address (Line 2)","order":8,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxUS_POC_ADDR_CITY","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxUS_POC_ADDR_CITY","type":"text","title":"City","order":9,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlUS_POC_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlUS_POC_ADDR_STATE","type":"select","title":"State","order":10,"snapshot":true,"options":24},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxUS_POC_ADDR_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxUS_POC_ADDR_POSTAL_CD","type":"text","title":"ZIP Code","order":11,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxUS_POC_HOME_TEL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxUS_POC_HOME_TEL","type":"text","title":"Phone Number","order":12,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexUS_POC_EMAIL_ADDR_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexUS_POC_EMAIL_ADDR_NA","type":"checkbox","title":"","order":14,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxUS_POC_ORGANIZATION","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxUS_POC_ORGANIZATION","type":"text","title":"Organization Name","order":4,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxUS_POC_EMAIL_ADDR","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxUS_POC_EMAIL_ADDR","type":"text","title":"Email Address","order":13,"maxLength":50,"minLength":-1,"snapshot":true,"options":0}],"complete_family1.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxFATHER_SURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxFATHER_SURNAME","type":"text","title":"Surnames","order":1,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxFATHER_SURNAME_UNK_IND","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxFATHER_SURNAME_UNK_IND","type":"checkbox","title":"Do Not Know","order":2,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxFATHER_GIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxFATHER_GIVEN_NAME","type":"text","title":"Given Names","order":3,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxFATHER_GIVEN_NAME_UNK_IND","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxFATHER_GIVEN_NAME_UNK_IND","type":"checkbox","title":"Do Not Know","order":4,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlFathersDOBDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlFathersDOBDay","type":"select","title":"","order":5,"snapshot":true,"options":5},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlFathersDOBMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlFathersDOBMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":6,"snapshot":true,"options":6},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxFathersDOBYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxFathersDOBYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":7,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxFATHER_DOB_UNK_IND","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxFATHER_DOB_UNK_IND","type":"checkbox","title":"Do Not Know","order":8,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblFATHER_LIVE_IN_US_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblFATHER_LIVE_IN_US_IND","type":"radio","title":"","order":9,"maxLength":-1,"minLength":-1,"snapshot":true,"options":48},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxMOTHER_SURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxMOTHER_SURNAME","type":"text","title":"Surnames","order":12,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxMOTHER_SURNAME_UNK_IND","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxMOTHER_SURNAME_UNK_IND","type":"checkbox","title":"Do Not Know","order":13,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxMOTHER_GIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxMOTHER_GIVEN_NAME","type":"text","title":"Given Names","order":14,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxMOTHER_GIVEN_NAME_UNK_IND","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxMOTHER_GIVEN_NAME_UNK_IND","type":"checkbox","title":"Do Not Know","order":15,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlMothersDOBDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlMothersDOBDay","type":"select","title":"","order":16,"snapshot":true,"options":5},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlMothersDOBMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlMothersDOBMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":17,"snapshot":true,"options":6},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxMothersDOBYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxMothersDOBYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":18,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxMOTHER_DOB_UNK_IND","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxMOTHER_DOB_UNK_IND","type":"checkbox","title":"Do Not Know","order":19,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblMOTHER_LIVE_IN_US_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblMOTHER_LIVE_IN_US_IND","type":"radio","title":"","order":20,"maxLength":-1,"minLength":-1,"snapshot":true,"options":49},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblUS_IMMED_RELATIVE_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblUS_IMMED_RELATIVE_IND","type":"radio","title":"","order":22,"maxLength":-1,"minLength":-1,"snapshot":true,"options":50},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlUSRelatives_ctl00_tbxUS_REL_SURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dlUSRelatives$ctl00$tbxUS_REL_SURNAME","type":"text","title":"Surnames","order":23,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlUSRelatives_ctl00_tbxUS_REL_GIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dlUSRelatives$ctl00$tbxUS_REL_GIVEN_NAME","type":"text","title":"Given Names","order":24,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlUSRelatives_ctl00_ddlUS_REL_TYPE","name":"ctl00$SiteContentPlaceHolder$FormView1$dlUSRelatives$ctl00$ddlUS_REL_TYPE","type":"select","title":"Relationship to You","order":25,"snapshot":true,"options":51},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dlUSRelatives_ctl00_ddlUS_REL_STATUS","name":"ctl00$SiteContentPlaceHolder$FormView1$dlUSRelatives$ctl00$ddlUS_REL_STATUS","type":"select","title":"Relative's Status","order":26,"snapshot":true,"options":52},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblUS_OTHER_RELATIVE_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblUS_OTHER_RELATIVE_IND","type":"radio","title":"","order":24,"maxLength":-1,"minLength":-1,"snapshot":true,"options":53},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlFATHER_US_STATUS","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlFATHER_US_STATUS","type":"select","title":"Father's Status","order":11,"snapshot":true,"options":52},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlMOTHER_US_STATUS","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlMOTHER_US_STATUS","type":"select","title":"Mother's Status","order":25,"snapshot":true,"options":52}],"complete_family2.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSpouseSurname","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSpouseSurname","type":"text","title":"Spouse's Surnames","order":1,"maxLength":33,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSpouseGivenName","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSpouseGivenName","type":"text","title":"Spouse's Given Names","order":2,"maxLength":33,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlDOBDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlDOBDay","type":"select","title":"","order":3,"options":5},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlDOBMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlDOBMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":4,"options":6},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDOBYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDOBYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":5,"maxLength":4,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlSpouseNatDropDownList","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlSpouseNatDropDownList","type":"select","title":"Spouse's Country/Region of Origin (Nationality)","order":6,"options":54},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSpousePOBCity","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSpousePOBCity","type":"text","title":"City","order":7,"maxLength":20,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbexSPOUSE_POB_CITY_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbexSPOUSE_POB_CITY_NA","type":"checkbox","title":"Do Not Know","order":8,"maxLength":-1,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlSpousePOBCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlSpousePOBCountry","type":"select","title":"Country/Region","order":9,"options":7},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlSpouseAddressType","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlSpouseAddressType","type":"select","title":"Spouse's Address","order":10,"options":55}],"complete_workeducation1.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlPresentOccupation","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlPresentOccupation","type":"select","title":"Primary Occupation","order":1,"snapshot":true,"options":56},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxEmpSchName","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxEmpSchName","type":"text","title":"Present Employer or School Name","order":3,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxEmpSchAddr1","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxEmpSchAddr1","type":"text","title":"Street Address (Line 1)","order":4,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxEmpSchAddr2","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxEmpSchAddr2","type":"text","title":"Street Address (Line 2)","order":5,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxEmpSchCity","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxEmpSchCity","type":"text","title":"City","order":6,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxWORK_EDUC_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxWORK_EDUC_ADDR_STATE","type":"text","title":"State/Province","order":7,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxWORK_EDUC_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxWORK_EDUC_ADDR_STATE_NA","type":"checkbox","title":"","order":8,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxWORK_EDUC_ADDR_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxWORK_EDUC_ADDR_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":9,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxWORK_EDUC_ADDR_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxWORK_EDUC_ADDR_POSTAL_CD_NA","type":"checkbox","title":"","order":10,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxWORK_EDUC_TEL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxWORK_EDUC_TEL","type":"text","title":"Phone Number","order":11,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlEmpSchCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlEmpSchCountry","type":"select","title":"Country/Region","order":12,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlEmpDateFromDay","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlEmpDateFromDay","type":"select","title":"","order":13,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlEmpDateFromMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlEmpDateFromMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":14,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxEmpDateFromYear","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxEmpDateFromYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":15,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxCURR_MONTHLY_SALARY","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxCURR_MONTHLY_SALARY","type":"text","title":"Monthly Income in Local Currency (if employed)","order":16,"maxLength":15,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_cbxCURR_MONTHLY_SALARY_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$cbxCURR_MONTHLY_SALARY_NA","type":"checkbox","title":"","order":17,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDescribeDuties","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDescribeDuties","type":"textarea","title":"Briefly describe your duties:","order":18,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxExplainOtherPresentOccupation","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxExplainOtherPresentOccupation","type":"textarea","title":"Specify Other","order":2,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxEducation","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxEducation","type":"text","title":"Education Degrees, Licenses, or Alternative Credentials for your Profession","order":2,"maxLength":50,"minLength":-1,"options":0}],"complete_workeducation2.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPreviouslyEmployed_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPreviouslyEmployed","type":"radio","title":"","order":1,"maxLength":-1,"minLength":-1,"snapshot":true,"options":57},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbEmployerName","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbEmployerName","type":"text","title":"Employer Name","order":3,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbEmployerStreetAddress1","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbEmployerStreetAddress1","type":"text","title":"Employer Street Address (Line 1)","order":4,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbEmployerStreetAddress2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbEmployerStreetAddress2","type":"text","title":"Employer Street Address (Line 2)","order":5,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbEmployerCity","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbEmployerCity","type":"text","title":"City","order":6,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbxPREV_EMPL_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbxPREV_EMPL_ADDR_STATE","type":"text","title":"State/Province","order":7,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_cbxPREV_EMPL_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$cbxPREV_EMPL_ADDR_STATE_NA","type":"checkbox","title":"","order":8,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbxPREV_EMPL_ADDR_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbxPREV_EMPL_ADDR_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":9,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_cbxPREV_EMPL_ADDR_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$cbxPREV_EMPL_ADDR_POSTAL_CD_NA","type":"checkbox","title":"","order":10,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_DropDownList2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$DropDownList2","type":"select","title":"Country/Region","order":11,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbEmployerPhone","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbEmployerPhone","type":"text","title":"Telephone Number","order":12,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbJobTitle","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbJobTitle","type":"text","title":"Job Title","order":13,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_cbxSupervisorSurname_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$cbxSupervisorSurname_NA","type":"checkbox","title":"Do Not Know","order":15,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_cbxSupervisorGivenName_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$cbxSupervisorGivenName_NA","type":"checkbox","title":"Do Not Know","order":17,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_ddlEmpDateFromDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$ddlEmpDateFromDay","type":"select","title":"","order":18,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_ddlEmpDateFromMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$ddlEmpDateFromMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":19,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbxEmpDateFromYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbxEmpDateFromYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":20,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_ddlEmpDateToDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$ddlEmpDateToDay","type":"select","title":"","order":21,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_ddlEmpDateToMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$ddlEmpDateToMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":22,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbxEmpDateToYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbxEmpDateToYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":23,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbDescribeDuties","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbDescribeDuties","type":"textarea","title":"Briefly describe your duties:","order":24,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbEmployerName","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbEmployerName","type":"text","title":"Employer Name","order":25,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbEmployerStreetAddress1","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbEmployerStreetAddress1","type":"text","title":"Employer Street Address (Line 1)","order":26,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbEmployerStreetAddress2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbEmployerStreetAddress2","type":"text","title":"Employer Street Address (Line 2)","order":27,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbEmployerCity","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbEmployerCity","type":"text","title":"City","order":28,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbxPREV_EMPL_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbxPREV_EMPL_ADDR_STATE","type":"text","title":"State/Province","order":29,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_cbxPREV_EMPL_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$cbxPREV_EMPL_ADDR_STATE_NA","type":"checkbox","title":"","order":30,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbxPREV_EMPL_ADDR_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbxPREV_EMPL_ADDR_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":31,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_cbxPREV_EMPL_ADDR_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$cbxPREV_EMPL_ADDR_POSTAL_CD_NA","type":"checkbox","title":"","order":32,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_DropDownList2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$DropDownList2","type":"select","title":"Country/Region","order":33,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbEmployerPhone","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbEmployerPhone","type":"text","title":"Telephone Number","order":34,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbJobTitle","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbJobTitle","type":"text","title":"Job Title","order":35,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_cbxSupervisorSurname_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$cbxSupervisorSurname_NA","type":"checkbox","title":"Do Not Know","order":37,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_cbxSupervisorGivenName_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$cbxSupervisorGivenName_NA","type":"checkbox","title":"Do Not Know","order":39,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_ddlEmpDateFromDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$ddlEmpDateFromDay","type":"select","title":"","order":40,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_ddlEmpDateFromMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$ddlEmpDateFromMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":41,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbxEmpDateFromYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbxEmpDateFromYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":42,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_ddlEmpDateToDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$ddlEmpDateToDay","type":"select","title":"","order":43,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_ddlEmpDateToMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$ddlEmpDateToMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":44,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbxEmpDateToYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbxEmpDateToYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":45,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbDescribeDuties","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbDescribeDuties","type":"textarea","title":"Briefly describe your duties:","order":46,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblOtherEduc_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblOtherEduc","type":"radio","title":"","order":47,"maxLength":-1,"minLength":-1,"snapshot":true,"options":58},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_tbxSchoolName","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$tbxSchoolName","type":"text","title":"Name of Institution","order":49,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_tbxSchoolAddr1","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$tbxSchoolAddr1","type":"text","title":"Street Address (Line 1)","order":50,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_tbxSchoolAddr2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$tbxSchoolAddr2","type":"text","title":"Street Address (Line 2)","order":51,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_tbxSchoolCity","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$tbxSchoolCity","type":"text","title":"City","order":52,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_tbxEDUC_INST_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$tbxEDUC_INST_ADDR_STATE","type":"text","title":"State/Province","order":53,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_cbxEDUC_INST_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$cbxEDUC_INST_ADDR_STATE_NA","type":"checkbox","title":"","order":54,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_cbxEDUC_INST_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$cbxEDUC_INST_POSTAL_CD_NA","type":"checkbox","title":"","order":56,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_ddlSchoolCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$ddlSchoolCountry","type":"select","title":"Country/Region","order":57,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_tbxSchoolCourseOfStudy","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$tbxSchoolCourseOfStudy","type":"text","title":"Course of Study","order":58,"maxLength":66,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_ddlSchoolFromDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$ddlSchoolFromDay","type":"select","title":"","order":59,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_ddlSchoolFromMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$ddlSchoolFromMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":60,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_tbxSchoolFromYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$tbxSchoolFromYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":61,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_ddlSchoolToDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$ddlSchoolToDay","type":"select","title":"","order":62,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_ddlSchoolToMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$ddlSchoolToMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":63,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_tbxSchoolToYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$tbxSchoolToYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":64,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_tbxSchoolName","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$tbxSchoolName","type":"text","title":"Name of Institution","order":65,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_tbxSchoolAddr1","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$tbxSchoolAddr1","type":"text","title":"Street Address (Line 1)","order":66,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_tbxSchoolAddr2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$tbxSchoolAddr2","type":"text","title":"Street Address (Line 2)","order":67,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_tbxSchoolCity","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$tbxSchoolCity","type":"text","title":"City","order":68,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_tbxEDUC_INST_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$tbxEDUC_INST_ADDR_STATE","type":"text","title":"State/Province","order":69,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_cbxEDUC_INST_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$cbxEDUC_INST_ADDR_STATE_NA","type":"checkbox","title":"","order":70,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_tbxEDUC_INST_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$tbxEDUC_INST_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":71,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_cbxEDUC_INST_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$cbxEDUC_INST_POSTAL_CD_NA","type":"checkbox","title":"","order":72,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_ddlSchoolCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$ddlSchoolCountry","type":"select","title":"Country/Region","order":73,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_tbxSchoolCourseOfStudy","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$tbxSchoolCourseOfStudy","type":"text","title":"Course of Study","order":74,"maxLength":66,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_ddlSchoolFromDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$ddlSchoolFromDay","type":"select","title":"","order":75,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_ddlSchoolFromMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$ddlSchoolFromMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":76,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_tbxSchoolFromYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$tbxSchoolFromYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":77,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_ddlSchoolToDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$ddlSchoolToDay","type":"select","title":"","order":78,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_ddlSchoolToMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$ddlSchoolToMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":79,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl01_tbxSchoolToYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl01$tbxSchoolToYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":80,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl00_tbxEDUC_INST_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl00$tbxEDUC_INST_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":55,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbSupervisorSurname","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbSupervisorSurname","type":"text","title":"Supervisor's Surname","order":14,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl00_tbSupervisorGivenName","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl00$tbSupervisorGivenName","type":"text","title":"Supervisor's Given Names","order":16,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbSupervisorSurname","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbSupervisorSurname","type":"text","title":"Supervisor's Surname","order":36,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEmpl_ctl01_tbSupervisorGivenName","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEmpl$ctl01$tbSupervisorGivenName","type":"text","title":"Supervisor's Given Names","order":38,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_tbxSchoolName","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$tbxSchoolName","type":"text","title":"Name of Institution","order":81,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_tbxSchoolAddr1","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$tbxSchoolAddr1","type":"text","title":"Street Address (Line 1)","order":82,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_tbxSchoolAddr2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$tbxSchoolAddr2","type":"text","title":"Street Address (Line 2)","order":83,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_tbxSchoolCity","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$tbxSchoolCity","type":"text","title":"City","order":84,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_tbxEDUC_INST_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$tbxEDUC_INST_ADDR_STATE","type":"text","title":"State/Province","order":85,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_cbxEDUC_INST_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$cbxEDUC_INST_ADDR_STATE_NA","type":"checkbox","title":"","order":86,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_tbxEDUC_INST_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$tbxEDUC_INST_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":87,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_cbxEDUC_INST_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$cbxEDUC_INST_POSTAL_CD_NA","type":"checkbox","title":"","order":88,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_ddlSchoolCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$ddlSchoolCountry","type":"select","title":"Country/Region","order":89,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_tbxSchoolCourseOfStudy","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$tbxSchoolCourseOfStudy","type":"text","title":"Course of Study","order":90,"maxLength":66,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_ddlSchoolFromDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$ddlSchoolFromDay","type":"select","title":"","order":91,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_ddlSchoolFromMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$ddlSchoolFromMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":92,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_tbxSchoolFromYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$tbxSchoolFromYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":93,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_ddlSchoolToDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$ddlSchoolToDay","type":"select","title":"","order":94,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_ddlSchoolToMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$ddlSchoolToMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":95,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl02_tbxSchoolToYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl02$tbxSchoolToYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":96,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_tbxSchoolName","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$tbxSchoolName","type":"text","title":"Name of Institution","order":94,"maxLength":75,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_tbxSchoolAddr1","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$tbxSchoolAddr1","type":"text","title":"Street Address (Line 1)","order":95,"maxLength":40,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_tbxSchoolAddr2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$tbxSchoolAddr2","type":"text","title":"Street Address (Line 2)","order":96,"maxLength":40,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_tbxSchoolCity","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$tbxSchoolCity","type":"text","title":"City","order":97,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_tbxEDUC_INST_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$tbxEDUC_INST_ADDR_STATE","type":"text","title":"State/Province","order":98,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_cbxEDUC_INST_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$cbxEDUC_INST_ADDR_STATE_NA","type":"checkbox","title":"","order":99,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_tbxEDUC_INST_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$tbxEDUC_INST_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":100,"maxLength":10,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_cbxEDUC_INST_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$cbxEDUC_INST_POSTAL_CD_NA","type":"checkbox","title":"","order":101,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_ddlSchoolCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$ddlSchoolCountry","type":"select","title":"Country/Region","order":102,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_tbxSchoolCourseOfStudy","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$tbxSchoolCourseOfStudy","type":"text","title":"Course of Study","order":103,"maxLength":66,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_ddlSchoolFromDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$ddlSchoolFromDay","type":"select","title":"","order":104,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_ddlSchoolFromMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$ddlSchoolFromMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":105,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_tbxSchoolFromYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$tbxSchoolFromYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":106,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_ddlSchoolToDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$ddlSchoolToDay","type":"select","title":"","order":107,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_ddlSchoolToMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$ddlSchoolToMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":108,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl03_tbxSchoolToYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl03$tbxSchoolToYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":109,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_tbxSchoolName","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$tbxSchoolName","type":"text","title":"Name of Institution","order":110,"maxLength":75,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_tbxSchoolAddr1","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$tbxSchoolAddr1","type":"text","title":"Street Address (Line 1)","order":111,"maxLength":40,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_tbxSchoolAddr2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$tbxSchoolAddr2","type":"text","title":"Street Address (Line 2)","order":112,"maxLength":40,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_tbxSchoolCity","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$tbxSchoolCity","type":"text","title":"City","order":113,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_tbxEDUC_INST_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$tbxEDUC_INST_ADDR_STATE","type":"text","title":"State/Province","order":114,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_cbxEDUC_INST_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$cbxEDUC_INST_ADDR_STATE_NA","type":"checkbox","title":"","order":115,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_tbxEDUC_INST_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$tbxEDUC_INST_POSTAL_CD","type":"text","title":"Postal Zone/ZIP Code","order":116,"maxLength":10,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_cbxEDUC_INST_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$cbxEDUC_INST_POSTAL_CD_NA","type":"checkbox","title":"","order":117,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_ddlSchoolCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$ddlSchoolCountry","type":"select","title":"Country/Region","order":118,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_tbxSchoolCourseOfStudy","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$tbxSchoolCourseOfStudy","type":"text","title":"Course of Study","order":119,"maxLength":66,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_ddlSchoolFromDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$ddlSchoolFromDay","type":"select","title":"","order":120,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_ddlSchoolFromMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$ddlSchoolFromMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":121,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_tbxSchoolFromYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$tbxSchoolFromYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":122,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_ddlSchoolToDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$ddlSchoolToDay","type":"select","title":"","order":123,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_ddlSchoolToMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$ddlSchoolToMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":124,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlPrevEduc_ctl04_tbxSchoolToYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlPrevEduc$ctl04$tbxSchoolToYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":125,"maxLength":4,"snapshot":true,"options":0}],"complete_workeducation3.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblCLAN_TRIBE_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblCLAN_TRIBE_IND","type":"radio","title":"","order":1,"maxLength":-1,"minLength":-1,"snapshot":true,"options":59},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLANGUAGES_ctl00_tbxLANGUAGE_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLANGUAGES$ctl00$tbxLANGUAGE_NAME","type":"text","title":"Language Name","order":3,"maxLength":66,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblCOUNTRIES_VISITED_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblCOUNTRIES_VISITED_IND","type":"radio","title":"","order":7,"maxLength":-1,"minLength":-1,"snapshot":true,"options":60},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlCountriesVisited_ctl00_ddlCOUNTRIES_VISITED","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlCountriesVisited$ctl00$ddlCOUNTRIES_VISITED","type":"select","title":"Country/Region","order":9,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlCountriesVisited_ctl01_ddlCOUNTRIES_VISITED","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlCountriesVisited$ctl01$ddlCOUNTRIES_VISITED","type":"select","title":"Country/Region","order":10,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlCountriesVisited_ctl02_ddlCOUNTRIES_VISITED","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlCountriesVisited$ctl02$ddlCOUNTRIES_VISITED","type":"select","title":"Country/Region","order":11,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlCountriesVisited_ctl03_ddlCOUNTRIES_VISITED","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlCountriesVisited$ctl03$ddlCOUNTRIES_VISITED","type":"select","title":"Country/Region","order":12,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblORGANIZATION_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblORGANIZATION_IND","type":"radio","title":"","order":14,"maxLength":-1,"minLength":-1,"snapshot":true,"options":61},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblSPECIALIZED_SKILLS_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblSPECIALIZED_SKILLS_IND","type":"radio","title":"","order":16,"maxLength":-1,"minLength":-1,"snapshot":true,"options":62},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSPECIALIZED_SKILLS_EXPL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSPECIALIZED_SKILLS_EXPL","type":"textarea","title":"Explain","order":18,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblMILITARY_SERVICE_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblMILITARY_SERVICE_IND","type":"radio","title":"","order":19,"maxLength":-1,"minLength":-1,"snapshot":true,"options":63},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_ddlMILITARY_SVC_CNTRY","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$ddlMILITARY_SVC_CNTRY","type":"select","title":"Name of Country/Region","order":17,"snapshot":true,"options":54},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_tbxMILITARY_SVC_BRANCH","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$tbxMILITARY_SVC_BRANCH","type":"text","title":"Branch of Service","order":18,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_tbxMILITARY_SVC_RANK","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$tbxMILITARY_SVC_RANK","type":"text","title":"Rank/Position","order":19,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_tbxMILITARY_SVC_SPECIALTY","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$tbxMILITARY_SVC_SPECIALTY","type":"text","title":"Military Specialty","order":20,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_ddlMILITARY_SVC_FROMDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$ddlMILITARY_SVC_FROMDay","type":"select","title":"","order":21,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_ddlMILITARY_SVC_FROMMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$ddlMILITARY_SVC_FROMMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":22,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_tbxMILITARY_SVC_FROMYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$tbxMILITARY_SVC_FROMYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":23,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_ddlMILITARY_SVC_TODay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$ddlMILITARY_SVC_TODay","type":"select","title":"","order":24,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_ddlMILITARY_SVC_TOMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$ddlMILITARY_SVC_TOMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":25,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl00_tbxMILITARY_SVC_TOYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl00$tbxMILITARY_SVC_TOYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":26,"maxLength":4,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblINSURGENT_ORG_IND_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblINSURGENT_ORG_IND","type":"radio","title":"","order":27,"maxLength":-1,"minLength":-1,"snapshot":true,"options":64},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxINSURGENT_ORG_EXPL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxINSURGENT_ORG_EXPL","type":"textarea","title":"Explain","order":29,"maxLength":4000,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlCountriesVisited_ctl04_ddlCOUNTRIES_VISITED","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlCountriesVisited$ctl04$ddlCOUNTRIES_VISITED","type":"select","title":"Country/Region","order":13,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLANGUAGES_ctl01_tbxLANGUAGE_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLANGUAGES$ctl01$tbxLANGUAGE_NAME","type":"text","title":"Language Name","order":4,"maxLength":66,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLANGUAGES_ctl02_tbxLANGUAGE_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLANGUAGES$ctl02$tbxLANGUAGE_NAME","type":"text","title":"Language Name","order":5,"maxLength":66,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlLANGUAGES_ctl03_tbxLANGUAGE_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlLANGUAGES$ctl03$tbxLANGUAGE_NAME","type":"text","title":"Language Name","order":6,"maxLength":66,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxCLAN_TRIBE_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxCLAN_TRIBE_NAME","type":"text","title":"Clan or Tribe Name","order":27,"maxLength":80,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlORGANIZATIONS_ctl00_tbxORGANIZATION_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlORGANIZATIONS$ctl00$tbxORGANIZATION_NAME","type":"text","title":"Organization Name","order":28,"maxLength":66,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_ddlMILITARY_SVC_CNTRY","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$ddlMILITARY_SVC_CNTRY","type":"select","title":"Name of Country/Region","order":29,"snapshot":true,"options":54},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_tbxMILITARY_SVC_BRANCH","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$tbxMILITARY_SVC_BRANCH","type":"text","title":"Branch of Service","order":30,"maxLength":40,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_tbxMILITARY_SVC_RANK","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$tbxMILITARY_SVC_RANK","type":"text","title":"Rank/Position","order":31,"maxLength":40,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_tbxMILITARY_SVC_SPECIALTY","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$tbxMILITARY_SVC_SPECIALTY","type":"text","title":"Military Specialty","order":32,"maxLength":40,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_ddlMILITARY_SVC_FROMDay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$ddlMILITARY_SVC_FROMDay","type":"select","title":"","order":33,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_ddlMILITARY_SVC_FROMMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$ddlMILITARY_SVC_FROMMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":34,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_tbxMILITARY_SVC_FROMYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$tbxMILITARY_SVC_FROMYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":35,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_ddlMILITARY_SVC_TODay","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$ddlMILITARY_SVC_TODay","type":"select","title":"","order":36,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_ddlMILITARY_SVC_TOMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$ddlMILITARY_SVC_TOMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":37,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlMILITARY_SERVICE_ctl01_tbxMILITARY_SVC_TOYear","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlMILITARY_SERVICE$ctl01$tbxMILITARY_SVC_TOYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":38,"maxLength":4,"snapshot":true,"options":0}],"complete_securityandbackground1.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblDisease_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblDisease","type":"radio","title":"","order":1,"maxLength":-1,"minLength":-1,"options":65},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDisease","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDisease","type":"textarea","title":"Explain","order":3,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblDisorder_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblDisorder","type":"radio","title":"","order":4,"maxLength":-1,"minLength":-1,"options":66},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDisorder","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDisorder","type":"textarea","title":"Explain","order":6,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblDruguser_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblDruguser","type":"radio","title":"","order":7,"maxLength":-1,"minLength":-1,"options":67},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDruguser","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDruguser","type":"textarea","title":"Explain","order":9,"maxLength":4000,"minLength":-1,"options":0}],"complete_securityandbackground2.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblArrested_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblArrested","type":"radio","title":"","order":1,"maxLength":-1,"minLength":-1,"options":68},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxArrested","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxArrested","type":"textarea","title":"Explain","order":3,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblControlledSubstances_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblControlledSubstances","type":"radio","title":"","order":4,"maxLength":-1,"minLength":-1,"options":69},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxControlledSubstances","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxControlledSubstances","type":"textarea","title":"Explain","order":6,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblProstitution_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblProstitution","type":"radio","title":"","order":7,"maxLength":-1,"minLength":-1,"options":70},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxProstitution","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxProstitution","type":"textarea","title":"Explain","order":9,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblMoneyLaundering_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblMoneyLaundering","type":"radio","title":"","order":10,"maxLength":-1,"minLength":-1,"options":71},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxMoneyLaundering","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxMoneyLaundering","type":"textarea","title":"Explain","order":12,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblHumanTrafficking_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblHumanTrafficking","type":"radio","title":"","order":13,"maxLength":-1,"minLength":-1,"options":72},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxHumanTrafficking","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxHumanTrafficking","type":"textarea","title":"Explain","order":15,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblAssistedSevereTrafficking_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblAssistedSevereTrafficking","type":"radio","title":"","order":16,"maxLength":-1,"minLength":-1,"options":73},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxAssistedSevereTrafficking","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxAssistedSevereTrafficking","type":"textarea","title":"Explain","order":18,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblHumanTraffickingRelated_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblHumanTraffickingRelated","type":"radio","title":"","order":19,"maxLength":-1,"minLength":-1,"options":74},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxHumanTraffickingRelated","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxHumanTraffickingRelated","type":"textarea","title":"Explain","order":21,"maxLength":4000,"minLength":-1,"options":0}],"complete_securityandbackground3.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblIllegalActivity_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblIllegalActivity","type":"radio","title":"","order":1,"maxLength":-1,"minLength":-1,"options":75},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxIllegalActivity","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxIllegalActivity","type":"textarea","title":"Explain","order":3,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblTerroristActivity_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblTerroristActivity","type":"radio","title":"","order":4,"maxLength":-1,"minLength":-1,"options":76},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxTerroristActivity","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxTerroristActivity","type":"textarea","title":"Explain","order":6,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblTerroristSupport_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblTerroristSupport","type":"radio","title":"","order":7,"maxLength":-1,"minLength":-1,"options":77},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxTerroristSupport","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxTerroristSupport","type":"textarea","title":"Explain","order":9,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblTerroristOrg_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblTerroristOrg","type":"radio","title":"","order":10,"maxLength":-1,"minLength":-1,"options":78},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxTerroristOrg","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxTerroristOrg","type":"textarea","title":"Explain","order":12,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblTerroristRel_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblTerroristRel","type":"radio","title":"","order":13,"maxLength":-1,"minLength":-1,"options":79},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxTerroristRel","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxTerroristRel","type":"textarea","title":"Explain","order":15,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblGenocide_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblGenocide","type":"radio","title":"","order":16,"maxLength":-1,"minLength":-1,"options":80},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxGenocide","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxGenocide","type":"textarea","title":"Explain","order":18,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblTorture_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblTorture","type":"radio","title":"","order":19,"maxLength":-1,"minLength":-1,"options":81},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxTorture","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxTorture","type":"textarea","title":"Explain","order":21,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblExViolence_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblExViolence","type":"radio","title":"","order":22,"maxLength":-1,"minLength":-1,"options":82},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxExViolence","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxExViolence","type":"textarea","title":"Explain","order":24,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblChildSoldier_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblChildSoldier","type":"radio","title":"","order":25,"maxLength":-1,"minLength":-1,"options":83},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxChildSoldier","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxChildSoldier","type":"textarea","title":"Explain","order":27,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblReligiousFreedom_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblReligiousFreedom","type":"radio","title":"","order":28,"maxLength":-1,"minLength":-1,"options":84},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxReligiousFreedom","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxReligiousFreedom","type":"textarea","title":"Explain","order":30,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblPopulationControls_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblPopulationControls","type":"radio","title":"","order":31,"maxLength":-1,"minLength":-1,"options":85},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPopulationControls","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPopulationControls","type":"textarea","title":"Explain","order":33,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblTransplant_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblTransplant","type":"radio","title":"","order":34,"maxLength":-1,"minLength":-1,"options":86},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxTransplant","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxTransplant","type":"textarea","title":"Explain","order":36,"maxLength":4000,"minLength":-1,"options":0}],"complete_securityandbackground4.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblImmigrationFraud_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblImmigrationFraud","type":"radio","title":"","order":1,"maxLength":-1,"minLength":-1,"options":87},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxImmigrationFraud","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxImmigrationFraud","type":"textarea","title":"Explain","order":3,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblDeport_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblDeport","type":"radio","title":"","order":4,"maxLength":-1,"minLength":-1,"options":88},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxDeport_EXPL","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxDeport_EXPL","type":"textarea","title":"Explain","order":6,"maxLength":4000,"minLength":-1,"options":0}],"complete_securityandbackground5.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblChildCustody_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblChildCustody","type":"radio","title":"","order":1,"maxLength":-1,"minLength":-1,"options":89},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxChildCustody","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxChildCustody","type":"textarea","title":"Explain","order":3,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblVotingViolation_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblVotingViolation","type":"radio","title":"","order":4,"maxLength":-1,"minLength":-1,"options":90},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxVotingViolation","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxVotingViolation","type":"textarea","title":"Explain","order":6,"maxLength":4000,"minLength":-1,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_rblRenounceExp_0","name":"ctl00$SiteContentPlaceHolder$FormView1$rblRenounceExp","type":"radio","title":"","order":7,"maxLength":-1,"minLength":-1,"options":91},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxRenounceExp","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxRenounceExp","type":"textarea","title":"Explain","order":9,"maxLength":4000,"minLength":-1,"options":0}],"complete_exchangevisitoraddcontact.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_tbxADD_POC_SURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$tbxADD_POC_SURNAME","type":"text","title":"","order":1,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_tbxADD_POC_GIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$tbxADD_POC_GIVEN_NAME","type":"text","title":"","order":2,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_tbxADD_POC_ADDR_LN1","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$tbxADD_POC_ADDR_LN1","type":"text","title":"","order":3,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_tbxADD_POC_ADDR_LN2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$tbxADD_POC_ADDR_LN2","type":"text","title":"","order":4,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_tbxADD_POC_ADDR_CITY","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$tbxADD_POC_ADDR_CITY","type":"text","title":"","order":5,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_tbxADD_POC_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$tbxADD_POC_ADDR_STATE","type":"text","title":"","order":6,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_cbxADD_POC_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$cbxADD_POC_ADDR_STATE_NA","type":"checkbox","title":"","order":7,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_tbxADD_POC_ADDR_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$tbxADD_POC_ADDR_POSTAL_CD","type":"text","title":"","order":8,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_cbxADD_POC_ADDR_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$cbxADD_POC_ADDR_POSTAL_CD_NA","type":"checkbox","title":"","order":9,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_ddlADD_POC_ADDR_CTRY","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$ddlADD_POC_ADDR_CTRY","type":"select","title":"","order":10,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_tbxADD_POC_TEL","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$tbxADD_POC_TEL","type":"text","title":"","order":11,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_cbxADD_POC_TEL_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$cbxADD_POC_TEL_NA","type":"checkbox","title":"","order":12,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_tbxADD_POC_EMAIL_ADDR","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$tbxADD_POC_EMAIL_ADDR","type":"text","title":"","order":13,"maxLength":50,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl00_cbxADD_POC_EMAIL_ADDR_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl00$cbxADD_POC_EMAIL_ADDR_NA","type":"checkbox","title":"","order":14,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_tbxADD_POC_SURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$tbxADD_POC_SURNAME","type":"text","title":"","order":15,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_tbxADD_POC_GIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$tbxADD_POC_GIVEN_NAME","type":"text","title":"","order":16,"maxLength":33,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_tbxADD_POC_ADDR_LN1","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$tbxADD_POC_ADDR_LN1","type":"text","title":"","order":17,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_tbxADD_POC_ADDR_LN2","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$tbxADD_POC_ADDR_LN2","type":"text","title":"","order":18,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_tbxADD_POC_ADDR_CITY","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$tbxADD_POC_ADDR_CITY","type":"text","title":"","order":19,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_tbxADD_POC_ADDR_STATE","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$tbxADD_POC_ADDR_STATE","type":"text","title":"","order":20,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_cbxADD_POC_ADDR_STATE_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$cbxADD_POC_ADDR_STATE_NA","type":"checkbox","title":"","order":21,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_tbxADD_POC_ADDR_POSTAL_CD","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$tbxADD_POC_ADDR_POSTAL_CD","type":"text","title":"","order":22,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_cbxADD_POC_ADDR_POSTAL_CD_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$cbxADD_POC_ADDR_POSTAL_CD_NA","type":"checkbox","title":"","order":23,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_ddlADD_POC_ADDR_CTRY","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$ddlADD_POC_ADDR_CTRY","type":"select","title":"","order":24,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_tbxADD_POC_TEL","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$tbxADD_POC_TEL","type":"text","title":"","order":25,"maxLength":15,"minLength":5,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_cbxADD_POC_TEL_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$cbxADD_POC_TEL_NA","type":"checkbox","title":"","order":26,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_tbxADD_POC_EMAIL_ADDR","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$tbxADD_POC_EMAIL_ADDR","type":"text","title":"","order":27,"maxLength":50,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_dtlStudentAddPOC_ctl01_cbxADD_POC_EMAIL_ADDR_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$dtlStudentAddPOC$ctl01$cbxADD_POC_EMAIL_ADDR_NA","type":"checkbox","title":"","order":28,"maxLength":-1,"minLength":-1,"snapshot":true,"options":0}],"complete_exchangevisitorstudentvisa.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSevisID","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSevisID","type":"text","title":"","order":1,"maxLength":11,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxNameOfSchool","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxNameOfSchool","type":"text","title":"","order":2,"maxLength":75,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSchoolCourseOfStudy","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSchoolCourseOfStudy","type":"text","title":"","order":3,"maxLength":66,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSchoolStreetAddress1","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSchoolStreetAddress1","type":"text","title":"","order":4,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSchoolStreetAddress2","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSchoolStreetAddress2","type":"text","title":"","order":5,"maxLength":40,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSchoolCity","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSchoolCity","type":"text","title":"","order":6,"maxLength":20,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_ddlSchoolState","name":"ctl00$SiteContentPlaceHolder$FormView1$ddlSchoolState","type":"select","title":"","order":7,"snapshot":true,"options":24},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxSchoolZIPCode","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxSchoolZIPCode","type":"text","title":"","order":8,"maxLength":10,"minLength":-1,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxPrincipalSevisID","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxPrincipalSevisID","type":"text","title":"","order":8,"maxLength":11,"snapshot":true,"options":0}],"complete_family4.aspx":[{"id":"ctl00_SiteContentPlaceHolder_FormView1_tbxNumberOfPrevSpouses","name":"ctl00$SiteContentPlaceHolder$FormView1$tbxNumberOfPrevSpouses","type":"text","title":"Number of Former Spouses:","order":0,"maxLength":2,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_tbxSURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$tbxSURNAME","type":"text","title":"Surnames","order":1,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_tbxGIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$tbxGIVEN_NAME","type":"text","title":"Given Names","order":2,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_ddlDOBDay","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$ddlDOBDay","type":"select","title":"","order":3,"snapshot":true,"options":5},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_ddlDOBMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$ddlDOBMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":4,"snapshot":true,"options":6},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_tbxDOBYear","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$tbxDOBYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":5,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_ddlSpouseNatDropDownList","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$ddlSpouseNatDropDownList","type":"select","title":"","order":6,"snapshot":true,"options":54},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_tbxSpousePOBCity","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$tbxSpousePOBCity","type":"text","title":"","order":7,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_cbxSPOUSE_POB_CITY_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$cbxSPOUSE_POB_CITY_NA","type":"checkbox","title":"Do Not Know","order":8,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_ddlSpousePOBCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$ddlSpousePOBCountry","type":"select","title":"","order":9,"snapshot":true,"options":7},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_ddlDomDay","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$ddlDomDay","type":"select","title":"","order":10,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_ddlDomMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$ddlDomMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":11,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_txtDomYear","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$txtDomYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":12,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_ddlDomEndDay","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$ddlDomEndDay","type":"select","title":"","order":13,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_ddlDomEndMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$ddlDomEndMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":14,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_txtDomEndYear","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$txtDomEndYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":15,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_tbxHowMarriageEnded","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$tbxHowMarriageEnded","type":"textarea","title":"","order":16,"maxLength":4000,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl00_ddlMarriageEnded_CNTRY","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl00$ddlMarriageEnded_CNTRY","type":"select","title":"Country/Region Marriage was Terminated","order":17,"snapshot":true,"options":13},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_tbxSURNAME","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$tbxSURNAME","type":"text","title":"Surnames","order":18,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_tbxGIVEN_NAME","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$tbxGIVEN_NAME","type":"text","title":"Given Names","order":19,"maxLength":33,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_ddlDOBDay","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$ddlDOBDay","type":"select","title":"","order":20,"snapshot":true,"options":5},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_ddlDOBMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$ddlDOBMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":21,"snapshot":true,"options":6},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_tbxDOBYear","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$tbxDOBYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":22,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_ddlSpouseNatDropDownList","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$ddlSpouseNatDropDownList","type":"select","title":"","order":23,"snapshot":true,"options":54},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_tbxSpousePOBCity","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$tbxSpousePOBCity","type":"text","title":"","order":24,"maxLength":20,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_cbxSPOUSE_POB_CITY_NA","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$cbxSPOUSE_POB_CITY_NA","type":"checkbox","title":"Do Not Know","order":25,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_ddlSpousePOBCountry","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$ddlSpousePOBCountry","type":"select","title":"","order":26,"snapshot":true,"options":7},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_ddlDomDay","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$ddlDomDay","type":"select","title":"","order":27,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_ddlDomMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$ddlDomMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":28,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_txtDomYear","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$txtDomYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":29,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_ddlDomEndDay","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$ddlDomEndDay","type":"select","title":"","order":30,"snapshot":true,"options":22},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_ddlDomEndMonth","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$ddlDomEndMonth","type":"select","title":"01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31","order":31,"snapshot":true,"options":23},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_txtDomEndYear","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$txtDomEndYear","type":"text","title":"JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC","order":32,"maxLength":4,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_tbxHowMarriageEnded","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$tbxHowMarriageEnded","type":"textarea","title":"","order":33,"maxLength":4000,"snapshot":true,"options":0},{"id":"ctl00_SiteContentPlaceHolder_FormView1_DListSpouse_ctl01_ddlMarriageEnded_CNTRY","name":"ctl00$SiteContentPlaceHolder$FormView1$DListSpouse$ctl01$ddlMarriageEnded_CNTRY","type":"select","title":"Country/Region Marriage was Terminated","order":34,"snapshot":true,"options":13}]},"options":[[],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblOtherNames_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblOtherNames_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblTelecodeQuestion_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblTelecodeQuestion_1"]],[["","- Select One -"],["M","MALE"],["F","FEMALE"]],[["","-Select One-"],["M","MARRIED"],["C","COMMON LAW MARRIAGE"],["P","CIVIL UNION/DOMESTIC PARTNERSHIP"],["S","SINGLE"],["W","WIDOWED"],["D","DIVORCED"],["L","LEGALLY SEPARATED"],["O","OTHER"]],[["  ",""],["01","01"],["02","02"],["03","03"],["04","04"],["05","05"],["06","06"],["07","07"],["08","08"],["09","09"],["10","10"],["11","11"],["12","12"],["13","13"],["14","14"],["15","15"],["16","16"],["17","17"],["18","18"],["19","19"],["20","20"],["21","21"],["22","22"],["23","23"],["24","24"],["25","25"],["26","26"],["27","27"],["28","28"],["29","29"],["30","30"],["31","31"]],[["   ",""],["JAN","JAN"],["FEB","FEB"],["MAR","MAR"],["APR","APR"],["MAY","MAY"],["JUN","JUN"],["JUL","JUL"],["AUG","AUG"],["SEP","SEP"],["OCT","OCT"],["NOV","NOV"],["DEC","DEC"]],[["","- Select One -"],["AFGH","AFGHANISTAN"],["ALB","ALBANIA"],["ALGR","ALGERIA"],["ASMO","AMERICAN SAMOA"],["ANDO","ANDORRA"],["ANGL","ANGOLA"],["ANGU","ANGUILLA"],["ANTI","ANTIGUA AND BARBUDA"],["ARG","ARGENTINA"],["ARM","ARMENIA"],["ARB","ARUBA"],["XAS","AT SEA"],["ASTL","AUSTRALIA"],["AUST","AUSTRIA"],["AZR","AZERBAIJAN"],["BAMA","BAHAMAS"],["BAHR","BAHRAIN"],["BANG","BANGLADESH"],["BRDO","BARBADOS"],["BYS","BELARUS"],["BELG","BELGIUM"],["BLZ","BELIZE"],["BENN","BENIN"],["BERM","BERMUDA"],["BHU","BHUTAN"],["BOL","BOLIVIA"],["BIH","BOSNIA-HERZEGOVINA"],["BOT","BOTSWANA"],["BRZL","BRAZIL"],["IOT","BRITISH INDIAN OCEAN TERRITORY"],["BRNI","BRUNEI"],["BULG","BULGARIA"],["BURK","BURKINA FASO"],["BURM","BURMA"],["BRND","BURUNDI"],["CBDA","CAMBODIA"],["CMRN","CAMEROON"],["CAN","CANADA"],["CAVI","CABO VERDE"],["CAYI","CAYMAN ISLANDS"],["CAFR","CENTRAL AFRICAN REPUBLIC"],["CHAD","CHAD"],["CHIL","CHILE"],["CHIN","CHINA"],["CHRI","CHRISTMAS ISLAND"],["COCI","COCOS KEELING ISLANDS"],["COL","COLOMBIA"],["COMO","COMOROS"],["COD","CONGO, DEMOCRATIC REPUBLIC OF THE"],["CONB","CONGO, REPUBLIC OF THE"],["CKIS","COOK ISLANDS"],["CSTR","COSTA RICA"],["IVCO","COTE D`IVOIRE"],["HRV","CROATIA"],["CUBA","CUBA"],["CUR","CURACAO"],["CYPR","CYPRUS"],["CZEC","CZECH REPUBLIC"],["DEN","DENMARK"],["DJI","DJIBOUTI"],["DOMN","DOMINICA"],["DOMR","DOMINICAN REPUBLIC"],["ECUA","ECUADOR"],["EGYP","EGYPT"],["ELSL","EL SALVADOR"],["EGN","EQUATORIAL GUINEA"],["ERI","ERITREA"],["EST","ESTONIA"],["SZLD","ESWATINI"],["ETH","ETHIOPIA"],["FKLI","FALKLAND ISLANDS"],["FRO","FAROE ISLANDS"],["FIJI","FIJI"],["FIN","FINLAND"],["FRAN","FRANCE"],["FPOL","FRENCH POLYNESIA"],["FSAT","FRENCH SOUTHERN AND ANTARCTIC TERRITORIES"],["GABN","GABON"],["GAM","GAMBIA, THE"],["XGZ","GAZA STRIP"],["GEO","GEORGIA"],["GER","GERMANY"],["GHAN","GHANA"],["GIB","GIBRALTAR"],["GRC","GREECE"],["GRLD","GREENLAND"],["GREN","GRENADA"],["GUAM","GUAM"],["GUAT","GUATEMALA"],["GNEA","GUINEA"],["GUIB","GUINEA - BISSAU"],["GUY","GUYANA"],["HAT","HAITI"],["HMD","HEARD AND MCDONALD ISLANDS"],["VAT","HOLY SEE (VATICAN CITY)"],["HOND","HONDURAS"],["HOKO","HONG KONG BNO"],["HNK","HONG KONG SAR"],["XHI","HOWLAND ISLAND"],["HUNG","HUNGARY"],["ICLD","ICELAND"],["XIR","IN THE AIR"],["IND","INDIA"],["IDSA","INDONESIA"],["IRAN","IRAN"],["IRAQ","IRAQ"],["IRE","IRELAND"],["ISRL","ISRAEL"],["ITLY","ITALY"],["JAM","JAMAICA"],["JPN","JAPAN"],["JRSM","JERUSALEM"],["JORD","JORDAN"],["KAZ","KAZAKHSTAN"],["KENY","KENYA"],["KIRI","KIRIBATI"],["PRK","KOREA, DEMOCRATIC REPUBLIC OF (NORTH)"],["KOR","KOREA, REPUBLIC OF (SOUTH)"],["KSV","KOSOVO"],["KUWT","KUWAIT"],["KGZ","KYRGYZSTAN"],["LAOS","LAOS"],["LATV","LATVIA"],["LEBN","LEBANON"],["LES","LESOTHO"],["LIBR","LIBERIA"],["LBYA","LIBYA"],["LCHT","LIECHTENSTEIN"],["LITH","LITHUANIA"],["LXM","LUXEMBOURG"],["MAC","MACAU"],["MKD","MACEDONIA, NORTH"],["MADG","MADAGASCAR"],["MALW","MALAWI"],["MLAS","MALAYSIA"],["MLDI","MALDEN ISLAND"],["MLDV","MALDIVES"],["MALI","MALI"],["MLTA","MALTA"],["RMI","MARSHALL ISLANDS"],["MAUR","MAURITANIA"],["MRTS","MAURITIUS"],["MYT","MAYOTTE"],["AGS","MEXICO - AGUASCALIENTES"],["BC","MEXICO - BAJA CALIFORNIA NORTE"],["BCSR","MEXICO - BAJA CALIFORNIA SUR"],["CAMP","MEXICO - CAMPECHE"],["CHIS","MEXICO - CHIAPAS"],["CHIH","MEXICO - CHIHUAHUA"],["COAH","MEXICO - COAHUILA"],["COLI","MEXICO - COLIMA"],["DF","MEXICO - DISTRITO FEDERAL"],["DGO","MEXICO - DURANGO"],["GTO","MEXICO - GUANAJUATO"],["GRO","MEXICO - GUERRERO"],["HGO","MEXICO - HIDALGO"],["JAL","MEXICO - JALISCO"],["MCH","MEXICO - MICHOACAN"],["MOR","MEXICO - MORELOS"],["NAY","MEXICO - NAYARIT"],["NL","MEXICO - NUEVO LEON"],["OAX","MEXICO - OAXACA"],["PUE","MEXICO - PUEBLA"],["QRO","MEXICO - QUERETARO"],["QROO","MEXICO - QUINTANA ROO"],["SLP","MEXICO - SAN LUIS POTOSI"],["SIN","MEXICO - SINALOA"],["SON","MEXICO - SONORA"],["MXCO","MEXICO - STATE OF MEXICO"],["TAB","MEXICO - TABASCO"],["TAMP","MEXICO - TAMAULIPAS"],["TLAX","MEXICO - TLAXCALA"],["VER","MEXICO - VERACRUZ"],["YUC","MEXICO - YUCATAN"],["ZAC","MEXICO - ZACATECAS"],["FSM","MICRONESIA"],["MDWI","MIDWAY ISLANDS"],["MLD","MOLDOVA"],["MON","MONACO"],["MONG","MONGOLIA"],["MTG","MONTENEGRO"],["MONT","MONTSERRAT"],["MORO","MOROCCO"],["MOZ","MOZAMBIQUE"],["NAMB","NAMIBIA"],["NAU","NAURU"],["NEP","NEPAL"],["NETH","NETHERLANDS"],["NCAL","NEW CALEDONIA"],["NZLD","NEW ZEALAND"],["NIC","NICARAGUA"],["NIR","NIGER"],["NRA","NIGERIA"],["NIUE","NIUE"],["NFK","NORFOLK ISLAND"],["MNP","NORTH MARIANA ISLANDS"],["NIRE","NORTHERN IRELAND"],["NORW","NORWAY"],["OMAN","OMAN"],["PKST","PAKISTAN"],["PALA","PALAU"],["PLMR","PALMYRA ATOLL"],["PAN","PANAMA"],["PNG","PAPUA NEW GUINEA"],["PARA","PARAGUAY"],["PERU","PERU"],["PHIL","PHILIPPINES"],["PITC","PITCAIRN ISLANDS"],["POL","POLAND"],["PORT","PORTUGAL"],["PR","PUERTO RICO"],["QTAR","QATAR"],["ROM","ROMANIA"],["RUS","RUSSIA"],["RWND","RWANDA"],["MAF","SAINT MARTIN"],["WSAM","SAMOA"],["SMAR","SAN MARINO"],["STPR","SAO TOME AND PRINCIPE"],["SARB","SAUDI ARABIA"],["SENG","SENEGAL"],["SBA","SERBIA"],["SEYC","SEYCHELLES"],["SLEO","SIERRA LEONE"],["SING","SINGAPORE"],["STM","SINT MAARTEN"],["SVK","SLOVAKIA"],["SVN","SLOVENIA"],["SLMN","SOLOMON ISLANDS"],["SOMA","SOMALIA"],["SAFR","SOUTH AFRICA"],["SGS","SOUTH GEORGIA AND THE SOUTH SANDWICH ISLAND"],["SSDN","SOUTH SUDAN"],["SPN","SPAIN"],["SRL","SRI LANKA"],["STBR","ST. BARTHELEMY"],["SHEL","ST. HELENA"],["STCN","ST. KITTS AND NEVIS"],["SLCA","ST. LUCIA"],["SPMI","ST. PIERRE AND MIQUELON"],["STVN","ST. VINCENT AND THE GRENADINES"],["SUDA","SUDAN"],["SURM","SURINAME"],["SJM","SVALBARD"],["SWDN","SWEDEN"],["SWTZ","SWITZERLAND"],["SYR","SYRIA"],["TWAN","TAIWAN"],["TJK","TAJIKISTAN"],["TAZN","TANZANIA"],["THAI","THAILAND"],["TMOR","TIMOR-LESTE"],["TOGO","TOGO"],["TKL","TOKELAU"],["TONG","TONGA"],["TRIN","TRINIDAD AND TOBAGO"],["TNSA","TUNISIA"],["TRKY","TURKEY"],["TKM","TURKMENISTAN"],["TCIS","TURKS AND CAICOS ISLANDS"],["TUV","TUVALU"],["UGAN","UGANDA"],["UKR","UKRAINE"],["UAE","UNITED ARAB EMIRATES"],["GRBR","UNITED KINGDOM"],["USA","UNITED STATES OF AMERICA"],["URU","URUGUAY"],["UZB","UZBEKISTAN"],["VANU","VANUATU"],["VENZ","VENEZUELA"],["VTNM","VIETNAM"],["VI","VIRGIN ISLANDS (U.S.)"],["BRVI","VIRGIN ISLANDS, BRITISH"],["WKI","WAKE ISLAND"],["WAFT","WALLIS AND FUTUNA ISLANDS"],["XWB","WEST BANK"],["SSAH","WESTERN SAHARA"],["YEM","YEMEN"],["ZAMB","ZAMBIA"],["ZIMB","ZIMBABWE"]],[["","- Select One -"],["AFGH","AFGHANISTAN"],["ALB","ALBANIA"],["ALGR","ALGERIA"],["ANDO","ANDORRA"],["ANGL","ANGOLA"],["ANGU","ANGUILLA"],["ANTI","ANTIGUA AND BARBUDA"],["ARG","ARGENTINA"],["ARM","ARMENIA"],["ASTL","AUSTRALIA"],["AUST","AUSTRIA"],["AZR","AZERBAIJAN"],["BAMA","BAHAMAS"],["BAHR","BAHRAIN"],["BANG","BANGLADESH"],["BRDO","BARBADOS"],["BYS","BELARUS"],["BELG","BELGIUM"],["BLZ","BELIZE"],["BENN","BENIN"],["BERM","BERMUDA"],["BHU","BHUTAN"],["BOL","BOLIVIA"],["BIH","BOSNIA-HERZEGOVINA"],["BOT","BOTSWANA"],["BRZL","BRAZIL"],["BRNI","BRUNEI"],["BULG","BULGARIA"],["BURK","BURKINA FASO"],["BURM","BURMA"],["BRND","BURUNDI"],["CBDA","CAMBODIA"],["CMRN","CAMEROON"],["CAN","CANADA"],["CAVI","CABO VERDE"],["CAYI","CAYMAN ISLANDS"],["CAFR","CENTRAL AFRICAN REPUBLIC"],["CHAD","CHAD"],["CHIL","CHILE"],["CHIN","CHINA"],["COL","COLOMBIA"],["COMO","COMOROS"],["COD","CONGO, DEMOCRATIC REPUBLIC OF THE"],["CONB","CONGO, REPUBLIC OF THE"],["CSTR","COSTA RICA"],["IVCO","COTE D`IVOIRE"],["HRV","CROATIA"],["CUBA","CUBA"],["CYPR","CYPRUS"],["CZEC","CZECH REPUBLIC"],["DEN","DENMARK"],["DJI","DJIBOUTI"],["DOMN","DOMINICA"],["DOMR","DOMINICAN REPUBLIC"],["ECUA","ECUADOR"],["EGYP","EGYPT"],["ELSL","EL SALVADOR"],["EGN","EQUATORIAL GUINEA"],["ERI","ERITREA"],["EST","ESTONIA"],["SZLD","ESWATINI"],["ETH","ETHIOPIA"],["FIJI","FIJI"],["FIN","FINLAND"],["FRAN","FRANCE"],["GABN","GABON"],["GAM","GAMBIA, THE"],["GEO","GEORGIA"],["GER","GERMANY"],["GHAN","GHANA"],["GIB","GIBRALTAR"],["GRC","GREECE"],["GREN","GRENADA"],["GUAT","GUATEMALA"],["GNEA","GUINEA"],["GUIB","GUINEA - BISSAU"],["GUY","GUYANA"],["HAT","HAITI"],["VAT","HOLY SEE (VATICAN CITY)"],["HOND","HONDURAS"],["HOKO","HONG KONG BNO"],["HNK","HONG KONG SAR"],["HUNG","HUNGARY"],["ICLD","ICELAND"],["IND","INDIA"],["IDSA","INDONESIA"],["IRAN","IRAN"],["IRAQ","IRAQ"],["IRE","IRELAND"],["ISRL","ISRAEL"],["ITLY","ITALY"],["JAM","JAMAICA"],["JPN","JAPAN"],["JORD","JORDAN"],["KAZ","KAZAKHSTAN"],["KENY","KENYA"],["KIRI","KIRIBATI"],["PRK","KOREA, DEMOCRATIC REPUBLIC OF (NORTH)"],["KOR","KOREA, REPUBLIC OF (SOUTH)"],["KSV","KOSOVO"],["KUWT","KUWAIT"],["KGZ","KYRGYZSTAN"],["LAOS","LAOS"],["LATV","LATVIA"],["LEBN","LEBANON"],["LES","LESOTHO"],["LIBR","LIBERIA"],["LBYA","LIBYA"],["LCHT","LIECHTENSTEIN"],["LITH","LITHUANIA"],["LXM","LUXEMBOURG"],["MAC","MACAU"],["MKD","MACEDONIA, NORTH"],["MADG","MADAGASCAR"],["MALW","MALAWI"],["MLAS","MALAYSIA"],["MLDV","MALDIVES"],["MALI","MALI"],["MLTA","MALTA"],["RMI","MARSHALL ISLANDS"],["MAUR","MAURITANIA"],["MRTS","MAURITIUS"],["MEX","MEXICO"],["FSM","MICRONESIA"],["MLD","MOLDOVA"],["MON","MONACO"],["MONG","MONGOLIA"],["MTG","MONTENEGRO"],["MONT","MONTSERRAT"],["MORO","MOROCCO"],["MOZ","MOZAMBIQUE"],["NAMB","NAMIBIA"],["NAU","NAURU"],["NEP","NEPAL"],["NETH","NETHERLANDS"],["NZLD","NEW ZEALAND"],["NIC","NICARAGUA"],["NIR","NIGER"],["NRA","NIGERIA"],["NORW","NORWAY"],["OMAN","OMAN"],["PKST","PAKISTAN"],["PALA","PALAU"],["PAL","PALESTINIAN AUTHORITY"],["PAN","PANAMA"],["PNG","PAPUA NEW GUINEA"],["PARA","PARAGUAY"],["PERU","PERU"],["PHIL","PHILIPPINES"],["PITC","PITCAIRN ISLANDS"],["POL","POLAND"],["PORT","PORTUGAL"],["QTAR","QATAR"],["ROM","ROMANIA"],["RUS","RUSSIA"],["RWND","RWANDA"],["WSAM","SAMOA"],["SMAR","SAN MARINO"],["STPR","SAO TOME AND PRINCIPE"],["SARB","SAUDI ARABIA"],["SENG","SENEGAL"],["SBA","SERBIA"],["SEYC","SEYCHELLES"],["SLEO","SIERRA LEONE"],["SING","SINGAPORE"],["SVK","SLOVAKIA"],["SVN","SLOVENIA"],["SLMN","SOLOMON ISLANDS"],["SOMA","SOMALIA"],["SAFR","SOUTH AFRICA"],["SSDN","SOUTH SUDAN"],["SPN","SPAIN"],["SRL","SRI LANKA"],["SHEL","ST. HELENA"],["STCN","ST. KITTS AND NEVIS"],["SLCA","ST. LUCIA"],["STVN","ST. VINCENT AND THE GRENADINES"],["XXX","STATELESS"],["SUDA","SUDAN"],["SURM","SURINAME"],["SWDN","SWEDEN"],["SWTZ","SWITZERLAND"],["SYR","SYRIA"],["TWAN","TAIWAN"],["TJK","TAJIKISTAN"],["TAZN","TANZANIA"],["THAI","THAILAND"],["TMOR","TIMOR-LESTE"],["TOGO","TOGO"],["TONG","TONGA"],["TRIN","TRINIDAD AND TOBAGO"],["TNSA","TUNISIA"],["TRKY","TURKEY"],["TKM","TURKMENISTAN"],["TCIS","TURKS AND CAICOS ISLANDS"],["TUV","TUVALU"],["UGAN","UGANDA"],["UKR","UKRAINE"],["UAE","UNITED ARAB EMIRATES"],["GRBR","UNITED KINGDOM"],["URU","URUGUAY"],["UZB","UZBEKISTAN"],["VANU","VANUATU"],["VENZ","VENEZUELA"],["VTNM","VIETNAM"],["BRVI","VIRGIN ISLANDS, BRITISH"],["WAFT","WALLIS AND FUTUNA ISLANDS"],["SSAH","WESTERN SAHARA"],["YEM","YEMEN"],["ZAMB","ZAMBIA"],["ZIMB","ZIMBABWE"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblAPP_OTH_NATL_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblAPP_OTH_NATL_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPermResOtherCntryInd_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPermResOtherCntryInd_1"]],[["","- Select One -"],["AFGH","AFGHANISTAN"],["ALB","ALBANIA"],["ALGR","ALGERIA"],["ANDO","ANDORRA"],["ANGL","ANGOLA"],["ANGU","ANGUILLA"],["ANTI","ANTIGUA AND BARBUDA"],["ARG","ARGENTINA"],["ARM","ARMENIA"],["ASTL","AUSTRALIA"],["AUST","AUSTRIA"],["AZR","AZERBAIJAN"],["BAMA","BAHAMAS"],["BAHR","BAHRAIN"],["BANG","BANGLADESH"],["BRDO","BARBADOS"],["BYS","BELARUS"],["BELG","BELGIUM"],["BLZ","BELIZE"],["BENN","BENIN"],["BERM","BERMUDA"],["BHU","BHUTAN"],["BOL","BOLIVIA"],["BIH","BOSNIA-HERZEGOVINA"],["BOT","BOTSWANA"],["BRZL","BRAZIL"],["BRNI","BRUNEI"],["BULG","BULGARIA"],["BURK","BURKINA FASO"],["BURM","BURMA"],["BRND","BURUNDI"],["CBDA","CAMBODIA"],["CMRN","CAMEROON"],["CAN","CANADA"],["CAVI","CABO VERDE"],["CAYI","CAYMAN ISLANDS"],["CAFR","CENTRAL AFRICAN REPUBLIC"],["CHAD","CHAD"],["CHIL","CHILE"],["CHIN","CHINA"],["COL","COLOMBIA"],["COMO","COMOROS"],["COD","CONGO, DEMOCRATIC REPUBLIC OF THE"],["CONB","CONGO, REPUBLIC OF THE"],["CSTR","COSTA RICA"],["IVCO","COTE D`IVOIRE"],["HRV","CROATIA"],["CUBA","CUBA"],["CYPR","CYPRUS"],["CZEC","CZECH REPUBLIC"],["DEN","DENMARK"],["DJI","DJIBOUTI"],["DOMN","DOMINICA"],["DOMR","DOMINICAN REPUBLIC"],["ECUA","ECUADOR"],["EGYP","EGYPT"],["ELSL","EL SALVADOR"],["EGN","EQUATORIAL GUINEA"],["ERI","ERITREA"],["EST","ESTONIA"],["SZLD","ESWATINI"],["ETH","ETHIOPIA"],["FIJI","FIJI"],["FIN","FINLAND"],["FRAN","FRANCE"],["GABN","GABON"],["GAM","GAMBIA, THE"],["GEO","GEORGIA"],["GER","GERMANY"],["GHAN","GHANA"],["GIB","GIBRALTAR"],["GRC","GREECE"],["GREN","GRENADA"],["GUAT","GUATEMALA"],["GNEA","GUINEA"],["GUIB","GUINEA - BISSAU"],["GUY","GUYANA"],["HAT","HAITI"],["VAT","HOLY SEE (VATICAN CITY)"],["HOND","HONDURAS"],["HOKO","HONG KONG BNO"],["HNK","HONG KONG SAR"],["HUNG","HUNGARY"],["ICLD","ICELAND"],["IND","INDIA"],["IDSA","INDONESIA"],["IRAN","IRAN"],["IRAQ","IRAQ"],["IRE","IRELAND"],["ISRL","ISRAEL"],["ITLY","ITALY"],["JAM","JAMAICA"],["JPN","JAPAN"],["JORD","JORDAN"],["KAZ","KAZAKHSTAN"],["KENY","KENYA"],["KIRI","KIRIBATI"],["PRK","KOREA, DEMOCRATIC REPUBLIC OF (NORTH)"],["KOR","KOREA, REPUBLIC OF (SOUTH)"],["KSV","KOSOVO"],["KUWT","KUWAIT"],["KGZ","KYRGYZSTAN"],["LAOS","LAOS"],["LATV","LATVIA"],["LEBN","LEBANON"],["LES","LESOTHO"],["LIBR","LIBERIA"],["LBYA","LIBYA"],["LCHT","LIECHTENSTEIN"],["LITH","LITHUANIA"],["LXM","LUXEMBOURG"],["MAC","MACAU"],["MKD","MACEDONIA, NORTH"],["MADG","MADAGASCAR"],["MALW","MALAWI"],["MLAS","MALAYSIA"],["MLDV","MALDIVES"],["MALI","MALI"],["MLTA","MALTA"],["RMI","MARSHALL ISLANDS"],["MAUR","MAURITANIA"],["MRTS","MAURITIUS"],["MEX","MEXICO"],["FSM","MICRONESIA"],["MLD","MOLDOVA"],["MON","MONACO"],["MONG","MONGOLIA"],["MTG","MONTENEGRO"],["MONT","MONTSERRAT"],["MORO","MOROCCO"],["MOZ","MOZAMBIQUE"],["NAMB","NAMIBIA"],["NAU","NAURU"],["NEP","NEPAL"],["NETH","NETHERLANDS"],["NZLD","NEW ZEALAND"],["NIC","NICARAGUA"],["NIR","NIGER"],["NRA","NIGERIA"],["NORW","NORWAY"],["OMAN","OMAN"],["PKST","PAKISTAN"],["PALA","PALAU"],["PAL","PALESTINIAN AUTHORITY"],["PAN","PANAMA"],["PNG","PAPUA NEW GUINEA"],["PARA","PARAGUAY"],["PERU","PERU"],["PHIL","PHILIPPINES"],["PITC","PITCAIRN ISLANDS"],["POL","POLAND"],["PORT","PORTUGAL"],["QTAR","QATAR"],["ROM","ROMANIA"],["RUS","RUSSIA"],["RWND","RWANDA"],["WSAM","SAMOA"],["SMAR","SAN MARINO"],["STPR","SAO TOME AND PRINCIPE"],["SARB","SAUDI ARABIA"],["SENG","SENEGAL"],["SBA","SERBIA"],["SEYC","SEYCHELLES"],["SLEO","SIERRA LEONE"],["SING","SINGAPORE"],["SVK","SLOVAKIA"],["SVN","SLOVENIA"],["SLMN","SOLOMON ISLANDS"],["SOMA","SOMALIA"],["SAFR","SOUTH AFRICA"],["SSDN","SOUTH SUDAN"],["SPN","SPAIN"],["SRL","SRI LANKA"],["SHEL","ST. HELENA"],["STCN","ST. KITTS AND NEVIS"],["SLCA","ST. LUCIA"],["STVN","ST. VINCENT AND THE GRENADINES"],["SUDA","SUDAN"],["SURM","SURINAME"],["SWDN","SWEDEN"],["SWTZ","SWITZERLAND"],["SYR","SYRIA"],["TWAN","TAIWAN"],["TJK","TAJIKISTAN"],["TAZN","TANZANIA"],["THAI","THAILAND"],["TMOR","TIMOR-LESTE"],["TOGO","TOGO"],["TONG","TONGA"],["TRIN","TRINIDAD AND TOBAGO"],["TNSA","TUNISIA"],["TRKY","TURKEY"],["TKM","TURKMENISTAN"],["TCIS","TURKS AND CAICOS ISLANDS"],["TUV","TUVALU"],["UGAN","UGANDA"],["UKR","UKRAINE"],["UAE","UNITED ARAB EMIRATES"],["GRBR","UNITED KINGDOM"],["USA","UNITED STATES OF AMERICA"],["URU","URUGUAY"],["UZB","UZBEKISTAN"],["VANU","VANUATU"],["VENZ","VENEZUELA"],["VTNM","VIETNAM"],["BRVI","VIRGIN ISLANDS, BRITISH"],["WAFT","WALLIS AND FUTUNA ISLANDS"],["SSAH","WESTERN SAHARA"],["YEM","YEMEN"],["ZAMB","ZAMBIA"],["ZIMB","ZIMBABWE"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_dtlOTHER_NATL_ctl00_rblOTHER_PPT_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_dtlOTHER_NATL_ctl00_rblOTHER_PPT_IND_1"]],[["","- Select One -"],["AFGH","AFGHANISTAN"],["ALB","ALBANIA"],["ALGR","ALGERIA"],["ASMO","AMERICAN SAMOA"],["ANDO","ANDORRA"],["ANGL","ANGOLA"],["ANGU","ANGUILLA"],["ANTI","ANTIGUA AND BARBUDA"],["ARG","ARGENTINA"],["ARM","ARMENIA"],["ARB","ARUBA"],["ASTL","AUSTRALIA"],["AUST","AUSTRIA"],["AZR","AZERBAIJAN"],["BAMA","BAHAMAS"],["BAHR","BAHRAIN"],["BANG","BANGLADESH"],["BRDO","BARBADOS"],["BYS","BELARUS"],["BELG","BELGIUM"],["BLZ","BELIZE"],["BENN","BENIN"],["BERM","BERMUDA"],["BHU","BHUTAN"],["BOL","BOLIVIA"],["BON","BONAIRE"],["BIH","BOSNIA-HERZEGOVINA"],["BOT","BOTSWANA"],["BRZL","BRAZIL"],["IOT","BRITISH INDIAN OCEAN TERRITORY"],["BRNI","BRUNEI"],["BULG","BULGARIA"],["BURK","BURKINA FASO"],["BURM","BURMA"],["BRND","BURUNDI"],["CBDA","CAMBODIA"],["CMRN","CAMEROON"],["CAN","CANADA"],["CAVI","CABO VERDE"],["CAYI","CAYMAN ISLANDS"],["CAFR","CENTRAL AFRICAN REPUBLIC"],["CHAD","CHAD"],["CHIL","CHILE"],["CHIN","CHINA"],["CHRI","CHRISTMAS ISLAND"],["COCI","COCOS KEELING ISLANDS"],["COL","COLOMBIA"],["COMO","COMOROS"],["COD","CONGO, DEMOCRATIC REPUBLIC OF THE"],["CONB","CONGO, REPUBLIC OF THE"],["CKIS","COOK ISLANDS"],["CSTR","COSTA RICA"],["IVCO","COTE D`IVOIRE"],["HRV","CROATIA"],["CUBA","CUBA"],["CUR","CURACAO"],["CYPR","CYPRUS"],["CZEC","CZECH REPUBLIC"],["DEN","DENMARK"],["DJI","DJIBOUTI"],["DOMN","DOMINICA"],["DOMR","DOMINICAN REPUBLIC"],["ECUA","ECUADOR"],["EGYP","EGYPT"],["ELSL","EL SALVADOR"],["EGN","EQUATORIAL GUINEA"],["ERI","ERITREA"],["EST","ESTONIA"],["SZLD","ESWATINI"],["ETH","ETHIOPIA"],["FKLI","FALKLAND ISLANDS"],["FRO","FAROE ISLANDS"],["FIJI","FIJI"],["FIN","FINLAND"],["FRAN","FRANCE"],["FRGN","FRENCH GUIANA"],["FPOL","FRENCH POLYNESIA"],["FSAT","FRENCH SOUTHERN AND ANTARCTIC TERRITORIES"],["GABN","GABON"],["GAM","GAMBIA, THE"],["XGZ","GAZA STRIP"],["GEO","GEORGIA"],["GER","GERMANY"],["GHAN","GHANA"],["GIB","GIBRALTAR"],["GRC","GREECE"],["GRLD","GREENLAND"],["GREN","GRENADA"],["GUAD","GUADELOUPE"],["GUAM","GUAM"],["GUAT","GUATEMALA"],["GNEA","GUINEA"],["GUIB","GUINEA - BISSAU"],["GUY","GUYANA"],["HAT","HAITI"],["HMD","HEARD AND MCDONALD ISLANDS"],["VAT","HOLY SEE (VATICAN CITY)"],["HOND","HONDURAS"],["HNK","HONG KONG"],["XHI","HOWLAND ISLAND"],["HUNG","HUNGARY"],["ICLD","ICELAND"],["IND","INDIA"],["IDSA","INDONESIA"],["IRAN","IRAN"],["IRAQ","IRAQ"],["IRE","IRELAND"],["ISRL","ISRAEL"],["ITLY","ITALY"],["JAM","JAMAICA"],["JPN","JAPAN"],["JRSM","JERUSALEM"],["JORD","JORDAN"],["KAZ","KAZAKHSTAN"],["KENY","KENYA"],["KIRI","KIRIBATI"],["PRK","KOREA, DEMOCRATIC REPUBLIC OF (NORTH)"],["KOR","KOREA, REPUBLIC OF (SOUTH)"],["KSV","KOSOVO"],["KUWT","KUWAIT"],["KGZ","KYRGYZSTAN"],["LAOS","LAOS"],["LATV","LATVIA"],["LEBN","LEBANON"],["LES","LESOTHO"],["LIBR","LIBERIA"],["LBYA","LIBYA"],["LCHT","LIECHTENSTEIN"],["LITH","LITHUANIA"],["LXM","LUXEMBOURG"],["MAC","MACAU"],["MKD","MACEDONIA, NORTH"],["MADG","MADAGASCAR"],["MALW","MALAWI"],["MLAS","MALAYSIA"],["MLDI","MALDEN ISLAND"],["MLDV","MALDIVES"],["MALI","MALI"],["MLTA","MALTA"],["RMI","MARSHALL ISLANDS"],["MART","MARTINIQUE"],["MAUR","MAURITANIA"],["MRTS","MAURITIUS"],["MYT","MAYOTTE"],["MEX","MEXICO"],["FSM","MICRONESIA"],["MDWI","MIDWAY ISLANDS"],["MLD","MOLDOVA"],["MON","MONACO"],["MONG","MONGOLIA"],["MTG","MONTENEGRO"],["MONT","MONTSERRAT"],["MORO","MOROCCO"],["MOZ","MOZAMBIQUE"],["NAMB","NAMIBIA"],["NAU","NAURU"],["NEP","NEPAL"],["NETH","NETHERLANDS"],["NCAL","NEW CALEDONIA"],["NZLD","NEW ZEALAND"],["NIC","NICARAGUA"],["NIR","NIGER"],["NRA","NIGERIA"],["NIUE","NIUE"],["NFK","NORFOLK ISLAND"],["MNP","NORTH MARIANA ISLANDS"],["NIRE","NORTHERN IRELAND"],["NORW","NORWAY"],["OMAN","OMAN"],["PKST","PAKISTAN"],["PALA","PALAU"],["PLMR","PALMYRA ATOLL"],["PAN","PANAMA"],["PNG","PAPUA NEW GUINEA"],["PARA","PARAGUAY"],["PERU","PERU"],["PHIL","PHILIPPINES"],["PITC","PITCAIRN ISLANDS"],["POL","POLAND"],["PORT","PORTUGAL"],["PR","PUERTO RICO"],["QTAR","QATAR"],["REUN","REUNION"],["ROM","ROMANIA"],["RUS","RUSSIA"],["RWND","RWANDA"],["SABA","SABA ISLAND"],["MAF","SAINT MARTIN"],["WSAM","SAMOA"],["SMAR","SAN MARINO"],["STPR","SAO TOME AND PRINCIPE"],["SARB","SAUDI ARABIA"],["SENG","SENEGAL"],["SBA","SERBIA"],["SEYC","SEYCHELLES"],["SLEO","SIERRA LEONE"],["SING","SINGAPORE"],["STM","SINT MAARTEN"],["SVK","SLOVAKIA"],["SVN","SLOVENIA"],["SLMN","SOLOMON ISLANDS"],["SOMA","SOMALIA"],["SAFR","SOUTH AFRICA"],["SGS","SOUTH GEORGIA AND THE SOUTH SANDWICH ISLAND"],["SSDN","SOUTH SUDAN"],["SPN","SPAIN"],["SRL","SRI LANKA"],["STEU","ST. EUSTATIUS"],["SHEL","ST. HELENA"],["STCN","ST. KITTS AND NEVIS"],["SLCA","ST. LUCIA"],["SPMI","ST. PIERRE AND MIQUELON"],["STVN","ST. VINCENT AND THE GRENADINES"],["SUDA","SUDAN"],["SURM","SURINAME"],["SJM","SVALBARD"],["SWDN","SWEDEN"],["SWTZ","SWITZERLAND"],["SYR","SYRIA"],["TWAN","TAIWAN"],["TJK","TAJIKISTAN"],["TAZN","TANZANIA"],["THAI","THAILAND"],["TMOR","TIMOR-LESTE"],["TOGO","TOGO"],["TKL","TOKELAU"],["TONG","TONGA"],["TRIN","TRINIDAD AND TOBAGO"],["TNSA","TUNISIA"],["TRKY","TURKEY"],["TKM","TURKMENISTAN"],["TCIS","TURKS AND CAICOS ISLANDS"],["TUV","TUVALU"],["UGAN","UGANDA"],["UKR","UKRAINE"],["UAE","UNITED ARAB EMIRATES"],["GRBR","UNITED KINGDOM"],["USA","UNITED STATES OF AMERICA"],["URU","URUGUAY"],["UZB","UZBEKISTAN"],["VANU","VANUATU"],["VENZ","VENEZUELA"],["VTNM","VIETNAM"],["VI","VIRGIN ISLANDS (U.S.)"],["BRVI","VIRGIN ISLANDS, BRITISH"],["WKI","WAKE ISLAND"],["WAFT","WALLIS AND FUTUNA ISLANDS"],["XWB","WEST BANK"],["SSAH","WESTERN SAHARA"],["YEM","YEMEN"],["ZAMB","ZAMBIA"],["ZIMB","ZIMBABWE"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblMailingAddrSame_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblMailingAddrSame_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblAddPhone_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblAddPhone_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblAddEmail_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblAddEmail_1"]],[["SONE","- Select One -"],["ASKF","ASK.FM"],["DUBN","DOUBAN"],["FCBK","FACEBOOK"],["FLKR","FLICKR"],["GOGL","GOOGLE+"],["INST","INSTAGRAM"],["LINK","LINKEDIN"],["MYSP","MYSPACE"],["PTST","PINTEREST"],["QZNE","QZONE (QQ)"],["RDDT","REDDIT"],["SWBO","SINA WEIBO"],["TWBO","TENCENT WEIBO"],["TUMB","TUMBLR"],["TWIT","TWITTER"],["TWOO","TWOO"],["VINE","VINE"],["VKON","VKONTAKTE (VK)"],["YUKU","YOUKU"],["YTUB","YOUTUBE"],["NONE","NONE"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblAddSocial_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblAddSocial_1"]],[["","PLEASE SELECT A VISA CLASS"],["A","FOREIGN GOVERNMENT OFFICIAL (A)"],["B","TEMP. BUSINESS OR PLEASURE VISITOR (B)"],["C","ALIEN IN TRANSIT (C)"],["CNMI","CNMI WORKER OR INVESTOR (CW/E2C)"],["D","CREWMEMBER (D)"],["E","TREATY TRADER OR INVESTOR (E)"],["F","ACADEMIC OR LANGUAGE STUDENT (F)"],["G","INTERNATIONAL ORGANIZATION REP./EMP. (G)"],["H","TEMPORARY WORKER (H)"],["I","FOREIGN MEDIA REPRESENTATIVE (I)"],["J","EXCHANGE VISITOR (J)"],["K","FIANCÉ(E) OR SPOUSE OF A U.S. CITIZEN (K)"],["L","INTRACOMPANY TRANSFEREE (L)"],["M","VOCATIONAL/NONACADEMIC STUDENT (M)"],["N","OTHER (N)"],["NATO","NATO STAFF (NATO)"],["O","ALIEN WITH EXTRAORDINARY ABILITY (O)"],["P","INTERNATIONALLY RECOGNIZED ALIEN (P)"],["Q","CULTURAL EXCHANGE VISITOR (Q)"],["R","RELIGIOUS WORKER (R)"],["S","INFORMANT OR WITNESS (S)"],["T","VICTIM OF TRAFFICKING (T)"],["TD/TN","NAFTA PROFESSIONAL (TD/TN)"],["U","VICTIM OF CRIMINAL ACTIVITY (U)"],["PAROLE-BEN","PAROLE BENEFICIARY (PARCIS)"]],[["","PLEASE SELECT"],["B1-B2","BUSINESS OR TOURISM (TEMPORARY VISITOR) (B1/B2)"],["B1-CF","BUSINESS/CONFERENCE (B1)"],["B2-TM","TOURISM/MEDICAL TREATMENT (B2)"],["F1-F1","STUDENT (F1)"],["F2-CH","CHILD OF AN F1 (F2)"],["F2-SP","SPOUSE OF AN F1 (F2)"],["N8-CH","CHILD OF A N8 (N9)"],["N8-N8","PARENT OF CERTAIN SPECIAL IMMIGRANT (N8)"],["E1-CH","CHILD OF AN E1 (E1)"],["E1-EX","EXECUTIVE/MGR/ESSENTIAL EMP (E1)"],["E1-SP","SPOUSE OF AN E1 (E1)"],["E1-TR","TREATY TRADER (E1)"],["E2-CH","CHILD OF AN E2 (E2)"],["E2-EX","EXECUTIVE/MGR/ESSENTIAL EMP (E2)"],["E2-SP","SPOUSE OF AN E2 (E2)"],["E2-TR","TREATY INVESTOR (E2)"],["E3D-CH","CHILD OF AN E3 (E3D)"],["E3D-SP","SPOUSE OF AN E3 (E3D)"],["A1-AM","AMBASSADOR OR PUBLIC MINISTER (A1)"],["A1-CH","CHILD OF AN A1 (A1)"],["A1-DP","CAREER DIPLOMAT/CONSULAR OFFICER (A1)"],["A1-SP","SPOUSE OF AN A1 (A1)"],["A2-CH","CHILD OF AN A2 (A2)"],["A2-EM","FOREIGN OFFICIAL/EMPLOYEE (A2)"],["A2-SP","SPOUSE OF AN A2 (A2)"],["A3-CH","CHILD OF AN A3 (A3)"],["A3-EM","PERSONAL EMP. OF AN A1 OR A2 (A3)"],["A3-SP","SPOUSE OF AN A3 (A3)"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblSpecificTravel_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblSpecificTravel_1"]],[["",""],["1","01"],["2","02"],["3","03"],["4","04"],["5","05"],["6","06"],["7","07"],["8","08"],["9","09"],["10","10"],["11","11"],["12","12"],["13","13"],["14","14"],["15","15"],["16","16"],["17","17"],["18","18"],["19","19"],["20","20"],["21","21"],["22","22"],["23","23"],["24","24"],["25","25"],["26","26"],["27","27"],["28","28"],["29","29"],["30","30"],["31","31"]],[["",""],["1","JAN"],["2","FEB"],["3","MAR"],["4","APR"],["5","MAY"],["6","JUN"],["7","JUL"],["8","AUG"],["9","SEP"],["10","OCT"],["11","NOV"],["12","DEC"]],[["","- Select one -"],["AL","ALABAMA"],["AK","ALASKA"],["AS","AMERICAN SAMOA"],["AZ","ARIZONA"],["AR","ARKANSAS"],["CA","CALIFORNIA"],["CO","COLORADO"],["CT","CONNECTICUT"],["DE","DELAWARE"],["DC","DISTRICT OF COLUMBIA"],["FL","FLORIDA"],["GA","GEORGIA"],["GU","GUAM"],["HI","HAWAII"],["ID","IDAHO"],["IL","ILLINOIS"],["IN","INDIANA"],["IA","IOWA"],["KS","KANSAS"],["KY","KENTUCKY"],["LA","LOUISIANA"],["ME","MAINE"],["MD","MARYLAND"],["MA","MASSACHUSETTS"],["MI","MICHIGAN"],["MN","MINNESOTA"],["MS","MISSISSIPPI"],["MO","MISSOURI"],["MT","MONTANA"],["NE","NEBRASKA"],["NV","NEVADA"],["NH","NEW HAMPSHIRE"],["NJ","NEW JERSEY"],["NM","NEW MEXICO"],["NY","NEW YORK"],["NC","NORTH CAROLINA"],["ND","NORTH DAKOTA"],["MP","NORTHERN MARIANA ISLANDS"],["OH","OHIO"],["OK","OKLAHOMA"],["OR","OREGON"],["PA","PENNSYLVANIA"],["PR","PUERTO RICO"],["RI","RHODE ISLAND"],["SC","SOUTH CAROLINA"],["SD","SOUTH DAKOTA"],["TN","TENNESSEE"],["TX","TEXAS"],["UT","UTAH"],["VT","VERMONT"],["VI","VIRGIN ISLANDS"],["VA","VIRGINIA"],["WA","WASHINGTON"],["WV","WEST VIRGINIA"],["WI","WISCONSIN"],["WY","WYOMING"]],[["","-Select One-"],["S","Self"],["O","Other Person"],["P","Present Employer"],["U","Employer in the U.S."],["C","Other Company/Organization"],["H","U.S. Petitioner"]],[["","-Select One-"],["Y","Year(s)"],["M","Month(s)"],["W","Week(s)"],["D","Day(s)"]],[["","- SELECT ONE -"],["C","CHILD"],["P","PARENT"],["S","SPOUSE"],["R","OTHER RELATIVE"],["F","FRIEND"],["O","OTHER"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPayerAddrSameAsInd_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPayerAddrSameAsInd_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblOtherPersonsTravelingWithYou_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblOtherPersonsTravelingWithYou_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblGroupTravel_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblGroupTravel_1"]],[["","- SELECT ONE -"],["P","PARENT"],["S","SPOUSE"],["C","CHILD"],["R","OTHER RELATIVE"],["F","FRIEND"],["B","BUSINESS ASSOCIATE"],["O","OTHER"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_US_TRAVEL_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_US_TRAVEL_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_REFUSED_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_REFUSED_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblIV_PETITION_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblIV_PETITION_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_SAME_TYPE_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_SAME_TYPE_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_SAME_CNTRY_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_SAME_CNTRY_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_TEN_PRINT_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_TEN_PRINT_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_LOST_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_LOST_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_CANCELLED_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_VISA_CANCELLED_IND_1"]],[["","-Select One-"],["Y","Year(s)"],["M","Month(s)"],["W","Week(s)"],["D","Day(s)"],["H","Less Than 24 Hours"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_US_DRIVER_LIC_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPREV_US_DRIVER_LIC_IND_1"]],[["","-Select One-"],["R","REGULAR"],["O","OFFICIAL"],["D","DIPLOMATIC"],["L","LAISSEZ-PASSER"],["T","OTHER"]],[["","- Select One -"],["AFGH","AFGHANISTAN"],["ALB","ALBANIA"],["ALGR","ALGERIA"],["ASMO","AMERICAN SAMOA"],["ANDO","ANDORRA"],["ANGL","ANGOLA"],["ANGU","ANGUILLA"],["ANTI","ANTIGUA AND BARBUDA"],["ARG","ARGENTINA"],["ARM","ARMENIA"],["ASTL","AUSTRALIA"],["AUST","AUSTRIA"],["AZR","AZERBAIJAN"],["BAMA","BAHAMAS"],["BAHR","BAHRAIN"],["BANG","BANGLADESH"],["BRDO","BARBADOS"],["BYS","BELARUS"],["BELG","BELGIUM"],["BLZ","BELIZE"],["BENN","BENIN"],["BERM","BERMUDA"],["BHU","BHUTAN"],["BOL","BOLIVIA"],["BIH","BOSNIA-HERZEGOVINA"],["BOT","BOTSWANA"],["BRZL","BRAZIL"],["IOT","BRITISH INDIAN OCEAN TERRITORY"],["BRNI","BRUNEI"],["BULG","BULGARIA"],["BURK","BURKINA FASO"],["BURM","BURMA"],["BRND","BURUNDI"],["CBDA","CAMBODIA"],["CMRN","CAMEROON"],["CAN","CANADA"],["CAVI","CABO VERDE"],["CAYI","CAYMAN ISLANDS"],["CAFR","CENTRAL AFRICAN REPUBLIC"],["CHAD","CHAD"],["CHIL","CHILE"],["CHIN","CHINA"],["COL","COLOMBIA"],["COMO","COMOROS"],["COD","CONGO, DEMOCRATIC REPUBLIC OF THE"],["CONB","CONGO, REPUBLIC OF THE"],["CSTR","COSTA RICA"],["IVCO","COTE D`IVOIRE"],["HRV","CROATIA"],["CUBA","CUBA"],["CYPR","CYPRUS"],["CZEC","CZECH REPUBLIC"],["DEN","DENMARK"],["DJI","DJIBOUTI"],["DOMN","DOMINICA"],["DOMR","DOMINICAN REPUBLIC"],["ECUA","ECUADOR"],["EGYP","EGYPT"],["ELSL","EL SALVADOR"],["EGN","EQUATORIAL GUINEA"],["ERI","ERITREA"],["EST","ESTONIA"],["SZLD","ESWATINI"],["ETH","ETHIOPIA"],["XEU","EUROPEAN UNION"],["FIJI","FIJI"],["FIN","FINLAND"],["FRAN","FRANCE"],["GABN","GABON"],["GAM","GAMBIA, THE"],["GEO","GEORGIA"],["GER","GERMANY"],["GHAN","GHANA"],["GIB","GIBRALTAR"],["GRC","GREECE"],["GREN","GRENADA"],["GUAT","GUATEMALA"],["GNEA","GUINEA"],["GUIB","GUINEA - BISSAU"],["GUY","GUYANA"],["HAT","HAITI"],["HMD","HEARD AND MCDONALD ISLANDS"],["VAT","HOLY SEE (VATICAN CITY)"],["HOND","HONDURAS"],["HNK","HONG KONG SAR"],["HOKO","HONG KONG, BRITISH CONSULATE GENERAL"],["HUNG","HUNGARY"],["ICLD","ICELAND"],["IND","INDIA"],["IDSA","INDONESIA"],["IRAN","IRAN"],["IRAQ","IRAQ"],["IRE","IRELAND"],["ISRL","ISRAEL"],["ITLY","ITALY"],["JAM","JAMAICA"],["JPN","JAPAN"],["JORD","JORDAN"],["KAZ","KAZAKHSTAN"],["KENY","KENYA"],["KIRI","KIRIBATI"],["PRK","KOREA, DEMOCRATIC REPUBLIC OF (NORTH)"],["KOR","KOREA, REPUBLIC OF (SOUTH)"],["KSV","KOSOVO"],["KUWT","KUWAIT"],["KGZ","KYRGYZSTAN"],["LAOS","LAOS"],["LATV","LATVIA"],["LEBN","LEBANON"],["LES","LESOTHO"],["LIBR","LIBERIA"],["LBYA","LIBYA"],["LCHT","LIECHTENSTEIN"],["LITH","LITHUANIA"],["LXM","LUXEMBOURG"],["MAC","MACAU"],["MKD","MACEDONIA, NORTH"],["MADG","MADAGASCAR"],["MALW","MALAWI"],["MLAS","MALAYSIA"],["MLDV","MALDIVES"],["MALI","MALI"],["MLTA","MALTA"],["RMI","MARSHALL ISLANDS"],["MART","MARTINIQUE"],["MAUR","MAURITANIA"],["MRTS","MAURITIUS"],["MEX","MEXICO"],["FSM","MICRONESIA"],["MLD","MOLDOVA"],["MON","MONACO"],["MONG","MONGOLIA"],["MTG","MONTENEGRO"],["MONT","MONTSERRAT"],["MORO","MOROCCO"],["MOZ","MOZAMBIQUE"],["NAMB","NAMIBIA"],["NAU","NAURU"],["NEP","NEPAL"],["NETH","NETHERLANDS"],["NZLD","NEW ZEALAND"],["NIC","NICARAGUA"],["NIR","NIGER"],["NRA","NIGERIA"],["NORW","NORWAY"],["OMAN","OMAN"],["PKST","PAKISTAN"],["PALA","PALAU"],["PAL","PALESTINIAN AUTHORITY"],["PAN","PANAMA"],["PNG","PAPUA NEW GUINEA"],["PARA","PARAGUAY"],["PERU","PERU"],["PHIL","PHILIPPINES"],["PITC","PITCAIRN ISLANDS"],["POL","POLAND"],["PORT","PORTUGAL"],["QTAR","QATAR"],["ROM","ROMANIA"],["RUS","RUSSIA"],["RWND","RWANDA"],["WSAM","SAMOA"],["SMAR","SAN MARINO"],["STPR","SAO TOME AND PRINCIPE"],["SARB","SAUDI ARABIA"],["SENG","SENEGAL"],["SBA","SERBIA"],["SEYC","SEYCHELLES"],["SLEO","SIERRA LEONE"],["SING","SINGAPORE"],["SVK","SLOVAKIA"],["SVN","SLOVENIA"],["SLMN","SOLOMON ISLANDS"],["SOMA","SOMALIA"],["SAFR","SOUTH AFRICA"],["SSDN","SOUTH SUDAN"],["SPN","SPAIN"],["SRL","SRI LANKA"],["SHEL","ST. HELENA"],["STCN","ST. KITTS AND NEVIS"],["SLCA","ST. LUCIA"],["STVN","ST. VINCENT AND THE GRENADINES"],["SNTD","STATUS NEUTRAL TRAVEL DOCUMENT"],["SUDA","SUDAN"],["SURM","SURINAME"],["SWDN","SWEDEN"],["SWTZ","SWITZERLAND"],["SYR","SYRIA"],["TWAN","TAIWAN"],["TJK","TAJIKISTAN"],["TAZN","TANZANIA"],["THAI","THAILAND"],["TMOR","TIMOR-LESTE"],["TOGO","TOGO"],["TONG","TONGA"],["TRIN","TRINIDAD AND TOBAGO"],["TNSA","TUNISIA"],["TRKY","TURKEY"],["TKM","TURKMENISTAN"],["TCIS","TURKS AND CAICOS ISLANDS"],["TUV","TUVALU"],["UGAN","UGANDA"],["UKR","UKRAINE"],["UAE","UNITED ARAB EMIRATES"],["GRBR","UNITED KINGDOM"],["UNLP","UNITED NATIONS"],["URU","URUGUAY"],["UZB","UZBEKISTAN"],["VANU","VANUATU"],["VENZ","VENEZUELA"],["VTNM","VIETNAM"],["BRVI","VIRGIN ISLANDS, BRITISH"],["WAFT","WALLIS AND FUTUNA ISLANDS"],["YEM","YEMEN"],["ZAMB","ZAMBIA"],["ZIMB","ZIMBABWE"]],[["",""],["01","JAN"],["02","FEB"],["03","MAR"],["04","APR"],["05","MAY"],["06","JUN"],["07","JUL"],["08","AUG"],["09","SEP"],["10","OCT"],["11","NOV"],["12","DEC"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblLOST_PPT_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblLOST_PPT_IND_1"]],[["","- SELECT ONE -"],["R","RELATIVE"],["S","SPOUSE"],["C","FRIEND"],["B","BUSINESS ASSOCIATE"],["P","EMPLOYER"],["H","SCHOOL OFFICIAL"],["O","OTHER"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblFATHER_LIVE_IN_US_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblFATHER_LIVE_IN_US_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblMOTHER_LIVE_IN_US_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblMOTHER_LIVE_IN_US_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblUS_IMMED_RELATIVE_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblUS_IMMED_RELATIVE_IND_1"]],[["","- SELECT ONE -"],["S","SPOUSE"],["F","FIANCÉ/FIANCÉE"],["C","CHILD"],["B","SIBLING"]],[["","- SELECT ONE -"],["S","U.S. CITIZEN"],["C","U.S. LEGAL PERMANENT RESIDENT (LPR)"],["P","NONIMMIGRANT"],["O","OTHER/I DON'T KNOW"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblUS_OTHER_RELATIVE_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblUS_OTHER_RELATIVE_IND_1"]],[["","- Select One -"],["AFGH","AFGHANISTAN"],["ALB","ALBANIA"],["ALGR","ALGERIA"],["ANDO","ANDORRA"],["ANGL","ANGOLA"],["ANGU","ANGUILLA"],["ANTI","ANTIGUA AND BARBUDA"],["ARG","ARGENTINA"],["ARM","ARMENIA"],["ASTL","AUSTRALIA"],["AUST","AUSTRIA"],["AZR","AZERBAIJAN"],["BAMA","BAHAMAS"],["BAHR","BAHRAIN"],["BANG","BANGLADESH"],["BRDO","BARBADOS"],["BYS","BELARUS"],["BELG","BELGIUM"],["BLZ","BELIZE"],["BENN","BENIN"],["BERM","BERMUDA"],["BHU","BHUTAN"],["BOL","BOLIVIA"],["BIH","BOSNIA-HERZEGOVINA"],["BOT","BOTSWANA"],["BRZL","BRAZIL"],["BRNI","BRUNEI"],["BULG","BULGARIA"],["BURK","BURKINA FASO"],["BURM","BURMA"],["BRND","BURUNDI"],["CBDA","CAMBODIA"],["CMRN","CAMEROON"],["CAN","CANADA"],["CAVI","CABO VERDE"],["CAYI","CAYMAN ISLANDS"],["CAFR","CENTRAL AFRICAN REPUBLIC"],["CHAD","CHAD"],["CHIL","CHILE"],["CHIN","CHINA"],["COL","COLOMBIA"],["COMO","COMOROS"],["COD","CONGO, DEMOCRATIC REPUBLIC OF THE"],["CONB","CONGO, REPUBLIC OF THE"],["CSTR","COSTA RICA"],["IVCO","COTE D`IVOIRE"],["HRV","CROATIA"],["CUBA","CUBA"],["CYPR","CYPRUS"],["CZEC","CZECH REPUBLIC"],["DEN","DENMARK"],["DJI","DJIBOUTI"],["DOMN","DOMINICA"],["DOMR","DOMINICAN REPUBLIC"],["ECUA","ECUADOR"],["EGYP","EGYPT"],["ELSL","EL SALVADOR"],["EGN","EQUATORIAL GUINEA"],["ERI","ERITREA"],["EST","ESTONIA"],["SZLD","ESWATINI"],["ETH","ETHIOPIA"],["FIJI","FIJI"],["FIN","FINLAND"],["FRAN","FRANCE"],["GABN","GABON"],["GAM","GAMBIA, THE"],["GEO","GEORGIA"],["GER","GERMANY"],["GHAN","GHANA"],["GIB","GIBRALTAR"],["GRC","GREECE"],["GREN","GRENADA"],["GUAT","GUATEMALA"],["GNEA","GUINEA"],["GUIB","GUINEA - BISSAU"],["GUY","GUYANA"],["HAT","HAITI"],["VAT","HOLY SEE (VATICAN CITY)"],["HOND","HONDURAS"],["HOKO","HONG KONG BNO"],["HNK","HONG KONG SAR"],["HUNG","HUNGARY"],["ICLD","ICELAND"],["IND","INDIA"],["IDSA","INDONESIA"],["IRAN","IRAN"],["IRAQ","IRAQ"],["IRE","IRELAND"],["ISRL","ISRAEL"],["ITLY","ITALY"],["JAM","JAMAICA"],["JPN","JAPAN"],["JORD","JORDAN"],["KAZ","KAZAKHSTAN"],["KENY","KENYA"],["KIRI","KIRIBATI"],["PRK","KOREA, DEMOCRATIC REPUBLIC OF (NORTH)"],["KOR","KOREA, REPUBLIC OF (SOUTH)"],["KSV","KOSOVO"],["KUWT","KUWAIT"],["KGZ","KYRGYZSTAN"],["LAOS","LAOS"],["LATV","LATVIA"],["LEBN","LEBANON"],["LES","LESOTHO"],["LIBR","LIBERIA"],["LBYA","LIBYA"],["LCHT","LIECHTENSTEIN"],["LITH","LITHUANIA"],["LXM","LUXEMBOURG"],["MAC","MACAU"],["MKD","MACEDONIA, NORTH"],["MADG","MADAGASCAR"],["MALW","MALAWI"],["MLAS","MALAYSIA"],["MLDV","MALDIVES"],["MALI","MALI"],["MLTA","MALTA"],["RMI","MARSHALL ISLANDS"],["MAUR","MAURITANIA"],["MRTS","MAURITIUS"],["MEX","MEXICO"],["FSM","MICRONESIA"],["MLD","MOLDOVA"],["MON","MONACO"],["MONG","MONGOLIA"],["MTG","MONTENEGRO"],["MONT","MONTSERRAT"],["MORO","MOROCCO"],["MOZ","MOZAMBIQUE"],["NAMB","NAMIBIA"],["NAU","NAURU"],["NEP","NEPAL"],["NETH","NETHERLANDS"],["NZLD","NEW ZEALAND"],["NIC","NICARAGUA"],["NIR","NIGER"],["NRA","NIGERIA"],["NORW","NORWAY"],["OMAN","OMAN"],["PKST","PAKISTAN"],["PALA","PALAU"],["PAL","PALESTINIAN AUTHORITY"],["PAN","PANAMA"],["PNG","PAPUA NEW GUINEA"],["PARA","PARAGUAY"],["PERU","PERU"],["PHIL","PHILIPPINES"],["PITC","PITCAIRN ISLANDS"],["POL","POLAND"],["PORT","PORTUGAL"],["QTAR","QATAR"],["ROM","ROMANIA"],["RUS","RUSSIA"],["RWND","RWANDA"],["WSAM","SAMOA"],["SMAR","SAN MARINO"],["STPR","SAO TOME AND PRINCIPE"],["SARB","SAUDI ARABIA"],["SENG","SENEGAL"],["SBA","SERBIA"],["SEYC","SEYCHELLES"],["SLEO","SIERRA LEONE"],["SING","SINGAPORE"],["SVK","SLOVAKIA"],["SVN","SLOVENIA"],["SLMN","SOLOMON ISLANDS"],["SOMA","SOMALIA"],["SAFR","SOUTH AFRICA"],["SSDN","SOUTH SUDAN"],["SPN","SPAIN"],["SRL","SRI LANKA"],["SHEL","ST. HELENA"],["STCN","ST. KITTS AND NEVIS"],["SLCA","ST. LUCIA"],["STVN","ST. VINCENT AND THE GRENADINES"],["XXX","STATELESS"],["SUDA","SUDAN"],["SURM","SURINAME"],["SWDN","SWEDEN"],["SWTZ","SWITZERLAND"],["SYR","SYRIA"],["TWAN","TAIWAN"],["TJK","TAJIKISTAN"],["TAZN","TANZANIA"],["THAI","THAILAND"],["TMOR","TIMOR-LESTE"],["TOGO","TOGO"],["TONG","TONGA"],["TRIN","TRINIDAD AND TOBAGO"],["TNSA","TUNISIA"],["TRKY","TURKEY"],["TKM","TURKMENISTAN"],["TCIS","TURKS AND CAICOS ISLANDS"],["TUV","TUVALU"],["UGAN","UGANDA"],["UKR","UKRAINE"],["UAE","UNITED ARAB EMIRATES"],["GRBR","UNITED KINGDOM"],["USA","UNITED STATES OF AMERICA"],["URU","URUGUAY"],["UZB","UZBEKISTAN"],["VANU","VANUATU"],["VENZ","VENEZUELA"],["VTNM","VIETNAM"],["BRVI","VIRGIN ISLANDS, BRITISH"],["WAFT","WALLIS AND FUTUNA ISLANDS"],["SSAH","WESTERN SAHARA"],["YEM","YEMEN"],["ZAMB","ZAMBIA"],["ZIMB","ZIMBABWE"]],[["","-Select One-"],["H","Same as Home Address"],["M","Same as Mailing Address"],["U","Same as U.S. Contact Address"],["D","Do Not Know"],["O","Other (Specify Address)"]],[["","-Select One-"],["A","AGRICULTURE"],["AP","ARTIST/PERFORMER"],["B","BUSINESS"],["CM","COMMUNICATIONS"],["CS","COMPUTER SCIENCE"],["C","CULINARY/FOOD SERVICES"],["ED","EDUCATION"],["EN","ENGINEERING"],["G","GOVERNMENT"],["H","HOMEMAKER"],["LP","LEGAL PROFESSION"],["MH","MEDICAL/HEALTH"],["M","MILITARY"],["NS","NATURAL SCIENCE"],["N","NOT EMPLOYED"],["PS","PHYSICAL SCIENCES"],["RV","RELIGIOUS VOCATION"],["R","RESEARCH"],["RT","RETIRED"],["SS","SOCIAL SCIENCE"],["S","STUDENT"],["O","OTHER"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPreviouslyEmployed_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPreviouslyEmployed_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblOtherEduc_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblOtherEduc_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblCLAN_TRIBE_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblCLAN_TRIBE_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblCOUNTRIES_VISITED_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblCOUNTRIES_VISITED_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblORGANIZATION_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblORGANIZATION_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblSPECIALIZED_SKILLS_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblSPECIALIZED_SKILLS_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblMILITARY_SERVICE_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblMILITARY_SERVICE_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblINSURGENT_ORG_IND_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblINSURGENT_ORG_IND_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblDisease_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblDisease_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblDisorder_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblDisorder_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblDruguser_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblDruguser_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblArrested_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblArrested_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblControlledSubstances_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblControlledSubstances_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblProstitution_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblProstitution_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblMoneyLaundering_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblMoneyLaundering_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblHumanTrafficking_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblHumanTrafficking_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblAssistedSevereTrafficking_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblAssistedSevereTrafficking_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblHumanTraffickingRelated_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblHumanTraffickingRelated_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblIllegalActivity_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblIllegalActivity_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblTerroristActivity_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblTerroristActivity_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblTerroristSupport_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblTerroristSupport_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblTerroristOrg_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblTerroristOrg_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblTerroristRel_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblTerroristRel_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblGenocide_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblGenocide_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblTorture_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblTorture_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblExViolence_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblExViolence_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblChildSoldier_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblChildSoldier_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblReligiousFreedom_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblReligiousFreedom_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblPopulationControls_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblPopulationControls_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblTransplant_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblTransplant_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblImmigrationFraud_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblImmigrationFraud_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblDeport_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblDeport_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblChildCustody_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblChildCustody_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblVotingViolation_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblVotingViolation_1"]],[["Y","Yes","ctl00_SiteContentPlaceHolder_FormView1_rblRenounceExp_0"],["N","No","ctl00_SiteContentPlaceHolder_FormView1_rblRenounceExp_1"]]]};
