# Proshikhon

**Proshikhon** (প্রশিক্ষণ, "training") is a professional e-learning and training app for Bangladesh, built with Flutter.

This phase covers **UI and local data only**. There is no REST API, Firebase, backend, SQL database or cloud service. Everything is stored on the device:

| Storage | Used for |
|---|---|
| **Hive** | users, categories, courses, lessons (with quizzes), course progress, bookmarks, notifications, certificates, learning preferences |
| **SharedPreferences** | first launch, onboarding completed, logged-in flag and current user id, remember login, language, theme mode, notifications on/off, selected role |

## Run

```bash
flutter pub get
flutter run
```

**Demo account** (seeded on first launch): `demo@proshikhon.com` / `Demo@1234`. The login screen has a one-tap "Use" button for it. You can also register a new local account.

```bash
flutter analyze
flutter test
```

## Architecture

Clean Architecture with MVVM. Dependencies point inward:

```
UI (screens/widgets) → Riverpod (controllers = view models, providers)
   → Use cases (domain) → Repository interfaces (domain)
   → Repository implementations (data) → Local data sources → Hive / SharedPreferences
```

```
lib/
├── core/            constants, theme (design system), routes (GoRouter),
│                    utils, errors, shared widgets
├── domain/          entities, repository interfaces, use cases (business rules)
├── data/            Hive models + hand-written TypeAdapters, local data
│                    sources, seed data, repository implementations
├── presentation/
│   ├── controllers/ Riverpod Notifiers (view models): auth, learning, quiz,
│   │                bookmarks, notifications, settings, course query
│   ├── providers/   repository_providers.dart (composition root),
│   │                use-case providers, read providers
│   ├── screens/     one folder per feature, with its own widgets/
│   └── widgets/     widgets shared between features
├── app.dart
└── main.dart
```

Key points:

- **No Hive or SharedPreferences access from the UI.** Only `data/datasources/local/*` touch storage. `presentation/providers/repository_providers.dart` is the single composition root that wires data implementations to domain interfaces.
- **Business rules live in use cases.** For example, `CompleteLesson` marks the lesson done, detects when a module or course is completed, issues the certificate and adds notifications. `SubmitQuiz` scores answers, keeps the best score and passes at 60%. `SearchCourses` handles search, filter and sort. `GetDashboardData` assembles the home screen.
- **Errors.** Data sources throw `LocalStorageException` / `RecordNotFoundException`. Repositories convert these to domain `Failure`s via `guardStorage`. The UI shows them with the shared `LoadingView`, `EmptyView`, `ErrorView` and `AsyncValueView`.
- **Hive adapters are hand-written** (`data/models/*_model.dart`) in the same field-indexed format `hive_generator` produces, so fields can be added later without breaking stored data. No `build_runner` step is needed.
- **Seeding.** `DataSeeder` loads 10 categories, 14 courses (80+ lessons, each course ending in a graded knowledge check) and the demo account on first launch. A catalogue version in the meta box prevents duplicate inserts. Bump `DataSeeder.catalogVersion` to refresh seeded content.
- **Passwords** are salted and SHA-256 hashed (`core/utils/password_hasher.dart`), never stored in plain text.

## Features

- Splash (checks onboarding and session state) → 3-page onboarding → login / register / forgot password (a local demo flow that shows the verification code on screen)
- Home dashboard: greeting, search, featured carousel, quick actions, continue learning, progress summary, categories, popular and recommended courses
- Courses: debounced search, category and difficulty filters, 5 sort orders, list layout on phones and grid on tablets
- Course details: stats, outcomes, audience, curriculum grouped by module, bookmark, enroll / continue / view-certificate button
- Lesson: simulated video player (play, seek, speed) or reading header; overview, notes and resources tabs; previous / next; mark as complete
- Quiz: per-question feedback and explanations, result screen with answer review, retake
- My Learning (All / In Progress / Completed / Not Started), Saved courses, Notifications (swipe to delete, mark all read)
- Certificates list and a printable-style certificate view; course-completed celebration screen
- Profile, edit profile, change password with a live strength meter
- Settings: light / dark / system theme, English / বাংলা, notifications, learning preferences, remember login, clear local data, About / Privacy / Terms / Help
- Responsive: bottom navigation on phones, navigation rail on tablets; content width is capped on large screens

## Notes and limitations

- **Artwork.** Course images and illustrations are drawn in code (gradients plus Material icons) so the app needs no network or bundled images. `CourseThumbnail` also accepts an `assets/...` path when real images are added.
- **Bangla** translation currently covers navigation and the main headings (`core/constants/app_strings.dart`). Full localisation would move to ARB files.
- Certificate PDF download, online verification, sharing and real video are out of scope for this local-only phase.
