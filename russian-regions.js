// Russian subdivisions from ISO 3166-2:RU, with common spellings and abbreviations.
const aliases = `
адыгея|adygea|adygeya
алтай|altai|altay
башкортостан|башкирия|bashkortostan|bashkiria
бурятия|buryatia|buryatiya
дагестан|dagestan
ингушетия|ingushetia|ingushetiya
кабардино балкария|кабардино балкарск|kabardino balkaria|kabardino balkarsk|кбр
калмыкия|kalmykia|kalmykiya
карачаево черкесия|карачаево черкесск|karachay cherkessia|karachayevo cherkessk|кчр
карелия|karelia|kareliya
коми|komi
марий эл|mari el|mariy el
мордовия|mordovia|mordoviya
саха|якутия|sakha|yakutia|yakutiya
северная осетия|алания|северо осетинская|north ossetia|alania|alaniya|рсо алания
татарстан|tatarstan
тыва|тува|tyva|tuva
удмуртия|удмуртская|udmurtia|udmurtiya|udmurtsk
хакасия|khakassia|khakasiya
чечня|чеченская|chechnya|chechensk|chechen
чувашия|чувашская|chuvashia|chuvashiya|chuvashsk
алтайск|altaysk|altaisk
забайкальск|zabaykalsk|zabaikalsk|transbaikal|transbaikalia
камчатск|камчатка|kamchatsk|kamchatka
краснодарск|краснодар|krasnodar|krasnodarsk
красноярск|krasnoyarsk
пермск|пермь|perm|permsk
приморск|приморье|primorsky|primorskiy|primorsk|primorye
ставропольск|ставрополь|stavropol|stavropolsk
хабаровск|khabarovsk|habarovsk
амурск|амур|amur|amursk
архангельск|arkhangelsk|arhangelsk
астраханск|астрахань|astrakhan|astrakhansk
белгородск|белгород|belgorod|belgorodsk
брянск|bryansk
владимирск|владимир|vladimir|vladimirsk
волгоградск|волгоград|volgograd|volgogradsk
вологодск|вологда|vologda|vologodsk
воронежск|воронеж|voronezh|voronezhsk
ивановск|иваново|ivanovo|ivanovsk
иркутск|irkutsk
калининградск|калининград|kaliningrad|kaliningradsk
калужск|калуга|kaluga|kaluzhsk
кемеровск|кемерово|кузбасс|kemerovo|kemerovsk|kuzbass
кировск|киров|kirov|kirovsk
костромск|кострома|kostroma|kostromsk
курганск|курган|kurgan|kurgansk
курск|kursk
ленинградск|ленинград|ленобл|leningrad|leningradsk
липецк|lipetsk|lipeck
магаданск|магадан|magadan|magadansk
московск|мос обл|московская обл|moscow|moskovsk|moskva
мурманск|murmansk
нижегородск|нижний новгород|nizhny novgorod|nizhniy novgorod|nizhegorodsk|nizhny novgorodsk
новгородск|великий новгород|novgorod|novgorodsk|veliky novgorod
новосибирск|novosibirsk
омск|omsk
оренбургск|оренбург|orenburg|orenburgsk
орловск|орел|oryol|orel|orlovsk
пензенск|пенза|penza|penzensk
псковск|псков|pskov|pskovsk
ростовск|ростов на дону|ростов|rostov|rostovsk|rostov on don
рязанск|рязань|ryazan|ryazansk
самарск|самара|samara|samarsk
саратовск|саратов|saratov|saratovsk
сахалинск|сахалин|sakhalin|sakhalinsk
свердловск|sverdlovsk
смоленск|smolensk
тамбовск|тамбов|tambov|tambovsk
тверск|тверь|tver|tversk
томск|tomsk
тульск|тула|tula|tulsk
тюменск|тюмень|tyumen|tumen|tyumensk
ульяновск|ulyanovsk|ulianovsk
челябинск|челяб|chelyabinsk|cheliabinsk|celjabinsk
ярославск|ярославль|yaroslavl|yaroslavsk|iaroslavl
еврейск|jewish|yevrey|yevreysk|evreysk
ненецк|nenets|nenetsk|nenetsia|нао
ханты мансийск|ханты мансийский югра|югра|khanty mansi|khanty mansiysk|yugra|хмао
чукотск|чукотка|chukotka|chukotsk
ямало ненецк|ямал|yamalo nenets|yamalo nenetsk|yamal|янао
москва|moscow city
санкт петербург|петербург|спб|saint petersburg|st petersburg|sankt peterburg
`.trim().split('\n').map((line) => line.split('|'));

function regionKey(value) {
  return String(value ?? '').toLowerCase().replace(/ё/g, 'е')
    .replace(/[^\p{L}]+/gu, ' ').trim().split(' ')
    .filter((word) => !/^(?:г|город|обл|область|области|край|края|респ|республика|республики|регион|автономн\p{L}*|округ|ао|губерния|region|oblast|oblasts|obl|krai|kray|republic|province|autonomous|district|territory)$/u.test(word))
    .map((word) => word.replace(/ск(?:ая|ой|ую|ие|ий|ого|ому|ом|ое)$/u, 'ск')
      .replace(/sk(?:aya|aja|aia|iy|y|ij|oy)$/u, 'sk'))
    .join(' ');
}

const regions = aliases.map((group) => group.map(regionKey));
export function isRussianRegion(value) {
  const key = regionKey(value);
  if (!key) return false;
  if (regions.some((group) => group.includes(key))) return true;
  if (key.length < 6) return false;
  return regions.filter((group) => group.some((name) =>
    name.startsWith(key) && key.length >= name.length * 0.65
    || (' ' + key + ' ').includes(' ' + name + ' ') && name.length >= 6)).length === 1;
}

export function inferredPassportCountry(place, region) {
  return !/[,;]/u.test(place || '') && isRussianRegion(region) ? 'RUS' : '';
}
