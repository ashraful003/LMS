import '../../../../domain/entities/discussion_post.dart';
import '../../../models/discussion_post_model.dart';

/// Starter discussions so the Community tab looks alive on first launch.
class CommunitySeed {
  CommunitySeed._();

  static List<DiscussionPostModel> posts() {
    final now = DateTime.now();
    return [
      DiscussionPostModel(
        id: 'post_fire_extinguisher',
        authorId: 'community_rahim',
        authorName: 'Rahim Ahmed',
        avatarColorIndex: 0,
        title: 'How to use a fire extinguisher correctly?',
        body:
            'Can anyone explain the proper steps to use a fire extinguisher? '
            'I want to make sure I’m following the PASS method correctly.',
        createdAt: now.subtract(const Duration(hours: 2)),
        tags: const ['Fire Safety Training', 'Fire Equipment'],
        courseId: 'fire-safety-training',
        isAnswered: true,
        replyCount: 12,
        baseLikes: 28,
      ),
      DiscussionPostModel(
        id: 'post_emergency_steps',
        authorId: 'community_sadia',
        authorName: 'Sadia Khan',
        avatarColorIndex: 4,
        title: 'What are the key steps in an emergency response?',
        body:
            'I’m trying to understand the correct order of actions during a '
            'fire emergency. Any resources or tips would be helpful!',
        createdAt: now.subtract(const Duration(hours: 5)),
        tags: const ['Fire Safety Training', 'Emergency Response'],
        courseId: 'fire-safety-training',
        replyCount: 8,
        baseLikes: 15,
      ),
      DiscussionPostModel(
        id: 'post_new_resources',
        authorId: 'proshikhon_team',
        authorName: 'Proshikhon Team',
        avatarColorIndex: 1,
        type: PostType.announcement,
        title: 'New Learning Resources Available!',
        body:
            'We’ve added new infographics and a quick reference guide for '
            'fire safety procedures. Check them out in your course materials.',
        createdAt: now.subtract(const Duration(days: 1)),
        tags: const ['Fire Safety Training', 'Learning Resources'],
        replyCount: 4,
        baseLikes: 32,
      ),
      DiscussionPostModel(
        id: 'post_fire_drill',
        authorId: 'community_tanvir',
        authorName: 'Tanvir Hasan',
        avatarColorIndex: 2,
        title: 'Fire drill frequency at the workplace?',
        body:
            'How often should fire drills be conducted in a company? Is there '
            'a recommended standard?',
        createdAt: now.subtract(const Duration(days: 2)),
        tags: const ['General Discussion', 'Workplace Safety'],
        replyCount: 20,
        baseLikes: 24,
      ),
      DiscussionPostModel(
        id: 'post_riverpod_vs_bloc',
        authorId: 'community_nusrat',
        authorName: 'Nusrat Jahan',
        avatarColorIndex: 3,
        title: 'Riverpod or Bloc for a first production Flutter app?',
        body:
            'Our team is starting a new Flutter project. Which state '
            'management approach worked best for you and why?',
        createdAt: now.subtract(const Duration(days: 3)),
        tags: const ['Flutter App Development', 'State Management'],
        courseId: 'flutter-masterclass',
        isAnswered: true,
        replyCount: 17,
        baseLikes: 41,
      ),
      DiscussionPostModel(
        id: 'post_live_session',
        authorId: 'proshikhon_team',
        authorName: 'Proshikhon Team',
        avatarColorIndex: 1,
        type: PostType.announcement,
        title: 'Live Q&A: Careers in UI/UX this Friday',
        body:
            'Join Sadia Rahman for a live Q&A on building a UI/UX portfolio '
            'for the Bangladeshi job market.',
        createdAt: now.subtract(const Duration(days: 4)),
        tags: const ['UI/UX Design', 'Events'],
        replyCount: 6,
        baseLikes: 19,
      ),
    ];
  }
}
