import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'core/constants/app_constants.dart';
import 'core/routes/app_router.dart';
import 'core/theme/app_theme.dart';
import 'presentation/controllers/settings_controller.dart';

class ProshikhonApp extends ConsumerWidget {
  const ProshikhonApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final router = ref.watch(routerProvider);
    final themeMode = ref.watch(themeModeProvider);
    final textScale = ref.watch(
      settingsControllerProvider.select(
        (s) => s.learningPreferences.textScalePercent / 100,
      ),
    );

    return MaterialApp.router(
      title: AppConstants.appName,
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light,
      darkTheme: AppTheme.dark,
      themeMode: themeMode,
      routerConfig: router,
      builder: (context, child) {
        // The phone's text size times Settings → Accessibility, capped so
        // layouts stay intact.
        final media = MediaQuery.of(context);
        final system = media.textScaler.scale(1);
        return MediaQuery(
          data: media.copyWith(
            textScaler: TextScaler.linear((system * textScale).clamp(0.0, 1.3)),
          ),
          child: child!,
        );
      },
    );
  }
}
