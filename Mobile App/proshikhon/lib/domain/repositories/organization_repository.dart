import '../entities/organization.dart';

abstract class OrganizationRepository {
  Future<List<Organization>> getOrganizations();
  Future<Organization?> getOrganizationById(String id);
  Future<Organization?> findByCode(String code);
}
