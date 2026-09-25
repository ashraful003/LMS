import 'package:equatable/equatable.dart';

/// Certificate of completion issued locally when a course is finished.
class Certificate extends Equatable {
  const Certificate({
    required this.id,
    required this.userId,
    required this.courseId,
    required this.courseTitle,
    required this.courseSubtitle,
    required this.recipientName,
    required this.instructor,
    required this.credentialId,
    required this.issuedAt,
    required this.durationMinutes,
    this.score,
    this.downloadedAt,
    this.sharedAt,
  });

  final String id;
  final String userId;
  final String courseId;
  final String courseTitle;
  final String courseSubtitle;
  final String recipientName;
  final String instructor;

  /// Human readable id, e.g. PR-FL-2026-0184.
  final String credentialId;
  final DateTime issuedAt;
  final int durationMinutes;

  /// Average quiz score (0-100) at the time of issue, if any.
  final int? score;

  /// Last time the PDF was downloaded / shared (drives the list filters).
  final DateTime? downloadedAt;
  final DateTime? sharedAt;

  bool get isDownloaded => downloadedAt != null;
  bool get isShared => sharedAt != null;

  Certificate copyWith({DateTime? downloadedAt, DateTime? sharedAt}) {
    return Certificate(
      id: id,
      userId: userId,
      courseId: courseId,
      courseTitle: courseTitle,
      courseSubtitle: courseSubtitle,
      recipientName: recipientName,
      instructor: instructor,
      credentialId: credentialId,
      issuedAt: issuedAt,
      durationMinutes: durationMinutes,
      score: score,
      downloadedAt: downloadedAt ?? this.downloadedAt,
      sharedAt: sharedAt ?? this.sharedAt,
    );
  }

  @override
  List<Object?> get props => [
    id,
    userId,
    courseId,
    courseTitle,
    courseSubtitle,
    recipientName,
    instructor,
    credentialId,
    issuedAt,
    durationMinutes,
    score,
    downloadedAt,
    sharedAt,
  ];
}
