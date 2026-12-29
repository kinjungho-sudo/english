# Android 서명과 빌드

이 저장소에는 서명 키를 만들지 않고, 커밋하지도 않습니다.

## 디버그 APK
GitHub Actions `Build Android APK`는 서명 시크릿이 없어도 `assembleDebug`로 디버그 APK를 만듭니다.

로컬:

```bash
npx cap copy android
cd android && ./gradlew assembleDebug
```

결과: `android/app/build/outputs/apk/debug/app-debug.apk`

## 릴리스 AAB
Play 스토어 업로드 형식은 AAB입니다. 아래 시크릿이 GitHub에 있을 때만 워크플로가 `bundleRelease`를 실행합니다.

1. 운영자가 업로드 키스토어를 직접 만듭니다.
2. 키스토어 파일을 base64로 인코딩해 `ANDROID_KEYSTORE_BASE64`에 넣습니다.
3. `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`를 넣습니다.

워크플로는 키스토어를 러너 임시 폴더에만 풀고, 저장소에는 남기지 않습니다.

## 이전에 워크플로가 바로 실패한 이유
`actions/setup-java`를 `v4.7.1`로 고정하면서 커밋 SHA 끝 두 글자가 잘못 들어가 있었습니다.

- 잘못된 값: `c5195efecf7bdfc987ee8bae7a71cb8b11521c87`
- 실제 v4.7.1: `c5195efecf7bdfc987ee8bae7a71cb8b11521c00`

GitHub가 액션을 찾지 못해 작업이 약 2초 만에 끝났습니다.
