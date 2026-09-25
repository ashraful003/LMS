import '../../core/errors/error_handler.dart';
import '../../domain/entities/organization.dart';
import '../../domain/repositories/organization_repository.dart';
import '../datasources/local/organization_local_data_source.dart';

class OrganizationRepositoryImpl implements OrganizationRepository {
  OrganizationRepositoryImpl(this._local);

  final OrganizationLocalDataSource _local;

  @override
  Future<List<Organization>> getOrganizations() =>
      guardStorage(() async => _local.getAll());

  @override
  Future<Organization?> getOrganizationById(String id) =>
      guardStorage(() async => _local.get(id));

  @override
  Future<Organization?> findByCode(String code) =>
      guardStorage(() async => _local.findByCode(code));
}
