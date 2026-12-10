# Phase 1 데이터 모델 및 마이그레이션 계획

아래는 P1-02에서 구체화할 관계다. 물리 제약과 인덱스는 초기 Drizzle 스키마 및 SQL 마이그레이션에 함께 기록한다.

```mermaid
erDiagram
  TRIPS ||--o{ TRIP_COUNTRIES : includes
  TRIPS ||--|{ TRIP_MEMBERS : has
  TRIPS ||--o{ EXPENSES : records
  TRIPS ||--o| PHOTOS : cover
  TRIPS ||--o{ SETTLEMENT_TRANSFERS : settles
  TRIPS ||--o{ BUDGETS : sets
  TRIP_MEMBERS ||--o{ EXPENSES : pays
  TRIP_MEMBERS ||--o{ EXPENSE_SPLITS : owes
  TRIP_MEMBERS ||--o{ REFUNDS : receives
  TRIP_MEMBERS ||--o{ REFUND_SPLITS : receives_credit
  TRIP_MEMBERS ||--o{ SETTLEMENT_TRANSFERS : sends
  TRIP_MEMBERS ||--o{ SETTLEMENT_TRANSFERS : receives
  TRIP_MEMBERS ||--o{ CASH_WALLETS : holds
  TRIP_MEMBERS ||--o{ CASH_EXCHANGES : exchanges
  EXPENSES ||--|{ EXPENSE_SPLITS : allocates
  EXPENSES ||--o{ REFUNDS : refunds
  EXPENSES ||--o{ PHOTOS : attaches
  REFUNDS ||--|{ REFUND_SPLITS : allocates
  CATEGORIES ||--o{ EXPENSES : classifies
  PAYMENT_METHODS ||--o{ EXPENSES : uses
  PAYMENT_METHODS ||--o{ REFUNDS : refunds_to
  CASH_WALLETS ||--o{ CASH_MOVEMENTS : tracks
  CASH_EXCHANGES o|--|{ CASH_MOVEMENTS : posts
```

앱 설정은 단일 레코드이며 사용자 정의 분류와 결제수단은 앱 전역으로 관리한다. 사진은 여행 또는 지출 하나만 참조하며 파일은 앱 전용 영구 경로에 둔다. 지출과 환불에서 현금 잔액을 파생하고 현금 원장에 같은 지출을 중복 기록하지 않는다.

여행당 본인 한 명, 통화당 예산 한 개, 보유자·통화당 지갑 한 개를 보장한다. 연결된 동행인과 거래가 같은 여행에 속하는지 참조 제약과 저장 트랜잭션에서 검증한다. 여행 삭제는 종속 데이터에 적용하고 분류 및 다른 여행은 보존한다. 사진 정리는 DB 커밋 뒤에 수행한다.

## DB 버전과 시작 절차

1. Drizzle 스키마에서 SQL을 생성해 SQL, 저널 및 스냅샷을 Git에 보관한다. 릴리스에 포함된 마이그레이션은 새 마이그레이션으로 변경한다.
2. 앱 시작 시 SQLite 연결에 외래 키를 활성화하고 마이그레이션을 적용한 뒤 화면에 DB를 제공한다. 실패 시 데이터 파일을 보존하고 복구 안내를 표시한다.
3. 새 DB와 이전 스키마 fixture에 마이그레이션을 적용해 데이터, 분배, 이체와 사진 참조를 확인한다. 앱이 이해할 수 없는 미래 스키마는 열기를 중단한다.
4. ZIP 백업 포맷 버전과 SQLite 스키마 버전을 독립적으로 관리한다. 복원 데이터와 사진을 검증한 뒤 DB 트랜잭션을 실행하고, 사진 staging의 실패·중단을 복구할 수 있게 한다.
