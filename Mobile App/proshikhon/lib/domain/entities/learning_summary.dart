import 'package:equatable/equatable.dart';

import 'category.dart';
import 'course.dart';
import 'course_progress.dart';

/// A course paired with the learner's progress in it.
class EnrolledCourse extends Equatable {
  const EnrolledCourse({required this.course, required this.progress});

  final Course course;
  final CourseProgress progress;

  /// First unfinished lesson in curriculum order (resume point).
  String? get nextLessonId => nextLessonIdFor(course, progress);

  static String? nextLessonIdFor(Course course, CourseProgress? progress) {
    if (course.lessonIds.isEmpty) return null;
    if (progress == null) return course.lessonIds.first;
    return course.lessonIds.firstWhere(
      (id) => !progress.isLessonCompleted(id),
      orElse: () => progress.lastLessonId ?? course.lessonIds.first,
    );
  }

  @override
  List<Object?> get props => [course, progress];
}

/// Aggregated learning statistics for the progress / profile screens.
class LearningSummary extends Equatable {
  const LearningSummary({
    required this.enrolled,
    required this.certificatesCount,
  });

  final List<EnrolledCourse> enrolled;
  final int certificatesCount;

  List<EnrolledCourse> get inProgress => enrolled
      .where((e) => e.progress.status == ProgressStatus.inProgress)
      .toList();

  List<EnrolledCourse> get notStarted => enrolled
      .where((e) => e.progress.status == ProgressStatus.notStarted)
      .toList();

  List<EnrolledCourse> get completed => enrolled
      .where((e) => e.progress.status == ProgressStatus.completed)
      .toList();

  /// Every course ends with a final knowledge check, so each enrolled course
  /// that isn't completed still has an assessment pending.
  int get pendingAssessments =>
      enrolled.where((e) => !e.progress.isCompleted).length;

  int get totalLessonsCompleted =>
      enrolled.fold(0, (sum, e) => sum + e.progress.completedCount);

  int get totalLessons =>
      enrolled.fold(0, (sum, e) => sum + e.progress.totalLessons);

  /// Lesson-weighted progress across all enrolled courses.
  double get overallFraction =>
      totalLessons == 0 ? 0 : totalLessonsCompleted / totalLessons;

  int get learningMinutes =>
      enrolled.fold(0, (sum, e) => sum + e.progress.learningSeconds) ~/ 60;

  double? get averageQuizScore {
    final scores = enrolled
        .expand((e) => e.progress.quizScores.values)
        .toList();
    if (scores.isEmpty) return null;
    return scores.reduce((a, b) => a + b) / scores.length;
  }

  static const empty = LearningSummary(enrolled: [], certificatesCount: 0);

  @override
  List<Object?> get props => [enrolled, certificatesCount];
}

/// Everything the home dashboard needs, assembled by `GetDashboardData`.
class DashboardData extends Equatable {
  const DashboardData({
    required this.featured,
    required this.continueLearning,
    required this.popular,
    required this.recommended,
    required this.categories,
    required this.summary,
    required this.unreadNotifications,
  });

  final List<Course> featured;
  final List<EnrolledCourse> continueLearning;
  final List<Course> popular;
  final List<Course> recommended;
  final List<Category> categories;
  final LearningSummary summary;
  final int unreadNotifications;

  @override
  List<Object?> get props => [
    featured,
    continueLearning,
    popular,
    recommended,
    categories,
    summary,
    unreadNotifications,
  ];
}

/// Outcome of submitting a quiz lesson.
class QuizResult extends Equatable {
  const QuizResult({
    required this.courseId,
    required this.lessonId,
    required this.total,
    required this.correct,
    required this.answers,
    required this.timeTaken,
    required this.passed,
    required this.courseCompleted,
  });

  final String courseId;
  final String lessonId;
  final int total;
  final int correct;

  /// Selected option index per question (-1 = unanswered).
  final List<int> answers;
  final Duration timeTaken;
  final bool passed;
  final bool courseCompleted;

  int get incorrect => total - correct;
  int get percent => total == 0 ? 0 : (correct * 100 / total).round();

  @override
  List<Object?> get props => [
    courseId,
    lessonId,
    total,
    correct,
    answers,
    timeTaken,
    passed,
    courseCompleted,
  ];
}

/// Outcome of completing a lesson.
class LessonCompletion extends Equatable {
  const LessonCompletion({
    required this.progress,
    required this.courseCompleted,
    this.certificateId,
  });

  final CourseProgress progress;
  final bool courseCompleted;
  final String? certificateId;

  @override
  List<Object?> get props => [progress, courseCompleted, certificateId];
}
