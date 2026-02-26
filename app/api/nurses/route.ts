import { NextResponse } from 'next/server'
import { NURSE_DATA, getCrisisTier } from '@/lib/data'

export async function GET() {
  const enriched = NURSE_DATA.map(c => ({ ...c, tier: getCrisisTier(c) }))
    .sort((a, b) => a.nurseToPatientRatio - b.nurseToPatientRatio)
  const euAvgNurses = Math.round(enriched.reduce((s, c) => s + c.nursePer100k, 0) / enriched.length)
  const euAvgVacancy = Math.round(enriched.reduce((s, c) => s + c.vacancyRate, 0) / enriched.length * 10) / 10
  return NextResponse.json({ data: enriched, euAvgNurses, euAvgVacancy })
}
