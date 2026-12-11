// ISO 3166-1 alpha-2 market coverage. This is a market directory, not a claim of legal or linguistic completeness.
export const countryCodes = ["AD","AE","AF","AG","AI","AL","AM","AO","AQ","AR","AS","AT","AU","AW","AX","AZ","BA","BB","BD","BE","BF","BG","BH","BI","BJ","BL","BM","BN","BO","BQ","BR","BS","BT","BV","BW","BY","BZ","CA","CC","CD","CF","CG","CH","CI","CK","CL","CM","CN","CO","CR","CU","CV","CW","CX","CY","CZ","DE","DJ","DK","DM","DO","DZ","EC","EE","EG","EH","ER","ES","ET","FI","FJ","FK","FM","FO","FR","GA","GB","GD","GE","GF","GG","GH","GI","GL","GM","GN","GP","GQ","GR","GS","GT","GU","GW","GY","HK","HM","HN","HR","HT","HU","ID","IE","IL","IM","IN","IO","IQ","IR","IS","IT","JE","JM","JO","JP","KE","KG","KH","KI","KM","KN","KP","KR","KW","KY","KZ","LA","LB","LC","LI","LK","LR","LS","LT","LU","LV","LY","MA","MC","MD","ME","MF","MG","MH","MK","ML","MM","MN","MO","MP","MQ","MR","MS","MT","MU","MV","MW","MX","MY","MZ","NA","NC","NE","NF","NG","NI","NL","NO","NP","NR","NU","NZ","OM","PA","PE","PF","PG","PH","PK","PL","PM","PN","PR","PS","PT","PW","PY","QA","RE","RO","RS","RU","RW","SA","SB","SC","SD","SE","SG","SH","SI","SJ","SK","SL","SM","SN","SO","SR","SS","ST","SV","SX","SY","SZ","TC","TD","TF","TG","TH","TJ","TK","TL","TM","TN","TO","TR","TT","TV","TW","TZ","UA","UG","UM","US","UY","UZ","VA","VC","VE","VG","VI","VN","VU","WF","WS","YE","YT","ZA","ZM","ZW"];
export const localeCatalog = [{"code":"en","name":"English","status":"active"},{"code":"es","name":"Español","status":"active"},{"code":"pt","name":"Português","status":"planned"},{"code":"fr","name":"Français","status":"planned"},{"code":"de","name":"Deutsch","status":"planned"},{"code":"it","name":"Italiano","status":"planned"},{"code":"nl","name":"Nederlands","status":"planned"},{"code":"pl","name":"Polski","status":"planned"},{"code":"ru","name":"Русский","status":"planned"},{"code":"uk","name":"Українська","status":"planned"},{"code":"ar","name":"العربية","status":"planned"},{"code":"zh","name":"中文","status":"planned"},{"code":"ja","name":"日本語","status":"planned"},{"code":"ko","name":"한국어","status":"planned"},{"code":"hi","name":"हिन्दी","status":"planned"},{"code":"bn","name":"বাংলা","status":"planned"},{"code":"id","name":"Bahasa Indonesia","status":"planned"},{"code":"tr","name":"Türkçe","status":"planned"},{"code":"vi","name":"Tiếng Việt","status":"planned"},{"code":"th","name":"ไทย","status":"planned"},{"code":"sv","name":"Svenska","status":"planned"},{"code":"da","name":"Dansk","status":"planned"},{"code":"no","name":"Norsk","status":"planned"},{"code":"fi","name":"Suomi","status":"planned"},{"code":"el","name":"Ελληνικά","status":"planned"},{"code":"he","name":"עברית","status":"planned"},{"code":"ro","name":"Română","status":"planned"},{"code":"cs","name":"Čeština","status":"planned"}];
export const countryNames = {"US":"United States","CO":"Colombia","ES":"Spain","GB":"United Kingdom","CA":"Canada","MX":"Mexico","BR":"Brazil","AR":"Argentina","CL":"Chile","PE":"Peru","DE":"Germany","FR":"France","IT":"Italy","PT":"Portugal","NL":"Netherlands","BE":"Belgium","CH":"Switzerland","AT":"Austria","IE":"Ireland","AU":"Australia","NZ":"New Zealand","IN":"India","JP":"Japan","CN":"China","KR":"South Korea","SG":"Singapore","AE":"United Arab Emirates","SA":"Saudi Arabia","ZA":"South Africa","NG":"Nigeria","KE":"Kenya","EG":"Egypt","TR":"Türkiye","PL":"Poland","SE":"Sweden","NO":"Norway","DK":"Denmark","FI":"Finland","GR":"Greece","RU":"Russia","UA":"Ukraine","ID":"Indonesia","TH":"Thailand","VN":"Vietnam","PH":"Philippines","MY":"Malaysia","PK":"Pakistan","BD":"Bangladesh"};

const readyTaxPacks = { US: 'partial', CO: 'partial', ES: 'draft' };
export function getMarketCoverage(code) {
  const countryCode = String(code).toUpperCase();
  return {
    countryCode,
    taxStatus: readyTaxPacks[countryCode] || 'not-reviewed',
    calculatorScope: 'global-core',
    availableLocales: ['en', 'es'],
    publicationEligible: false
  };
}
export function listMarkets(locale = 'en') {
  const names = new Intl.DisplayNames([locale], { type: 'region' });
  return countryCodes.map(code => ({
    code,
    name: countryNames[code] || names.of(code) || code,
    ...getMarketCoverage(code)
  })).sort((a, b) => a.name.localeCompare(b.name, locale));
}
export function getLocaleStatus(code) {
  return localeCatalog.find(locale => locale.code === code) || null;
}
