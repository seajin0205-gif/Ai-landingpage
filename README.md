# Nexus AI Landing Page

Nexus AI 랜딩 페이지입니다. AI 챗봇, 이미지 생성, 업무 자동화를 소개하는 Next.js 사이트입니다.

## 시작하기

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인할 수 있습니다.

## 언어별 최신본

| | 한글 | 영문 |
| --- | --- | --- |
| 웹사이트 | `/` | `/en` |
| 포트폴리오 케이스 스터디 | `/portfolio` | `/en/portfolio` |

웹사이트는 같은 화면을 `messages/ko.ts`와 `messages/en.ts`로 보여 줍니다. 케이스 스터디는 정적 HTML이며, 한글은 `/portfolio`, 영문은 `/en/portfolio`에서 엽니다.

## 프로젝트 구조

```
app/                 # Next.js App Router
                       # / · /en 웹사이트, /portfolio · /en/portfolio 케이스 스터디
messages/            # 웹사이트 한글·영문 카피
components/
  landing/           # 언어를 받아 랜딩을 그리는 페이지
  sections/          # 랜딩 섹션 (Hero, Features, Pricing, Integrations 등)
  effects/           # 데모 UI, 배경, 차트
  layout/            # 공통 레이아웃
  motion/            # 스크롤/모션 훅
  ui/                # 버튼, 로고, 아이콘
public/              # 정적 자산 (로고)
portfolio/           # 한글 UX 케이스 스터디
portfolio/en/        # 영문 UX 케이스 스터디
```

## 스크립트

```bash
npm run dev      # 개발 서버
npm run build    # 프로덕션 빌드
npm run start    # 빌드 결과 실행
npm run lint     # ESLint
```
