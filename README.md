# sectioned-document-preview-demo

이 프로젝트는 복잡한 문서 프리뷰를 `section / row / resolver` 단위로 분리해 관리하는 React + TypeScript 데모입니다.

## 이 데모를 만든 이유

실무 문서 화면은 단순 텍스트 출력이 아니라, 조건부 표시와 템플릿 분기를 안정적으로 처리해야 합니다.

- 같은 데이터라도 문서 유형마다 출력 섹션이 달라짐
- 상태에 따라 특정 행/섹션을 숨기거나 노출해야 함
- 운영용 출력과 대외 공유용 출력의 메타 정보 범위가 다름
- 인쇄 시 레이아웃이 깨지지 않도록 print 스타일이 필요함

이 데모는 위 이슈를 구조화해, PDF 엔진이 아닌 프론트엔드 뷰모델 패턴으로 설명 가능한 형태로 정리합니다.

## 데모에서 확인할 수 있는 내용

1. 템플릿 선택 (`loan_screening`, `business_support`)
2. section registry 기반 문서 구성
3. row 단위 조건부 렌더링
4. 섹션 단위 조건부 렌더링(공동 신청인, audit trail 등)
5. resolver 기반 포맷팅(date/currency/status/boolean)
6. 인쇄 친화 스타일 (`@media print`)

## 기술 스택

- React 19
- TypeScript
- Vite

## 폴더 구조

```txt
src
├─ components
│  └─ PreviewDocument.tsx
├─ data
│  └─ sampleDocument.ts
├─ hooks
│  └─ useSectionedPreview.ts
├─ preview
│  ├─ sectionRegistry.ts
│  └─ resolvePreview.ts
├─ types
│  └─ preview.ts
├─ App.tsx
├─ main.tsx
└─ styles.css
```

## 핵심 설계

### 1) 템플릿 분리

- 템플릿별 섹션 목록을 registry로 고정
- 템플릿 추가 시 UI 변경 없이 registry만 확장 가능

### 2) resolver 분리

- 포맷팅/가시성 판단 로직을 렌더 컴포넌트에서 분리
- 조건 분기가 늘어도 JSX 복잡도가 급증하지 않음

### 3) 출력 모드 분리

- 일반 화면: 입력 패널 + 미리보기
- 인쇄 모드: 컨트롤 숨기고 문서 본문만 출력

## 실행 방법

```bash
npm install
npm run dev
```

브라우저: `http://localhost:5173`

## 빌드 검증

```bash
npm run build
```

## 검증 시나리오

1. 템플릿을 `대출 심사 문서`로 선택
2. `공동 신청인 포함` 체크 후 이름/관계 입력
3. 심사 상태를 `반려`로 변경하고 반려 사유 입력
4. 프리뷰에서 공동 신청인 섹션/반려 사유 행이 노출되는지 확인

5. 템플릿을 `사업자 지원 문서`로 변경
6. 사업자 정보 섹션이 노출되고 금융 섹션이 템플릿 기준으로 교체되는지 확인

7. `추적 메타 정보 섹션 출력` 체크 해제
8. audit trail 섹션이 숨겨지는지 확인

9. `인쇄 미리보기` 클릭
10. 입력 패널이 제외된 문서 본문만 출력되는지 확인

## 트레이드오프

- 실제 PDF 생성 엔진이 아니라 브라우저 프리뷰/인쇄 중심
- 페이지 넘김 제어, 서명 영역 등 고급 출력 기능은 범위 밖
- 서버 템플릿 버전 관리 없이 프론트 static registry 중심

## 확장 아이디어

- 템플릿별 버전(versioned registry) 관리
- 필드 단위 권한 제어(내부/외부 공개 마스킹)
- 섹션 구성 변경 이력 비교(diff preview)
- resolver/visibility 단위 테스트
