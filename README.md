# Where Am I

**LIFEMETRIC – Data-Based Income Report**

Where Am I는 공공데이터를 기반으로  
동일 연령대 대비 자신의 월 소득 위치를 분석해주는 웹 애플리케이션입니다.

국민연금 통계를 활용하여 소득 구간 분포 내에서  
자신이 상위 몇 %에 해당하는지 직관적으로 확인할 수 있습니다.

---

## 🔍 Features

- 연령대별 소득 분포 분석
- 월 소득 입력 시 퍼센타일 계산
- 최고 소득 구간 별도 정책 처리
- 세로 히스토그램 기반 시각화
- 모바일 최적화 UI

---

## 🛠 Tech Stack

- Next.js 16 (App Router)
- Supabase (PostgreSQL)
- SQL RPC Function (percentile calculation)
- Recharts (Data Visualization)
- Vercel (Deployment)

---

## ⚙️ Architecture Overview

1. KOSIS API → 데이터 수집
2. Supabase PostgreSQL → 소득 분포 저장
3. SQL Function → 퍼센타일 계산
4. Frontend 정책 처리 → 최고 구간 보정
5. Recharts → 시각화

---

## 🚀 Deployment

This project is deployed via Vercel.

---

## 📌 Notes

- 최고 소득 구간은 통계 구조 특성상 별도 정책으로 처리됩니다.
- 퍼센타일 계산은 선형 보간 기반으로 수행됩니다.

---

## 🧠 Data Source

출처: 「국민연금통계」 국민연금공단, 2024년

- 기준소득월액 구간별·연령별 가입자 현황
- 국가통계포털(KOSIS) Open API 활용

---

## 👤 Author

Lifemetric  
Data-driven insight tools