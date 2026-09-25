import 'package:equatable/equatable.dart';

/// A course saved (or being saved) for offline learning.
class OfflineDownload extends Equatable {
  const OfflineDownload({
    required this.id,
    required this.userId,
    required this.courseId,
    required this.sizeMb,
    required this.startedAt,
    this.progress = 0,
    this.paused = false,
    this.completedAt,
    this.lastOpenedAt,
  });

  /// `"<userId>_<courseId>"` — one download per course per learner.
  final String id;
  final String userId;
  final String courseId;

  /// Total size of the offline package.
  final int sizeMb;

  /// 0–1.
  final double progress;
  final bool paused;
  final DateTime startedAt;
  final DateTime? completedAt;
  final DateTime? lastOpenedAt;

  static String idFor(String userId, String courseId) => '${userId}_$courseId';

  bool get isComplete => completedAt != null || progress >= 1;
  bool get isActive => !isComplete;
  int get downloadedMb => isComplete ? sizeMb : (sizeMb * progress).round();
  int get percent => (progress.clamp(0, 1) * 100).round();

  OfflineDownload copyWith({
    double? progress,
    bool? paused,
    DateTime? completedAt,
    DateTime? lastOpenedAt,
  }) {
    return OfflineDownload(
      id: id,
      userId: userId,
      courseId: courseId,
      sizeMb: sizeMb,
      startedAt: startedAt,
      progress: progress ?? this.progress,
      paused: paused ?? this.paused,
      completedAt: completedAt ?? this.completedAt,
      lastOpenedAt: lastOpenedAt ?? this.lastOpenedAt,
    );
  }

  @override
  List<Object?> get props => [
    id,
    userId,
    courseId,
    sizeMb,
    progress,
    paused,
    startedAt,
    completedAt,
    lastOpenedAt,
  ];
}
