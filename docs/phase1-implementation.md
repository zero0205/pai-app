# Phase 1 구현 계획

Phase 1 상세 명세 §19의 작업 단위로 진행한다. 각 단계에서 관련 수용 시나리오를 검증하고, OS 권한과 파일 처리는 개발 빌드에서 따로 확인한다.

| 단계 | 구현 범위 | 검증 |
| --- | --- | --- |
| P1-00 | Expo, TypeScript, 라우팅, 개발 빌드, 도구, ADR 및 ERD | 정적 검사, 단위 테스트 환경, 앱 실행 |
| P1-01 | LOCAL·EXP·SPLIT·SETTLE의 통화, 금액, 날짜, 분배·정산 계산 | T01–T08, T15–T16, T33 |
| P1-02 | LOCAL 스키마, 초기 마이그레이션, repository, 테스트 fixture | T20–T22, T32, 데이터와 파일의 복원 경계 |
| P1-03 | I18N·TRIP·MEMBER 설정과 여행·동행인 관리 | T15–T16, T19, T29, 오프라인 재실행 |
| P1-04 | EXP·SPLIT·FIND 입력, 수정, 목록·필터·복제 | T01–T08, T20–T21, T30, T34 |
| P1-05 | PHOTO·PLACE·CUSTOM 사진, 장소, 사용자 정의 분류 | T17–T19, T32 |
| P1-06 | REFUND·SETTLE 환불·취소, 정산, 실제 이체 | T09–T11, T30 |
| P1-07 | CASH·BUDGET·STATS 현금, 예산, 통계 | T12–T14, T33–T34 |
| P1-08 | BACKUP·EXPORT 파일 백업·복원, CSV/XLSX, 공유 | T23–T27, T31, 실제 Excel 열기 |
| P1-09 | RELEASE 오프라인·접근성·성능·마이그레이션·Android 빌드 | T01–T35, 실기기와 AAB |

P1-02에서 버전이 있는 백업 JSON 계약과 사진 저장·복원 경계를 확정한다. 앱 표시명과 식별자는 개발용 값을 사용하고 출시용 값은 P1-09에서 확인한다.

완료한 작업과 실제 검증 결과는 [작업 로그](work-log.md)에 기록한다.
