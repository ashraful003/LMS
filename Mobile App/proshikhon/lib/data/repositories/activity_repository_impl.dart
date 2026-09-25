import '../../core/errors/error_handler.dart';
import '../../domain/entities/learning_activity.dart';
import '../../domain/repositories/activity_repository.dart';
import '../datasources/local/activity_local_data_source.dart';

class ActivityRepositoryImpl implements ActivityRepository {
  ActivityRepositoryImpl(this._local);

  final ActivityLocalDataSource _local;

  @override
  Future<LearningActivity> getActivity(String userId) =>
      guardStorage(() async => LearningActivity(_local.forUser(userId)));

  @override
  Future<void> addSeconds(String userId, DateTime day, int seconds) =>
      guardStorage(() => _local.add(userId, day, seconds));
}
