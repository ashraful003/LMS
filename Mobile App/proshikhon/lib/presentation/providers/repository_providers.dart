/// Composition root: the only presentation file that knows about the data
/// layer. It wires Hive/SharedPreferences data sources into repository
/// implementations and exposes them typed as *domain* interfaces, so
/// screens and controllers depend only on abstractions.
library;

import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../../data/datasources/local/auth_local_data_source.dart';
import '../../data/datasources/local/community_local_data_source.dart';
import '../../data/datasources/local/activity_local_data_source.dart';
import '../../data/datasources/local/offline_local_data_source.dart';
import '../../data/datasources/local/course_local_data_source.dart';
import '../../data/datasources/local/hive_database.dart';
import '../../data/datasources/local/learning_local_data_source.dart';
import '../../data/datasources/local/notification_local_data_source.dart';
import '../../data/datasources/local/organization_local_data_source.dart';
import '../../data/datasources/local/preferences_data_source.dart';
import '../../data/datasources/local/seed/data_seeder.dart';
import '../../data/datasources/local/settings_local_data_source.dart';
import '../../data/repositories/auth_repository_impl.dart';
import '../../data/repositories/community_repository_impl.dart';
import '../../data/repositories/activity_repository_impl.dart';
import '../../data/repositories/offline_repository_impl.dart';
import '../../data/repositories/course_repository_impl.dart';
import '../../data/repositories/learning_repositories_impl.dart';
import '../../data/repositories/organization_repository_impl.dart';
import '../../data/repositories/settings_repository_impl.dart';
import '../../domain/repositories/auth_repository.dart';
import '../../domain/repositories/bookmark_repository.dart';
import '../../domain/repositories/category_repository.dart';
import '../../domain/repositories/certificate_repository.dart';
import '../../domain/repositories/community_repository.dart';
import '../../domain/repositories/activity_repository.dart';
import '../../domain/repositories/offline_repository.dart';
import '../../domain/repositories/course_repository.dart';
import '../../domain/repositories/notification_repository.dart';
import '../../domain/repositories/organization_repository.dart';
import '../../domain/repositories/progress_repository.dart';
import '../../domain/repositories/settings_repository.dart';

/// Overridden in `main()` with the instance loaded before `runApp`.
final sharedPreferencesProvider = Provider<SharedPreferences>(
  (ref) => throw UnimplementedError('sharedPreferencesProvider not overridden'),
);

// ---------------------------------------------------------------- sources
final _hiveProvider = Provider<HiveDatabase>((ref) => HiveDatabase.instance);

final _prefsSourceProvider = Provider<PreferencesDataSource>(
  (ref) => PreferencesDataSource(ref.watch(sharedPreferencesProvider)),
);

final _authSourceProvider = Provider<AuthLocalDataSource>(
  (ref) => AuthLocalDataSource(ref.watch(_hiveProvider)),
);

final _courseSourceProvider = Provider<CourseLocalDataSource>(
  (ref) => CourseLocalDataSource(ref.watch(_hiveProvider)),
);

final _progressSourceProvider = Provider<ProgressLocalDataSource>(
  (ref) => ProgressLocalDataSource(ref.watch(_hiveProvider)),
);

final _bookmarkSourceProvider = Provider<BookmarkLocalDataSource>(
  (ref) => BookmarkLocalDataSource(ref.watch(_hiveProvider)),
);

final _certificateSourceProvider = Provider<CertificateLocalDataSource>(
  (ref) => CertificateLocalDataSource(ref.watch(_hiveProvider)),
);

final _notificationSourceProvider = Provider<NotificationLocalDataSource>(
  (ref) => NotificationLocalDataSource(ref.watch(_hiveProvider)),
);

final _organizationSourceProvider = Provider<OrganizationLocalDataSource>(
  (ref) => OrganizationLocalDataSource(ref.watch(_hiveProvider)),
);

final _communitySourceProvider = Provider<CommunityLocalDataSource>(
  (ref) => CommunityLocalDataSource(ref.watch(_hiveProvider)),
);

final _offlineSourceProvider = Provider<OfflineLocalDataSource>(
  (ref) => OfflineLocalDataSource(ref.watch(_hiveProvider)),
);

final _activitySourceProvider = Provider<ActivityLocalDataSource>(
  (ref) => ActivityLocalDataSource(ref.watch(_hiveProvider)),
);

final _settingsSourceProvider = Provider<SettingsLocalDataSource>(
  (ref) => SettingsLocalDataSource(ref.watch(_hiveProvider)),
);

final _seederProvider = Provider<DataSeeder>(
  (ref) => DataSeeder(
    db: ref.watch(_hiveProvider),
    courses: ref.watch(_courseSourceProvider),
    auth: ref.watch(_authSourceProvider),
    progress: ref.watch(_progressSourceProvider),
    bookmarks: ref.watch(_bookmarkSourceProvider),
    certificates: ref.watch(_certificateSourceProvider),
    notifications: ref.watch(_notificationSourceProvider),
    organizations: ref.watch(_organizationSourceProvider),
    community: ref.watch(_communitySourceProvider),
    offline: ref.watch(_offlineSourceProvider),
    activity: ref.watch(_activitySourceProvider),
  ),
);

// ----------------------------------------------------------- repositories
final authRepositoryProvider = Provider<AuthRepository>(
  (ref) => AuthRepositoryImpl(
    ref.watch(_authSourceProvider),
    ref.watch(_prefsSourceProvider),
  ),
);

final courseRepositoryProvider = Provider<CourseRepository>(
  (ref) => CourseRepositoryImpl(ref.watch(_courseSourceProvider)),
);

final categoryRepositoryProvider = Provider<CategoryRepository>(
  (ref) => CategoryRepositoryImpl(ref.watch(_courseSourceProvider)),
);

final progressRepositoryProvider = Provider<ProgressRepository>(
  (ref) => ProgressRepositoryImpl(ref.watch(_progressSourceProvider)),
);

final bookmarkRepositoryProvider = Provider<BookmarkRepository>(
  (ref) => BookmarkRepositoryImpl(ref.watch(_bookmarkSourceProvider)),
);

final certificateRepositoryProvider = Provider<CertificateRepository>(
  (ref) => CertificateRepositoryImpl(ref.watch(_certificateSourceProvider)),
);

final notificationRepositoryProvider = Provider<NotificationRepository>(
  (ref) => NotificationRepositoryImpl(ref.watch(_notificationSourceProvider)),
);

final organizationRepositoryProvider = Provider<OrganizationRepository>(
  (ref) => OrganizationRepositoryImpl(ref.watch(_organizationSourceProvider)),
);

final communityRepositoryProvider = Provider<CommunityRepository>(
  (ref) => CommunityRepositoryImpl(ref.watch(_communitySourceProvider)),
);

final offlineRepositoryProvider = Provider<OfflineRepository>(
  (ref) => OfflineRepositoryImpl(ref.watch(_offlineSourceProvider)),
);

final activityRepositoryProvider = Provider<ActivityRepository>(
  (ref) => ActivityRepositoryImpl(ref.watch(_activitySourceProvider)),
);

final settingsRepositoryProvider = Provider<SettingsRepository>(
  (ref) => SettingsRepositoryImpl(
    prefs: ref.watch(_prefsSourceProvider),
    local: ref.watch(_settingsSourceProvider),
    db: ref.watch(_hiveProvider),
    seeder: ref.watch(_seederProvider),
  ),
);
