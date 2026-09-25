import '../../core/errors/error_handler.dart';
import '../../domain/entities/category.dart';
import '../../domain/entities/course.dart';
import '../../domain/entities/course_query.dart';
import '../../domain/entities/lesson.dart';
import '../../domain/repositories/category_repository.dart';
import '../../domain/repositories/course_repository.dart';
import '../../domain/usecases/course_usecases.dart';
import '../datasources/local/course_local_data_source.dart';
import '../models/course_model.dart';

class CourseRepositoryImpl implements CourseRepository {
  CourseRepositoryImpl(this._local);

  final CourseLocalDataSource _local;

  @override
  Future<List<Course>> getCourses() =>
      guardStorage(() async => _local.getCourses());

  @override
  Future<Course?> getCourseById(String id) =>
      guardStorage(() async => _local.getCourse(id));

  @override
  Future<List<Course>> getCoursesByCategory(String categoryId) =>
      guardStorage(() async => _local.getCoursesByCategory(categoryId));

  @override
  Future<List<Course>> searchCourses(String query) => guardStorage(
    () async =>
        SearchCourses.apply(_local.getCourses(), CourseQuery(search: query)),
  );

  @override
  Future<void> saveCourse(Course course) =>
      guardStorage(() => _local.saveCourse(CourseModel.fromEntity(course)));

  @override
  Future<void> deleteCourse(String id) =>
      guardStorage(() => _local.deleteCourse(id));

  @override
  Future<List<Lesson>> getLessonsForCourse(String courseId) =>
      guardStorage(() async => _local.getLessons(courseId));

  @override
  Future<Lesson?> getLessonById(String lessonId) =>
      guardStorage(() async => _local.getLesson(lessonId));
}

class CategoryRepositoryImpl implements CategoryRepository {
  CategoryRepositoryImpl(this._local);

  final CourseLocalDataSource _local;

  @override
  Future<List<Category>> getCategories() =>
      guardStorage(() async => _local.getCategories());

  @override
  Future<Category?> getCategoryById(String id) =>
      guardStorage(() async => _local.getCategory(id));
}
