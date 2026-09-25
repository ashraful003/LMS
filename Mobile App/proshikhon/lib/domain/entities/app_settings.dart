import 'package:equatable/equatable.dart';

enum AppThemePreference { system, light, dark }

enum AppLanguage { english, bangla }

extension AppLanguageX on AppLanguage {
  String get label => switch (this) {
    AppLanguage.english => 'English',
    AppLanguage.bangla => 'বাংলা',
  };
  String get code => switch (this) {
    AppLanguage.english => 'en',
    AppLanguage.bangla => 'bn',
  };
}

/// Combined view of the user's preferences.
///
/// Lightweight flags ([theme], [language], [notificationsEnabled],
/// [rememberLogin]) are persisted in SharedPreferences, the richer learning
/// preferences in the Hive `settingsBox`.
class AppSettings extends Equatable {
  const AppSettings({
    this.theme = AppThemePreference.system,
    this.language = AppLanguage.english,
    this.notificationsEnabled = true,
    this.rememberLogin = true,
    this.learningPreferences = const LearningPreferences(),
  });

  final AppThemePreference theme;
  final AppLanguage language;
  final bool notificationsEnabled;
  final bool rememberLogin;
  final LearningPreferences learningPreferences;

  AppSettings copyWith({
    AppThemePreference? theme,
    AppLanguage? language,
    bool? notificationsEnabled,
    bool? rememberLogin,
    LearningPreferences? learningPreferences,
  }) {
    return AppSettings(
      theme: theme ?? this.theme,
      language: language ?? this.language,
      notificationsEnabled: notificationsEnabled ?? this.notificationsEnabled,
      rememberLogin: rememberLogin ?? this.rememberLogin,
      learningPreferences: learningPreferences ?? this.learningPreferences,
    );
  }

  @override
  List<Object?> get props => [
    theme,
    language,
    notificationsEnabled,
    rememberLogin,
    learningPreferences,
  ];
}

/// Structured preferences stored in Hive.
class LearningPreferences extends Equatable {
  const LearningPreferences({
    this.autoPlayNextLesson = true,
    this.downloadOverWifiOnly = true,
    this.emailNotifications = true,
    this.courseReminders = true,
    this.productUpdates = false,
    this.courseRecommendations = true,
    this.dailyGoalMinutes = 20,
    this.autoDeleteWatchedOffline = false,
    this.textScalePercent = 100,
    this.progressUpdates = true,
  });

  final bool autoPlayNextLesson;
  final bool downloadOverWifiOnly;
  final bool emailNotifications;
  final bool courseReminders;
  final bool productUpdates;
  final bool courseRecommendations;
  final int dailyGoalMinutes;

  /// Remove a course's offline download once the course is completed.
  final bool autoDeleteWatchedOffline;

  /// In-app text size (100 = the phone's own setting).
  final int textScalePercent;

  /// Weekly learning-progress reports by email.
  final bool progressUpdates;

  LearningPreferences copyWith({
    bool? autoPlayNextLesson,
    bool? downloadOverWifiOnly,
    bool? emailNotifications,
    bool? courseReminders,
    bool? productUpdates,
    bool? courseRecommendations,
    int? dailyGoalMinutes,
    bool? autoDeleteWatchedOffline,
    int? textScalePercent,
    bool? progressUpdates,
  }) {
    return LearningPreferences(
      autoPlayNextLesson: autoPlayNextLesson ?? this.autoPlayNextLesson,
      downloadOverWifiOnly: downloadOverWifiOnly ?? this.downloadOverWifiOnly,
      emailNotifications: emailNotifications ?? this.emailNotifications,
      courseReminders: courseReminders ?? this.courseReminders,
      productUpdates: productUpdates ?? this.productUpdates,
      courseRecommendations:
          courseRecommendations ?? this.courseRecommendations,
      dailyGoalMinutes: dailyGoalMinutes ?? this.dailyGoalMinutes,
      autoDeleteWatchedOffline:
          autoDeleteWatchedOffline ?? this.autoDeleteWatchedOffline,
      textScalePercent: textScalePercent ?? this.textScalePercent,
      progressUpdates: progressUpdates ?? this.progressUpdates,
    );
  }

  @override
  List<Object?> get props => [
    autoPlayNextLesson,
    downloadOverWifiOnly,
    emailNotifications,
    courseReminders,
    productUpdates,
    courseRecommendations,
    dailyGoalMinutes,
    autoDeleteWatchedOffline,
    textScalePercent,
    progressUpdates,
  ];
}
