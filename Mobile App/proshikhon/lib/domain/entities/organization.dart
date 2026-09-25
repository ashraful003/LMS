import 'package:equatable/equatable.dart';

/// A company or institution a learner belongs to.
class Organization extends Equatable {
  const Organization({
    required this.id,
    required this.name,
    required this.tagline,
    required this.code,
    required this.iconKey,
    required this.colorValue,
    this.order = 0,
  });

  final String id;
  final String name;
  final String tagline;

  /// Join code an admin can share (e.g. "DESHIT"); matched case-insensitively.
  final String code;

  /// Key into the presentation icon catalogue.
  final String iconKey;

  /// ARGB accent colour for the logo tile.
  final int colorValue;
  final int order;

  @override
  List<Object?> get props => [
    id,
    name,
    tagline,
    code,
    iconKey,
    colorValue,
    order,
  ];
}
