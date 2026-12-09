# VidyaSetu Android (Capacitor)

This project packages the existing VidyaSetu School Portal into a native Android shell.

## App identity
- App name: VidyaSetu
- Android application ID: com.vidyasetu.school
- Framework: Capacitor 7
- Web assets: www/

## Build
1. Install Node.js 20+ and Android Studio / Android SDK (API 35).
2. Run `npm install`.
3. Run `bash scripts/prepare-web.sh` to vendor the UI runtime libraries into the app bundle.
4. Run `npx cap add android` (first build only).
5. Run `npx cap sync android`.
6. Open `android/` in Android Studio and build APK, or run `cd android && ./gradlew assembleDebug`.

## Important
The React/Tailwind/Babel/Supabase browser libraries are copied into www/vendor during preparation, so the app shell and UI runtime are bundled. Authentication, database reads/writes, password reset emails, and other Supabase-backed features still need internet access and the existing Supabase project. This is not an offline school-management backend.

The Android build requires Android SDK/Gradle. The Ample static workspace itself does not produce APK files.
