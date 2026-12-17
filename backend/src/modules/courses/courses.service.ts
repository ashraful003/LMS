import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { PlatformPrismaService } from '../../database/tenant-db';
import { isUuid } from '../../common/utils/uuid';
import {
  CreateCourseDto,
  UpdateCourseDto,
  QueryCoursesDto,
  CreateCategoryDto,
} from './courses.dto';
import { CourseStatus } from '@prisma/client';
import { assertModulesPublishable } from '../authoring/publish-gate';

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService,
    private platform: PlatformPrismaService,) {}

  async listCategories() {
    return this.prisma.courseCategory.findMany({
      orderBy: { position: 'asc' },
      include: {
        _count: { select: { courses: true } },
      },
    });
  }

  async createCategory(dto: CreateCategoryDto) {
    const existing = await this.prisma.courseCategory.findUnique({
      where: { slug: dto.slug },
    });
    if (existing) {
      throw new ConflictException('Category with this slug already exists');
    }
    return this.prisma.courseCategory.create({ data: dto as any });
  }

  async listCourses(query: QueryCoursesDto, userOrgId?: string | null, isStaff = false) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const skip = (page - 1) * limit;

    const where: any = {};

    // Filter by visibility / status: non-staff only see PUBLISHED
    if (!isStaff) {
      where.status = CourseStatus.PUBLISHED;
    } else if (query.status) {
      where.status = query.status;
    }

    // Tenant Scoping:
    // If learner or public: show public courses OR courses belonging to their organization
    if (userOrgId) {
      where.OR = [
        { isPublic: true },
        { organizationId: userOrgId },
      ];
    } else if (!isStaff) {
      where.isPublic = true;
    }

    if (query.category) {
      where.category = { slug: query.category };
    }

    if (query.level) {
      where.level = query.level as any;
    }

    if (query.search) {
      const searchTerms = {
        OR: [
          { title: { contains: query.search } },
          { summary: { contains: query.search } },
          { about: { contains: query.search } },
        ],
      };
      where.AND = [searchTerms];
    }

    const [total, items] = await Promise.all([
      this.prisma.course.count({ where }),
      this.platform.course.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          category: true,
          instructor: {
            select: {
              id: true,
              fullName: true,
              avatarUrl: true,
              bio: true,
            },
          },
          organization: {
            select: { id: true, name: true, slug: true },
          },
          _count: {
            select: {
              modules: true,
              enrollments: true,
            },
          },
          ...(query.include === 'curriculum'
            ? {
                modules: {
                  orderBy: { moduleNumber: 'asc' as const },
                  select: {
                    moduleNumber: true,
                    title: true,
                    courseVersion: true,
                    lessons: {
                      orderBy: { position: 'asc' as const },
                      select: {
                        id: true,
                        lessonNumber: true,
                        title: true,
                        subtitle: true,
                        kind: true,
                        durationMinutes: true,
                        position: true,
                      },
                    },
                  },
                },
              }
            : {}),
        },
      }),
    ]);

    // as on a course's own page: only the live version, and no curriculum of another organization's private course
    if (query.include === 'curriculum') {
      for (const course of items as any[]) {
        const open = course.isPublic || !course.organizationId || course.organizationId === userOrgId;
        course.modules = open ? course.modules.filter((m: any) => m.courseVersion === course.version) : [];
      }
    }

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getCourseByIdOrSlug(idOrSlug: string, userOrgId?: string | null) {
    const course = await this.prisma.course.findFirst({
      where: {
        OR: [...(isUuid(idOrSlug) ? [{ id: idOrSlug }] : []), { slug: idOrSlug }],
      },
      include: {
        category: true,
        organization: true,
        instructor: {
          select: {
            id: true,
            fullName: true,
            avatarUrl: true,
            bio: true,
            phone: true,
          },
        },
        modules: {
          orderBy: { moduleNumber: 'asc' },
          include: {
            lessons: {
              orderBy: { position: 'asc' },
              select: {
                id: true,
                lessonNumber: true,
                title: true,
                subtitle: true,
                kind: true,
                durationMinutes: true,
                durationLabel: true,
                isPreview: true,
                position: true,
              },
            },
            assessments: {
              select: {
                id: true,
                title: true,
                kind: true,
                timeLimitMinutes: true,
                passingPercent: true,
                totalPoints: true,
              },
            },
          },
        },
        materials: true,
      },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    // Check tenant access if course is private
    if (!course.isPublic && course.organizationId && course.organizationId !== userOrgId) {
      throw new ForbiddenException('You do not have access to this organization course');
    }

    // learners see the live version only; a trainer's draft modules stay in the studio
    course.modules = course.modules.filter((m) => m.courseVersion === course.version);
    return course;
  }

  async createCourse(dto: CreateCourseDto, instructorId: string, orgId?: string | null) {
    const existing = await this.prisma.course.findUnique({
      where: { slug: dto.slug },
    });
    if (existing) {
      throw new ConflictException('A course with this slug already exists');
    }

    return this.prisma.course.create({
      data: {
        title: dto.title,
        subtitle: dto.subtitle,
        slug: dto.slug,
        categoryId: dto.categoryId,
        organizationId: dto.organizationId !== undefined ? dto.organizationId : orgId,
        instructorId,
        summary: dto.summary,
        about: dto.about,
        level: dto.level,
        durationLabel: dto.durationLabel,
        hours: dto.hours,
        coverArt: dto.coverArt,
        thumbnailFileId: dto.thumbnailFileId,
        imageUrl: dto.imageUrl,
        promoVideoUrl: dto.promoVideoUrl,
        isPublic: dto.isPublic,
        isRecommended: dto.isRecommended,
        passingScore: dto.passingScore,
        requirementsJson: dto.requirements as any,
        learnObjectivesJson: dto.learnObjectives as any,
        status: CourseStatus.DRAFT,
      },
      include: { category: true, instructor: true },
    });
  }

  async updateCourse(id: string, dto: UpdateCourseDto, userId: string, isSuperAdmin = false) {
    const course = await this.prisma.course.findUnique({ where: { id } });
    if (!course) {
      throw new NotFoundException('Course not found');
    }

    // Only instructor or admin can edit
    if (!isSuperAdmin && course.instructorId !== userId) {
      throw new ForbiddenException('Only the instructor of this course or an admin can edit it');
    }

    return this.prisma.course.update({
      where: { id },
      data: {
        ...dto,
        requirementsJson: dto.requirements ? (dto.requirements as any) : undefined,
        learnObjectivesJson: dto.learnObjectives ? (dto.learnObjectives as any) : undefined,
      },
      include: { category: true, instructor: true },
    });
  }

  async publishCourse(id: string, userId: string, isSuperAdmin = false) {
    const course = await this.prisma.course.findUnique({
      where: { id },
      include: { modules: { include: { lessons: true } } },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    if (!isSuperAdmin && course.instructorId !== userId) {
      throw new ForbiddenException('Only the course instructor or an administrator can publish this course');
    }

    // the same voiceover and segment gate as the studio's publish
    const live = course.modules.filter((m) => m.courseVersion === course.version);
    await assertModulesPublishable(this.platform, live.map((m) => m.id));

    return this.prisma.course.update({
      where: { id },
      data: { status: CourseStatus.PUBLISHED },
    });
  }
}
