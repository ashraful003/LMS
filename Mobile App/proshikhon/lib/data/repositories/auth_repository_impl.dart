import 'dart:math';

import '../../core/errors/error_handler.dart';
import '../../core/errors/failures.dart';
import '../../core/utils/id_generator.dart';
import '../../core/utils/password_hasher.dart';
import '../../core/utils/validators.dart';
import '../../domain/entities/user.dart';
import '../../domain/repositories/auth_repository.dart';
import '../datasources/local/auth_local_data_source.dart';
import '../datasources/local/preferences_data_source.dart';
import '../models/user_model.dart';

/// Local authentication: users live in Hive, the session flag and current
/// user id in SharedPreferences.
class AuthRepositoryImpl implements AuthRepository {
  AuthRepositoryImpl(this._local, this._prefs);

  final AuthLocalDataSource _local;
  final PreferencesDataSource _prefs;

  @override
  Future<AppUser?> getCurrentUser() => guardStorage(() async {
    final id = _prefs.currentUserId;
    if (!_prefs.isLoggedIn || id == null) return null;
    final user = _local.getUserById(id);
    if (user == null) await _prefs.clearSession();
    return user;
  });

  @override
  Future<AppUser?> restoreSession() async {
    if (!_prefs.rememberLogin) {
      await guardStorage(() => _prefs.clearSession());
      return null;
    }
    return getCurrentUser();
  }

  @override
  Future<AppUser> login({
    required String identifier,
    required String password,
    required bool rememberMe,
  }) => guardStorage(() async {
    final user = Validators.isEmail(identifier)
        ? _local.findByEmail(identifier)
        : _local.findByPhone(Validators.normalizePhone(identifier));

    if (user == null || !PasswordHasher.verify(password, user.passwordHash)) {
      throw const AuthFailure('Incorrect email/phone or password.');
    }
    await _prefs.saveSession(user.id);
    await _prefs.setRememberLogin(rememberMe);
    await _prefs.setLastLoginIdentifier(rememberMe ? identifier : null);
    return user;
  });

  @override
  Future<AppUser> register({
    required String fullName,
    required String email,
    required String phone,
    required String password,
  }) => guardStorage(() async {
    if (_local.findByEmail(email) != null) {
      throw const ValidationFailure(
        'An account with this email already exists.',
      );
    }
    if (_local.findByPhone(phone) != null) {
      throw const ValidationFailure(
        'An account with this phone number already exists.',
      );
    }
    final user = UserModel(
      id: IdGenerator.generate('user'),
      fullName: fullName,
      email: email,
      phone: phone,
      passwordHash: PasswordHasher.hash(password),
      createdAt: DateTime.now(),
      avatarColorIndex: Random().nextInt(6),
    );
    await _local.saveUser(user);
    // No session here: the user signs in manually after registering. The
    // email is remembered so the login form is pre-filled.
    await _prefs.setLastLoginIdentifier(email);
    return user;
  });

  @override
  Future<AppUser> loginWithSocial({
    required String email,
    required String fullName,
    required String provider,
    String? phone,
  }) => guardStorage(() async {
    final existing = _local.findByEmail(email);
    if (existing != null) {
      await _prefs.saveSession(existing.id);
      await _prefs.setRememberLogin(true);
      await _prefs.setLastLoginIdentifier(email);
      return existing;
    }

    final user = UserModel(
      id: IdGenerator.generate('user'),
      fullName: fullName.trim().isEmpty
          ? email.split('@').first
          : fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone ?? '',
      passwordHash: PasswordHasher.hash(IdGenerator.generate('social')),
      createdAt: DateTime.now(),
      avatarColorIndex: Random().nextInt(6),
      organization: '$provider User',
    );
    await _local.saveUser(user);
    await _prefs.saveSession(user.id);
    await _prefs.setRememberLogin(true);
    await _prefs.setLastLoginIdentifier(email);
    return user;
  });

  @override
  Future<void> logout() => guardStorage(() => _prefs.clearSession());

  @override
  Future<AppUser> updateProfile(AppUser user) => guardStorage(() async {
    final existing = _local.getUserById(user.id);
    if (existing == null) throw const NotFoundFailure('User not found.');

    final emailOwner = _local.findByEmail(user.email);
    if (emailOwner != null && emailOwner.id != user.id) {
      throw const ValidationFailure('This email is used by another account.');
    }
    final phoneOwner = user.phone.isEmpty
        ? null
        : _local.findByPhone(user.phone);
    if (phoneOwner != null && phoneOwner.id != user.id) {
      throw const ValidationFailure(
        'This phone number is used by another account.',
      );
    }
    // Never let a profile edit overwrite the stored password hash.
    final model = UserModel.fromEntity(
      user.copyWith(passwordHash: existing.passwordHash),
    );
    await _local.saveUser(model);
    return model;
  });

  @override
  Future<void> changePassword({
    required String userId,
    required String currentPassword,
    required String newPassword,
  }) => guardStorage(() async {
    final user = _local.getUserById(userId);
    if (user == null) throw const NotFoundFailure('User not found.');
    if (!PasswordHasher.verify(currentPassword, user.passwordHash)) {
      throw const AuthFailure('Your current password is incorrect.');
    }
    await _local.saveUser(
      UserModel.fromEntity(
        user.copyWith(passwordHash: PasswordHasher.hash(newPassword)),
      ),
    );
  });

  @override
  Future<String> requestPasswordReset(String email) => guardStorage(() async {
    if (_local.findByEmail(email) == null) {
      throw const NotFoundFailure('No account is registered with this email.');
    }
    final code = (100000 + Random.secure().nextInt(900000)).toString();
    _local.saveResetCode(email, code);
    return code;
  });

  @override
  Future<void> resetPassword({
    required String email,
    required String code,
    required String newPassword,
  }) => guardStorage(() async {
    final user = _local.findByEmail(email);
    if (user == null) throw const NotFoundFailure('Account not found.');
    if (!_local.consumeResetCode(email, code)) {
      throw const ValidationFailure(
        'The verification code is invalid or has expired.',
      );
    }
    await _local.saveUser(
      UserModel.fromEntity(
        user.copyWith(passwordHash: PasswordHasher.hash(newPassword)),
      ),
    );
  });

  @override
  Future<String?> lastLoginIdentifier() async => _prefs.lastLoginIdentifier;
}
