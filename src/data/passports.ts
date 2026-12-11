export interface PassportEntry {
  id: string;
  country: string;
  route: string;
  sizeMm: { w: number; h: number };
  sizeIn: { w: number; h: number };
  px300: { w: number; h: number };
  headMm?: { min: number; max: number };
  headIn?: { min: number; max: number };
  eyesMm?: { min: number; max: number };
  eyesIn?: { min: number; max: number };
  background: string;
  useCases: string;
  source: string;
  sourceUrl: string;
  lastChecked: string;
}

export const passports: PassportEntry[] = [
  {
    id: 'us',
    country: 'United States',
    route: 'Domestic (passport, visa, Green Card, naturalization)',
    sizeMm: { w: 51, h: 51 },
    sizeIn: { w: 2, h: 2 },
    px300: { w: 600, h: 600 },
    headIn: { min: 1, max: 1.375 },
    headMm: { min: 25, max: 35 },
    eyesIn: { min: 1.125, max: 1.375 },
    eyesMm: { min: 28, max: 35 },
    background: 'Plain white or off-white',
    useCases: 'US Passport, US visa (DS-160), Green Card (Form I-551), naturalization.',
    source: 'U.S. Department of State',
    sourceUrl: 'TODO-VERIFY',
    lastChecked: '2026-12-10',
  },
  {
    id: 'india-domestic',
    country: 'India',
    route: 'Applied for in India',
    sizeMm: { w: 45, h: 35 },
    sizeIn: { w: 1.77, h: 1.38 },
    px300: { w: 531, h: 413 },
    background: 'TODO-VERIFY',
    useCases: 'Indian passport applied for within India.',
    source: 'Passport India (passportindia.gov.in)',
    sourceUrl: 'https://www.passportindia.gov.in/',
    lastChecked: '2026-12-10',
  },
  {
    id: 'india-abroad',
    country: 'India',
    route: 'At Indian missions abroad',
    sizeMm: { w: 51, h: 51 },
    sizeIn: { w: 2, h: 2 },
    px300: { w: 600, h: 600 },
    background: 'TODO-VERIFY',
    useCases: 'Indian passport applied for at Indian embassies/consulates overseas.',
    source: 'Passport India / Indian missions abroad',
    sourceUrl: 'TODO-VERIFY',
    lastChecked: '2026-12-10',
  },
  {
    id: 'oci',
    country: 'India',
    route: 'OCI card',
    sizeMm: { w: 51, h: 51 },
    sizeIn: { w: 2, h: 2 },
    px300: { w: 600, h: 600 },
    background: 'TODO-VERIFY',
    useCases: 'Overseas Citizen of India (OCI) card application.',
    source: 'OCI registration guidelines',
    sourceUrl: 'TODO-VERIFY',
    lastChecked: '2026-12-10',
  },
  {
    id: 'uk',
    country: 'United Kingdom',
    route: 'Domestic (HMPO)',
    sizeMm: { w: 35, h: 45 },
    sizeIn: { w: 1.38, h: 1.77 },
    px300: { w: 413, h: 531 },
    headMm: { min: 29, max: 34 },
    headIn: { min: 1.14, max: 1.34 },
    background: 'Light grey or cream',
    useCases: 'UK passport (HM Passport Office), UK visa.',
    source: 'GOV.UK — Photos for passports',
    sourceUrl: 'https://www.gov.uk/photos-for-passports/photo-requirements',
    lastChecked: '2026-12-10',
  },
  {
    id: 'schengen',
    country: 'Schengen Area',
    route: 'Schengen visa (ICAO / Doc 9303)',
    sizeMm: { w: 35, h: 45 },
    sizeIn: { w: 1.38, h: 1.77 },
    px300: { w: 413, h: 531 },
    headMm: { min: 32, max: 36 },
    background: 'TODO-VERIFY',
    useCases: 'Schengen visa applications (29 European states).',
    source: 'Schengen visa code / ICAO Doc 9303',
    sourceUrl: 'TODO-VERIFY',
    lastChecked: '2026-12-10',
  },
  {
    id: 'canada',
    country: 'Canada',
    route: 'Domestic (Passport Canada)',
    sizeMm: { w: 50, h: 70 },
    sizeIn: { w: 1.97, h: 2.76 },
    px300: { w: 591, h: 827 },
    headMm: { min: 31, max: 36 },
    background: 'Plain white or light',
    useCases: 'Canadian passport and Permanent Resident (PR) card.',
    source: 'Passport Canada',
    sourceUrl: 'TODO-VERIFY',
    lastChecked: '2026-12-10',
  },
  {
    id: 'australia',
    country: 'Australia',
    route: 'Domestic',
    sizeMm: { w: 35, h: 45 },
    sizeIn: { w: 1.38, h: 1.77 },
    px300: { w: 413, h: 531 },
    background: 'White',
    useCases: 'Australian passport.',
    source: 'Australian Passport Office',
    sourceUrl: 'TODO-VERIFY',
    lastChecked: '2026-12-10',
  },
];

export function findPassport(id: string): PassportEntry | undefined {
  return passports.find((p) => p.id === id);
}

export function exportablePassports(): PassportEntry[] {
  return passports.filter((p) => p.id === 'us' || p.id === 'india-abroad' || p.id === 'oci');
}
