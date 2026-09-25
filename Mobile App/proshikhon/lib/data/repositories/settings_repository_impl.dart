import '../../core/errors/error_handler.dart';
import '../../domain/entities/app_settings.dart';
import '../../domain/repositories/settings_repository.dart';
import '../datasources/local/hive_database.dart';
import '../datasources/local/preferences_data_source.dart';
import '../datasources/local/seed/data_seeder.dart';
import '../datasources/local/settings_local_data_source.dart';
import '../models/app_settings_model.dart';

class SettingsRepositoryImpl implements SettingsRepository {
  SettingsRepositoryImpl({
    required this._prefs,
    required this._local,
    required this._db,
    required this._seeder,
  });

  final PreferencesDataSource _prefs;
  final SettingsLocalDataSource _local;
  final HiveDatabase _db;
  final DataSeeder _seeder;

  @override
  AppSettings getSettings() {
    return AppSettings(
      theme: AppThemePreference.values.firstWhere(
        (t) => t.name == _prefs.themeMode,
        orElse: () => AppThemePreference.system,
      ),
      language: AppLanguage.values.firstWhere(
        (l) => l.code == _prefs.language,
        orElse: () => AppLanguage.english,
      ),
      notificationsEnabled: _prefs.notificationsEnabled,
      rememberLogin: _prefs.rememberLogin,
      learningPreferences: _local.get(),
    );
  }

  @override
  Future<void> setTheme(AppThemePreference theme) =>
      _prefs.setThemeMode(theme.name);

  @override
  Future<void> setLanguage(AppLanguage language) =>
      _prefs.setLanguage(language.code);

  @override
  Future<void> setNotificationsEnabled(bool enabled) =>
      _prefs.setNotificationsEnabled(enabled);

  @override
  Future<void> setRememberLogin(bool remember) =>
      _prefs.setRememberLogin(remember);

  @override
  Future<void> saveLearningPreferences(LearningPreferences preferences) =>
      guardStorage(() => _local.save(AppSettingsModel.fromEntity(preferences)));

  @override
  bool isOnboardingCompleted() => _prefs.onboardingCompleted;

  @override
  Future<void> completeOnboarding() async {
    await _prefs.setOnboardingCompleted(true);
    await _prefs.setFirstLaunchDone();
  }

  @override
  bool isFirstLaunch() => _prefs.isFirstLaunch;

  @override
  Future<void> initializeLocalData() => guardStorage(_seeder.seedIfNeeded);

  @override
  Future<void> clearLocalData() => guardStorage(() async {
    await _db.clearAll();
    await _prefs.clear();
    // Onboarding has already been seen on this device.
    await _prefs.setOnboardingCompleted(true);
    await _prefs.setFirstLaunchDone();
    await _seeder.seedIfNeeded();
  });
}
