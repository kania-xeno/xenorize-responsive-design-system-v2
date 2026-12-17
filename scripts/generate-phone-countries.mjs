#!/usr/bin/env node
/**
 * Generates src/data/phone-countries/phoneCountries.data.js and phoneCountries.jsx.
 *
 * Calling-code source : libphonenumber-js metadata (Google libphonenumber data), file metadata.min.json
 * Names               : CLDR via Intl.DisplayNames('en', { type: 'region' }) of the running Node/ICU
 * Flags               : explicit ISO -> flag file map below (verified assets in src/assets/flags/).
 *                       Calling codes are NEVER derived from flag files or their names.
 *
 * No runtime dependency is added. To regenerate:
 *   npm pack libphonenumber-js@1.13.18 --pack-destination /tmp && tar -xzf /tmp/libphonenumber-js-1.13.18.tgz -C /tmp
 *   node scripts/generate-phone-countries.mjs /tmp/package/metadata.min.json 1.13.18
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const [metaPath, libVersion] = process.argv.slice(2);
if (!metaPath || !libVersion) {
  console.error('usage: generate-phone-countries.mjs <metadata.min.json> <libphonenumber-js version>');
  process.exit(1);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const flagsDir = path.join(root, 'src/assets/flags');
const outDir = path.join(root, 'src/data/phone-countries');

// ── ISO 3166-1 alpha-2 (+ libphonenumber's AC / TA / XK) -> flag file stem ──────────────────────
// Only an unambiguous country / territory flag is mapped. Everything else falls back to Globe.
// Not mapped on purpose (reason):
//   BT  Bhutan                       held in AS-D1 (duplicate Figma identity)
//   BQ  Caribbean Netherlands        three island flags exist (Bonaire / Sint Eustatius / Saba)
//   EH  Western Sahara               only the SADR flag exists; sovereignty disputed -> not guessed
//   GF GP MF NC PM RE WF YT          no dedicated artwork (French territories; France flag not substituted)
//   AC TA SH SJ                      no artwork
//   MH MK MP MU SI ST SZ TJ UZ VI    held in AS-D1 (unverified / typo'd Figma names)
const FLAG = {
  AD: 'Andorra', AE: 'UnitedArabEmirates', AF: 'Afghanistan', AG: 'AntiguaAndBarbuda', AI: 'Anguilla',
  AL: 'Albania', AM: 'Armenia', AO: 'Angola', AR: 'Argentina', AS: 'AmericanSamoa', AT: 'Austria',
  AU: 'Australia', AW: 'Aruba', AX: 'AlandIslands', AZ: 'Azerbaijan', BA: 'BosniaAndHerzegovina',
  BB: 'Barbados', BD: 'Bangladesh', BE: 'Belgium', BF: 'BurkinaFaso', BG: 'Bulgaria', BH: 'Bahrain',
  BI: 'Burundi', BJ: 'Benin', BL: 'StBarts', BM: 'Bermuda', BN: 'Brunei', BO: 'Bolivia', BR: 'Brazil',
  BS: 'Bahamas', BW: 'Botswana', BY: 'Belarus', BZ: 'Belize', CA: 'Canada', CC: 'CocosIsland',
  CD: 'DemocraticRepublicOfCongo', CF: 'CentralAfricanRepublic', CG: 'RepublicOfTheCongo',
  CH: 'Switzerland', CI: 'IvoryCoast', CK: 'CookIslands', CL: 'Chile', CM: 'Cameroon', CN: 'China',
  CO: 'Colombia', CR: 'CostaRica', CU: 'Cuba', CV: 'CapeVerde', CW: 'Curacao', CX: 'ChristmasIsland',
  CY: 'Cyprus', CZ: 'CzechRepublic', DE: 'Germany', DJ: 'Djibouti', DK: 'Denmark', DM: 'Dominica',
  DO: 'DominicanRepublic', DZ: 'Algeria', EC: 'Ecuador', EE: 'Estonia', EG: 'Egypt', ER: 'Eritrea',
  ES: 'Spain', ET: 'Ethiopia', FI: 'Finland', FJ: 'Fiji', FK: 'FalklandIslands', FM: 'Micronesia',
  FO: 'FaroeIslands', FR: 'France', GA: 'Gabon', GB: 'UnitedKingdom', GD: 'Grenada', GE: 'Georgia',
  GG: 'Guernsey', GH: 'Ghana', GI: 'Gibraltar', GL: 'Greenland', GM: 'Gambia', GN: 'Guinea', GQ: 'EquatorialGuinea',
  GR: 'Greece', GT: 'Guatemala', GU: 'Guam', GW: 'GuineaBissau', GY: 'Guyana', HK: 'HongKong',
  HN: 'Honduras', HR: 'Croatia', HT: 'Haiti', HU: 'Hungary', ID: 'Indonesia', IE: 'Ireland', IL: 'Israel',
  IM: 'IsleOfMan', IN: 'India', IO: 'BritishIndianOceanTerritory', IQ: 'Iraq', IR: 'Iran', IS: 'Iceland',
  IT: 'Italy', JE: 'Jersey', JM: 'Jamaica', JO: 'Jordan', JP: 'Japan', KE: 'Kenya', KG: 'Kyrgyzstan',
  KH: 'Cambodia', KI: 'Kiribati', KM: 'Comoros', KN: 'SaintKittsAndNevis', KP: 'NorthKorea',
  KR: 'SouthKorea', KW: 'Kuwait', KY: 'CaymanIslands', KZ: 'Kazakhstan', LA: 'Laos', LB: 'Lebanon',
  LC: 'StLucia', LI: 'Liechtenstein', LK: 'SriLanka', LR: 'Liberia', LS: 'Lesotho', LT: 'Lithuania',
  LU: 'Luxembourg', LV: 'Latvia', LY: 'Libya', MA: 'Morocco', MC: 'Monaco', MD: 'Moldova',
  ME: 'Montenegro', MG: 'Madagascar', ML: 'Mali', MM: 'Myanmar', MN: 'Mongolia', MO: 'Macao',
  MQ: 'Martinique', MR: 'Mauritania', MS: 'Montserrat', MT: 'Malta', MV: 'Maldives', MW: 'Malawi',
  MX: 'Mexico', MY: 'Malaysia', MZ: 'Mozambique', NA: 'Namibia', NE: 'Niger', NF: 'NorfolkIsland',
  NG: 'Nigeria', NI: 'Nicaragua', NL: 'Netherlands', NO: 'Norway', NP: 'Nepal', NR: 'Nauru', NU: 'Niue',
  NZ: 'NewZealand', OM: 'Oman', PA: 'Panama', PE: 'Peru', PF: 'FrenchPolynesia', PG: 'PapuaNewGuinea',
  PH: 'Philippines', PK: 'Pakistan', PL: 'Poland', PR: 'PuertoRico', PS: 'Palestine', PT: 'Portugal',
  PW: 'Palau', PY: 'Paraguay', QA: 'Qatar', RO: 'Romania', RS: 'Serbia', RU: 'Russia', RW: 'Rwanda',
  SA: 'SaudiArabia', SB: 'SolomonIslands', SC: 'Seychelles', SD: 'Sudan', SE: 'Sweden', SG: 'Singapore',
  SK: 'Slovakia', SL: 'SierraLeone', SM: 'SanMarino', SN: 'Senegal', SO: 'Somalia', SR: 'Suriname',
  SS: 'SouthSudan', SV: 'ElSalvador', SX: 'SintMaarten', SY: 'Syria', TC: 'TurksAndCaicos', TD: 'Chad',
  TG: 'Togo', TH: 'Thailand', TK: 'Tokelau', TL: 'EastTimor', TM: 'Turkmenistan', TN: 'Tunisia',
  TO: 'Tonga', TR: 'Turkey', TT: 'TrinidadAndTobago', TV: 'Tuvalu', TW: 'Taiwan', TZ: 'Tanzania',
  UA: 'Ukraine', UG: 'Uganda', US: 'UnitedStates', UY: 'Uruguay', VA: 'VaticanCity',
  VC: 'StVincentAndTheGrenadines', VE: 'Venezuela', VG: 'BritishVirginIslands', VN: 'Vietnam',
  VU: 'Vanuatu', WS: 'Samoa', XK: 'Kosovo', YE: 'Yemen', ZA: 'SouthAfrica', ZM: 'Zambia', ZW: 'Zimbabwe',
};

const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
const names = new Intl.DisplayNames(['en'], { type: 'region' });
const collator = new Intl.Collator('en', { sensitivity: 'base' });

const missingFiles = Object.entries(FLAG).filter(([, stem]) => !fs.existsSync(path.join(flagsDir, `${stem}.jsx`)));
if (missingFiles.length) throw new Error('Flag files not found: ' + JSON.stringify(missingFiles));
const dupStems = Object.values(FLAG).filter((s, i, a) => a.indexOf(s) !== i);
if (dupStems.length) throw new Error('Flag used twice: ' + dupStems.join(','));

const rows = Object.entries(meta.countries).map(([code, d]) => {
  const calling = d[0];
  const lead = d[10]; // libphonenumber "leading digits"
  // NANP territories with ONE area code are shown as "+1 684" (matches the existing story convention).
  // US / CA / DO / PR and all non-NANP codes are shown as the plain calling code.
  const dialCode = calling === '1' && typeof lead === 'string' && /^\d+$/.test(lead) ? `+1 ${lead}` : `+${calling}`;
  return { code, name: names.of(code), dialCode, flag: FLAG[code] ?? null };
});
for (const k of Object.keys(FLAG)) if (!meta.countries[k]) throw new Error('Flag mapped for unknown region ' + k);
rows.sort((a, b) => collator.compare(a.name, b.name) || a.code.localeCompare(b.code));

const header = `/**
 * GENERATED by scripts/generate-phone-countries.mjs — do not edit by hand.
 *
 * Calling codes : libphonenumber-js@${libVersion} metadata.min.json (Google libphonenumber data)
 * Names         : CLDR ${process.versions.cldr} (Intl.DisplayNames 'en', Node ${process.version}, ICU ${process.versions.icu})
 * Regions       : ${rows.length} countries and territories (every geographic region in the metadata;
 *                 non-geographic +800/+808/+870/+878/+881/+882/+883/+888/+979 are not included).
 * Flags         : ${rows.filter((r) => r.flag).length} matched to verified assets in src/assets/flags/, ${rows.filter((r) => !r.flag).length} use the Globe fallback.
 *                 Organisation / sub-national flags (NATO, UN, EU, England, Scotland, Wales, Hawaii, ...)
 *                 are intentionally NOT phone options.
 */
`;

fs.mkdirSync(outDir, { recursive: true });

// ── data (no React) ──
const dataLines = rows.map((r) => `  { code: '${r.code}', name: ${JSON.stringify(r.name)}, dialCode: '${r.dialCode}', flag: ${r.flag ? `'${r.flag}'` : 'null'} },`);
fs.writeFileSync(
  path.join(outDir, 'phoneCountries.data.js'),
  `${header}
/**
 * \`code\` is the stable country / territory ID (ISO 3166-1 alpha-2; AC, TA, XK as in libphonenumber).
 * It is unique and is what PhoneNumberInput uses for keys and selection — never the dial code
 * (many entries share one, e.g. +1, +7, +44, +262, +358, +590, +599).
 * \`flag\` is a file stem in src/assets/flags/, or null (Globe fallback).
 */
export const PHONE_COUNTRY_SOURCE = {
  callingCodes: 'libphonenumber-js@${libVersion}',
  names: 'CLDR ${process.versions.cldr}',
};

export const PHONE_COUNTRY_DATA = [
${dataLines.join('\n')}
];
`
);

// ── JSX factory (imports flags explicitly; tree-shakeable, nothing is created at import time) ──
const stems = [...new Set(rows.filter((r) => r.flag).map((r) => r.flag))].sort();
const imports = stems.map((s) => `import ${s}Flag from '../../assets/flags/${s}.jsx';`).join('\n');
const map = stems.map((s) => `  ${s}: ${s}Flag,`).join('\n');
fs.writeFileSync(
  path.join(outDir, 'phoneCountries.jsx'),
  `${header}import Globe from '../../icons/Globe.jsx';
${imports}
import { PHONE_COUNTRY_DATA } from './phoneCountries.data.js';

const FLAG_COMPONENTS = {
${map}
};

/**
 * Build the full country / territory list for <PhoneNumberInput countries={...} />.
 * Entry shape: { code, name, dialCode, flag } — \`code\` is the unique selection ID.
 *
 * Nothing is created at import time, so consumers that never call this do not pay for the
 * flag components. Call it once (module scope or useMemo) and reuse the array.
 *
 * @param {{ flagSize?: number }} [options]  Flag / Globe size in px (default 20, the DS slot size).
 */
export function createPhoneCountries({ flagSize = 20 } = {}) {
  return PHONE_COUNTRY_DATA.map(({ flag, ...country }) => {
    const Flag = flag ? FLAG_COMPONENTS[flag] : null;
    return {
      ...country,
      flag: Flag ? <Flag width={flagSize} height={flagSize} /> : <Globe width={flagSize} height={flagSize} />,
    };
  });
}
`
);

const unmatched = rows.filter((r) => !r.flag);
console.log(JSON.stringify({ total: rows.length, withFlag: rows.length - unmatched.length, globe: unmatched.length, flagFilesUsed: stems.length, unmatched: unmatched.map((r) => `${r.code} ${r.name} ${r.dialCode}`) }, null, 1));
