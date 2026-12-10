# ADR 0001 · Phase 1 로컬 앱 기반

## 앱과 저장소

Expo SDK 58, React Native, TypeScript strict, Expo Router와 npm을 사용한다. Android 개발 빌드는 `expo-dev-client`를 사용한다. 개발 표시명은 `Travel Expense Dev`, 임시 Android 및 iOS 식별자는 `dev.travelexpense.pai`로 둔다. 초기 화면은 개발 빌드 진입을 확인하는 용도다. 제품 화면과 다국어는 이후 단계에서 추가한다.

영속 데이터는 Expo SQLite에 저장하고 Drizzle의 Expo SQLite 드라이버를 사용한다. UI는 기능 화면과 repository를 통해 접근한다. Jest와 `jest-expo`로 JS 검증을 시작한다. 스키마 생성과 앱 시작 시 마이그레이션 적용은 P1-02에서 구성한다. 라이브러리는 Expo SDK 호환 범위에서 설치하고 npm 잠금 파일로 고정한다.

Expo Router의 전이 의존성인 React DOM은 SDK가 지정한 React와 동일한 버전으로 고정한다. ESLint는 Expo 설정에서 사용하는 React 플러그인의 호환 범위인 9.x를 사용한다.

- [Expo SDK 호환성](https://docs.expo.dev/versions/latest/)
- [Expo Router 설치](https://docs.expo.dev/router/installation/)
- [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [Drizzle Expo SQLite](https://orm.drizzle.team/docs/sqlite/connect-expo-sqlite)

## 확정된 기능 정책

- **REFUND · T10–T11**. 환불 등록은 원본 통화의 미환불 잔액을 전액 환불하는 값으로 시작한다. 부분 환불이면 원본 환불액을 수정할 수 있다. 실제 환산액을 기록한 지출은 기준 통화의 실제 환급액을 확인하여 저장한다. 최초 전액 환불에서는 사용자가 기존 환산액과 동일하다고 확인하거나 실제 환급액을 직접 입력할 수 있다. 이전 부분 환불이 있거나 이번 환불이 부분이면 실제 환급액을 직접 확인한다. 지출 취소는 기록의 무효화로 처리하고, 실제 환불은 별도 거래로 기록한다.
- **CASH · T12–T13**. 환전 시 출금 통화 지갑이 없으면 해당 보유자와 통화의 지갑을 생성하고 출금을 기록한다. 기존 보유액이 없으면 잔액은 음수다. 입금과 출금은 같은 트랜잭션에서 기록하고 여행 소비 합계에서 제외한다. 초기 보유액과 조정 항목을 나중에 기록할 수 있다.
- **BACKUP · T23–T26**. 참조된 사용자 정의 분류 또는 결제수단의 ID가 충돌하면 동일 정의는 재사용한다. 다른 정의는 새 ID로 추가하고 복원되는 지출 및 환불의 참조를 재매핑한다. 복원 계획에서 같은 충돌을 다시 가져올 때 이전에 추가한 동일 정의를 찾아 중복 생성을 예방한다. 기존 여행의 분류 참조는 보존한다. 여행 ID 중복에는 명세의 건너뛰기와 명시적 교체 정책을 적용한다.
- **SPLIT·SETTLE · T02–T09**. 정수 나눗셈과 최대 잔여 방식을 사용하고, 동률은 동행인 표시 순서와 ID로 결정한다. 실제 이체 기록을 유지하고 여행 거래가 바뀌면 남은 잔액을 다시 계산한다.

데이터 관계와 DB 마이그레이션 절차는 [ERD 및 마이그레이션 계획](../phase1-data-model.md)에 기록한다.
