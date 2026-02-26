# Nurse-to-Patient Ratio Crisis Map

**Mapping nursing workforce shortages, vacancy rates, and burnout risk against ICN safe-staffing benchmarks across 26 European health systems.**

Part of the **EU Health Intelligence Suite** — 10 production-grade applications for **WHO**- and **EU**-level health policy analysis.

## What This Shows

Nurses are the **largest segment of the health workforce** and the most direct providers of patient care. The evidence linking inadequate nurse staffing to **higher patient mortality** is as strong as evidence for many clinical treatments — yet Europe’s nursing workforce is in crisis.

This dashboard benchmarks every country against the **:contentReference[oaicite:0]{index=0} (ICN)** minimum standard of  
**1 nurse per occupied acute bed**, making shortfalls **visible, comparable, and actionable**.

## Analytical Views

| View | What It Answers |
|-----|------------------|
| **Nurse : Bed Ratio** | Which countries fall below the ICN safety minimum — and by how much? |
| **Vacancy Rate** | Where are unfilled nursing posts creating structural capacity gaps? |
| **Burnout Index** | Where is workforce sustainability at breaking point? |

## Visual Design

Dark **industrial urgency** aesthetic — *Space Grotesk* + *Space Mono*  
A visual language of **infrastructure failure**, risk, and operational stress.

## Data Sources

| Indicator | Source | Notes |
|--------|--------|------|
| Practising nurses per 100k | :contentReference[oaicite:1]{index=1} (`hlth_rs_nurs`) | Harmonised EU dataset |
| Nurse-to-physician ratio | :contentReference[oaicite:2]{index=2} Health Statistics 2023 | Workforce balance context |
| Nursing graduate rate | OECD Health Statistics 2023 | Pipeline / future supply |
| International recruitment share | :contentReference[oaicite:3]{index=3} Benchmarking Report 2023 | % foreign-trained nurses |
| Vacancy rates | EFN Benchmarking Report 2023 | Unfilled posts |
| Burnout index | EFN 2023 + national labour force surveys | Composite: sickness absence + early retirement |
| ICN safe staffing benchmark | ICN Safe Staffing Standards | 1 nurse per occupied acute bed |

**Reference years:** 2022–2023

## The ICN Standard

The ICN minimum of **1 nurse per occupied acute bed** is a **clinically derived threshold**, not an arbitrary target. Below this ratio, peer-reviewed evidence consistently shows:

- Increased **30-day patient mortality**
- Higher rates of **hospital-acquired infections**
- More **medication errors** and **patient falls**
- Accelerating **nurse burnout** and workforce exit

Countries currently below this threshold — including **Greece (0.5)**, **Italy (0.8)**, and **Romania (0.7)** — are not merely under-resourced. They are operating systems where **preventable patient harm is structurally embedded**.

## Crisis Tiers

| Tier | Criteria | Countries (2022) |
|----|----------|------------------|
| 🔴 **CRITICAL** | Ratio < 0.7 **OR** vacancy > 30% | Greece, Latvia, Bulgaria |
| 🟠 **HIGH** | Ratio < 1.0 **OR** vacancy > 22% | Italy, Romania, Spain, Portugal |
| 🔵 **MODERATE** | Ratio < 1.5 **OR** vacancy > 14% | Germany, France, Austria, Sweden |
| 🟢 **SAFE** | Ratio ≥ 1.5 **AND** vacancy ≤ 14% | Norway, Switzerland, Finland |

## Key Findings

- **Greece**  
  **0.5 nurses per occupied bed** — half the ICN minimum. A direct consequence of the **~25% health workforce reduction** during the 2010–2014 austerity period.

- **Germany**  
  **16.8% vacancy rate** — the highest unfilled nursing post rate in Western Europe, driven by demographic pressure and poor retention.

- **Poland**  
  Average nursing workforce age **~50 years**. The retirement cliff implies shortages will **accelerate sharply** without major pipeline investment.

- **Ireland**  
  **34%** of nurses are **internationally recruited** — the highest dependency in Europe, creating fragility when source countries tighten emigration.

## Run Locally

```bash
git clone https://github.com/your-username/nurse-ratio-crisis
cd nurse-ratio-crisis
npm install
npm run dev
