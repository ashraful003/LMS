import '../entities/app_settings.dart';

/// Preferences and app-level flags.
abstract class SettingsRepository {
  AppSettings getSettings();
  Future<void> setTheme(AppThemePreference theme);
  Future<void> setLanguage(AppLanguage language);
  Future<void> setNotificationsEnabled(bool enabled);
  Future<void> setRememberLogin(bool remember);
  Future<void> saveLearningPreferences(LearningPreferences preferences);

  bool isOnboardingCompleted();
  Future<void> completeOnboarding();
  bool isFirstLaunch();

  /// Seeds the local catalogue on first launch (no-op afterwards).
  Future<void> initializeLocalData();

  /// Wipes every Hive box and preference, then re-seeds the catalogue.
  Future<void> clearLocalData();
}
