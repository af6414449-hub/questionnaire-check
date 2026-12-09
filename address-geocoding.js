import { normalizeRussianRegion } from './russian-regions.js';

// Open-Meteo's search uses GeoNames. Only city names and optional country codes are sent.
const geocodingEndpoint = 'https://geocoding-api.open-meteo.com/v1/search';
const cache = new Map();
const englishRegions = new Intl.DisplayNames('en', { type: 'region', fallback: 'none' });
const isoCountries = `
AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ
CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR
GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP
KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ
NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ
TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW
`.trim().split(/\s+/u);
const countryAliases = {
  US: ['UNITED STATES OF AMERICA', 'U.S.A.', 'USA'], GB: ['GREAT BRITAIN', 'UK'], RU: ['RUSSIAN FEDERATION'],
  BA: ['BOSNIA-HERZEGOVINA'], BN: ['BRUNEI DARUSSALAM'], CD: ['CONGO, DEMOCRATIC REPUBLIC OF THE'],
  CG: ['CONGO, REPUBLIC OF THE'], CI: ["COTE D'IVOIRE"], CZ: ['CZECH REPUBLIC'],
  FK: ['FALKLAND ISLANDS (ISLAS MALVINAS)'], GM: ['GAMBIA, THE'], HK: ['HONG KONG SAR'],
  KP: ['KOREA, DEMOCRATIC REPUBLIC OF (NORTH)'], KR: ['KOREA, REPUBLIC OF (SOUTH)'], LA: ['LAO PDR'],
  MO: ['MACAU', 'MACAU SAR'], MM: ['BURMA'], MK: ['MACEDONIA, NORTH'], PS: ['PALESTINIAN AUTHORITY'],
  SH: ['ST. HELENA'], SZ: ['SWAZILAND'], TL: ['EAST TIMOR'], TR: ['TURKEY'],
  VA: ['HOLY SEE (VATICAN CITY)'], VG: ['VIRGIN ISLANDS, BRITISH'], VI: ['VIRGIN ISLANDS, U.S.'],
};

function locationKey(value) {
  return String(value ?? '').toLowerCase().normalize('NFD')
    .replace(/([a-z])\p{M}+/gu, '$1').normalize('NFC')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim().replace(/ё/g, 'е');
}

const isoByName = new Map(isoCountries.flatMap((code) =>
  [code, englishRegions.of(code), ...(countryAliases[code] || [])].filter(Boolean).map((name) => [locationKey(name), code])));

const addresses = {
  1: [['tbxAPP_POB_CITY', 'tbxAPP_POB_ST_PROVINCE', 'ddlAPP_POB_CNTRY']],
  3: [['tbxCity', 'ddlTravelState', null, 'US'], ['tbxPayerCity', 'tbxPayerStateProvince', 'ddlPayerCountry']],
  6: [['tbxAPP_ADDR_CITY', 'tbxAPP_ADDR_STATE', 'ddlCountry'], ['tbxMAILING_ADDR_CITY', 'tbxMAILING_ADDR_STATE', 'ddlMailCountry']],
  7: [['tbxPPT_ISSUED_IN_CITY', 'tbxPPT_ISSUED_IN_STATE', 'ddlPPT_ISSUED_IN_CNTRY']],
  8: [['tbxUS_POC_ADDR_CITY', 'ddlUS_POC_ADDR_STATE', null, 'US']],
  10: [['tbxSpousePOBCity', null, 'ddlSpousePOBCountry']],
  12: [['tbxEmpSchCity', 'tbxWORK_EDUC_ADDR_STATE', 'ddlEmpSchCountry']],
  16: [['tbxSchoolCity', 'ddlSchoolState', null, 'US']],
};
const repeatedAddresses = {
  11: [['DListSpouse', 'tbxSpousePOBCity', null, 'ddlSpousePOBCountry']],
  13: [
    ['dtlPrevEmpl', 'tbEmployerCity', 'tbxPREV_EMPL_ADDR_STATE', 'DropDownList2'],
    ['dtlPrevEduc', 'tbxSchoolCity', 'tbxEDUC_INST_ADDR_STATE', 'ddlSchoolCountry'],
  ],
  15: [['dtlStudentAddPOC', 'tbxADD_POC_ADDR_CITY', 'tbxADD_POC_ADDR_STATE', 'ddlADD_POC_ADDR_CTRY']],
};

export function* addressControls(rank, items) {
  yield* addresses[rank] || [];
  for (const [family, city, region, country] of repeatedAddresses[rank] || []) {
    for (const control of items.keys()) {
      if (!control.startsWith(family + '/') || !control.endsWith('/' + city)) continue;
      const prefix = control.slice(0, -city.length);
      yield [control, region && prefix + region, prefix + country];
    }
  }
}

function cityName(value) {
  const clean = questionnaireCityParts(value).city.replace(/\s+/gu, ' ');
  return clean.length >= 2 && clean.length <= 80 && /^(?=.*\p{L})[\p{L}\p{M}\p{N} .’'\p{Pd}]+$/u.test(clean)
    && !ceacEmpty(clean) && !ceacNA(clean) ? clean : '';
}

const shortRegionName = (value) => value.replace(/sk(?:aya|aja|aia|iy|y|ij|oy)\b/giu, 'sk');

function regionKey(value) {
  const text = String(value ?? '');
  const english = /\p{Script=Cyrillic}/u.test(text) ? englishTextForQuestionnaire(text, '', undefined) : text;
  return locationKey(shortRegionName(english)).replace(/\b(?:state|region|province|oblast|oblasts|republic|territory|autonomous|district|of|the)\b/g, '')
    .trim().replace(/\s+/g, ' ');
}

function countryOption(field, iso, country) {
  return field.options.find(({ value, label }) => value && iso && isoByName.get(locationKey(label)) === iso)
    || field.options[questionnaireValueOption(field, countryCandidate(country))];
}

function bestLocation(results, names, region) {
  let matches = results.filter((result) =>
    names.has(locationKey(result.name)) && /^PPL/.test(result.feature_code || ''));
  if (region) {
    const filter = regionKey(region);
    matches = matches.filter((result) => regionKey(result.admin1) === filter
      || (result.country_code === 'US' && licenseState(region) && licenseState(region) === licenseState(result.admin1)));
  }
  const unique = (places, key, normalize) => places.length && places.every((place) => place[key]
    && normalize(place[key]) === normalize(places[0][key])) ? places[0][key] : '';
  const code = unique(matches, 'country_code', locationKey);
  if (!code) return null;
  const centers = matches.filter(({ feature_code }) => /^(?:PPLC|PPLA[2-5]?)$/.test(feature_code));
  const admin1 = unique(matches, 'admin1', regionKey) || unique(centers, 'admin1', regionKey);
  const regionName = code === 'RU' && /^(?:Moscow|Moskovskaya) Oblast$/i.test(admin1) ? 'Moscow Region' : admin1;
  return { code, country: matches[0].country, region: regionName };
}

async function fetchLocations(city, knownCountry, language = 'en') {
  const url = new URL(geocodingEndpoint);
  const { iso, label } = knownCountry;
  url.search = new URLSearchParams({ name: !iso && label ? city + ', ' + label : city, count: '30', language });
  if (iso) url.searchParams.set('countryCode', iso);
  const response = await fetch(url, { signal: AbortSignal.timeout(10000), credentials: 'omit', referrerPolicy: 'no-referrer' });
  if (!response.ok) throw new Error('Open-Meteo: ' + response.status);
  const { results = [] } = await response.json();
  return results.filter((result) => iso ? result.country_code === iso
    : !label || [result.country, englishRegions.of(result.country_code || 'ZZ')].some((name) => locationKey(name) === locationKey(label)));
}

function lookup(city, rawCity, knownCountry, region, refresh) {
  const key = JSON.stringify([locationKey(city), locationKey(rawCity), knownCountry.iso, knownCountry.label, regionKey(region)]);
  const previous = cache.get(key);
  if (previous && previous.expires > Date.now()) return previous.result;
  if (cache.size >= 128 && !cache.has(key)) cache.delete(cache.keys().next().value);
  const record = { expires: Infinity, result: null };
  cache.set(key, record);
  const names = new Set([city, rawCity].filter(Boolean).map(locationKey));
  (async () => {
    const primary = city || rawCity;
    let results = await fetchLocations(primary, knownCountry);
    const rawLanguage = /\p{Script=Cyrillic}/u.test(rawCity) ? 'ru' : 'en';
    if (rawCity && (primary !== rawCity || rawLanguage !== 'en')
        && !results.some(({ name, feature_code }) => names.has(locationKey(name)) && /^PPL/.test(feature_code || ''))) {
      results = await fetchLocations(rawCity, knownCountry, rawLanguage);
    }
    return bestLocation(results, names, region);
  })().then((result) => {
    record.result = result;
    record.expires = Date.now() + 60 * 60 * 1000;
    if (result && (result.region || !knownCountry.iso && !knownCountry.label)) refresh();
  }).catch(() => {
    record.expires = Date.now() + 60000;
  });
  return null;
}

const emptyTarget = (item) => item && ceacEmpty(item.value)
  && !item.answers?.some((answer) => !ceacEmpty(answer) && ceacNA(answer));

export function addressGeocodingHints(rows, add, refresh) {
  for (const [rank, items] of rows) {
    for (const [cityControl, regionControl, countryControl, fixedIso] of addressControls(rank, items)) {
      const cityItem = items.get(cityControl);
      const country = items.get(countryControl);
      const region = items.get(regionControl);
      const needsCountry = emptyTarget(country);
      const needsRegion = emptyTarget(region);
      if (!cityItem || (!needsCountry && !needsRegion)) continue;
      const city = cityName(cityItem.value);
      if (!city) continue;
      const raw = cityItem.manual ? '' : cityItem.answers?.[0];
      const rawCity = cityName(rank === 7 ? passportIssuancePlace(raw).city : raw);
      const countryLabel = country?.field.options.find(({ value }) => value && value === country.value)?.label || '';
      const iso = fixedIso || isoByName.get(locationKey(countryLabel)) || '';
      const result = lookup(city, rawCity, { iso, label: iso ? '' : countryLabel }, region?.value, refresh);
      if (!result) continue;
      if (needsCountry) {
        const option = countryOption(country.field, result.code, result.country);
        if (option) add(rank, countryControl, country, option.value, option.label);
      }
      if (needsRegion && result.region) {
        const field = region.field;
        const option = field.options[questionnaireValueOption(field, result.region)]
          || (result.code === 'US' && field.options.find(({ value }) => value === licenseState(result.region)));
        const english = englishTextForQuestionnaire(result.region, regionControl);
        const value = field.options.length ? option?.value : normalizeCeacText(
          result.code === 'RU' ? normalizeRussianRegion(english, 'RUS') || shortRegionName(english) : english,
          undefined, true,
        );
        const label = option?.label || value || result.region;
        add(rank, regionControl, region, value && !ceacValueProblem(field, regionControl, value) ? value : '', label);
      }
    }
  }
}
