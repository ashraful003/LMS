class LocalStorageException implements Exception {
  const LocalStorageException(this.message, [this.cause]);

  final String message;
  final Object? cause;

  @override
  String toString() => 'LocalStorageException: $message ($cause)';
}

class RecordNotFoundException implements Exception {
  const RecordNotFoundException(this.message);

  final String message;

  @override
  String toString() => 'RecordNotFoundException: $message';
}
