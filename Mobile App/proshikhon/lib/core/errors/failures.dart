import 'package:equatable/equatable.dart';

/// A user-presentable failure returned from the domain layer.
sealed class Failure extends Equatable implements Exception {
  const Failure(this.message);

  final String message;

  @override
  List<Object?> get props => [message];

  @override
  String toString() => message;
}

/// Hive read/write or box-open problems.
class StorageFailure extends Failure {
  const StorageFailure([
    super.message = 'Something went wrong while accessing local storage.',
  ]);
}

/// Requested record does not exist locally.
class NotFoundFailure extends Failure {
  const NotFoundFailure([super.message = 'The requested item was not found.']);
}

/// Bad input (form validation, business rules).
class ValidationFailure extends Failure {
  const ValidationFailure(super.message);
}

/// Wrong credentials, missing session, etc.
class AuthFailure extends Failure {
  const AuthFailure(super.message);
}

/// Database is empty (e.g. seed failed).
class EmptyDataFailure extends Failure {
  const EmptyDataFailure([super.message = 'No data is available yet.']);
}

class UnexpectedFailure extends Failure {
  const UnexpectedFailure([
    super.message = 'An unexpected error occurred. Please try again.',
  ]);
}
