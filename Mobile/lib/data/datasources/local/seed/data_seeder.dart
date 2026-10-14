import 'package:flutter/foundation.dart';

import '../../../../core/constants/app_constants.dart';
import '../../../../core/utils/password_hasher.dart';
import '../../../../domain/entities/user.dart';
import '../../../models/user_model.dart';
import '../activity_local_data_source.dart';
import '../auth_local_data_source.dart';
import '../community_local_data_source.dart';
import '../course_local_data_source.dart';
import '../hive_database.dart';
import '../learning_local_data_source.dart';
import '../notification_local_data_source.dart';
import '../offline_local_data_source.dart';
import '../organization_local_data_source.dart';
import 'dummy_data.dart';
import 'organization_seed.dart';

class DataSeeder {
  DataSeeder({
    required this.db,
    required this.courses,
    required this.auth,
    ProgressLocalDataSource? progress,
    BookmarkLocalDataSource? bookmarks,
    CertificateLocalDataSource? certificates,
    NotificationLocalDataSource? notifications,
    required this.organizations,
    CommunityLocalDataSource? community,
    OfflineLocalDataSource? offline,
    ActivityLocalDataSource? activity,
  });

  static const int catalogVersion = 4;
  static const String _versionKey = 'catalog_version';
  static const String demoUserId = 'user_demo';

  final HiveDatabase db;
  final CourseLocalDataSource courses;
  final AuthLocalDataSource auth;
  final OrganizationLocalDataSource organizations;

  Future<void> seedIfNeeded() async {
    // 1. Completely purge all dummy/mock data from Hive local storage
    await purgeAllDummyData();

    // 2. Ensure basic organizations
    if (organizations.isEmpty) {
      await organizations.putAll(OrganizationSeed.all);
    }
    await _ensureDemoOrganization();

    // 3. Populate only the 10 real enterprise courses
    final version = db.meta.get(_versionKey) as int?;
    if (version != catalogVersion || courses.isEmpty) {
      debugPrint('Seeding real enterprise catalogue v$catalogVersion…');
      await courses.clear();
      final catalog = DummyData.catalog();
      await courses.putAll(
        categories: DummyData.categories,
        courses: catalog.courses,
        lessons: catalog.lessons,
      );
      await db.meta.put(_versionKey, catalogVersion);
    }

    // 4. Ensure demo user exists with a clean state (0 fake progress, 0 fake downloads)
    await _ensureCleanDemoAccount();
  }

  /// Purges all dummy data from local Hive boxes.
  Future<void> purgeAllDummyData() async {
    try {
      await Future.wait([
        db.offline.clear(),
        db.activity.clear(),
        db.progress.clear(),
        db.certificates.clear(),
        db.bookmarks.clear(),
        db.notifications.clear(),
        db.community.clear(),
      ]);
      await db.meta.delete('activity_seeded');
      await db.meta.delete('offline_seeded');
    } catch (e) {
      debugPrint('Error purging dummy data from Hive: $e');
    }
  }

  Future<void> _ensureDemoOrganization() async {
    final demo = auth.getUserById(demoUserId);
    if (demo == null || demo.hasOrganization) return;
    await auth.saveUser(
      UserModel.fromEntity(
        demo.copyWith(organizationId: OrganizationSeed.demoOrganizationId),
      ),
    );
  }

  Future<void> _ensureCleanDemoAccount() async {
    if (auth.getUserById(demoUserId) != null) return;
    final now = DateTime.now();

    final user = UserModel(
      id: demoUserId,
      fullName: 'Ashraful Islam',
      email: AppConstants.demoEmail,
      phone: '01712345678',
      passwordHash: PasswordHasher.hash(AppConstants.demoPassword),
      createdAt: now.subtract(const Duration(days: 40)),
      role: UserRole.learner,
      organization: 'Desh IT Limited',
      department: 'Mobile Engineering',
      jobTitle: 'Junior Flutter Developer',
      location: 'Dhaka, Bangladesh',
      bio: 'Enterprise learner on Proshikhon LMS.',
      avatarColorIndex: 0,
      organizationId: OrganizationSeed.demoOrganizationId,
    );
    await auth.saveUser(user);
  }
}
