# 📍 Where Am I

> **LIFEMETRIC – Data-Based Income Report**

공공데이터를 기반으로  
**동일 연령대 대비 자신의 월 소득 위치**를 분석해주는 웹 애플리케이션입니다.

국민연금 통계를 활용하여 사용자가 입력한 월 소득이  
같은 연령대 안에서 어느 위치에 있는지 **퍼센타일 형태로 보여주고**,  
소득 구간 분포를 **시각적으로 확인**할 수 있습니다.

---

## ✨ Features

- 👥 연령대별 소득 분포 분석
- 💰 월 소득 입력 시 퍼센타일 계산
- 📊 소득 구간 분포 시각화
- 🚨 최고 소득 구간 별도 정책 처리
- 📱 모바일 대응 UI
- 🧭 `/about`, `/methodology`, `/privacy` 페이지 제공
- 🖼️ Open Graph 이미지 설정
- 🔀 Local / Supabase 모드 전환 가능 구조

---

## 🗂️ Routes

- `/` : 메인 분석 화면
- `/about` : 프로젝트 소개
- `/methodology` : 계산 방법 설명
- `/privacy` : 개인정보 및 데이터 처리 안내

---

## 🛠️ Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Recharts**
- **Vercel**
- **Supabase** *(optional mode)*

---

## ⚙️ Architecture Overview

1. KOSIS API → 데이터 수집
2. Supabase PostgreSQL → 소득 분포 저장
3. SQL Function → 퍼센타일 계산
4. Frontend 정책 처리 → 최고 구간 보정
5. Recharts → 시각화

---

## 📦 Data Source

출처: **「국민연금통계」 국민연금공단, 2024**

- 기준소득월액 구간별·연령별 가입자 현황
- 국가통계포털(KOSIS) Open API 활용

---

## 🧠 Calculation Method

1. 사용자가 연령대를 선택합니다.
2. 해당 연령대의 소득 구간 분포를 불러옵니다.
3. 입력한 월 소득이 어느 구간에 속하는지 확인합니다.
4. 해당 구간 내부에서는 **선형 보간(linear interpolation)** 으로 위치를 계산합니다.

### 🔺 최고 구간 정책

- 월 소득 **610만원 이상**은 최고 소득 구간으로 처리합니다.
- 이 구간은 상한이 없는 구간이므로, 구간 내부의 상세 순위를 세분화하지 않습니다.

---

## 🔀 Data Source Modes

이 프로젝트는 두 가지 모드를 지원하도록 구성할 수 있습니다.

### 1) 📁 Local mode
정적 데이터 파일을 읽어와 프론트/API 내부에서 직접 계산합니다.

**장점**
- Supabase pause 상태와 무관하게 동작
- 배포와 유지가 단순함
- 포트폴리오용 데모 운영에 적합

### 2) ☁️ Supabase mode
Supabase 테이블과 RPC 함수를 사용해 분포 조회 및 퍼센타일 계산을 수행합니다.

**장점**
- DB 연동 경험을 보여주기 좋음
- 외부 데이터 동기화 구조 확장에 유리함
- 포트폴리오 시연용 아키텍처 설명에 적합

---

## 🚀 Local Development

```bash
npm install
npm run dev