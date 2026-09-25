import 'package:flutter/widgets.dart';

import '../theme/app_dimensions.dart';

enum DeviceSize { smallPhone, phone, tablet, largeTablet }

/// Responsive helpers based on the current width.
class Responsive {
  Responsive._(this.width);

  factory Responsive.of(BuildContext context) =>
      Responsive._(MediaQuery.sizeOf(context).width);

  final double width;

  DeviceSize get size {
    if (width < AppBreakpoints.smallPhone) return DeviceSize.smallPhone;
    if (width < AppBreakpoints.tablet) return DeviceSize.phone;
    if (width < AppBreakpoints.largeTablet) return DeviceSize.tablet;
    return DeviceSize.largeTablet;
  }

  bool get isSmallPhone => size == DeviceSize.smallPhone;
  bool get isTablet => width >= AppBreakpoints.tablet;
  bool get isLargeTablet => width >= AppBreakpoints.largeTablet;

  /// Left and right gap of every screen (wider screens centre the content
  /// at [AppSizes.maxContentWidth] instead).
  double get pagePadding => AppSpacing.page;

  /// Column count for course grids.
  int gridColumns({double minTileWidth = 300}) {
    final usable = width.clamp(0, AppSizes.maxContentWidth) - pagePadding * 2;
    return (usable / minTileWidth).floor().clamp(1, 4);
  }

  /// Returns [phone] on phones, [tablet] (or [phone]) on tablets.
  T value<T>({required T phone, T? tablet, T? largeTablet}) {
    if (isLargeTablet) return largeTablet ?? tablet ?? phone;
    if (isTablet) return tablet ?? phone;
    return phone;
  }
}

extension ResponsiveContext on BuildContext {
  Responsive get responsive => Responsive.of(this);
}
