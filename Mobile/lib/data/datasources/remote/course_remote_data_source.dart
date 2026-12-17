import '../../../domain/entities/course.dart';
import '../../../domain/entities/lesson.dart';
import '../../models/category_model.dart';
import '../../models/course_model.dart';
import '../../models/lesson_model.dart';
import 'api_client.dart';

class CourseRemoteDataSource {
  CourseRemoteDataSource(this._client);

  final ApiClient _client;

  Future<List<CategoryModel>> getCategories() async {
    final response = await _client.get('/courses/categories');
    List rawList = [];
    if (response is List) {
      rawList = response;
    } else if (response is Map<String, dynamic>) {
      if (response['data'] is List) {
        rawList = response['data'];
      } else if (response['items'] is List) {
        rawList = response['items'];
      } else if (response['categories'] is List) {
        rawList = response['categories'];
      }
    }

    if (rawList.isNotEmpty) {
      final list = <CategoryModel>[];
      var order = 0;
      for (final item in rawList) {
        if (item is Map<String, dynamic>) {
          list.add(
            CategoryModel(
              id: item['slug'] ?? item['id'] ?? 'cat_$order',
              name: item['name'] ?? '',
              description: item['description'] ?? '',
              iconKey: item['icon'] ?? 'code',
              colorValue: _categoryColor(item['slug'] ?? ''),
              order: order++,
            ),
          );
        }
      }
      return list;
    }
    return [];
  }

  static const _pageSize = 100;

  Future<({List<CourseModel> courses, List<LessonModel> lessons})> getCourses() async {
    final coursesList = <CourseModel>[];
    final lessonsList = <LessonModel>[];

    final items = <dynamic>[];
    for (var page = 1; ; page++) {
      // without include=curriculum the list only counts the modules, and every course has no lessons
      final response = await _client.get(
        '/courses',
        queryParams: {'include': 'curriculum', 'limit': '$_pageSize', 'page': '$page'},
      );
      List batch = [];
      if (response is List) {
        batch = response;
      } else if (response is Map<String, dynamic>) {
        if (response['data'] is List) {
          batch = response['data'];
        } else if (response['courses'] is List) {
          batch = response['courses'];
        } else if (response['items'] is List) {
          batch = response['items'];
        }
      }
      items.addAll(batch);
      if (batch.length < _pageSize) break;
    }

    for (final raw in items) {
      if (raw is! Map<String, dynamic>) continue;

      final courseId = raw['slug'] ?? raw['id'] ?? '';
      final category = raw['category'];
      final categoryId = category is Map ? (category['slug'] ?? category['id'] ?? 'tech') : 'tech';
      final instructor = raw['instructor'];
      final instructorName = instructor is Map ? (instructor['fullName'] ?? 'Ahmad Rahman') : 'Ahmad Rahman';

      final modules = raw['modules'] as List? ?? [];
      final lessonIds = <String>[];
      var order = 0;

      for (final m in modules) {
        if (m is! Map<String, dynamic>) continue;
        final sectionTitle = m['title'] ?? 'Module ${m['moduleNumber'] ?? 1}';
        final lessons = m['lessons'] as List? ?? [];

        for (final l in lessons) {
          if (l is! Map<String, dynamic>) continue;
          order++;
          final lId = l['id'] ?? '${courseId}_l$order';
          lessonIds.add(lId);

          final kindStr = (l['kind'] ?? 'VIDEO').toString().toUpperCase();
          // no quiz questions come with the list, so a quiz lesson is one to read, not an empty quiz
          final type = kindStr == 'VIDEO' || kindStr == 'AUDIO'
              ? LessonType.video
              : LessonType.reading;

          lessonsList.add(
            LessonModel(
              id: lId,
              courseId: courseId,
              section: sectionTitle,
              order: order,
              title: l['title'] ?? 'Lesson $order',
              description: l['subtitle'] ?? l['about'] ?? '',
              content: l['about'] ?? 'Course lecture material covering core architectural principles and implementations.',
              type: type,
              durationSeconds: ((l['durationMinutes'] ?? 15) as num).toInt() * 60,
              keyPoints: [
                'Production-grade implementation standards',
                'Scalable design and error resilience',
                'Enterprise compliance and best practices',
              ],
            ),
          );
        }
      }

      final levelStr = (raw['level'] ?? 'BEGINNER').toString().toUpperCase();
      final difficulty = levelStr.contains('ADV')
          ? Difficulty.advanced
          : levelStr.contains('INTER')
              ? Difficulty.intermediate
              : Difficulty.beginner;

      coursesList.add(
        CourseModel(
          id: courseId,
          title: raw['title'] ?? '',
          subtitle: raw['subtitle'] ?? '',
          description: raw['about'] ?? raw['summary'] ?? '',
          instructor: instructorName,
          instructorTitle: 'Senior Enterprise Lead Instructor',
          categoryId: categoryId,
          image: _coverToAsset(raw['coverArt'] ?? raw['slug'] ?? ''),
          durationMinutes: (((raw['hours'] ?? 6) as num) * 60).round(),
          difficulty: difficulty,
          rating: ((raw['rating'] ?? 4.8) as num).toDouble(),
          ratingCount: ((raw['reviewsCount'] ?? 40) as num).toInt(),
          learnersCount: ((raw['enrolledLearners'] ?? 100) as num).toInt(),
          lessonIds: lessonIds,
          learningOutcomes: (raw['learnObjectives'] as List?)?.map((e) => e.toString()).toList() ?? [
            'Master end-to-end industry workflows',
            'Develop secure, production-ready systems',
          ],
          targetAudience: [
            'Enterprise software engineers',
            'Corporate professionals & technical leads',
          ],
          createdAt: DateTime.now().subtract(const Duration(days: 30)),
          tags: [categoryId, 'enterprise', 'certification'],
          isFeatured: true,
          isPopular: true,
          hasCertificate: true,
        ),
      );
    }

    return (courses: coursesList, lessons: lessonsList);
  }

  static int _categoryColor(String slug) {
    if (slug.contains('web')) return 0xFF0EA5E9;
    if (slug.contains('program') || slug.contains('python')) return 0xFF16A34A;
    if (slug.contains('ai') || slug.contains('data')) return 0xFF7C3AED;
    if (slug.contains('cloud') || slug.contains('devops')) return 0xFF0891B2;
    if (slug.contains('ui') || slug.contains('design')) return 0xFFEC4899;
    if (slug.contains('cyber') || slug.contains('security')) return 0xFFE5484D;
    if (slug.contains('leadership') || slug.contains('agile')) return 0xFFF59E0B;
    if (slug.contains('mobile') || slug.contains('flutter')) return 0xFF2563EB;
    return 0xFF2563EB;
  }

  static String _coverToAsset(String art) {
    if (art.contains('python')) return 'assets/images/courses/python.png';
    if (art.contains('web')) return 'assets/images/courses/web_dev.png';
    if (art.contains('ai')) return 'assets/images/courses/ai_ml.png';
    if (art.contains('cloud') || art.contains('devops')) return 'assets/images/courses/cloud.png';
    if (art.contains('ui') || art.contains('design')) return 'assets/images/courses/uiux.png';
    if (art.contains('sec') || art.contains('cyber')) return 'assets/images/courses/security.png';
    if (art.contains('lead') || art.contains('agile') || art.contains('project')) return 'assets/images/courses/leadership.png';
    return 'assets/images/courses/flutter.png';
  }
}
