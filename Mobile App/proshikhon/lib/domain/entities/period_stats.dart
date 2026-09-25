import 'package:equatable/equatable.dart';

import 'certificate.dart';
import 'learning_activity.dart';
import 'learning_summary.dart';

/// Reporting window for the Progress screen.
enum StatsPeriod { week, month, all }

extension StatsPeriodX on StatsPeriod {
  String get label => switch (this) {
    StatsPeriod.week => 'This Week',
    StatsPeriod.month => 'This Month',
    StatsPeriod.all => 'All Time',
  };

  /// First moment of the period, or null for all time.
  DateTime? startFrom(DateTime now) => switch (this) {
    StatsPeriod.week => LearningActivity.weekStart(now),
    StatsPeriod.month => DateTime(now.year, now.month),
    StatsPeriod.all => null,
  };
}

/// Overall progress figures for one [StatsPeriod].
class PeriodStats extends Equatable {
  const PeriodStats({
    required this.fraction,
    required this.completedCourses,
    required this.inProgressCourses,
    required this.certificates,
    required this.learningSeconds,
  });

  /// Lesson-weighted progress of the courses studied in the period.
  final double fraction;
  final int completedCourses;
  final int inProgressCourses;
  final int certificates;
  final int learningSeconds;

  double get hours => learningSeconds / 3600;

  /// Business rules:
  /// * a course counts as completed in the period it was finished (its
  ///   completion date, or its last activity if that date is missing);
  /// * an unfinished course counts as in progress when it was opened or
  ///   enrolled in during the period;
  /// * the ring covers the courses studied in the period (all of them for
  ///   All Time);
  /// * learning time comes from the daily activity log; All Time also
  ///   includes time recorded on courses before the log existed.
  static PeriodStats compute({
    required StatsPeriod period,
    required LearningSummary summary,
    required List<Certificate> certificates,
    required LearningActivity activity,
    required DateTime now,
  }) {
    final from = period.startFrom(now);
    bool inPeriod(DateTime t) => from == null || !t.isBefore(from);

    final completed = summary.enrolled.where(
      (e) =>
          e.progress.isCompleted &&
          inPeriod(e.progress.completedAt ?? e.progress.lastAccessedAt),
    );
    final inProgress = summary.enrolled.where(
      (e) =>
          !e.progress.isCompleted &&
          (inPeriod(e.progress.lastAccessedAt) ||
              inPeriod(e.progress.enrolledAt)),
    );
    final studied = [...completed, ...inProgress];
    final total = studied.fold(0, (sum, e) => sum + e.progress.totalLessons);
    final done = studied.fold(0, (sum, e) => sum + e.progress.completedCount);

    var seconds = activity.secondsSince(from);
    if (from == null) {
      final courseSeconds = summary.enrolled.fold(
        0,
        (sum, e) => sum + e.progress.learningSeconds,
      );
      if (courseSeconds > seconds) seconds = courseSeconds;
    }

    return PeriodStats(
      fraction: total == 0 ? 0 : (done / total).clamp(0, 1).toDouble(),
      completedCourses: completed.length,
      inProgressCourses: inProgress.length,
      certificates: certificates.where((c) => inPeriod(c.issuedAt)).length,
      learningSeconds: seconds,
    );
  }

  @override
  List<Object?> get props => [
    fraction,
    completedCourses,
    inProgressCourses,
    certificates,
    learningSeconds,
  ];
}
