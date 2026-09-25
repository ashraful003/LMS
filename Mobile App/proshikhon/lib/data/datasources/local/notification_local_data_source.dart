import '../../../core/errors/exceptions.dart';
import '../../models/notification_model.dart';
import 'hive_database.dart';
import 'seed/dummy_data.dart';

/// Notifications (`notificationBox`).
class NotificationLocalDataSource {
  NotificationLocalDataSource(this._db);

  final HiveDatabase _db;

  static String _seededKey(String userId) => 'notifications_seeded_$userId';

  List<NotificationModel> getAll(String userId) =>
      _db.notifications.values.where((n) => n.userId == userId).toList();

  NotificationModel? get(String id) => _db.notifications.get(id);

  Future<void> save(NotificationModel notification) async {
    try {
      await _db.notifications.put(notification.id, notification);
    } catch (e) {
      throw LocalStorageException('Could not save the notification.', e);
    }
  }

  Future<void> saveAll(List<NotificationModel> list) =>
      _db.notifications.putAll({for (final n in list) n.id: n});

  Future<void> delete(String id) => _db.notifications.delete(id);

  /// Inserts the demo notifications once per user.
  Future<void> ensureSeeded(String userId) async {
    if (_db.meta.get(_seededKey(userId)) == true) return;
    await saveAll(DummyData.notificationsFor(userId));
    await _db.meta.put(_seededKey(userId), true);
  }
}
