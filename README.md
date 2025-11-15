# English Meetup - 영어 모임 랜딩페이지

영어를 배우고자 하는 학생과 외국인 선생님이 등록하고, 채팅방을 만들어서 시간 약속에 맞게 수업을 예약할 수 있는 랜딩페이지입니다.

## 기술 스택

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Radix UI**
- **Lucide React** (아이콘)

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 주요 기능

- 🎨 세련된 도시적 느낌의 모던한 디자인
- 📱 반응형 디자인 (모바일, 태블릿, 데스크톱)
- 💬 실시간 채팅 기능 소개
- 📅 수업 예약 시스템 소개
- 👥 학생/선생님 등록 섹션
- ✨ 부드러운 애니메이션 및 그라데이션 효과

## 프로젝트 구조

```
├── app/
│   ├── layout.tsx          # 루트 레이아웃
│   ├── page.tsx            # 메인 페이지
│   └── globals.css         # 전역 스타일
├── components/
│   ├── ui/                 # 재사용 가능한 UI 컴포넌트
│   ├── navigation.tsx      # 네비게이션 바
│   ├── hero.tsx            # 히어로 섹션
│   ├── features.tsx        # 기능 소개
│   ├── how-it-works.tsx    # 이용 방법
│   ├── register.tsx        # 등록 섹션
│   └── footer.tsx          # 푸터
└── lib/
    └── utils.ts            # 유틸리티 함수
```

## 빌드

```bash
npm run build
```

## 라이선스

MIT

