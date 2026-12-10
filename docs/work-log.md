# 작업 로그

## 2026-12-10 · P1-00 완료

- Expo SDK `58.1.2`, React Native `0.88.2`, TypeScript strict, Expo Router 및 `expo-dev-client`로 앱 기반을 구성했다. 시작 경로 `/`에서 `Travel Expense` 화면을 표시한다.
- npm 잠금 파일, ESLint, Jest와 시작 화면 테스트를 추가했다. Expo SQLite와 Drizzle의 의존성을 포함하고 초기 스키마와 마이그레이션 절차를 설계했다.
- 전액 환불 기본값과 실제 환급액·부분 환불 수정, 환전 시 출금 지갑의 음수 잔액, 복원 시 충돌한 분류 및 결제수단 추가 정책을 확정했다. [ADR](adr/0001-phase1-foundation.md)
- Windows에서 NVM으로 Node.js `24.22.3`을 활성화하고 npm `11.19.1`로 `npm ci`를 완료했다.

### 검증 결과

- `npm run lint`, `npm run typecheck`, `npm test` 통과. Jest 시작 화면 테스트 1건과 Expo Doctor 검사 20건을 통과했다.
- `npx expo export --platform all`로 Android 및 iOS용 JavaScript 번들을 생성했다.
- Windows에서 Gradle `:app:assembleDebug -PreactNativeArchitectures=x86_64`로 개발 APK를 생성했다. 임시 SDK의 Ninja를 `1.13.1`로 업데이트해 Reanimated의 긴 경로 오류를 해결했다. APK를 Android API 29 에뮬레이터에 설치하고 Metro에 연결해 `Travel Expense` 시작 화면을 확인했다.

### 다음 단계

- P1-01에서 통화·금액·날짜·분배·정산 계산과 단위 테스트를 구현한다. 실제 DB 스키마와 마이그레이션 적용은 P1-02에 해당한다.
- 여행·지출·정산, 환불, 현금 및 백업 화면은 이후 작업 단위에서 구현한다. iOS 네이티브 빌드와 Android 실기기 검증도 이후 단계에 남아 있다. [구현 계획](phase1-implementation.md)
