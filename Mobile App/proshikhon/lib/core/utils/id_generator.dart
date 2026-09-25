import 'dart:math';

/// Generates short unique ids for locally created records.
class IdGenerator {
  IdGenerator._();

  static final Random _random = Random();

  static String generate([String prefix = 'id']) {
    final time = DateTime.now().microsecondsSinceEpoch.toRadixString(36);
    // 0x7fffffff (not 1 << 32) so this is also valid on the web, where
    // shifts are 32-bit.
    final rand = _random.nextInt(0x7fffffff).toRadixString(36);
    return '${prefix}_$time$rand';
  }

  /// Composite key used for per-user records, e.g. progress and bookmarks.
  static String composite(String userId, String courseId) =>
      '${userId}__$courseId';
}
