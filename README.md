# Yomiyu Academy — Android starter project

This project wraps the current offline HTML prototype in a small Android WebView app. The lesson content is bundled inside the app, so the prototype itself does not need an internet connection after installation.

## Current limitations

- This is a starter prototype, not a finished learning platform.
- It currently contains sample lessons and sample quizzes for five subjects, not the complete Ethiopian Grade 9–12 curriculum.
- No APK is included in this ZIP. The APK must be built by the GitHub Actions workflow.
- The project has not yet been compiled or tested on the user's Infinix X6516 / Android 12. A successful cloud build is not a guarantee of device testing.

## Build the APK with GitHub Actions

1. Create a new GitHub repository for this project.
2. Upload the contents of this folder (not the outer ZIP folder itself) to the repository's main branch.
3. Open the repository's **Actions** tab.
4. Select **Build Yomiyu Academy APK**.
5. Tap **Run workflow** and confirm.
6. When the run finishes successfully, open that run and download the artifact named **Yomiyu-Academy-debug-apk**.
7. Extract the downloaded artifact ZIP to obtain `app-debug.apk`.

The workflow builds a debug APK using Java 17, Gradle 8.9, and Android Gradle Plugin 8.7.3.
