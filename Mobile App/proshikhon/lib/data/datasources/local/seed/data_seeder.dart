import 'package:flutter/foundation.dart';

import '../../../../core/constants/app_constants.dart';
import '../../../../core/utils/id_generator.dart';
import '../../../../core/utils/password_hasher.dart';
import '../../../../domain/entities/user.dart';
import '../../../../domain/usecases/progress_usecases.dart';
import '../../../models/certificate_model.dart';
import '../../../models/course_progress_model.dart';
import '../../../models/offline_download_model.dart';
import '../../../models/user_model.dart';
import '../community_local_data_source.dart';
import '../activity_local_data_source.dart';
import '../auth_local_data_source.dart';
import '../course_local_data_source.dart';
import '../hive_database.dart';
import '../learning_local_data_source.dart';
import '../notification_local_data_source.dart';
import '../offline_local_data_source.dart';
import '../organization_local_data_source.dart';
import 'community_seed.dart';
import 'dummy_data.dart';
import 'organization_seed.dart';

/// Loads the dummy catalogue and demo account into Hive on first launch.
///
/// A catalogue version stored in the meta box prevents duplicate inserts on
/// later launches; bump [catalogVersion] to refresh seeded content.
class DataSeeder {
  DataSeeder({
    required this._db,
    required this._courses,
    required this._auth,
    required this._progress,
    required this._bookmarks,
    required this._certificates,
    required this._notifications,
    required this._organizations,
    required this._community,
    required this._offline,
    required this._activity,
  });

  static const int catalogVersion = 2;
  static const String _versionKey = 'catalog_version';
  static const String demoUserId = 'user_demo';

  final HiveDatabase _db;
  final CourseLocalDataSource _courses;
  final AuthLocalDataSource _auth;
  final ProgressLocalDataSource _progress;
  final BookmarkLocalDataSource _bookmarks;
  final CertificateLocalDataSource _certificates;
  final NotificationLocalDataSource _notifications;
  final OrganizationLocalDataSource _organizations;
  final CommunityLocalDataSource _community;
  final OfflineLocalDataSource _offline;
  final ActivityLocalDataSource _activity;

  Future<void> seedIfNeeded() async {
    // Organizations are seeded independently of the catalogue version so
    // existing installs receive them too.
    if (_organizations.isEmpty) {
      await _organizations.putAll(OrganizationSeed.all);
    }
    if (_community.isEmpty) {
      await _community.putAll(CommunitySeed.posts());
    }
    await _ensureDemoOrganization();
    await _seedDemoDownloads();
    await _seedDemoActivity();

    final version = _db.meta.get(_versionKey) as int?;
    if (version == catalogVersion && !_courses.isEmpty) return;

    debugPrint('Seeding local catalogue v$catalogVersion…');
    final catalog = DummyData.catalog();
    await _courses.putAll(
      categories: DummyData.categories,
      courses: catalog.courses,
      lessons: catalog.lessons,
    );
    await _seedDemoAccount();
    await _db.meta.put(_versionKey, catalogVersion);
  }

  /// The demo account skips first-time setup: give it an organization if an
  /// older install created it without one.
  static const String _activitySeededKey = 'activity_seeded';

  /// The demo learner studied every day this past week (a 7-day streak),
  /// with minutes varying by weekday. Added once.
  Future<void> _seedDemoActivity() async {
    if (_db.meta.get(_activitySeededKey) == true) return;
    const minutesByWeekday = {1: 20, 2: 45, 3: 30, 4: 60, 5: 40, 6: 35, 7: 30};
    final today = DateTime.now();
    final days = <DateTime, int>{
      for (var i = 0; i < 7; i++)
        DateTime(today.year, today.month, today.day - i):
            minutesByWeekday[DateTime(
              today.year,
              today.month,
              today.day - i,
            ).weekday]! *
            60,
    };
    await _activity.putAll(demoUserId, days);
    await _db.meta.put(_activitySeededKey, true);
  }

  static const String _offlineSeededKey = 'offline_seeded';

  /// Sample offline downloads for the demo account, added once (removed
  /// downloads stay removed).
  Future<void> _seedDemoDownloads() async {
    if (_db.meta.get(_offlineSeededKey) == true) return;
    final now = DateTime.now();
    OfflineDownloadModel item(
      String courseId,
      int sizeMb,
      double progress, {
      Duration? openedAgo,
    }) {
      final done = progress >= 1;
      return OfflineDownloadModel(
        id: '${demoUserId}_$courseId',
        userId: demoUserId,
        courseId: courseId,
        sizeMb: sizeMb,
        progress: progress,
        startedAt: now.subtract(Duration(days: done ? 10 : 0, minutes: 5)),
        completedAt: done ? now.subtract(const Duration(days: 9)) : null,
        lastOpenedAt: openedAgo == null ? null : now.subtract(openedAgo),
      );
    }

    await _offline.putAll([
      item('fire-safety-training', 450, 1, openedAgo: const Duration(days: 2)),
      item(
        'cyber-security-awareness',
        520,
        1,
        openedAgo: const Duration(days: 5),
      ),
      item('it-support-networking', 310, 1, openedAgo: const Duration(days: 7)),
      item('workplace-communication', 320, 0.72),
      item('uiux-figma', 280, 0.38),
    ]);
    await _db.meta.put(_offlineSeededKey, true);
  }

  Future<void> _ensureDemoOrganization() async {
    final demo = _auth.getUserById(demoUserId);
    if (demo == null || demo.hasOrganization) return;
    await _auth.saveUser(
      UserModel.fromEntity(
        demo.copyWith(organizationId: OrganizationSeed.demoOrganizationId),
      ),
    );
  }

  Future<void> _seedDemoAccount() async {
    if (_auth.getUserById(demoUserId) != null) return;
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
      bio: 'Lifelong learner building apps for Bangladesh.',
      avatarColorIndex: 0,
      organizationId: OrganizationSeed.demoOrganizationId,
    );
    await _auth.saveUser(user);

    Future<void> progress(
      String courseId,
      int completed, {
      required Duration ago,
      bool finished = false,
      int? quizScore,
    }) async {
      final course = _courses.getCourse(courseId);
      if (course == null) return;
      final ids = finished
          ? course.lessonIds
          : course.lessonIds.take(completed).toList();
      final lessons = _courses.getLessons(courseId);
      final seconds = lessons
          .where((l) => ids.contains(l.id))
          .fold<int>(0, (s, l) => s + l.durationSeconds);
      final quizId = '${courseId}_quiz';
      final model = CourseProgressModel(
        id: IdGenerator.composite(demoUserId, courseId),
        userId: demoUserId,
        courseId: courseId,
        totalLessons: course.lessonCount,
        completedLessonIds: ids,
        lastLessonId: ids.isEmpty ? null : ids.last,
        enrolledAt: now.subtract(ago + const Duration(days: 7)),
        lastAccessedAt: now.subtract(ago),
        completedAt: finished ? now.subtract(ago) : null,
        quizScores: quizScore == null ? const {} : {quizId: quizScore},
        learningSeconds: seconds,
      );
      await _progress.save(model);

      if (finished) {
        final issued = now.subtract(ago);
        await _certificates.save(
          CertificateModel(
            id: 'cert_demo_$courseId',
            userId: demoUserId,
            courseId: courseId,
            courseTitle: course.title,
            courseSubtitle: course.subtitle,
            recipientName: user.fullName,
            instructor: course.instructor,
            credentialId: CompleteLesson.credentialIdFor(course.title, issued),
            issuedAt: issued,
            durationMinutes: course.durationMinutes,
            score: quizScore,
          ),
        );
      }
    }

    await progress('flutter-masterclass', 4, ago: const Duration(hours: 1));
    await progress('fire-safety-training', 2, ago: const Duration(days: 1));
    await progress('uiux-figma', 0, ago: const Duration(days: 2));
    await progress(
      'workplace-communication',
      0,
      ago: const Duration(days: 6),
      finished: true,
      quizScore: 100,
    );
    await progress(
      'cyber-security-awareness',
      0,
      ago: const Duration(days: 12),
      finished: true,
      quizScore: 67,
    );

    for (final id in ['react-web', 'aws-cloud-essentials', 'dsa-java']) {
      await _bookmarks.add(demoUserId, id);
    }
    await _notifications.ensureSeeded(demoUserId);
  }
}
