# 저장소 작업 지침

- [제품 기획서](docs/01_travel_expense_product_plan.md)는 제품 방향의 기준이다. 구현 범위와 수용 테스트는 [Phase 1 명세](docs/02_travel_expense_phase1_spec.md)와 [확정된 ADR](docs/adr/0001-phase1-foundation.md)을 따른다.
- Phase 1은 Android 우선의 로컬 앱이다. 계정, 서버, 동기화, 공동 편집, 환율 조회·자동 환산, 실제 송금은 범위에서 제외한다.
- `app/`은 Expo Router 진입점이다. 기능 화면은 `src/features/`, 순수 계산은 `src/domain/`, SQLite와 파일 접근은 `src/data/`, 번역·공용 UI는 `src/shared/`에 둔다. 기능을 추가하는 단계에 해당 디렉터리를 만든다.
- TypeScript strict를 유지한다. 함수와 값에 camelCase, 컴포넌트와 타입에 PascalCase, SQLite 열에 snake_case를 쓴다. 도메인 계산은 React Native와 SQLite에 의존하지 않는다.
- 금액은 통화 코드와 안전 정수 최소 단위로 다룬다. 날짜는 현지 달력의 `YYYY-MM-DD`, 생성·수정 시각은 UTC로 저장한다. 지출과 분배 등 함께 변경되는 레코드는 단일 트랜잭션에서 저장한다.
- 사용자 DB를 실패 복구 과정에서 초기화하지 않는다. 사용자 데이터, 서명키, 기기 경로 및 진단 로그는 커밋하지 않는다. 사용자 동작을 근거로 파일 공유와 외부 링크 열기를 실행한다.
- npm과 `package-lock.json`을 사용한다. 검증은 `npm run lint`, `npm run typecheck`, `npm test`, `npx expo-doctor`로 실행한다. Android 개발 빌드는 `npx expo run:android --device`로 확인한다.
- [구현 계획](docs/phase1-implementation.md)의 요구사항과 테스트 ID를 변경 내역 또는 테스트에 연결한다. 도메인·DB·실기기 검증 결과는 각각 기록한다.
