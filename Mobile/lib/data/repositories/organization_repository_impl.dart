import '../../core/errors/error_handler.dart';
import '../../domain/entities/organization.dart';
import '../../domain/repositories/organization_repository.dart';
import '../datasources/local/organization_local_data_source.dart';
import '../datasources/remote/api_client.dart';
import '../models/organization_model.dart';

class OrganizationRepositoryImpl implements OrganizationRepository {
  OrganizationRepositoryImpl(this._local, [this._remote]);

  final OrganizationLocalDataSource _local;
  final ApiClient? _remote;

  @override
  Future<List<Organization>> getOrganizations() => guardStorage(() async {
        final remote = _remote;
        if (remote != null) {
          try {
            final response = await remote.get('/organizations/directory');
            List items = [];
            if (response is List) {
              items = response;
            } else if (response is Map<String, dynamic>) {
              if (response['items'] is List) {
                items = response['items'];
              } else if (response['data'] is List) {
                items = response['data'];
              }
            }

            if (items.isNotEmpty) {
              final list = <OrganizationModel>[];
              var order = 0;
              for (final raw in items) {
                if (raw is! Map<String, dynamic>) continue;
                final slug = raw['slug']?.toString() ?? '';
                final code = slug.length >= 2 ? slug.substring(0, 2).toUpperCase() : 'OR';
                list.add(
                  OrganizationModel(
                    id: raw['id']?.toString() ?? 'org_$order',
                    name: raw['name']?.toString() ?? '',
                    tagline: raw['address']?.toString() ??
                        raw['contactEmail']?.toString() ??
                        'Enterprise Learning Tenant',
                    code: code,
                    iconKey: 'business',
                    colorValue: 0xFF1D4ED8,
                    order: order++,
                  ),
                );
              }
              if (list.isNotEmpty) {
                await _local.putAll(list);
                return list;
              }
            }
          } catch (_) {}
        }
        return _local.getAll();
      });

  @override
  Future<Organization?> getOrganizationById(String id) =>
      guardStorage(() async {
        final list = await getOrganizations();
        return list.where((o) => o.id == id).firstOrNull ?? _local.get(id);
      });

  @override
  Future<Organization?> findByCode(String code) =>
      guardStorage(() async {
        final list = await getOrganizations();
        final c = code.trim().toUpperCase();
        return list.where((o) => o.code.toUpperCase() == c).firstOrNull ?? _local.findByCode(code);
      });
}
