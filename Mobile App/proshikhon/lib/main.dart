import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'app.dart';
import 'data/datasources/local/hive_database.dart';
import 'presentation/providers/repository_providers.dart';
import 'presentation/providers/usecase_providers.dart';

/// Entry point: open local storage, seed the catalogue on first launch,
/// then start the app. Seeding runs here (not in the splash screen) so it
/// also happens when the app is opened on a deep link.
Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await HiveDatabase.instance.init();
  final prefs = await SharedPreferences.getInstance();

  final container = ProviderContainer(
    // Local-only failures are not transient; don't auto-retry them.
    retry: (_, _) => null,
    overrides: [sharedPreferencesProvider.overrideWithValue(prefs)],
  );
  try {
    await container.read(initializeLocalDataProvider)();
  } catch (e) {
    // Screens show their own error/empty states if the catalogue is missing.
    debugPrint('Failed to initialise local data: $e');
  }

  runApp(
    UncontrolledProviderScope(
      container: container,
      child: const ProshikhonApp(),
    ),
  );
}
