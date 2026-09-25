import 'package:flutter_test/flutter_test.dart';
import 'package:proshikhon/core/errors/failures.dart';
import 'package:proshikhon/data/datasources/local/seed/organization_seed.dart';
import 'package:proshikhon/domain/entities/organization.dart';
import 'package:proshikhon/domain/entities/user.dart';
import 'package:proshikhon/domain/repositories/auth_repository.dart';
import 'package:proshikhon/domain/repositories/organization_repository.dart';
import 'package:proshikhon/domain/usecases/organization_usecases.dart';

class _Orgs implements OrganizationRepository {
  final List<Organization> all = OrganizationSeed.all;

  @override
  Future<List<Organization>> getOrganizations() async => [...all];
  @override
  Future<Organization?> getOrganizationById(String id) async =>
      all.where((o) => o.id == id).firstOrNull;
  @override
  Future<Organization?> findByCode(String code) async => all
      .where((o) => o.code.toUpperCase() == code.trim().toUpperCase())
      .firstOrNull;
}

/// Only [updateProfile] is exercised by [JoinOrganization].
class _Auth implements AuthRepository {
  AppUser? saved;

  @override
  Future<AppUser> updateProfile(AppUser user) async => saved = user;

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

void main() {
  final newUser = AppUser(
    id: 'u1',
    fullName: 'New Learner',
    email: 'new@example.com',
    phone: '01712345678',
    passwordHash: 'x',
    createdAt: DateTime(2026),
  );

  test('a freshly registered user has not completed setup', () {
    expect(newUser.hasOrganization, isFalse);
    expect(
      newUser.copyWith(organizationId: 'org_brac').hasOrganization,
      isTrue,
    );
  });

  test('search filters by name and tagline', () {
    final all = OrganizationSeed.all;
    expect(GetOrganizations.filter(all, '').length, all.length);
    expect(
      GetOrganizations.filter(all, 'brac').single.name,
      'BRAC Enterprises',
    );
    expect(GetOrganizations.filter(all, 'healthier').single.id, 'org_carewell');
  });

  test(
    'join code is matched case-insensitively and rejects unknown codes',
    () async {
      final find = FindOrganizationByCode(_Orgs());
      expect((await find(' deshit ')).name, 'Desh IT Limited');
      expect(() => find('NOPE'), throwsA(isA<NotFoundFailure>()));
      expect(() => find('  '), throwsA(isA<ValidationFailure>()));
    },
  );

  test('joining an organization completes setup on the user', () async {
    final auth = _Auth();
    final updated = await JoinOrganization(_Orgs(), auth)(
      user: newUser,
      organizationId: 'org_greenfield',
    );
    expect(updated.hasOrganization, isTrue);
    expect(updated.organization, 'GreenField Textiles Ltd.');
    expect(auth.saved?.organizationId, 'org_greenfield');
  });
}
