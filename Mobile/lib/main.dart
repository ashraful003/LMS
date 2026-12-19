import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'app.dart';
import 'data/datasources/local/hive_database.dart';
import 'presentation/providers/repository_providers.dart';
import 'presentation/providers/usecase_providers.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await HiveDatabase.instance.init();
  final prefs = await SharedPreferences.getInstance();

  final container = ProviderContainer(
    retry: (_, _) => null,
    overrides: [sharedPreferencesProvider.overrideWithValue(prefs)],
  );
  try {
    await container.read(initializeLocalDataProvider)();
  } catch (e) {
    debugPrint('Failed to initialise local data: $e');
  }

  // a hosted API on a free plan sleeps when idle: knock now, so it is awake when the person signs in
  unawaited(container.read(apiClientProvider).wakeUp());

  runApp(
    UncontrolledProviderScope(
      container: container,
      child: const ProshikhonApp(),
    ),
  );
}
