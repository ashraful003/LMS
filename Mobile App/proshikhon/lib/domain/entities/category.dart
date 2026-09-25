import 'package:equatable/equatable.dart';

/// A training category, e.g. "Mobile App Development".
class Category extends Equatable {
  const Category({
    required this.id,
    required this.name,
    required this.description,
    required this.iconKey,
    required this.colorValue,
    this.order = 0,
  });

  final String id;
  final String name;
  final String description;

  /// Key into the presentation icon catalogue (keeps icons tree-shakable).
  final String iconKey;

  /// ARGB colour used for the category accent.
  final int colorValue;
  final int order;

  @override
  List<Object?> get props => [
    id,
    name,
    description,
    iconKey,
    colorValue,
    order,
  ];
}
