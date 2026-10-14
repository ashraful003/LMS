import '../entities/discussion_post.dart';

abstract class CommunityRepository {
  Future<List<DiscussionPost>> getPosts();
  Future<DiscussionPost?> getPost(String id);
  Future<void> savePost(DiscussionPost post);
}
