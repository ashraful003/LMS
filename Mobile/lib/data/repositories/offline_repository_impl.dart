import '../../core/errors/error_handler.dart';
import '../../domain/entities/offline_download.dart';
import '../../domain/repositories/offline_repository.dart';
import '../datasources/local/offline_local_data_source.dart';
import '../models/offline_download_model.dart';

class OfflineRepositoryImpl implements OfflineRepository {
  OfflineRepositoryImpl(this._local);

  final OfflineLocalDataSource _local;

  @override
  Future<List<OfflineDownload>> getDownloads(String userId) =>
      guardStorage(() async => _local.forUser(userId));

  @override
  Future<void> saveDownload(OfflineDownload download) => guardStorage(
    () => _local.save(OfflineDownloadModel.fromEntity(download)),
  );

  @override
  Future<void> saveDownloads(List<OfflineDownload> downloads) => guardStorage(
    () =>
        _local.putAll(downloads.map(OfflineDownloadModel.fromEntity).toList()),
  );

  @override
  Future<void> deleteDownload(String id) =>
      guardStorage(() => _local.delete(id));
}
