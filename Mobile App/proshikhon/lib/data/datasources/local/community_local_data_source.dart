import '../../../core/errors/exceptions.dart';
import '../../models/discussion_post_model.dart';
import 'hive_database.dart';

/// Community discussions (`communityBox`).
class CommunityLocalDataSource {
  CommunityLocalDataSource(this._db);

  final HiveDatabase _db;

  List<DiscussionPostModel> getAll() => _db.community.values.toList();

  DiscussionPostModel? get(String id) => _db.community.get(id);

  bool get isEmpty => _db.community.isEmpty;

  Future<void> save(DiscussionPostModel post) async {
    try {
      await _db.community.put(post.id, post);
    } catch (e) {
      throw LocalStorageException('Could not save the post.', e);
    }
  }

  Future<void> putAll(List<DiscussionPostModel> posts) =>
      _db.community.putAll({for (final p in posts) p.id: p});
}
