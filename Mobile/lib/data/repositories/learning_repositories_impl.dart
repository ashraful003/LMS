import '../../core/errors/error_handler.dart';
import '../../core/errors/failures.dart';
import '../../domain/entities/app_notification.dart';
import '../../domain/entities/bookmark.dart';
import '../../domain/entities/certificate.dart';
import '../../domain/entities/course_progress.dart';
import '../../domain/repositories/bookmark_repository.dart';
import '../../domain/repositories/certificate_repository.dart';
import '../../domain/repositories/notification_repository.dart';
import '../../domain/repositories/progress_repository.dart';
import '../datasources/local/learning_local_data_source.dart';
import '../datasources/local/notification_local_data_source.dart';
import '../models/certificate_model.dart';
import '../models/course_progress_model.dart';
import '../models/notification_model.dart';

class ProgressRepositoryImpl implements ProgressRepository {
  ProgressRepositoryImpl(this._local);

  final ProgressLocalDataSource _local;

  @override
  Future<List<CourseProgress>> getAllProgress(String userId) =>
      guardStorage(() async => _local.getAll(userId));

  @override
  Future<CourseProgress?> getProgress(String userId, String courseId) =>
      guardStorage(() async => _local.get(userId, courseId));

  @override
  Future<void> saveProgress(CourseProgress progress) =>
      guardStorage(() => _local.save(CourseProgressModel.fromEntity(progress)));

  @override
  Future<void> deleteProgress(String userId, String courseId) =>
      guardStorage(() => _local.delete(userId, courseId));
}

class BookmarkRepositoryImpl implements BookmarkRepository {
  BookmarkRepositoryImpl(this._local);

  final BookmarkLocalDataSource _local;

  @override
  Future<List<Bookmark>> getBookmarks(String userId) =>
      guardStorage(() async => _local.getAll(userId));

  @override
  Future<bool> isBookmarked(String userId, String courseId) =>
      guardStorage(() async => _local.exists(userId, courseId));

  @override
  Future<void> addBookmark(String userId, String courseId) =>
      guardStorage(() => _local.add(userId, courseId));

  @override
  Future<void> removeBookmark(String userId, String courseId) =>
      guardStorage(() => _local.remove(userId, courseId));
}

class CertificateRepositoryImpl implements CertificateRepository {
  CertificateRepositoryImpl(this._local);

  final CertificateLocalDataSource _local;

  @override
  Future<List<Certificate>> getCertificates(String userId) =>
      guardStorage(() async => _local.getAll(userId));

  @override
  Future<Certificate?> getCertificateById(String id) =>
      guardStorage(() async => _local.get(id));

  @override
  Future<Certificate?> getCertificateForCourse(
    String userId,
    String courseId,
  ) => guardStorage(() async => _local.forCourse(userId, courseId));

  @override
  Future<void> saveCertificate(Certificate certificate) =>
      guardStorage(() => _local.save(CertificateModel.fromEntity(certificate)));
}

class NotificationRepositoryImpl implements NotificationRepository {
  NotificationRepositoryImpl(this._local);

  final NotificationLocalDataSource _local;

  @override
  Future<List<AppNotification>> getNotifications(String userId) =>
      guardStorage(() async => _local.getAll(userId));

  @override
  Future<void> addNotification(AppNotification notification) => guardStorage(
    () => _local.save(NotificationModel.fromEntity(notification)),
  );

  @override
  Future<void> markAsRead(String id) => guardStorage(() async {
    final n = _local.get(id);
    if (n == null) throw const NotFoundFailure('Notification not found.');
    await _local.save(NotificationModel.fromEntity(n.copyWith(isRead: true)));
  });

  @override
  Future<void> markAllAsRead(String userId) => guardStorage(() async {
    final unread = _local.getAll(userId).where((n) => !n.isRead);
    await _local.saveAll([
      for (final n in unread)
        NotificationModel.fromEntity(n.copyWith(isRead: true)),
    ]);
  });

  @override
  Future<void> deleteNotification(String id) =>
      guardStorage(() => _local.delete(id));

  @override
  Future<void> ensureSeeded(String userId) =>
      guardStorage(() => _local.ensureSeeded(userId));
}
