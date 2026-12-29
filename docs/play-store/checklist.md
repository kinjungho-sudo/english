# 플레이스토어 요건 점검

제출·결제·서명 키 생성은 하지 않았습니다.

## 준비된 항목
- 앱 표시 이름: Travel Quest (웹, PWA, Android 런처)
- 패키지명: `com.travelspeak.app` (기존 값 유지)
- 고해상도 아이콘 512×512: `public/icon-512.png`, `docs/play-store/icon-512.png`
- 적응형 아이콘: `mipmap-anydpi-v26` + foreground/background
- 스플래시: Travel Quest 로고와 이름, 어두운 배경
- targetSdk / compileSdk: 36 (2026-08-31부터 신규 앱 요건)
- minSdk: 24
- 마이크 권한: `RECORD_AUDIO`, 하드웨어는 선택(`required=false`)
- 마이크 권한 설명: Android 한국어·영어 문자열, 거부 시 글자 입력 안내
- 오프라인 안내: 웹 `/offline`, 상단 배너, 앱 `native-web/offline.html` (다시 시도 버튼과 연결 복구 시 자동 재접속)
- 개인정보처리방침: `/privacy` 한국어·영어
- 디버그 APK: 서명 키 없이 GitHub Actions에서 빌드
- 릴리스 AAB: 아래 시크릿이 있을 때만 빌드

## GitHub 시크릿 (값은 저장소에 넣지 않음)
- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

시크릿이 없으면 워크플로는 디버그 APK만 만들고 성공합니다. 서명 키는 운영자가 직접 만들고 Play App Signing에 등록해야 합니다.

## 제출 전에 운영자가 할 일
- Play Console 개발자 계정
- 서명 키 생성과 시크릿 등록
- 스토어 스크린샷 최종 촬영
- 데이터 보안 설문(마이크, 계정, 학습 기록, 외부 AI)
- 개인정보처리방침 URL 확인
- 실제 제출

## 남은 제한
- Android 앱은 Capacitor WebView로 공개 웹 주소를 엽니다. 첫 실행과 대화 연습에는 인터넷이 필요합니다.
- 릴리스 AAB는 시크릿이 등록되기 전에는 만들어지지 않습니다.
