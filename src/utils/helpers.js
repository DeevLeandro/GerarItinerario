export const uid = () => Math.random().toString(36).substr(2, 9);

export const fmtDate = (s) => {
  if (!s) return '';
  const [y, m, d] = s.split('-');
  return `${d}/${m}/${y}`;
};

export const fmtDatePtBr = (s) => {
  if (!s) return '';
  const [y, m, d] = s.split('-');
  return `${d}/${m}/${y}`;
};

export const fmtDateTime = (date, time) => {
  if (!date) return '';
  return `${fmtDate(date)}${time ? ` às ${time}` : ''}`;
};

// ── FUSOS HORÁRIOS ────────────────────────────────────────────────────────────
// Mapeamento IATA → IANA timezone (aeroportos mais usados do mundo).
// Aeroporto que não estiver aqui: o usuário escolhe o fuso manualmente no select.
export const AIRPORT_TIMEZONES = {
  // ── Brasil ──
  GRU: 'America/Sao_Paulo', CGH: 'America/Sao_Paulo', VCP: 'America/Sao_Paulo',
  GIG: 'America/Sao_Paulo', SDU: 'America/Sao_Paulo', BSB: 'America/Sao_Paulo',
  CNF: 'America/Sao_Paulo', PLU: 'America/Sao_Paulo', CWB: 'America/Sao_Paulo',
  POA: 'America/Sao_Paulo', FLN: 'America/Sao_Paulo', NVT: 'America/Sao_Paulo',
  XAP: 'America/Sao_Paulo', JOI: 'America/Sao_Paulo', IGU: 'America/Sao_Paulo',
  LDB: 'America/Sao_Paulo', MGF: 'America/Sao_Paulo', CXJ: 'America/Sao_Paulo',
  PET: 'America/Sao_Paulo', UDI: 'America/Sao_Paulo', RAO: 'America/Sao_Paulo',
  SJK: 'America/Sao_Paulo', SOD: 'America/Sao_Paulo', CFB: 'America/Sao_Paulo',
  VIX: 'America/Sao_Paulo', GYN: 'America/Sao_Paulo', IMP: 'America/Fortaleza',
  SSA: 'America/Bahia', BPS: 'America/Bahia', IOS: 'America/Bahia',
  FOR: 'America/Fortaleza', REC: 'America/Recife', NAT: 'America/Fortaleza',
  MCZ: 'America/Maceio', AJU: 'America/Maceio', JPA: 'America/Fortaleza',
  THE: 'America/Fortaleza', SLZ: 'America/Fortaleza', PNZ: 'America/Recife',
  MAO: 'America/Manaus', BEL: 'America/Belem', MCP: 'America/Belem',
  STM: 'America/Santarem', PMW: 'America/Araguaina', CGB: 'America/Cuiaba',
  CGR: 'America/Campo_Grande', PVH: 'America/Porto_Velho', RBR: 'America/Rio_Branco',
  BVB: 'America/Boa_Vista', FEN: 'America/Noronha',

  // ── EUA / Canadá ──
  JFK: 'America/New_York', LGA: 'America/New_York', EWR: 'America/New_York',
  MIA: 'America/New_York', FLL: 'America/New_York', MCO: 'America/New_York',
  TPA: 'America/New_York', ATL: 'America/New_York', BOS: 'America/New_York',
  DCA: 'America/New_York', IAD: 'America/New_York', BWI: 'America/New_York',
  CLT: 'America/New_York', PHL: 'America/New_York', DTW: 'America/Detroit',
  PIT: 'America/New_York', RDU: 'America/New_York', JAX: 'America/New_York',
  PBI: 'America/New_York', RSW: 'America/New_York',
  ORD: 'America/Chicago', MDW: 'America/Chicago', DFW: 'America/Chicago',
  DAL: 'America/Chicago', IAH: 'America/Chicago', HOU: 'America/Chicago',
  AUS: 'America/Chicago', SAT: 'America/Chicago', MSP: 'America/Chicago',
  MSY: 'America/Chicago', STL: 'America/Chicago', MCI: 'America/Chicago',
  BNA: 'America/Chicago', MKE: 'America/Chicago',
  DEN: 'America/Denver', SLC: 'America/Denver', PHX: 'America/Phoenix',
  ABQ: 'America/Denver', BOI: 'America/Boise',
  LAX: 'America/Los_Angeles', SFO: 'America/Los_Angeles', SAN: 'America/Los_Angeles',
  SJC: 'America/Los_Angeles', OAK: 'America/Los_Angeles', SEA: 'America/Los_Angeles',
  PDX: 'America/Los_Angeles', LAS: 'America/Los_Angeles', SMF: 'America/Los_Angeles',
  HNL: 'Pacific/Honolulu', OGG: 'Pacific/Honolulu', ANC: 'America/Anchorage',
  YYZ: 'America/Toronto', YTZ: 'America/Toronto', YUL: 'America/Toronto',
  YOW: 'America/Toronto', YVR: 'America/Vancouver', YYC: 'America/Edmonton',
  YEG: 'America/Edmonton', YWG: 'America/Winnipeg', YHZ: 'America/Halifax',
  YQB: 'America/Toronto', YYT: 'America/St_Johns',

  // ── América Latina e Caribe ──
  EZE: 'America/Argentina/Buenos_Aires', AEP: 'America/Argentina/Buenos_Aires',
  COR: 'America/Argentina/Cordoba', MDZ: 'America/Argentina/Mendoza',
  USH: 'America/Argentina/Ushuaia', BRC: 'America/Argentina/Salta',
  SCL: 'America/Santiago', PUQ: 'America/Punta_Arenas', IPC: 'Pacific/Easter',
  LIM: 'America/Lima', CUZ: 'America/Lima', BOG: 'America/Bogota',
  MDE: 'America/Bogota', CTG: 'America/Bogota', CLO: 'America/Bogota',
  UIO: 'America/Guayaquil', GYE: 'America/Guayaquil', GPS: 'Pacific/Galapagos',
  CCS: 'America/Caracas', MVD: 'America/Montevideo', ASU: 'America/Asuncion',
  VVI: 'America/La_Paz', LPB: 'America/La_Paz', GEO: 'America/Guyana',
  PBM: 'America/Paramaribo', CAY: 'America/Cayenne',
  MEX: 'America/Mexico_City', GDL: 'America/Mexico_City', MTY: 'America/Monterrey',
  CUN: 'America/Cancun', TIJ: 'America/Tijuana', SJD: 'America/Mazatlan',
  PVR: 'America/Mexico_City', GUA: 'America/Guatemala', SAL: 'America/El_Salvador',
  TGU: 'America/Tegucigalpa', MGA: 'America/Managua', SJO: 'America/Costa_Rica',
  PTY: 'America/Panama', BZE: 'America/Belize',
  HAV: 'America/Havana', SJU: 'America/Puerto_Rico', SDQ: 'America/Santo_Domingo',
  PUJ: 'America/Santo_Domingo', KIN: 'America/Jamaica', MBJ: 'America/Jamaica',
  NAS: 'America/Nassau', GCM: 'America/Cayman', BGI: 'America/Barbados',
  POS: 'America/Port_of_Spain', AUA: 'America/Aruba', CUR: 'America/Curacao',
  SXM: 'America/Lower_Princes', PTP: 'America/Guadeloupe', FDF: 'America/Martinique',
  ANU: 'America/Antigua', UVF: 'America/St_Lucia',

  // ── Europa ──
  LHR: 'Europe/London', LGW: 'Europe/London', STN: 'Europe/London',
  LTN: 'Europe/London', LCY: 'Europe/London', MAN: 'Europe/London',
  BHX: 'Europe/London', EDI: 'Europe/London', GLA: 'Europe/London',
  DUB: 'Europe/Dublin', ORK: 'Europe/Dublin', SNN: 'Europe/Dublin',
  LIS: 'Europe/Lisbon', OPO: 'Europe/Lisbon', FAO: 'Europe/Lisbon',
  FNC: 'Atlantic/Madeira', PDL: 'Atlantic/Azores',
  CDG: 'Europe/Paris', ORY: 'Europe/Paris', NCE: 'Europe/Paris',
  LYS: 'Europe/Paris', MRS: 'Europe/Paris', TLS: 'Europe/Paris', BOD: 'Europe/Paris',
  FRA: 'Europe/Berlin', MUC: 'Europe/Berlin', TXL: 'Europe/Berlin',
  BER: 'Europe/Berlin', DUS: 'Europe/Berlin', HAM: 'Europe/Berlin',
  CGN: 'Europe/Berlin', STR: 'Europe/Berlin',
  AMS: 'Europe/Amsterdam', RTM: 'Europe/Amsterdam', EIN: 'Europe/Amsterdam',
  BRU: 'Europe/Brussels', CRL: 'Europe/Brussels', LUX: 'Europe/Luxembourg',
  MAD: 'Europe/Madrid', BCN: 'Europe/Madrid', AGP: 'Europe/Madrid',
  VLC: 'Europe/Madrid', SVQ: 'Europe/Madrid', PMI: 'Europe/Madrid',
  IBZ: 'Europe/Madrid', BIO: 'Europe/Madrid',
  TFN: 'Atlantic/Canary', TFS: 'Atlantic/Canary', LPA: 'Atlantic/Canary',
  ACE: 'Atlantic/Canary', FUE: 'Atlantic/Canary',
  FCO: 'Europe/Rome', CIA: 'Europe/Rome', MXP: 'Europe/Rome', LIN: 'Europe/Rome',
  BGY: 'Europe/Rome', NAP: 'Europe/Rome', VCE: 'Europe/Rome', BLQ: 'Europe/Rome',
  FLR: 'Europe/Rome', PSA: 'Europe/Rome', CTA: 'Europe/Rome', PMO: 'Europe/Rome',
  TRN: 'Europe/Rome', VRN: 'Europe/Rome',
  ZRH: 'Europe/Zurich', GVA: 'Europe/Zurich', BSL: 'Europe/Zurich',
  VIE: 'Europe/Vienna', SZG: 'Europe/Vienna', INN: 'Europe/Vienna',
  ARN: 'Europe/Stockholm', GOT: 'Europe/Stockholm', OSL: 'Europe/Oslo',
  BGO: 'Europe/Oslo', CPH: 'Europe/Copenhagen', HEL: 'Europe/Helsinki',
  KEF: 'Atlantic/Reykjavik', RKV: 'Atlantic/Reykjavik',
  WAW: 'Europe/Warsaw', WMI: 'Europe/Warsaw', KRK: 'Europe/Warsaw',
  PRG: 'Europe/Prague', BUD: 'Europe/Budapest', BTS: 'Europe/Bratislava',
  LJU: 'Europe/Ljubljana', ZAG: 'Europe/Zagreb', SPU: 'Europe/Zagreb',
  DBV: 'Europe/Zagreb', BEG: 'Europe/Belgrade', SJJ: 'Europe/Sarajevo',
  SKP: 'Europe/Skopje', TIA: 'Europe/Tirane', TGD: 'Europe/Podgorica',
  OTP: 'Europe/Bucharest', SOF: 'Europe/Sofia', ATH: 'Europe/Athens',
  SKG: 'Europe/Athens', HER: 'Europe/Athens', JMK: 'Europe/Athens',
  MLA: 'Europe/Malta', LCA: 'Asia/Nicosia', PFO: 'Asia/Nicosia',
  RIX: 'Europe/Riga', TLL: 'Europe/Tallinn', VNO: 'Europe/Vilnius',
  KBP: 'Europe/Kyiv', IEV: 'Europe/Kyiv', KIV: 'Europe/Chisinau',
  MSQ: 'Europe/Minsk', SVO: 'Europe/Moscow', DME: 'Europe/Moscow',
  VKO: 'Europe/Moscow', LED: 'Europe/Moscow', KZN: 'Europe/Moscow',
  AER: 'Europe/Moscow', SVX: 'Asia/Yekaterinburg', OVB: 'Asia/Novosibirsk',
  KJA: 'Asia/Krasnoyarsk', IKT: 'Asia/Irkutsk', VVO: 'Asia/Vladivostok',
  IST: 'Europe/Istanbul', SAW: 'Europe/Istanbul', ESB: 'Europe/Istanbul',
  AYT: 'Europe/Istanbul', ADB: 'Europe/Istanbul', DLM: 'Europe/Istanbul',
  BJV: 'Europe/Istanbul', TBS: 'Asia/Tbilisi', EVN: 'Asia/Yerevan', GYD: 'Asia/Baku',

  // ── Oriente Médio ──
  DXB: 'Asia/Dubai', DWC: 'Asia/Dubai', SHJ: 'Asia/Dubai', AUH: 'Asia/Dubai',
  DOH: 'Asia/Qatar', BAH: 'Asia/Bahrain', KWI: 'Asia/Kuwait', MCT: 'Asia/Muscat',
  RUH: 'Asia/Riyadh', JED: 'Asia/Riyadh', DMM: 'Asia/Riyadh', MED: 'Asia/Riyadh',
  AMM: 'Asia/Amman', AQJ: 'Asia/Amman', BEY: 'Asia/Beirut', TLV: 'Asia/Jerusalem',
  BGW: 'Asia/Baghdad', EBL: 'Asia/Baghdad', IKA: 'Asia/Tehran', THR: 'Asia/Tehran',
  DAM: 'Asia/Damascus', SAH: 'Asia/Aden',

  // ── Ásia ──
  DEL: 'Asia/Kolkata', BOM: 'Asia/Kolkata', BLR: 'Asia/Kolkata', MAA: 'Asia/Kolkata',
  HYD: 'Asia/Kolkata', CCU: 'Asia/Kolkata', COK: 'Asia/Kolkata', GOI: 'Asia/Kolkata',
  AMD: 'Asia/Kolkata', PNQ: 'Asia/Kolkata', JAI: 'Asia/Kolkata',
  KHI: 'Asia/Karachi', LHE: 'Asia/Karachi', ISB: 'Asia/Karachi',
  DAC: 'Asia/Dhaka', CMB: 'Asia/Colombo', KTM: 'Asia/Kathmandu', MLE: 'Indian/Maldives',
  PBH: 'Asia/Thimphu', KBL: 'Asia/Kabul', TAS: 'Asia/Tashkent', ALA: 'Asia/Almaty',
  NQZ: 'Asia/Almaty', FRU: 'Asia/Bishkek', DYU: 'Asia/Dushanbe', ASB: 'Asia/Ashgabat',
  BKK: 'Asia/Bangkok', DMK: 'Asia/Bangkok', HKT: 'Asia/Bangkok', CNX: 'Asia/Bangkok',
  USM: 'Asia/Bangkok', SGN: 'Asia/Ho_Chi_Minh', HAN: 'Asia/Ho_Chi_Minh',
  DAD: 'Asia/Ho_Chi_Minh', PNH: 'Asia/Phnom_Penh', REP: 'Asia/Phnom_Penh',
  VTE: 'Asia/Vientiane', RGN: 'Asia/Yangon',
  SIN: 'Asia/Singapore', KUL: 'Asia/Kuala_Lumpur', PEN: 'Asia/Kuala_Lumpur',
  BKI: 'Asia/Kuching', KCH: 'Asia/Kuching', BWN: 'Asia/Brunei',
  CGK: 'Asia/Jakarta', SUB: 'Asia/Jakarta', DPS: 'Asia/Makassar',
  UPG: 'Asia/Makassar', JOG: 'Asia/Jakarta', MNL: 'Asia/Manila',
  CEB: 'Asia/Manila', CRK: 'Asia/Manila', DVO: 'Asia/Manila',
  HKG: 'Asia/Hong_Kong', MFM: 'Asia/Macau', TPE: 'Asia/Taipei', TSA: 'Asia/Taipei',
  KHH: 'Asia/Taipei', PEK: 'Asia/Shanghai', PKX: 'Asia/Shanghai', PVG: 'Asia/Shanghai',
  SHA: 'Asia/Shanghai', CAN: 'Asia/Shanghai', SZX: 'Asia/Shanghai', CTU: 'Asia/Shanghai',
  TFU: 'Asia/Shanghai', CKG: 'Asia/Shanghai', XIY: 'Asia/Shanghai', KMG: 'Asia/Shanghai',
  HGH: 'Asia/Shanghai', NKG: 'Asia/Shanghai', WUH: 'Asia/Shanghai', XMN: 'Asia/Shanghai',
  URC: 'Asia/Urumqi',
  NRT: 'Asia/Tokyo', HND: 'Asia/Tokyo', KIX: 'Asia/Tokyo', ITM: 'Asia/Tokyo',
  NGO: 'Asia/Tokyo', FUK: 'Asia/Tokyo', CTS: 'Asia/Tokyo', OKA: 'Asia/Tokyo',
  ICN: 'Asia/Seoul', GMP: 'Asia/Seoul', PUS: 'Asia/Seoul', CJU: 'Asia/Seoul',
  ULN: 'Asia/Ulaanbaatar',

  // ── Oceania ──
  SYD: 'Australia/Sydney', MEL: 'Australia/Melbourne', BNE: 'Australia/Brisbane',
  OOL: 'Australia/Brisbane', CNS: 'Australia/Brisbane', PER: 'Australia/Perth',
  ADL: 'Australia/Adelaide', CBR: 'Australia/Sydney', HBA: 'Australia/Hobart',
  DRW: 'Australia/Darwin', ASP: 'Australia/Darwin',
  AKL: 'Pacific/Auckland', WLG: 'Pacific/Auckland', CHC: 'Pacific/Auckland',
  ZQN: 'Pacific/Auckland', NAN: 'Pacific/Fiji', PPT: 'Pacific/Tahiti',
  NOU: 'Pacific/Noumea', POM: 'Pacific/Port_Moresby', GUM: 'Pacific/Guam',
  APW: 'Pacific/Apia', TBU: 'Pacific/Tongatapu', VLI: 'Pacific/Efate',
  RAR: 'Pacific/Rarotonga', HIR: 'Pacific/Guadalcanal',

  // ── África ──
  JNB: 'Africa/Johannesburg', CPT: 'Africa/Johannesburg', DUR: 'Africa/Johannesburg',
  WDH: 'Africa/Windhoek', GBE: 'Africa/Gaborone', MPM: 'Africa/Maputo',
  HRE: 'Africa/Harare', LUN: 'Africa/Lusaka', LLW: 'Africa/Blantyre',
  LAD: 'Africa/Luanda', FIH: 'Africa/Kinshasa', BZV: 'Africa/Brazzaville',
  LBV: 'Africa/Libreville', DLA: 'Africa/Douala', LOS: 'Africa/Lagos',
  ABV: 'Africa/Lagos', ACC: 'Africa/Accra', ABJ: 'Africa/Abidjan',
  DSS: 'Africa/Dakar', BJL: 'Africa/Banjul', CKY: 'Africa/Conakry',
  FNA: 'Africa/Freetown', ROB: 'Africa/Monrovia', BKO: 'Africa/Bamako',
  OUA: 'Africa/Ouagadougou', NIM: 'Africa/Niamey', NDJ: 'Africa/Ndjamena',
  RAI: 'Atlantic/Cape_Verde', SID: 'Atlantic/Cape_Verde',
  NBO: 'Africa/Nairobi', MBA: 'Africa/Nairobi', EBB: 'Africa/Kampala',
  KGL: 'Africa/Kigali', DAR: 'Africa/Dar_es_Salaam', JRO: 'Africa/Dar_es_Salaam',
  ZNZ: 'Africa/Dar_es_Salaam', ADD: 'Africa/Addis_Ababa', JIB: 'Africa/Djibouti',
  MGQ: 'Africa/Mogadishu', KRT: 'Africa/Khartoum', JUB: 'Africa/Juba',
  TNR: 'Indian/Antananarivo', MRU: 'Indian/Mauritius', SEZ: 'Indian/Mahe',
  RUN: 'Indian/Reunion',
  CAI: 'Africa/Cairo', HRG: 'Africa/Cairo', SSH: 'Africa/Cairo',
  CMN: 'Africa/Casablanca', RAK: 'Africa/Casablanca', TNG: 'Africa/Casablanca',
  ALG: 'Africa/Algiers', TUN: 'Africa/Tunis', TIP: 'Africa/Tripoli',
};

// Nomes amigáveis (opcionais) para alguns fusos. Os demais são gerados
// automaticamente a partir do identificador IANA.
const NOMES_AMIGAVEIS = {
  'America/Sao_Paulo': '🇧🇷 Brasília / São Paulo',
  'America/Bahia': '🇧🇷 Salvador (BA)',
  'America/Fortaleza': '🇧🇷 Fortaleza',
  'America/Recife': '🇧🇷 Recife',
  'America/Maceio': '🇧🇷 Maceió / Aracaju',
  'America/Belem': '🇧🇷 Belém / Macapá',
  'America/Araguaina': '🇧🇷 Palmas (TO)',
  'America/Manaus': '🇧🇷 Manaus',
  'America/Cuiaba': '🇧🇷 Cuiabá',
  'America/Campo_Grande': '🇧🇷 Campo Grande',
  'America/Porto_Velho': '🇧🇷 Porto Velho',
  'America/Boa_Vista': '🇧🇷 Boa Vista',
  'America/Rio_Branco': '🇧🇷 Rio Branco',
  'America/Noronha': '🇧🇷 Fernando de Noronha',
  'America/Santarem': '🇧🇷 Santarém',
  'America/New_York': '🇺🇸 Nova York / Miami (ET)',
  'America/Chicago': '🇺🇸 Chicago / Dallas (CT)',
  'America/Denver': '🇺🇸 Denver (MT)',
  'America/Phoenix': '🇺🇸 Phoenix (MST)',
  'America/Los_Angeles': '🇺🇸 Los Angeles (PT)',
  'America/Anchorage': '🇺🇸 Anchorage',
  'Pacific/Honolulu': '🇺🇸 Honolulu',
  'America/Toronto': '🇨🇦 Toronto',
  'America/Vancouver': '🇨🇦 Vancouver',
  'America/Mexico_City': '🇲🇽 Cidade do México',
  'America/Cancun': '🇲🇽 Cancún',
  'America/Argentina/Buenos_Aires': '🇦🇷 Buenos Aires',
  'America/Santiago': '🇨🇱 Santiago',
  'America/Bogota': '🇨🇴 Bogotá',
  'America/Lima': '🇵🇪 Lima',
  'America/Montevideo': '🇺🇾 Montevidéu',
  'Europe/Lisbon': '🇵🇹 Lisboa',
  'Europe/London': '🇬🇧 Londres',
  'Europe/Dublin': '🇮🇪 Dublin',
  'Europe/Paris': '🇫🇷 Paris',
  'Europe/Madrid': '🇪🇸 Madri / Barcelona',
  'Europe/Rome': '🇮🇹 Roma / Milão',
  'Europe/Berlin': '🇩🇪 Berlim / Frankfurt',
  'Europe/Amsterdam': '🇳🇱 Amsterdã',
  'Europe/Zurich': '🇨🇭 Zurique / Genebra',
  'Europe/Athens': '🇬🇷 Atenas',
  'Europe/Istanbul': '🇹🇷 Istambul',
  'Europe/Moscow': '🇷🇺 Moscou',
  'Asia/Jerusalem': '🇮🇱 Tel Aviv',
  'Asia/Dubai': '🇦🇪 Dubai / Abu Dhabi',
  'Asia/Qatar': '🇶🇦 Doha',
  'Asia/Riyadh': '🇸🇦 Riade',
  'Asia/Kolkata': '🇮🇳 Índia (Nova Délhi / Mumbai)',
  'Asia/Bangkok': '🇹🇭 Bangkok',
  'Asia/Singapore': '🇸🇬 Singapura',
  'Asia/Hong_Kong': '🇭🇰 Hong Kong',
  'Asia/Shanghai': '🇨🇳 Pequim / Xangai',
  'Asia/Tokyo': '🇯🇵 Tóquio',
  'Asia/Seoul': '🇰🇷 Seul',
  'Australia/Sydney': '🇦🇺 Sydney / Melbourne',
  'Australia/Perth': '🇦🇺 Perth',
  'Pacific/Auckland': '🇳🇿 Auckland',
  'Africa/Johannesburg': '🇿🇦 Joanesburgo',
  'Africa/Cairo': '🇪🇬 Cairo',
  'Africa/Casablanca': '🇲🇦 Casablanca',
  'Africa/Lagos': '🇳🇬 Lagos',
  'Africa/Nairobi': '🇰🇪 Nairóbi',
  'Indian/Maldives': '🇲🇻 Maldivas (Malé)',
  'Indian/Mauritius': '🇲🇺 Maurício',
  'Indian/Mahe': '🇸🇨 Seicheles',
  'Indian/Reunion': '🇷🇪 Reunião',
  'Indian/Chagos': '🇮🇴 Chagos',
  'Indian/Christmas': '🇨🇽 Ilha Christmas',
  'Indian/Cocos': '🇨🇨 Ilhas Cocos',
  'Indian/Kerguelen': '🇹🇫 Kerguelen',
  'Indian/Antananarivo': '🇲🇬 Madagascar',
  'Indian/Comoro': '🇰🇲 Comores',
  'Indian/Mayotte': '🇾🇹 Mayotte',
  'Asia/Colombo': '🇱🇰 Sri Lanka',
  'Asia/Kathmandu': '🇳🇵 Nepal',
  'Asia/Dhaka': '🇧🇩 Bangladesh',
  'Asia/Karachi': '🇵🇰 Paquistão',
  'Asia/Thimphu': '🇧🇹 Butão',
  'UTC': '🌐 UTC (Tempo Universal)',
};

// Lista IANA completa (um fuso por país/região). Necessária porque o navegador
// devolve só fusos "canônicos" e omite, p.ex., Indian/Maldives, Indian/Mauritius.
const ZONAS_IANA = [
  'Africa/Abidjan', 'Africa/Accra', 'Africa/Addis_Ababa', 'Africa/Algiers',
  'Africa/Asmara', 'Africa/Bamako', 'Africa/Bangui', 'Africa/Banjul',
  'Africa/Bissau', 'Africa/Blantyre', 'Africa/Brazzaville', 'Africa/Bujumbura',
  'Africa/Cairo', 'Africa/Casablanca', 'Africa/Ceuta', 'Africa/Conakry',
  'Africa/Dakar', 'Africa/Dar_es_Salaam', 'Africa/Djibouti', 'Africa/Douala',
  'Africa/El_Aaiun', 'Africa/Freetown', 'Africa/Gaborone', 'Africa/Harare',
  'Africa/Johannesburg', 'Africa/Juba', 'Africa/Kampala', 'Africa/Khartoum',
  'Africa/Kigali', 'Africa/Kinshasa', 'Africa/Lagos', 'Africa/Libreville',
  'Africa/Lome', 'Africa/Luanda', 'Africa/Lubumbashi', 'Africa/Lusaka',
  'Africa/Malabo', 'Africa/Maputo', 'Africa/Maseru', 'Africa/Mbabane',
  'Africa/Mogadishu', 'Africa/Monrovia', 'Africa/Nairobi', 'Africa/Ndjamena',
  'Africa/Niamey', 'Africa/Nouakchott', 'Africa/Ouagadougou', 'Africa/Porto-Novo',
  'Africa/Sao_Tome', 'Africa/Tripoli', 'Africa/Tunis', 'Africa/Windhoek',
  'America/Adak', 'America/Anchorage', 'America/Anguilla', 'America/Antigua',
  'America/Araguaina', 'America/Argentina/Buenos_Aires', 'America/Argentina/Catamarca', 'America/Argentina/Cordoba',
  'America/Argentina/Jujuy', 'America/Argentina/La_Rioja', 'America/Argentina/Mendoza', 'America/Argentina/Rio_Gallegos',
  'America/Argentina/Salta', 'America/Argentina/San_Juan', 'America/Argentina/San_Luis', 'America/Argentina/Tucuman',
  'America/Argentina/Ushuaia', 'America/Aruba', 'America/Asuncion', 'America/Atikokan',
  'America/Bahia', 'America/Bahia_Banderas', 'America/Barbados', 'America/Belem',
  'America/Belize', 'America/Blanc-Sablon', 'America/Boa_Vista', 'America/Bogota',
  'America/Boise', 'America/Cambridge_Bay', 'America/Campo_Grande', 'America/Cancun',
  'America/Caracas', 'America/Cayenne', 'America/Cayman', 'America/Chicago',
  'America/Chihuahua', 'America/Ciudad_Juarez', 'America/Costa_Rica', 'America/Coyhaique',
  'America/Creston', 'America/Cuiaba', 'America/Curacao', 'America/Danmarkshavn',
  'America/Dawson', 'America/Dawson_Creek', 'America/Denver', 'America/Detroit',
  'America/Dominica', 'America/Edmonton', 'America/Eirunepe', 'America/El_Salvador',
  'America/Fort_Nelson', 'America/Fortaleza', 'America/Glace_Bay', 'America/Goose_Bay',
  'America/Grand_Turk', 'America/Grenada', 'America/Guadeloupe', 'America/Guatemala',
  'America/Guayaquil', 'America/Guyana', 'America/Halifax', 'America/Havana',
  'America/Hermosillo', 'America/Indiana/Indianapolis', 'America/Indiana/Knox', 'America/Indiana/Marengo',
  'America/Indiana/Petersburg', 'America/Indiana/Tell_City', 'America/Indiana/Vevay', 'America/Indiana/Vincennes',
  'America/Indiana/Winamac', 'America/Inuvik', 'America/Iqaluit', 'America/Jamaica',
  'America/Juneau', 'America/Kentucky/Louisville', 'America/Kentucky/Monticello', 'America/Kralendijk',
  'America/La_Paz', 'America/Lima', 'America/Los_Angeles', 'America/Lower_Princes',
  'America/Maceio', 'America/Managua', 'America/Manaus', 'America/Marigot',
  'America/Martinique', 'America/Matamoros', 'America/Mazatlan', 'America/Menominee',
  'America/Merida', 'America/Metlakatla', 'America/Mexico_City', 'America/Miquelon',
  'America/Moncton', 'America/Monterrey', 'America/Montevideo', 'America/Montserrat',
  'America/Nassau', 'America/New_York', 'America/Nome', 'America/Noronha',
  'America/North_Dakota/Beulah', 'America/North_Dakota/Center', 'America/North_Dakota/New_Salem', 'America/Nuuk',
  'America/Ojinaga', 'America/Panama', 'America/Paramaribo', 'America/Phoenix',
  'America/Port-au-Prince', 'America/Port_of_Spain', 'America/Porto_Velho', 'America/Puerto_Rico',
  'America/Punta_Arenas', 'America/Rankin_Inlet', 'America/Recife', 'America/Regina',
  'America/Resolute', 'America/Rio_Branco', 'America/Santarem', 'America/Santiago',
  'America/Santo_Domingo', 'America/Sao_Paulo', 'America/Scoresbysund', 'America/Sitka',
  'America/St_Barthelemy', 'America/St_Johns', 'America/St_Kitts', 'America/St_Lucia',
  'America/St_Thomas', 'America/St_Vincent', 'America/Swift_Current', 'America/Tegucigalpa',
  'America/Thule', 'America/Tijuana', 'America/Toronto', 'America/Tortola',
  'America/Vancouver', 'America/Whitehorse', 'America/Winnipeg', 'America/Yakutat',
  'Antarctica/Casey', 'Antarctica/Davis', 'Antarctica/DumontDUrville', 'Antarctica/Macquarie',
  'Antarctica/Mawson', 'Antarctica/McMurdo', 'Antarctica/Palmer', 'Antarctica/Rothera',
  'Antarctica/Syowa', 'Antarctica/Troll', 'Antarctica/Vostok', 'Arctic/Longyearbyen',
  'Asia/Aden', 'Asia/Almaty', 'Asia/Amman', 'Asia/Anadyr',
  'Asia/Aqtau', 'Asia/Aqtobe', 'Asia/Ashgabat', 'Asia/Atyrau',
  'Asia/Baghdad', 'Asia/Bahrain', 'Asia/Baku', 'Asia/Bangkok',
  'Asia/Barnaul', 'Asia/Beirut', 'Asia/Bishkek', 'Asia/Brunei',
  'Asia/Chita', 'Asia/Colombo', 'Asia/Damascus', 'Asia/Dhaka',
  'Asia/Dili', 'Asia/Dubai', 'Asia/Dushanbe', 'Asia/Famagusta',
  'Asia/Gaza', 'Asia/Hebron', 'Asia/Ho_Chi_Minh', 'Asia/Hong_Kong',
  'Asia/Hovd', 'Asia/Irkutsk', 'Asia/Jakarta', 'Asia/Jayapura',
  'Asia/Jerusalem', 'Asia/Kabul', 'Asia/Kamchatka', 'Asia/Karachi',
  'Asia/Kathmandu', 'Asia/Khandyga', 'Asia/Kolkata', 'Asia/Krasnoyarsk',
  'Asia/Kuala_Lumpur', 'Asia/Kuching', 'Asia/Kuwait', 'Asia/Macau',
  'Asia/Magadan', 'Asia/Makassar', 'Asia/Manila', 'Asia/Muscat',
  'Asia/Nicosia', 'Asia/Novokuznetsk', 'Asia/Novosibirsk', 'Asia/Omsk',
  'Asia/Oral', 'Asia/Phnom_Penh', 'Asia/Pontianak', 'Asia/Pyongyang',
  'Asia/Qatar', 'Asia/Qostanay', 'Asia/Qyzylorda', 'Asia/Riyadh',
  'Asia/Sakhalin', 'Asia/Samarkand', 'Asia/Seoul', 'Asia/Shanghai',
  'Asia/Singapore', 'Asia/Srednekolymsk', 'Asia/Taipei', 'Asia/Tashkent',
  'Asia/Tbilisi', 'Asia/Tehran', 'Asia/Thimphu', 'Asia/Tokyo',
  'Asia/Tomsk', 'Asia/Ulaanbaatar', 'Asia/Urumqi', 'Asia/Ust-Nera',
  'Asia/Vientiane', 'Asia/Vladivostok', 'Asia/Yakutsk', 'Asia/Yangon',
  'Asia/Yekaterinburg', 'Asia/Yerevan', 'Atlantic/Azores', 'Atlantic/Bermuda',
  'Atlantic/Canary', 'Atlantic/Cape_Verde', 'Atlantic/Faroe', 'Atlantic/Madeira',
  'Atlantic/Reykjavik', 'Atlantic/South_Georgia', 'Atlantic/St_Helena', 'Atlantic/Stanley',
  'Australia/Adelaide', 'Australia/Brisbane', 'Australia/Broken_Hill', 'Australia/Darwin',
  'Australia/Eucla', 'Australia/Hobart', 'Australia/Lindeman', 'Australia/Lord_Howe',
  'Australia/Melbourne', 'Australia/Perth', 'Australia/Sydney', 'Europe/Amsterdam',
  'Europe/Andorra', 'Europe/Astrakhan', 'Europe/Athens', 'Europe/Belgrade',
  'Europe/Berlin', 'Europe/Bratislava', 'Europe/Brussels', 'Europe/Bucharest',
  'Europe/Budapest', 'Europe/Busingen', 'Europe/Chisinau', 'Europe/Copenhagen',
  'Europe/Dublin', 'Europe/Gibraltar', 'Europe/Guernsey', 'Europe/Helsinki',
  'Europe/Isle_of_Man', 'Europe/Istanbul', 'Europe/Jersey', 'Europe/Kaliningrad',
  'Europe/Kirov', 'Europe/Kyiv', 'Europe/Lisbon', 'Europe/Ljubljana',
  'Europe/London', 'Europe/Luxembourg', 'Europe/Madrid', 'Europe/Malta',
  'Europe/Mariehamn', 'Europe/Minsk', 'Europe/Monaco', 'Europe/Moscow',
  'Europe/Oslo', 'Europe/Paris', 'Europe/Podgorica', 'Europe/Prague',
  'Europe/Riga', 'Europe/Rome', 'Europe/Samara', 'Europe/San_Marino',
  'Europe/Sarajevo', 'Europe/Saratov', 'Europe/Simferopol', 'Europe/Skopje',
  'Europe/Sofia', 'Europe/Stockholm', 'Europe/Tallinn', 'Europe/Tirane',
  'Europe/Ulyanovsk', 'Europe/Vaduz', 'Europe/Vatican', 'Europe/Vienna',
  'Europe/Vilnius', 'Europe/Volgograd', 'Europe/Warsaw', 'Europe/Zagreb',
  'Europe/Zurich', 'Indian/Antananarivo', 'Indian/Chagos', 'Indian/Christmas',
  'Indian/Cocos', 'Indian/Comoro', 'Indian/Kerguelen', 'Indian/Mahe',
  'Indian/Maldives', 'Indian/Mauritius', 'Indian/Mayotte', 'Indian/Reunion',
  'Pacific/Apia', 'Pacific/Auckland', 'Pacific/Bougainville', 'Pacific/Chatham',
  'Pacific/Chuuk', 'Pacific/Easter', 'Pacific/Efate', 'Pacific/Fakaofo',
  'Pacific/Fiji', 'Pacific/Funafuti', 'Pacific/Galapagos', 'Pacific/Gambier',
  'Pacific/Guadalcanal', 'Pacific/Guam', 'Pacific/Honolulu', 'Pacific/Kanton',
  'Pacific/Kiritimati', 'Pacific/Kosrae', 'Pacific/Kwajalein', 'Pacific/Majuro',
  'Pacific/Marquesas', 'Pacific/Midway', 'Pacific/Nauru', 'Pacific/Niue',
  'Pacific/Norfolk', 'Pacific/Noumea', 'Pacific/Pago_Pago', 'Pacific/Palau',
  'Pacific/Pitcairn', 'Pacific/Pohnpei', 'Pacific/Port_Moresby', 'Pacific/Rarotonga',
  'Pacific/Saipan', 'Pacific/Tahiti', 'Pacific/Tarawa', 'Pacific/Tongatapu',
  'Pacific/Wake', 'Pacific/Wallis', 'UTC',
];

// Fallback caso o navegador não suporte Intl.supportedValuesOf('timeZone').
const FUSOS_FALLBACK = [
  ...new Set([...ZONAS_IANA, ...Object.keys(NOMES_AMIGAVEIS), ...Object.values(AIRPORT_TIMEZONES)]),
];

const fusoValido = (tz) => {
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return true; } catch { return false; }
};

const obterTodosOsFusos = () => FUSOS_FALLBACK.filter(fusoValido);

/**
 * Offset UTC (em minutos) de um fuso IANA numa data específica.
 * Considera horário de verão DAQUELA data (antes usava sempre "agora",
 * o que gerava duração de voo errada para viagens em outra estação).
 */
export const getTimezoneOffsetMinutes = (timezone, date = new Date()) => {
  if (!timezone) return 0;
  try {
    const dtf = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone, hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    });
    const p = Object.fromEntries(dtf.formatToParts(date).map(x => [x.type, x.value]));
    const comoUTC = Date.UTC(+p.year, +p.month - 1, +p.day, (+p.hour) % 24, +p.minute, +p.second);
    return Math.round((comoUTC - Math.floor(date.getTime() / 1000) * 1000) / 60000);
  } catch {
    return 0;
  }
};

const fmtOffset = (min) => {
  const sinal = min < 0 ? '-' : '+';
  const abs = Math.abs(min);
  return `UTC${sinal}${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`;
};

// Normaliza texto para busca: minúsculas, sem acento, sem pontuação.
export const normalizarBusca = (t) =>
  String(t || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[_/().,+-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

// Nome do fuso em português fornecido pelo próprio navegador
// (ex.: Indian/Maldives → "Horário das Maldivas"). Ajuda a achar pelo nome do país/cidade.
const nomeFusoPt = (tz) => {
  try {
    const partes = new Intl.DateTimeFormat('pt-BR', { timeZone: tz, timeZoneName: 'longGeneric' })
      .formatToParts(new Date());
    return partes.find((x) => x.type === 'timeZoneName')?.value || '';
  } catch {
    return '';
  }
};

// Códigos de aeroporto por fuso (para buscar "MLE" e achar Maldivas).
const AEROPORTOS_POR_FUSO = Object.entries(AIRPORT_TIMEZONES).reduce((acc, [cod, tz]) => {
  (acc[tz] = acc[tz] || []).push(cod);
  return acc;
}, {});

const REGIOES = {
  Africa: 'África', America: 'Américas', Antarctica: 'Antártida', Arctic: 'Ártico',
  Asia: 'Ásia', Atlantic: 'Atlântico', Australia: 'Austrália', Europe: 'Europa',
  Indian: 'Oceano Índico', Pacific: 'Pacífico',
};
// "America/Argentina/Buenos_Aires" → "Buenos Aires (Américas)"
const nomeGenerico = (tz) => {
  const partes = tz.split('/');
  if (partes.length < 2) return tz;
  return `${partes[partes.length - 1].replace(/_/g, ' ')} (${REGIOES[partes[0]] || partes[0]})`;
};

// Tira emoji/bandeira do início para ordenar alfabeticamente pelo nome.
const semEmoji = (t) => t.replace(/^[^\p{L}\p{N}]+/u, '');

// Lista completa de fusos do mundo em ORDEM ALFABÉTICA, com campo `busca`
// (nome, identificador IANA, nome em português e códigos de aeroporto).
export const TIMEZONES_LIST = obterTodosOsFusos()
  .map((value) => {
    const off = getTimezoneOffsetMinutes(value);
    const nome = NOMES_AMIGAVEIS[value] || nomeGenerico(value);
    const label = `${nome} · ${fmtOffset(off)}`;
    const busca = normalizarBusca(
      [nome, value, nomeFusoPt(value), fmtOffset(off), ...(AEROPORTOS_POR_FUSO[value] || [])].join(' ')
    );
    return { value, label, busca, ordem: semEmoji(nome) };
  })
  .sort((a, b) => a.ordem.localeCompare(b.ordem, 'pt-BR', { sensitivity: 'base' }))
  .map(({ value, label, busca }) => ({ value, label, busca }));

/**
 * Calcula a duração real de voo considerando fusos horários.
 * `dataVoo` (YYYY-MM-DD) é opcional mas recomendado: define o offset
 * correto (horário de verão) na data do voo.
 */
export const calcularDuracaoVooComFuso = (horaSaida, horaChegada, tzOrigem, tzDestino, indicador = '', dataVoo = '') => {
  if (!horaSaida || !horaChegada) return null;
  try {
    const [saidaH, saidaM] = horaSaida.split(':').map(Number);
    const [chegadaH, chegadaM] = horaChegada.split(':').map(Number);

    const saidaLocal = saidaH * 60 + saidaM;
    let chegadaLocal = chegadaH * 60 + chegadaM;

    const diasExtra = indicador === '+1' ? 1 : indicador === '+2' ? 2 : indicador === '-1' ? -1 : 0;
    chegadaLocal += diasExtra * 24 * 60;

    const ref = dataVoo ? new Date(`${dataVoo}T12:00:00Z`) : new Date();
    const offsetOrigem = tzOrigem ? getTimezoneOffsetMinutes(tzOrigem, ref) : 0;
    const offsetDestino = tzDestino ? getTimezoneOffsetMinutes(tzDestino, ref) : 0;

    let diffMinutos = (chegadaLocal - offsetDestino) - (saidaLocal - offsetOrigem);

    if (!tzOrigem && !tzDestino) {
      let cheg = chegadaH * 60 + chegadaM;
      if (cheg < saidaLocal) cheg += 24 * 60;
      diffMinutos = cheg - saidaLocal + (diasExtra > 0 ? diasExtra * 24 * 60 : 0);
    }

    if (diffMinutos < 0) diffMinutos += 24 * 60;
    if (diffMinutos > 48 * 60) return null;

    const horas = Math.floor(diffMinutos / 60);
    const minutos = diffMinutos % 60;
    return {
      horas, minutos, totalMinutos: diffMinutos,
      texto: `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}`
    };
  } catch {
    return null;
  }
};

// Mantém compatibilidade com código existente
export const calcularDuracaoVoo = (horaSaida, horaChegada) => {
  if (!horaSaida || !horaChegada) return '';
  try {
    const [saidaH, saidaM] = horaSaida.split(':').map(Number);
    const [chegadaH, chegadaM] = horaChegada.split(':').map(Number);
    let minutosSaida = saidaH * 60 + saidaM;
    let minutosChegada = chegadaH * 60 + chegadaM;
    if (minutosChegada < minutosSaida) minutosChegada += 24 * 60;
    const diffMinutos = minutosChegada - minutosSaida;
    const horas = Math.floor(diffMinutos / 60);
    const minutos = diffMinutos % 60;
    return `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}`;
  } catch {
    return '';
  }
};

export const calcularDuracaoViagem = (dataInicio, dataFim) => {
  if (!dataInicio || !dataFim) return 0;
  const inicio = new Date(dataInicio);
  const fim = new Date(dataFim);
  const diffTime = Math.abs(fim - inicio);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const validarCodigoAeroporto = (codigo) => {
  if (!codigo) return true;
  return /^[A-Z]{3}$/.test(codigo.toUpperCase());
};

export const validarDatas = (dataIda, dataVolta) => {
  if (!dataIda || !dataVolta) return true;
  return new Date(dataIda) <= new Date(dataVolta);
};

export const mascaraTelefone = (value) => {
  if (!value) return '';
  const numbers = value.replace(/\D/g, '');
  if (numbers.length <= 11) {
    return numbers.replace(/(\d{2})(\d{4,5})(\d{4})/, '($1) $2-$3');
  }
  return value;
};

// ── Trecho de voo ─────────────────────────────────────────────────────────
export const novoTrecho = (tipo = 'IDA') => ({
  id: uid(),
  moduloTipo: 'voo',
  tipo,
  origemCod: '',
  destinoCod: '',
  cidadeOrigem: '',
  cidadeDestino: '',
  data: '',
  horaSaida: '',
  horaChegada: '',
  tzOrigem: '',
  tzDestino: '',
  cia: '',
  numVoo: '',
  indicador: '',
  bagQtd: '',
  bagKg: '',
  bagPorPax: false,
  bagMaoQtd: '',
  bagMaoKg: '',
  bagMaoPorPax: false,
  bagMao: '',
  localizadores: [{ id: uid(), code: '', pax: '' }],
  obs: '',
  conexao: '',
  conexaoLocal: '',
  conexaoDuracao: '',
  conexaoLocal2: '',
  conexaoDuracao2: '',
  hospedagens: [],
});

// ── Trecho de Carro ─────────────────────────────────────────────────────
export const novoCarro = (tipo = 'TRANSFER') => ({
  id: uid(),
  moduloTipo: 'carro',
  tipo,
  origem: '',
  destino: '',
  data: '',
  dataFim: '',
  horaSaida: '',
  horaChegada: '',
  duracaoEstimada: '',
  empresa: '',
  confirmacao: '',
  motorista: '',
  veiculo: '',
  obs: '',
  hospedagens: [],
});

export const novaHosp = () => ({
  id: uid(),
  inicio: '',
  fim: '',
  hotel: '',
  codigo: '',
  obs: '',
  endereco: '',
  numero: '',
  bairro: '',
  cidade: '',
  estado: '',
  pais: '',
  cep: '',
  checkinHorario: '',
  checkoutHorario: '',
  cafeIncluso: false,
  tipoCafe: '',
  wifi: false,
  estacionamento: false,
  quartoNumero: '',
  tipoQuarto: '',
  contatoHotel: '',
  emailHotel: '',
  linkMaps: '',
  instrucoesCheckin: ''
});

export const novoIngresso = () => ({
  id: uid(),
  nome: '',
  data: '',
  horario: '',
  codigo: '',
  quantidade: '1',
  obs: ''
});

export const notasGlobais = {
  passaporte: false,
  visto: false,
  vacinas: false,
  seguro: false,
  checkinRealizado: false,
  observacoes: ''
};

// ── COMPANHIAS AÉREAS ─────────────────────────────────────────────────────
// Lista original (preservada integralmente).
const CIAS_ORIGINAIS = [
  "Aegean Airlines", "Aeroflot", "Aerolineas Argentinas", "Aeroméxico",
  "Air Canada", "Air China", "Air Dolomiti", "Air Europa", "Air France",
  "Air India", "Air New Zealand", "Air Serbia", "AirAsia", "AirBaltic",
  "Alaska Airlines", "Alaska SkyWest", "All Nippon Airways (ANA)", "Allegiant Air",
  "American Airlines", "Asiana Airlines", "Austrian Airlines", "Avianca",
  "Azul Linhas Aéreas", "Bamboo Airways", "British Airways", "Brussels Airlines",
  "Bulgaria Air", "Cathay Pacific", "Cebu Pacific", "China Eastern Airlines",
  "China Southern Airlines", "Croatia Airlines", "Delta Air Lines", "easyJet",
  "EgyptAir", "Emirates", "Ethiopian Airlines", "Etihad Airways", "Eurowings",
  "Finnair", "FlyDubai", "Garuda Indonesia", "GOL Linhas Aéreas", "Hainan Airlines",
  "Hawaiian Airlines", "Iberia", "Icelandair", "IndiGo", "Japan Airlines (JAL)",
  "Jet2.com", "JetBlue Airways", "Jetstar Airways", "KLM Royal Dutch Airlines",
  "Korean Air", "LATAM Airlines", "Lion Air", "LOT Polish Airlines", "Lufthansa",
  "Malaysia Airlines", "Malindo Air", "Oman Air", "Pakistan International Airlines (PIA)",
  "PAL Express", "Philippine Airlines", "Qatar Airways", "Royal Air Maroc", "Ryanair",
  "Saudi Arabian Airlines", "Shenzhen Airlines", "Sichuan Airlines",
  "South African Airways", "Southwest Airlines", "SpiceJet", "Spirit Airlines",
  "Spring Airlines", "SriLankan Airlines", "Sun Country Airlines",
  "Swiss International Air Lines", "TAP Air Portugal", "Thai Airways", "Tunisair",
  "Turkish Airlines", "United Airlines", "VietJet Air", "Vietnam Airlines",
  "Vueling Airlines", "WestJet", "Wizz Air", "Xiamen Airlines", "ITA Airways",
  "Copa Airlines", "JetSmart",
];

// Novas companhias (passageiros: regulares, regionais, low-cost e charter).
const CIAS_ADICIONAIS = [
  // Brasil
  "Voepass", "Passaredo Linhas Aéreas", "MAP Linhas Aéreas", "Sideral Linhas Aéreas",
  "Total Linhas Aéreas", "TwoFlex", "Abaeté Linhas Aéreas", "Itapemirim Transportes Aéreos",
  "Avianca Brasil", "TAM Linhas Aéreas", "Rio Linhas Aéreas", "Pantanal Linhas Aéreas",
  // América do Sul
  "Sky Airline", "Flybondi", "Andes Líneas Aéreas", "LADE", "Paranair",
  "Boliviana de Aviación (BoA)", "Amaszonas", "EcoJet", "Satena", "EasyFly", "Clic",
  "Wingo", "Viva Air", "Ultra Air", "Avianca Ecuador", "TAME", "Equair",
  "Conviasa", "LASER Airlines", "Estelar", "Avior Airlines", "Rutaca",
  "Surinam Airways", "Fly All Ways", "Aerolíneas Sosa", "Aeroregional",
  // América Central, México e Caribe
  "Aeroméxico Connect", "Volaris", "Viva Aerobus", "Magnicharters", "Calafia Airlines",
  "Aeromar", "Tropic Air", "Maya Island Air", "Avianca Costa Rica", "Sansa Airlines",
  "Air Panama", "Arajet", "Cubana de Aviación", "Aerogaviota", "Cayman Airways",
  "Bahamasair", "Caribbean Airlines", "interCaribbean Airways", "LIAT", "Winair",
  "Air Caraïbes", "Air Antilles", "French Bee", "Corsair International", "Aruba Airlines",
  "Divi Divi Air", "EZAir", "Sky High Aviation", "PAWA Dominicana", "Sunrise Airways",
  "Tradewind Aviation", "Silver Airways", "Seaborne Airlines",
  // América do Norte
  "Frontier Airlines", "Breeze Airways", "Avelo Airlines", "Mesa Airlines", "SkyWest Airlines",
  "Republic Airways", "Envoy Air", "PSA Airlines", "Piedmont Airlines", "Endeavor Air",
  "GoJet Airlines", "Air Wisconsin", "CommuteAir", "Cape Air", "Contour Airlines",
  "Southern Airways Express", "Ravn Alaska", "Mokulele Airlines", "Alaska Seaplanes",
  "Porter Airlines", "Flair Airlines", "Air Transat", "Sunwing Airlines", "Canadian North",
  "Air North", "Pascan Aviation", "Jazz Aviation", "PAL Airlines", "Calm Air",
  "Lynx Air", "Air Inuit", "First Air", "Perimeter Aviation",
  // Europa Ocidental
  "Aer Lingus", "Air Malta", "Air Corsica", "Air Greenland", "Air Iceland Connect",
  "Air Nostrum", "Binter Canarias", "Condor", "Corendon Airlines", "Corendon Dutch Airlines",
  "DAT LT", "Discover Airlines", "Edelweiss Air", "Enter Air", "Eurowings Discover",
  "Flybe", "Helvetic Airways", "Iberia Express", "Iberojet", "TUI Airways", "TUI fly Belgium",
  "TUI fly Deutschland", "TUI fly Netherlands", "Luxair", "Loganair", "Norwegian Air Shuttle",
  "Norse Atlantic Airways", "Norra", "Flyr", "Neos", "Aeroitalia", "Blue Panorama Airlines",
  "Transavia", "Transavia France", "Volotea", "Widerøe", "Smartwings", "Pegasus Airlines",
  "AJet", "SunExpress", "Sky Express", "Olympic Air", "Marathon Airlines", "PLAY",
  "Atlantic Airways", "Aurigny", "Eastern Airways", "Blue Islands", "Virgin Atlantic",
  "Titan Airways", "Buzz", "Lauda Europe", "Level", "Hi Fly", "White Airways",
  "Portugália", "Azores Airlines", "SATA Air Açores", "Euroairlines", "Eurowings Europe",
  "Air Dolomiti", "Aeroitalia", "Volareweb", "FlyOne", "Fly Baghdad", "Austrian Arrows",
  "Chalair Aviation", "HOP!", "Amelia International", "Twin Jet", "Wideroe",
  "Sundair", "Marabu", "Smartlynx Airlines", "Avion Express", "GetJet Airlines",
  // Europa Oriental / Ásia Central / Cáucaso
  "S7 Airlines", "Ural Airlines", "Rossiya Airlines", "Pobeda", "Azur Air", "Nordwind Airlines",
  "Yakutia Airlines", "UTair", "Red Wings Airlines", "Aurora Airlines", "SmartAvia",
  "Ukraine International Airlines", "SkyUp", "Bees Airline", "Belavia", "TAROM", "Blue Air",
  "Adria Airways", "Air Moldova", "FlyMoldova", "Air Montenegro", "Air Albania", "Albawings",
  "Georgian Airways", "Myway Airlines", "Armenia Airways", "Fly Arna", "Air Astana",
  "Bek Air", "SCAT Airlines", "QazaqAir", "Uzbekistan Airways", "Qanot Sharq", "Centrum Air",
  "Somon Air", "Tajik Air", "Turkmenistan Airlines", "Air Manas", "Avia Traffic Company",
  "Azerbaijan Airlines (AZAL)", "Buta Airways", "Kam Air", "Ariana Afghan Airlines",
  // Oriente Médio
  "Gulf Air", "Kuwait Airways", "Jazeera Airways", "flynas", "flyadeal", "Riyadh Air",
  "Air Arabia", "Wizz Air Abu Dhabi", "SalamAir", "Middle East Airlines", "Royal Jordanian",
  "Iraqi Airways", "Iran Air", "Mahan Air", "Iran Aseman Airlines", "Qeshm Air",
  "Syrian Air", "Yemenia", "El Al Israel Airlines", "Israir Airlines", "Arkia Israeli Airlines",
  "Sun d'Or", "Cyprus Airways", "Fly Baghdad", "Zagros Airlines", "Kish Air",
  // África
  "Libyan Airlines", "Afriqiyah Airways", "Nouvelair", "Air Algérie", "Air Arabia Maroc",
  "Air Cairo", "Nile Air", "Sudan Airways", "Kenya Airways", "Jambojet", "Precision Air",
  "Air Tanzania", "Uganda Airlines", "RwandAir", "Air Burundi", "Airlink", "FlySafair",
  "CemAir", "Lift Airline", "Mango Airlines", "Air Namibia", "Air Botswana", "Air Zimbabwe",
  "Malawian Airlines", "Zambia Airways", "LAM Mozambique Airlines", "TAAG Angola Airlines",
  "Air Seychelles", "Air Mauritius", "Air Madagascar", "Air Austral", "Air Côte d'Ivoire",
  "Air Sénégal", "ASKY Airlines", "Air Peace", "Arik Air", "Ibom Air", "Dana Air", "Max Air",
  "Overland Airways", "United Nigeria Airlines", "Green Africa Airways", "Africa World Airlines",
  "PassionAir", "Air Sierra Leone", "Camair-Co", "Air Burkina", "Air Mali",
  "Mauritania Airlines", "Cabo Verde Airlines", "Bestfly", "Congo Airways", "Air Congo",
  "Equatorial Congo Airlines", "Ceiba Intercontinental", "STP Airways", "Eswatini Air",
  "Fly Namibia", "Skywise", "Ethiopian Airlines Mozambique", "Fastjet", "Safarilink Aviation",
  "Air Excel", "Coastal Aviation", "Tropical Air",
  // Ásia - Leste
  "Air Busan", "Air Premia", "Air Seoul", "Jeju Air", "Jin Air", "T'way Air", "Eastar Jet",
  "Aero K", "Peach Aviation", "Skymark Airlines", "StarFlyer", "ZIPAIR", "Air Do", "Solaseed Air",
  "Spring Airlines Japan", "Fuji Dream Airlines", "IBEX Airlines", "Japan Transocean Air",
  "Amakusa Airlines", "Ryukyu Air Commuter", "Oriental Air Bridge", "Hokkaido Air System",
  "Japan Airlines Express", "ANA Wings", "China Airlines", "EVA Air", "STARLUX Airlines",
  "Tigerair Taiwan", "Mandarin Airlines", "UNI Air", "Air Macau", "Hong Kong Airlines",
  "HK Express", "Greater Bay Airlines", "Cathay Dragon", "Beijing Capital Airlines",
  "Tianjin Airlines", "Shandong Airlines", "Juneyao Airlines", "Loong Air", "Lucky Air",
  "Tibet Airlines", "West Air", "Chengdu Airlines", "Qingdao Airlines", "Okay Airways",
  "Hebei Airlines", "Guangxi Beibu Gulf Airlines", "Ruili Airlines", "Colorful Guizhou Airlines",
  "Donghai Airlines", "China Express Airlines", "Air Changan", "9 Air", "Fuzhou Airlines",
  "Shanghai Airlines", "Air Koryo", "Mongolian Airlines (MIAT)", "Hunnu Air", "Aero Mongolia",
  "Eznis Airways",
  // Ásia - Sudeste
  "Singapore Airlines", "Scoot", "SilkAir", "Jetstar Asia", "Batik Air", "Citilink",
  "Super Air Jet", "Sriwijaya Air", "NAM Air", "Pelita Air", "Wings Air", "TransNusa",
  "Thai AirAsia", "Thai Lion Air", "Thai Smile", "Thai Vietjet", "Nok Air", "Bangkok Airways",
  "AirAsia X", "Thai AirAsia X", "Firefly", "Batik Air Malaysia", "MYAirline",
  "AirAsia Philippines", "CebGo", "Vietravel Airlines", "Pacific Airlines", "Lao Airlines",
  "Lao Skyway", "Cambodia Angkor Air", "Cambodia Airways", "Myanmar Airways International",
  "Air KBZ", "Golden Myanmar Airlines", "Mann Yadanarpon Airlines", "Royal Brunei Airlines",
  "Indonesia AirAsia", "Susi Air", "Garuda Indonesia Citilink", "Trigana Air", "Lion Air Thailand",
  "Skippers Aviation", "Air Timor", "Fly Jinnah",
  // Ásia - Sul
  "Biman Bangladesh Airlines", "US-Bangla Airlines", "NovoAir", "Air Astra", "Regent Airways",
  "Nepal Airlines", "Buddha Air", "Yeti Airlines", "Shree Airlines", "Druk Air", "Tashi Air",
  "Maldivian", "Air India Express", "Akasa Air", "Vistara", "Alliance Air", "Star Air",
  "Fly91", "FlyBig", "Go First", "AirAsia India", "Jet Airways", "Air Deccan", "TruJet",
  "IndiGo Airlines", "Airblue", "Serene Air", "AirSial", "SriLankan Airlines Express",
  // Oceania
  "Qantas", "QantasLink", "Virgin Australia", "Rex Regional Express", "Bonza", "Tigerair Australia",
  "Link Airways", "Sharp Airlines", "Air Tahiti", "Air Tahiti Nui", "Aircalin", "Air Vanuatu",
  "Fiji Airways", "Fiji Link", "Air Niugini", "PNG Air", "Solomon Airlines", "Samoa Airways",
  "Air Rarotonga", "Air Kiribati", "Nauru Airlines", "Our Airline", "Air Chathams",
  "Sounds Air", "Originair", "Mount Cook Airline", "Air New Zealand Link", "Palau Pacific Airways",
  "Hawaiian Airlines Ohana", "Aloha Air Cargo Passenger", "Virgin Samoa", "Airlines PNG",
  "Pacific Island Aviation", "Air Marshall Islands", "Caroline Islands Air",
  // Fretamento / outras populares
  "Wamos Air", "Evelop Airlines", "Privilege Style", "Canaryfly", "Global Air", "Orbest",
  "Air Italy", "Eurowings Brussels", "Brussels Airlines Connect", "Swiss Global Air Lines",
  "Alitalia", "Air Berlin", "Monarch Airlines", "Thomas Cook Airlines", "WOW air",
  "Germania", "Cobalt Air", "Small Planet Airlines", "Primera Air", "Jet Time",
];

// Une tudo, remove duplicatas, ordena alfabeticamente e mantém "Outra" no fim.
export const CIAS = [
  ...[...new Set([...CIAS_ORIGINAIS, ...CIAS_ADICIONAIS])].sort((a, b) =>
    a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })
  ),
  "Outra",
];

export const TIPOS_QUARTO = [
  "Standard", "Superior", "Deluxe", "Suite", "Presidencial", "Família", "Executivo"
];

export const TIPOS_CAFE = [
  "Continental", "Buffet", "Americano", "Completo", "Light", "Não incluso"
];

export const TIPOS_CARRO = [
  { value: 'TRANSFER', label: '🚐 Transfer' },
  { value: 'ALUGUEL',  label: '🚗 Aluguel de Carro' },
  { value: 'UBER',     label: '📱 App (Uber/99/Cabify)' },
  { value: 'ONIBUS',   label: '🚌 Ônibus / Van' },
  { value: 'TREM',     label: '🚂 Trem / Metrô' },
  { value: 'OUTRO',    label: '🛣️ Outro' },
];

// ── Validação/limpeza do localStorage ─────────────────────────────────────
// Aceita tanto o formato novo (`segmentos`) quanto o legado (`trechos` + `carros`).
export const limparLocalStorageCorrompido = () => {
  try {
    const s = localStorage.getItem('gvs_itinerario');
    if (s) {
      const parsed = JSON.parse(s);
      if (!parsed || typeof parsed !== 'object') { localStorage.removeItem('gvs_itinerario'); return true; }
      if (!Array.isArray(parsed.nomes))      { localStorage.removeItem('gvs_itinerario'); return true; }
      if (!Array.isArray(parsed.ingressos))  { localStorage.removeItem('gvs_itinerario'); return true; }
      if (!Array.isArray(parsed.hospedagens)){ localStorage.removeItem('gvs_itinerario'); return true; }

      const temFormatoNovo = Array.isArray(parsed.segmentos);
      const temFormatoLegado = Array.isArray(parsed.trechos);
      if (!temFormatoNovo && !temFormatoLegado) {
        localStorage.removeItem('gvs_itinerario');
        return true;
      }
    }
  } catch (e) {
    localStorage.removeItem('gvs_itinerario');
    return true;
  }
  return false;
};

export const LOGO_URL = "images/Logo.png";