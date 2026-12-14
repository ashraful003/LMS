/// Runs the app's own client and reporting logic against a running server. Skipped unless
/// --dart-define supplies LIVE_WEB_URL, a learner's LIVE_EMAIL and LIVE_PASSWORD, and two
/// courses that learner is enrolled in (LIVE_VIDEO_COURSE: one 12 s segment,
/// LIVE_SLIDE_COURSE: one narrated-pages segment).
library;

import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:proshikhon/data/datasources/remote/training_api.dart';
import 'package:proshikhon/data/datasources/remote/training_models.dart';
import 'package:proshikhon/presentation/services/playback_reporter.dart';

import 'training_player_test.dart' show MemoryBeats, MemorySession;

const url = String.fromEnvironment('LIVE_WEB_URL');
const email = String.fromEnvironment('LIVE_EMAIL');
const password = String.fromEnvironment('LIVE_PASSWORD');
const videoCourse = String.fromEnvironment('LIVE_VIDEO_COURSE');
const slideCourse = String.fromEnvironment('LIVE_SLIDE_COURSE');

/// Moves a playhead from [from] to [to] in real time, the way the player does.
Future<void> play(PlaybackReporter reporter, double from, double to) async {
  var ticks = 0;
  for (var t = from; t < to; t += 0.25) {
    reporter.track(t);
    await Future<void>.delayed(const Duration(milliseconds: 250));
    if (++ticks % 8 == 0) reporter.flush();
  }
  reporter.track(to);
  reporter.flush();
  await reporter.pump();
}

void main() {
  test(
    'a learner watches a video and narrated pages on the phone client',
    () async {
      final session = MemorySession();
      final api = TrainingApi(store: session, baseUrl: url);
      await api.signIn(email, password);

      final dashboard = await api.dashboard();
      final mine = [
        ...dashboard.assigned,
        ...dashboard.electives,
      ].map((c) => c.courseId);
      expect(mine, containsAll([videoCourse, slideCourse]));

      final beats = MemoryBeats();
      var elsewhere = false;
      PlayAnswer? last;
      PlaybackReporter reporter(PlaySession s) => PlaybackReporter(
        segmentId: s.segmentId,
        playSessionId: s.playSessionId,
        send: api.heartbeat,
        store: beats,
        onAnswer: (a) => last = a,
        onElsewhere: () => elsewhere = true,
      );

      // video
      final segment = (await api.course(videoCourse))
          .modules
          .first
          .segments
          .first;
      expect(segment.locked, isFalse);
      final video = await api.openSession(segment.id);
      expect((await http.get(api.mediaUri(video.hlsUrl))).statusCode, 200);
      final r = reporter(video);
      r.track(0);
      r.track(1.4);
      for (var t = 2.8; t <= 12; t += 1.4) {
        r.track(t); // claiming the whole video at once
      }
      r.flush();
      await r.pump();
      expect(last!.notCounted, isTrue);
      await play(r, last!.maxWatchedSec, video.durationSec);
      expect(last!.status, 'completed');

      // another player takes over: this one is told
      await api.openSession(segment.id);
      r.restart(0);
      r.track(1);
      r.flush();
      await r.pump();
      expect(elsewhere, isTrue);
      r.close();

      // narrated pages
      final pages = (await api.course(slideCourse))
          .modules
          .first
          .segments
          .first;
      final slides = await api.openSession(pages.id);
      expect(slides.isVideo, isFalse);
      final s = reporter(slides);
      for (final slide in slides.slides) {
        expect((await http.get(api.mediaUri(slide.audioUrl))).statusCode, 200);
        s
          ..restart(slide.offsetSec)
          ..setPage(slide.page, scrolledToEnd: true);
        await play(s, slide.offsetSec, slide.offsetSec + slide.spanSec);
        expect(last!.completePages, contains(slide.page));
      }
      expect(last!.status, 'completed');
      s.close();

      await api.signOut();
      expect(await api.isSignedIn, isFalse);
      await expectLater(
        api.dashboard(),
        throwsA(
          isA<TrainingException>().having((e) => e.status, 'status', 401),
        ),
      );
    },
    skip: url.isEmpty ? 'set LIVE_WEB_URL to run against a server' : false,
    timeout: const Timeout(Duration(minutes: 4)),
  );
}
