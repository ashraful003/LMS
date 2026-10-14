import '../../core/errors/error_handler.dart';
import '../../domain/entities/discussion_post.dart';
import '../../domain/repositories/community_repository.dart';
import '../datasources/local/community_local_data_source.dart';
import '../models/discussion_post_model.dart';

class CommunityRepositoryImpl implements CommunityRepository {
  CommunityRepositoryImpl(this._local);

  final CommunityLocalDataSource _local;

  @override
  Future<List<DiscussionPost>> getPosts() =>
      guardStorage(() async => _local.getAll());

  @override
  Future<DiscussionPost?> getPost(String id) =>
      guardStorage(() async => _local.get(id));

  @override
  Future<void> savePost(DiscussionPost post) =>
      guardStorage(() => _local.save(DiscussionPostModel.fromEntity(post)));
}
