import '../../../models/organization_model.dart';

/// Organizations seeded on first launch. The first five match the
/// "Recent Organizations" list in the design; the rest are found by search
/// or by join code.
class OrganizationSeed {
  OrganizationSeed._();

  static const String demoOrganizationId = 'org_desh_it';

  static const List<OrganizationModel> all = [
    OrganizationModel(
      id: 'org_greenfield',
      name: 'GreenField Textiles Ltd.',
      tagline: 'Learn Today, Lead Tomorrow',
      code: 'GREENFIELD',
      iconKey: 'leaf',
      colorValue: 0xFF16A34A,
      order: 0,
    ),
    OrganizationModel(
      id: 'org_northern',
      name: 'Northern Group',
      tagline: 'People · Process · Progress',
      code: 'NORTHERN',
      iconKey: 'city',
      colorValue: 0xFF1F2A44,
      order: 1,
    ),
    OrganizationModel(
      id: 'org_brac',
      name: 'BRAC Enterprises',
      tagline: 'Skills for a Better Tomorrow',
      code: 'BRAC',
      iconKey: 'sprout',
      colorValue: 0xFF7C3AED,
      order: 2,
    ),
    OrganizationModel(
      id: 'org_apex',
      name: 'Apex Foods Ltd.',
      tagline: 'Growing Together',
      code: 'APEX',
      iconKey: 'globe',
      colorValue: 0xFFEA580C,
      order: 3,
    ),
    OrganizationModel(
      id: 'org_carewell',
      name: 'CareWell Health',
      tagline: 'Better People, Healthier Communities',
      code: 'CAREWELL',
      iconKey: 'health',
      colorValue: 0xFF2563EB,
      order: 4,
    ),
    OrganizationModel(
      id: demoOrganizationId,
      name: 'Desh IT Limited',
      tagline: 'Technology for Bangladesh',
      code: 'DESHIT',
      iconKey: 'tech',
      colorValue: 0xFF0B5CF0,
      order: 5,
    ),
    OrganizationModel(
      id: 'org_proshikhon_academy',
      name: 'Proshikhon Academy',
      tagline: 'Independent learners',
      code: 'ACADEMY',
      iconKey: 'school',
      colorValue: 0xFF14B8A6,
      order: 6,
    ),
    OrganizationModel(
      id: 'org_padma_bank',
      name: 'Padma Commercial Bank',
      tagline: 'Banking on Better Skills',
      code: 'PADMA',
      iconKey: 'bank',
      colorValue: 0xFF0891B2,
      order: 7,
    ),
  ];
}
