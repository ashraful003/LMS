import 'package:flutter/foundation.dart';

import 'exceptions.dart';
import 'failures.dart';

Future<T> guardStorage<T>(Future<T> Function() action) async {
  try {
    return await action();
  } on Failure {
    rethrow;
  } on RecordNotFoundException catch (e) {
    throw NotFoundFailure(e.message);
  } on LocalStorageException catch (e) {
    debugPrint(e.toString());
    throw StorageFailure(e.message);
  } catch (e, st) {
    debugPrint('Unexpected storage error: $e\n$st');
    throw const StorageFailure();
  }
}

String messageFromError(Object error) {
  if (error is Failure) return error.message;
  debugPrint('Unexpected error: $error');
  return const UnexpectedFailure().message;
}
