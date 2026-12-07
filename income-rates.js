// Currency codes for the current-work country list, based on Unicode CLDR territory data.
const countriesByCurrency = {
  AED: 'UAE',
  AFN: 'AFGH',
  ALL: 'ALB',
  AMD: 'ARM',
  AOA: 'ANGL',
  ARS: 'ARG',
  AUD: 'ASTL CHRI COCI HMD KIRI MLDI NAU NFK TUV',
  AWG: 'ARB',
  AZN: 'AZR',
  BAM: 'BIH',
  BBD: 'BRDO',
  BDT: 'BANG',
  BHD: 'BAHR',
  BIF: 'BRND',
  BMD: 'BERM',
  BND: 'BRNI',
  BOB: 'BOL',
  BRL: 'BRZL',
  BSD: 'BAMA',
  BTN: 'BHU',
  BWP: 'BOT',
  BYN: 'BYS',
  BZD: 'BLZ',
  CAD: 'CAN',
  CDF: 'COD',
  CHF: 'LCHT SWTZ',
  CLP: 'CHIL',
  CNY: 'CHIN',
  COP: 'COL',
  CRC: 'CSTR',
  CUP: 'CUBA',
  CVE: 'CAVI',
  CZK: 'CZEC',
  DJF: 'DJI',
  DKK: 'DEN FRO GRLD',
  DOP: 'DOMR',
  DZD: 'ALGR',
  EGP: 'EGYP',
  ERN: 'ERI',
  ETB: 'ETH',
  EUR: 'ANDO AUST BELG BULG CYPR EST FIN FRAN FRGN FSAT GER GRC GUAD HRV IRE ITLY KSV LATV LITH LXM MAF MART MLTA MON MTG MYT NETH PORT REUN SMAR SPMI SPN SVK SVN VAT',
  FJD: 'FIJI',
  FKP: 'FKLI',
  GBP: 'GRBR NIRE SGS',
  GEL: 'GEO',
  GHS: 'GHAN',
  GIP: 'GIB',
  GMD: 'GAM',
  GNF: 'GNEA',
  GTQ: 'GUAT',
  GYD: 'GUY',
  HKD: 'HNK',
  HNL: 'HOND',
  HTG: 'HAT',
  HUF: 'HUNG',
  IDR: 'IDSA',
  ILS: 'ISRL JRSM XGZ XWB',
  INR: 'IND',
  IQD: 'IRAQ',
  IRR: 'IRAN',
  ISK: 'ICLD',
  JMD: 'JAM',
  JOD: 'JORD',
  JPY: 'JPN',
  KES: 'KENY',
  KGS: 'KGZ',
  KHR: 'CBDA',
  KMF: 'COMO',
  KPW: 'PRK',
  KRW: 'KOR',
  KWD: 'KUWT',
  KYD: 'CAYI',
  KZT: 'KAZ',
  LAK: 'LAOS',
  LBP: 'LEBN',
  LKR: 'SRL',
  LRD: 'LIBR',
  LSL: 'LES',
  LYD: 'LBYA',
  MAD: 'MORO SSAH',
  MDL: 'MLD',
  MGA: 'MADG',
  MKD: 'MKD',
  MMK: 'BURM',
  MNT: 'MONG',
  MOP: 'MAC',
  MRU: 'MAUR',
  MUR: 'MRTS',
  MVR: 'MLDV',
  MWK: 'MALW',
  MXN: 'MEX',
  MYR: 'MLAS',
  MZN: 'MOZ',
  NAD: 'NAMB',
  NGN: 'NRA',
  NIO: 'NIC',
  NOK: 'NORW SJM',
  NPR: 'NEP',
  NZD: 'CKIS NIUE NZLD PITC TKL',
  OMR: 'OMAN',
  PAB: 'PAN',
  PEN: 'PERU',
  PGK: 'PNG',
  PHP: 'PHIL',
  PKR: 'PKST',
  PLN: 'POL',
  PYG: 'PARA',
  QAR: 'QTAR',
  RON: 'ROM',
  RSD: 'SBA',
  RUB: 'RUS',
  RWF: 'RWND',
  SAR: 'SARB',
  SBD: 'SLMN',
  SCR: 'SEYC',
  SDG: 'SUDA',
  SEK: 'SWDN',
  SGD: 'SING',
  SHP: 'SHEL',
  SLE: 'SLEO',
  SOS: 'SOMA',
  SRD: 'SURM',
  SSP: 'SSDN',
  STN: 'STPR',
  SYP: 'SYR',
  SZL: 'SZLD',
  THB: 'THAI',
  TJS: 'TJK',
  TMT: 'TKM',
  TND: 'TNSA',
  TOP: 'TONG',
  TRY: 'TRKY',
  TTD: 'TRIN',
  TWD: 'TWAN',
  TZS: 'TAZN',
  UAH: 'UKR',
  UGX: 'UGAN',
  USD: 'ASMO BON BRVI ECUA ELSL FSM GUAM IOT MDWI MNP PALA PLMR PR RMI SABA STEU TCIS TMOR USA VI WKI XHI',
  UYU: 'URU',
  UZS: 'UZB',
  VES: 'VENZ',
  VND: 'VTNM',
  VUV: 'VANU',
  WST: 'WSAM',
  XAF: 'CAFR CHAD CMRN CONB EGN GABN',
  XCD: 'ANGU ANTI DOMN GREN MONT SLCA STCN STVN',
  XCG: 'CUR STM',
  XOF: 'BENN BURK GUIB IVCO MALI NIR SENG TOGO',
  XPF: 'FPOL NCAL WAFT',
  YER: 'YEM',
  ZAR: 'SAFR',
  ZMW: 'ZAMB',
  ZWG: 'ZIMB',
};
const currencyByCountry = new Map(Object.entries(countriesByCurrency).flatMap(([currency, countries]) =>
  countries.split(' ').map((country) => [country, currency])));

const endpoint = 'https://open.er-api.com/v6/latest/USD';
const cacheKey = 'ds160-public-usd-rates-v1';
const hour = 3600000;
let snapshot;
let nextRequest = 0;
let initialized = false;

function loadCachedRates() {
  if (initialized) return;
  initialized = true;
  try {
    snapshot = JSON.parse(sessionStorage.getItem(cacheKey));
  } catch {
    // The converter also works when browser storage is disabled.
  }
}

function updateRates(refresh) {
  const now = Date.now();
  if (now < nextRequest || now < snapshot?.next) return;
  nextRequest = now + hour;
  fetch(endpoint, { referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(8000) })
    .then((response) => response.ok ? response.json() : null)
    .then((data) => {
      if (data?.result !== 'success' || data.base_code !== 'USD' || !data.rates) return;
      snapshot = {
        timestamp: data.time_last_update_unix * 1000,
        next: data.time_next_update_unix * 1000,
        rates: data.rates,
      };
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify(snapshot));
      } catch {
        // Keep the rates for the rest of the session in memory.
      }
      refresh();
    })
    .catch(() => {});
}

export function estimateMonthlyIncomeUsd(amount, country, refresh) {
  const currency = currencyByCountry.get(country);
  if (!currency || !Number.isSafeInteger(amount) || amount < 0) return null;
  if (currency === 'USD') return { usd: amount, currency };
  loadCachedRates();
  updateRates(refresh);
  const rate = snapshot?.rates?.[currency];
  if (!Number.isFinite(rate) || rate <= 0 || !Number.isFinite(snapshot?.timestamp)
      || Date.now() - snapshot.timestamp > 4 * 24 * hour) return null;
  return { usd: amount / rate, currency, rateDate: new Date(snapshot.timestamp) };
}
