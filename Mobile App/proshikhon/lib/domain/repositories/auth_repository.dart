import '../entities/user.dart';

/// Local (demo) authentication. All methods throw a `Failure` on error.
abstract class AuthRepository {
  /// Returns the logged-in user restored from the saved session, if any.
  Future<AppUser?> getCurrentUser();

  /// Called on app start: restores the session only when the user chose
  /// "Remember me", otherwise clears it.
  Future<AppUser?> restoreSession();

  Future<AppUser> login({
    required String identifier,
    required String password,
    required bool rememberMe,
  });

  /// Creates the account only; it does not sign the user in.
  Future<AppUser> register({
    required String fullName,
    required String email,
    required String phone,
    required String password,
  });

  Future<AppUser> loginWithSocial({
    required String email,
    required String fullName,
    required String provider,
    String? phone,
  });

  Future<void> logout();

  Future<AppUser> updateProfile(AppUser user);

  Future<void> changePassword({
    required String userId,
    required String currentPassword,
    required String newPassword,
  });

  /// Demo "forgot password": verifies the account exists locally and
  /// returns a one-time code that would normally be emailed.
  Future<String> requestPasswordReset(String email);

  Future<void> resetPassword({
    required String email,
    required String code,
    required String newPassword,
  });

  Future<String?> lastLoginIdentifier();
}
