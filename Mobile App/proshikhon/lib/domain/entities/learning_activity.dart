import 'package:equatable/equatable.dart';

/// Seconds learned per calendar day, for the weekly chart and the streak.
class LearningActivity extends Equatable {
  const LearningActivity(this.days);

  const LearningActivity.empty() : days = const {};

  /// Midnight-normalised day → seconds learned that day.
  final Map<DateTime, int> days;

  static DateTime dayOf(DateTime t) => DateTime(t.year, t.month, t.day);

  int secondsOn(DateTime day) => days[dayOf(day)] ?? 0;

  bool activeOn(DateTime day) => secondsOn(day) > 0;

  /// Monday of the week containing [today].
  static DateTime weekStart(DateTime today) {
    final d = dayOf(today);
    return DateTime(d.year, d.month, d.day - (d.weekday - DateTime.monday));
  }

  /// Monday → Sunday of the week containing [today].
  static List<DateTime> weekOf(DateTime today) {
    final start = weekStart(today);
    return [
      for (var i = 0; i < 7; i++)
        DateTime(start.year, start.month, start.day + i),
    ];
  }

  int weekSeconds(DateTime today) =>
      weekOf(today).fold(0, (sum, d) => sum + secondsOn(d));

  /// Seconds learned on or after [from] (all time when null).
  int secondsSince(DateTime? from) {
    final start = from == null ? null : dayOf(from);
    return days.entries
        .where((e) => start == null || !e.key.isBefore(start))
        .fold(0, (sum, e) => sum + e.value);
  }

  /// Consecutive learning days ending today — or yesterday, so a streak
  /// isn't lost before today's lesson.
  int streak(DateTime today) {
    var day = dayOf(today);
    if (!activeOn(day)) day = DateTime(day.year, day.month, day.day - 1);
    var count = 0;
    while (activeOn(day)) {
      count++;
      day = DateTime(day.year, day.month, day.day - 1);
    }
    return count;
  }

  @override
  List<Object?> get props => [days];
}
