import 'dart:async';

import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../core/errors/failures.dart';
import '../../domain/entities/course.dart';
import '../../domain/entities/offline_download.dart';
import '../../domain/usecases/offline_usecases.dart';
import '../providers/learning_providers.dart';
import '../providers/usecase_providers.dart';
import 'auth_controller.dart';
import 'settings_controller.dart';

/// The learner's offline downloads. A one-second ticker advances running
/// downloads and saves them, so progress survives restarts. The provider
/// lives app-wide, so downloads keep going while the learner browses.
class OfflineController extends AsyncNotifier<List<OfflineDownload>> {
  Timer? _ticker;

  String get _userId {
    final id = ref.read(currentUserIdProvider);
    if (id == null) throw const AuthFailure('Please sign in again.');
    return id;
  }

  @override
  Future<List<OfflineDownload>> build() async {
    ref.onDispose(() => _ticker?.cancel());
    final userId = ref.watch(currentUserIdProvider);
    if (userId == null) return const [];
    final list = await ref.read(getDownloadsProvider)(userId);
    _syncTicker(list);
    // Auto-delete watched content: re-check whenever a course is completed
    // or the setting is switched on.
    ref.listen(learningSummaryProvider, (_, _) => pruneWatched());
    ref.listen(
      settingsControllerProvider.select(
        (s) => s.learningPreferences.autoDeleteWatchedOffline,
      ),
      (_, on) {
        if (on) pruneWatched();
      },
    );
    Future(pruneWatched); // after this build has set the state
    return list;
  }

  /// Removes finished downloads of completed courses when "Auto-delete
  /// watched offline content" is on.
  Future<void> pruneWatched() async {
    final on = ref
        .read(settingsControllerProvider)
        .learningPreferences
        .autoDeleteWatchedOffline;
    final current = state.value;
    if (!on || current == null || current.isEmpty) return;
    try {
      final summary = await ref.read(learningSummaryProvider.future);
      if (!ref.mounted) return;
      final watched = WatchedDownloads.select(state.value ?? const [], {
        for (final e in summary.completed) e.course.id,
      });
      for (final d in watched) {
        await remove(d.id);
      }
    } catch (_) {
      // Best effort: the downloads stay and are retried next time.
    }
  }

  void _syncTicker(List<OfflineDownload> list) {
    final running = list.any((d) => d.isActive && !d.paused);
    if (running && _ticker == null) {
      _ticker = Timer.periodic(const Duration(seconds: 1), (_) => _tick());
    } else if (!running) {
      _ticker?.cancel();
      _ticker = null;
    }
  }

  Future<void> _tick() async {
    final current = state.value;
    if (current == null) return;
    final next = SaveDownloads.advance(current, const Duration(seconds: 1));
    final changed = [
      for (var i = 0; i < next.length; i++)
        if (next[i] != current[i]) next[i],
    ];
    if (changed.isEmpty) return _syncTicker(current);
    state = AsyncData(next);
    _syncTicker(next);
    try {
      await ref.read(saveDownloadsProvider)(changed);
    } catch (_) {
      // Progress stays in memory; the next tick retries the save.
    }
  }

  /// Starts (or resumes) downloading [course]. Returns the record.
  Future<OfflineDownload> download(Course course) async {
    final current = state.value ?? const <OfflineDownload>[];
    final result = await ref.read(startDownloadProvider)(
      userId: _userId,
      course: course,
      existing: current,
    );
    final list = [
      result,
      for (final d in current)
        if (d.id != result.id) d,
    ];
    state = AsyncData(list);
    _syncTicker(list);
    return result;
  }

  Future<void> setPaused(String id, bool paused) =>
      _update([id], (d) => d.copyWith(paused: paused));

  /// Pauses every running download, or resumes them all if none is running.
  Future<void> toggleAll() {
    final active = (state.value ?? const []).where((d) => d.isActive);
    final anyRunning = active.any((d) => !d.paused);
    return _update([
      for (final d in active) d.id,
    ], (d) => d.copyWith(paused: anyRunning));
  }

  Future<void> markOpened(String id) =>
      _update([id], (d) => d.copyWith(lastOpenedAt: DateTime.now()));

  Future<void> remove(String id) async {
    await ref.read(removeDownloadProvider)(id);
    final list = [
      for (final d in state.value ?? const <OfflineDownload>[])
        if (d.id != id) d,
    ];
    state = AsyncData(list);
    _syncTicker(list);
  }

  Future<void> removeAll() async {
    for (final d in state.value ?? const <OfflineDownload>[]) {
      await ref.read(removeDownloadProvider)(d.id);
    }
    state = const AsyncData([]);
    _syncTicker(const []);
  }

  Future<void> _update(
    List<String> ids,
    OfflineDownload Function(OfflineDownload) change,
  ) async {
    final current = state.value ?? const <OfflineDownload>[];
    final changed = <OfflineDownload>[];
    final list = [
      for (final d in current)
        if (ids.contains(d.id))
          () {
            final u = change(d);
            changed.add(u);
            return u;
          }()
        else
          d,
    ];
    if (changed.isEmpty) return;
    await ref.read(saveDownloadsProvider)(changed);
    state = AsyncData(list);
    _syncTicker(list);
  }
}

final offlineControllerProvider =
    AsyncNotifierProvider<OfflineController, List<OfflineDownload>>(
      OfflineController.new,
    );

/// Total megabytes used by offline content.
final offlineUsedMbProvider = Provider<int>((ref) {
  final list = ref.watch(offlineControllerProvider).value ?? const [];
  return list.fold(0, (sum, d) => sum + d.downloadedMb);
});

/// Quota for the storage card.
const offlineQuotaMb = OfflineLimits.quotaMb;
