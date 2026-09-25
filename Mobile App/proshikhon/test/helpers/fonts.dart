import 'dart:io';

import 'package:flutter/services.dart';

/// Loads the real Roboto so text widths match an Android phone (the default
/// test font is much wider).
Future<void> loadRoboto() async {
  final dir =
      '${Platform.environment['FLUTTER_ROOT']}/bin/cache/artifacts/'
      'material_fonts';
  final loader = FontLoader('Roboto');
  for (final w in ['regular', 'medium', 'bold']) {
    final file = File('$dir/roboto-$w.ttf');
    if (!file.existsSync()) return;
    loader.addFont(file.readAsBytes().then((b) => ByteData.sublistView(b)));
  }
  await loader.load();
}
