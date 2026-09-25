import 'package:flutter/material.dart';

import '../../../../core/constants/app_assets.dart';
import '../../../../core/theme/app_palette.dart';

/// Login header art: the student with a tablet and the "Same Goal,
/// Brighter You!" / "Keep Learning, Keep Growing" notes, from the design.
///
/// The artwork has a near-white background, so its edges are faded out to
/// melt into the page (and rounded in dark mode).
class LoginIllustration extends StatelessWidget {
  const LoginIllustration({super.key, this.size = 170});

  /// Width of the art; height follows the image's aspect ratio.
  final double size;

  static const double _aspect = 171 / 229;

  @override
  Widget build(BuildContext context) {
    final image = Image.asset(
      AppAssets.loginIllustration,
      width: size,
      height: size / _aspect,
      fit: BoxFit.contain,
      filterQuality: FilterQuality.medium,
      semanticLabel: 'Student learning on a tablet',
    );

    // Fade all four edges so the artwork melts into the page.
    return ShaderMask(
      blendMode: BlendMode.dstIn,
      shaderCallback: (rect) => const LinearGradient(
        begin: Alignment.topCenter,
        end: Alignment.bottomCenter,
        colors: [
          Colors.transparent,
          Colors.white,
          Colors.white,
          Colors.transparent,
        ],
        stops: [0, 0.06, 0.92, 1],
      ).createShader(rect),
      child: ShaderMask(
        blendMode: BlendMode.dstIn,
        shaderCallback: (rect) => const LinearGradient(
          colors: [
            Colors.transparent,
            Colors.white,
            Colors.white,
            Colors.transparent,
          ],
          stops: [0, 0.06, 0.94, 1],
        ).createShader(rect),
        child: context.isDark
            ? ClipRRect(borderRadius: BorderRadius.circular(20), child: image)
            : image,
      ),
    );
  }
}
