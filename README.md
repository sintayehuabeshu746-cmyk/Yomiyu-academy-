# Yomiyu Academy — Android starter project

This is the Android source project for the Yomiyu Academy offline-learning app.

## Project structure

- `app/` — Android application module (required)
- `app/src/main/AndroidManifest.xml` — Android app declaration
- `app/src/main/java/` — native Android launcher
- `app/src/main/assets/` — offline HTML, CSS and JavaScript interface
- `.github/workflows/build-apk.yml` — GitHub Actions APK build workflow
- `settings.gradle`, `build.gradle`, `gradle.properties` — Gradle configuration

## Build an APK on GitHub

1. Upload the contents of this project folder to the root of your GitHub repository.
2. Commit the files to the `main` branch.
3. Open the repository's **Actions** tab.
4. Select **Build Yomiyu Academy APK** and open the latest run.
5. When the run succeeds, download the `Yomiyu-Academy-debug-apk` artifact.
6. Extract the downloaded artifact ZIP and install `app-debug.apk` on an Android device.

The build uses Java 17, Gradle 8.9 and Android Gradle Plugin 8.7.3.

## Important scope note

This is a working starter foundation, not the finished Grade 9–12 learning platform. The current interface contains subject navigation and placeholder lesson areas. Full curriculum content, textbook alignment, quizzes, progress tracking and further testing must be added before release.
