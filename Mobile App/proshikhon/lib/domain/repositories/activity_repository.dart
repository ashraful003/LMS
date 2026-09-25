import '../entities/learning_activity.dart';

abstract class ActivityRepository {
  Future<LearningActivity> getActivity(String userId);

  /// Adds [seconds] to the learner's total for [day].
  Future<void> addSeconds(String userId, DateTime day, int seconds);
}
