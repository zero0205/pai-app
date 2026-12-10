# pai-app

여행비 기록과 정산을 위한 React Native 앱이다. Android 우선으로 개발하며 iOS 빌드도 고려한다.

## 개발 환경

- **Git**과 **Node.js LTS 22.13 이상** 및 npm이 필요하다. Windows에서 Node.js `24.22.3`과 npm `11.19.1`로 확인했다.
- **JDK 17**을 설치하고 `JAVA_HOME`을 JDK 폴더로 지정한다.
- **Android Studio**의 SDK Manager에서 Android SDK Platform `37`, Build-Tools `37.0.0`, Platform-Tools, NDK (Side by side) `27.1.12297006`, CMake `3.22.1`을 설치한다. `ANDROID_HOME`을 SDK Manager에 표시된 Android SDK 위치로 지정하고, SDK의 `platform-tools`를 `PATH`에 추가한다.
- 에뮬레이터를 사용할 경우 Android Emulator와 시스템 이미지를 설치하고 Device Manager에서 가상 기기를 생성한다. 실기기를 사용하는 경우 USB 디버깅을 켠다. [Expo Android 환경 설정](https://docs.expo.dev/get-started/set-up-your-environment/?platform=android&device=simulated&mode=development-build&buildEnv=local)

### 설치 및 검사

프로젝트 루트에서 Node.js와 npm이 인식되는지 먼저 확인한다.

```sh
node --version
npm --version
npm ci
npm run lint
npm run typecheck
npm test
npx expo-doctor
```

Windows에서 `npm`을 찾을 수 없으면 npm이 포함된 Node.js LTS를 설치하거나, 기존 버전 관리자에서 호환 버전을 활성화한 뒤 새 터미널을 연다. NVM for Windows 2.x를 사용하는 경우 `nvm install version 24.22.3`과 `nvm use version 24.22.3`으로 검증에 사용한 버전을 활성화할 수 있다. [Node.js와 npm 설치 안내](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm/)

### Android 에뮬레이터 실행

Android Studio의 Device Manager에서 에뮬레이터를 시작한다. 프로젝트 루트에서 다음 명령을 실행하고 에뮬레이터를 선택한다.

```sh
adb devices
npx expo run:android --device
```

개발 앱이 설치된 뒤 JavaScript 변경만 확인할 때는 `npm start`로 Metro를 실행하고 터미널에서 `a`를 눌러 연결한다. 네이티브 의존성이나 앱 설정이 바뀌면 개발 빌드를 다시 설치한다.

현재 에뮬레이터에서 확인할 수 있는 화면은 중앙에 `Travel Expense`가 표시되는 시작 화면이다. 여행·지출·정산 등 사용자 기능의 구현 순서는 [작업 로그](docs/work-log.md)와 [구현 계획](docs/phase1-implementation.md)을 참고한다.

`android/`와 `ios/`는 Expo Prebuild가 생성한다. 앱 설정과 플러그인은 `app.json`에 기록한다. 개발용 표시명은 `Travel Expense Dev`, Android 및 iOS 식별자는 `dev.travelexpense.pai`다.

첫 Android 빌드에서 Gradle은 SDK 라이선스가 승인되어 있으면 Build-Tools `36.0.0` 등 모듈에 필요한 추가 버전을 SDK에 내려받는다.

Windows에서 Reanimated의 Ninja `mkdir` 오류가 발생하면 Android SDK의 CMake가 실행하는 Ninja 버전을 확인한다. 이 빌드에는 Ninja `1.12.0` 이상 또는 더 짧은 저장소 경로를 사용할 수 있다. [Reanimated Windows 빌드 가이드](https://docs.swmansion.com/react-native-reanimated/docs/guides/building-on-windows/)

## 문서

- [제품 기획서](docs/01_travel_expense_product_plan.md)
- [Phase 1 명세](docs/02_travel_expense_phase1_spec.md)
- [구현 계획](docs/phase1-implementation.md)
- [작업 로그](docs/work-log.md)
- [기술 및 기능 정책](docs/adr/0001-phase1-foundation.md)
- [ERD 및 마이그레이션 계획](docs/phase1-data-model.md)
