import 'package:hive_flutter/hive_flutter.dart';

import '../../../core/constants/app_constants.dart';
import '../../../core/errors/exceptions.dart';
import '../../models/app_settings_model.dart';
import '../../models/bookmark_model.dart';
import '../../models/category_model.dart';
import '../../models/certificate_model.dart';
import '../../models/course_model.dart';
import '../../models/course_progress_model.dart';
import '../../models/discussion_post_model.dart';
import '../../models/lesson_model.dart';
import '../../models/notification_model.dart';
import '../../models/offline_download_model.dart';
import '../../models/organization_model.dart';
import '../../models/user_model.dart';

/// Owns Hive initialisation, adapter registration and every opened box.
///
/// Only data sources talk to this class — never the UI.
class HiveDatabase {
  HiveDatabase._();

  static final HiveDatabase instance = HiveDatabase._();

  bool _initialised = false;

  Future<void> init() async {
    if (_initialised) return;
    try {
      await Hive.initFlutter('proshikhon');
      _registerAdapters();
      await Future.wait([
        Hive.openBox<UserModel>(HiveBoxes.user),
        Hive.openBox<CourseModel>(HiveBoxes.course),
        Hive.openBox<CategoryModel>(HiveBoxes.category),
        Hive.openBox<LessonModel>(HiveBoxes.lesson),
        Hive.openBox<CourseProgressModel>(HiveBoxes.progress),
        Hive.openBox<BookmarkModel>(HiveBoxes.bookmark),
        Hive.openBox<NotificationModel>(HiveBoxes.notification),
        Hive.openBox<CertificateModel>(HiveBoxes.certificate),
        Hive.openBox<AppSettingsModel>(HiveBoxes.settings),
        Hive.openBox<OrganizationModel>(HiveBoxes.organization),
        Hive.openBox<DiscussionPostModel>(HiveBoxes.community),
        Hive.openBox<OfflineDownloadModel>(HiveBoxes.offline),
        Hive.openBox<int>(HiveBoxes.activity),
        Hive.openBox<dynamic>(HiveBoxes.meta),
      ]);
      _initialised = true;
    } catch (e) {
      throw LocalStorageException('Could not open the local database.', e);
    }
  }

  void _registerAdapters() {
    void register<T>(TypeAdapter<T> adapter) {
      if (!Hive.isAdapterRegistered(adapter.typeId)) {
        Hive.registerAdapter<T>(adapter);
      }
    }

    register(UserModelAdapter());
    register(CategoryModelAdapter());
    register(CourseModelAdapter());
    register(QuizQuestionModelAdapter());
    register(LessonModelAdapter());
    register(CourseProgressModelAdapter());
    register(BookmarkModelAdapter());
    register(NotificationModelAdapter());
    register(CertificateModelAdapter());
    register(AppSettingsModelAdapter());
    register(OrganizationModelAdapter());
    register(DiscussionPostModelAdapter());
    register(OfflineDownloadModelAdapter());
  }

  Box<UserModel> get users => Hive.box<UserModel>(HiveBoxes.user);
  Box<CourseModel> get courses => Hive.box<CourseModel>(HiveBoxes.course);
  Box<CategoryModel> get categories =>
      Hive.box<CategoryModel>(HiveBoxes.category);
  Box<LessonModel> get lessons => Hive.box<LessonModel>(HiveBoxes.lesson);
  Box<CourseProgressModel> get progress =>
      Hive.box<CourseProgressModel>(HiveBoxes.progress);
  Box<BookmarkModel> get bookmarks =>
      Hive.box<BookmarkModel>(HiveBoxes.bookmark);
  Box<NotificationModel> get notifications =>
      Hive.box<NotificationModel>(HiveBoxes.notification);
  Box<CertificateModel> get certificates =>
      Hive.box<CertificateModel>(HiveBoxes.certificate);
  Box<AppSettingsModel> get settings =>
      Hive.box<AppSettingsModel>(HiveBoxes.settings);
  Box<OrganizationModel> get organizations =>
      Hive.box<OrganizationModel>(HiveBoxes.organization);
  Box<DiscussionPostModel> get community =>
      Hive.box<DiscussionPostModel>(HiveBoxes.community);
  Box<OfflineDownloadModel> get offline =>
      Hive.box<OfflineDownloadModel>(HiveBoxes.offline);
  Box<int> get activity => Hive.box<int>(HiveBoxes.activity);
  Box<dynamic> get meta => Hive.box<dynamic>(HiveBoxes.meta);

  /// Empties every box (used by "Clear local data").
  Future<void> clearAll() async {
    try {
      await Future.wait([
        users.clear(),
        courses.clear(),
        categories.clear(),
        lessons.clear(),
        progress.clear(),
        bookmarks.clear(),
        notifications.clear(),
        certificates.clear(),
        settings.clear(),
        organizations.clear(),
        community.clear(),
        offline.clear(),
        activity.clear(),
        meta.clear(),
      ]);
    } catch (e) {
      throw LocalStorageException('Could not clear local data.', e);
    }
  }
}
