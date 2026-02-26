// Nurse-to-Patient Ratio Crisis Map
// Sources: Eurostat hlth_rs_nurs, OECD Health Statistics 2023, EFN Benchmarking Report
// All ratios per 100,000 population unless noted

export interface CountryNurse {
  code: string; name: string; region: string
  nursePer100k: number          // practising nurses per 100k
  nurseToPhysRatio: number      // nurses per physician
  nurseToPatientRatio: number   // nurses per occupied acute bed (inverse = patients per nurse)
  vacancyRate: number           // % unfilled nursing posts
  burnoutIndex: number          // composite: sickness absence + early retirement rate
  nursingGraduates: number      // per 100k annually
  internationalRecruits: number // % of nursing workforce foreign-trained
  avgAge: number                // average age of nursing workforce
  population: number
}

export const NURSE_DATA: CountryNurse[] = [
  { code: 'NO', name: 'Norway',      region: 'Northern', nursePer100k: 1749, nurseToPhysRatio: 3.6, nurseToPatientRatio: 1.8, vacancyRate: 6.2, burnoutIndex: 28, nursingGraduates: 62, internationalRecruits: 18, avgAge: 43, population: 5.4 },
  { code: 'CH', name: 'Switzerland', region: 'Western',  nursePer100k: 1800, nurseToPhysRatio: 4.1, nurseToPatientRatio: 2.1, vacancyRate: 8.4, burnoutIndex: 32, nursingGraduates: 58, internationalRecruits: 28, avgAge: 42, population: 8.7 },
  { code: 'FI', name: 'Finland',     region: 'Northern', nursePer100k: 1469, nurseToPhysRatio: 4.5, nurseToPatientRatio: 1.9, vacancyRate: 9.8, burnoutIndex: 38, nursingGraduates: 54, internationalRecruits: 8,  avgAge: 44, population: 5.5 },
  { code: 'SE', name: 'Sweden',      region: 'Northern', nursePer100k: 1156, nurseToPhysRatio: 2.7, nurseToPatientRatio: 1.4, vacancyRate: 12.4, burnoutIndex: 42, nursingGraduates: 48, internationalRecruits: 12, avgAge: 45, population: 10.5 },
  { code: 'DK', name: 'Denmark',     region: 'Northern', nursePer100k: 1076, nurseToPhysRatio: 2.6, nurseToPatientRatio: 1.5, vacancyRate: 11.8, burnoutIndex: 44, nursingGraduates: 44, internationalRecruits: 14, avgAge: 46, population: 5.9 },
  { code: 'IE', name: 'Ireland',     region: 'Northern', nursePer100k: 1228, nurseToPhysRatio: 3.7, nurseToPatientRatio: 1.6, vacancyRate: 14.2, burnoutIndex: 48, nursingGraduates: 42, internationalRecruits: 34, avgAge: 41, population: 5.1 },
  { code: 'DE', name: 'Germany',     region: 'Western',  nursePer100k: 1323, nurseToPhysRatio: 3.0, nurseToPatientRatio: 1.7, vacancyRate: 16.8, burnoutIndex: 52, nursingGraduates: 46, internationalRecruits: 10, avgAge: 44, population: 83.2 },
  { code: 'NL', name: 'Netherlands', region: 'Western',  nursePer100k: 1058, nurseToPhysRatio: 2.9, nurseToPatientRatio: 1.5, vacancyRate: 18.2, burnoutIndex: 54, nursingGraduates: 38, internationalRecruits: 8,  avgAge: 46, population: 17.9 },
  { code: 'BE', name: 'Belgium',     region: 'Western',  nursePer100k: 1082, nurseToPhysRatio: 3.4, nurseToPatientRatio: 1.6, vacancyRate: 17.4, burnoutIndex: 58, nursingGraduates: 36, internationalRecruits: 12, avgAge: 45, population: 11.6 },
  { code: 'FR', name: 'France',      region: 'Western',  nursePer100k: 1056, nurseToPhysRatio: 3.3, nurseToPatientRatio: 1.4, vacancyRate: 19.8, burnoutIndex: 62, nursingGraduates: 34, internationalRecruits: 6,  avgAge: 45, population: 67.8 },
  { code: 'AT', name: 'Austria',     region: 'Western',  nursePer100k: 834,  nurseToPhysRatio: 1.6, nurseToPatientRatio: 1.1, vacancyRate: 22.4, burnoutIndex: 66, nursingGraduates: 28, internationalRecruits: 16, avgAge: 46, population: 9.0 },
  { code: 'ES', name: 'Spain',       region: 'Southern', nursePer100k: 582,  nurseToPhysRatio: 1.4, nurseToPatientRatio: 0.9, vacancyRate: 18.4, burnoutIndex: 68, nursingGraduates: 24, internationalRecruits: 4,  avgAge: 44, population: 47.4 },
  { code: 'IT', name: 'Italy',       region: 'Southern', nursePer100k: 614,  nurseToPhysRatio: 1.5, nurseToPatientRatio: 0.8, vacancyRate: 24.8, burnoutIndex: 72, nursingGraduates: 20, internationalRecruits: 4,  avgAge: 47, population: 59.6 },
  { code: 'PT', name: 'Portugal',    region: 'Southern', nursePer100k: 708,  nurseToPhysRatio: 1.3, nurseToPatientRatio: 1.0, vacancyRate: 21.2, burnoutIndex: 70, nursingGraduates: 22, internationalRecruits: 6,  avgAge: 43, population: 10.3 },
  { code: 'GR', name: 'Greece',      region: 'Southern', nursePer100k: 326,  nurseToPhysRatio: 0.5, nurseToPatientRatio: 0.5, vacancyRate: 28.4, burnoutIndex: 74, nursingGraduates: 14, internationalRecruits: 2,  avgAge: 46, population: 10.7 },
  { code: 'PL', name: 'Poland',      region: 'Eastern',  nursePer100k: 524,  nurseToPhysRatio: 2.1, nurseToPatientRatio: 0.9, vacancyRate: 26.4, burnoutIndex: 76, nursingGraduates: 18, internationalRecruits: 2,  avgAge: 50, population: 37.9 },
  { code: 'HU', name: 'Hungary',     region: 'Eastern',  nursePer100k: 648,  nurseToPhysRatio: 1.9, nurseToPatientRatio: 0.8, vacancyRate: 28.8, burnoutIndex: 78, nursingGraduates: 16, internationalRecruits: 2,  avgAge: 49, population: 9.7 },
  { code: 'RO', name: 'Romania',     region: 'Eastern',  nursePer100k: 618,  nurseToPhysRatio: 2.1, nurseToPatientRatio: 0.7, vacancyRate: 32.4, burnoutIndex: 82, nursingGraduates: 14, internationalRecruits: 2,  avgAge: 48, population: 19.0 },
  { code: 'BG', name: 'Bulgaria',    region: 'Eastern',  nursePer100k: 448,  nurseToPhysRatio: 1.1, nurseToPatientRatio: 0.6, vacancyRate: 34.8, burnoutIndex: 84, nursingGraduates: 12, internationalRecruits: 2,  avgAge: 51, population: 6.5 },
  { code: 'CZ', name: 'Czechia',     region: 'Eastern',  nursePer100k: 848,  nurseToPhysRatio: 2.0, nurseToPatientRatio: 1.1, vacancyRate: 22.8, burnoutIndex: 64, nursingGraduates: 26, internationalRecruits: 4,  avgAge: 46, population: 10.9 },
  { code: 'LT', name: 'Lithuania',   region: 'Northern', nursePer100k: 712,  nurseToPhysRatio: 1.5, nurseToPatientRatio: 0.8, vacancyRate: 28.4, burnoutIndex: 74, nursingGraduates: 16, internationalRecruits: 2,  avgAge: 51, population: 2.8 },
  { code: 'LV', name: 'Latvia',      region: 'Northern', nursePer100k: 488,  nurseToPhysRatio: 1.5, nurseToPatientRatio: 0.7, vacancyRate: 31.2, burnoutIndex: 78, nursingGraduates: 14, internationalRecruits: 2,  avgAge: 50, population: 1.8 },
  { code: 'EE', name: 'Estonia',     region: 'Northern', nursePer100k: 614,  nurseToPhysRatio: 1.8, nurseToPatientRatio: 0.9, vacancyRate: 24.8, burnoutIndex: 68, nursingGraduates: 18, internationalRecruits: 4,  avgAge: 47, population: 1.3 },
  { code: 'HR', name: 'Croatia',     region: 'Eastern',  nursePer100k: 558,  nurseToPhysRatio: 1.9, nurseToPatientRatio: 0.8, vacancyRate: 26.8, burnoutIndex: 72, nursingGraduates: 16, internationalRecruits: 2,  avgAge: 48, population: 3.9 },
  { code: 'SK', name: 'Slovakia',    region: 'Eastern',  nursePer100k: 594,  nurseToPhysRatio: 1.7, nurseToPatientRatio: 0.9, vacancyRate: 24.2, burnoutIndex: 70, nursingGraduates: 18, internationalRecruits: 2,  avgAge: 47, population: 5.5 },
  { code: 'SI', name: 'Slovenia',    region: 'Eastern',  nursePer100k: 812,  nurseToPhysRatio: 2.6, nurseToPatientRatio: 1.1, vacancyRate: 20.4, burnoutIndex: 62, nursingGraduates: 24, internationalRecruits: 4,  avgAge: 46, population: 2.1 },
]

export const ICN_RATIO_STANDARD = 1.0 // ICN recommends minimum 1 nurse per occupied bed

export function getCrisisTier(c: CountryNurse): 'CRITICAL' | 'HIGH' | 'MODERATE' | 'SAFE' {
  if (c.nurseToPatientRatio < 0.7 || c.vacancyRate > 30) return 'CRITICAL'
  if (c.nurseToPatientRatio < 1.0 || c.vacancyRate > 22) return 'HIGH'
  if (c.nurseToPatientRatio < 1.5 || c.vacancyRate > 14) return 'MODERATE'
  return 'SAFE'
}

export const TIER_COLORS = {
  CRITICAL: '#dc2626', HIGH: '#d97706', MODERATE: '#2563eb', SAFE: '#059669'
}
