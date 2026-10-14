import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { EnrollCourseDto, AssignEnrollmentDto, UpdateEnrollmentStatusDto } from './enrollments.dto';
import { EnrollmentStatus } from '@prisma/client';

@Injectable()
export class EnrollmentsService {
  constructor(private prisma: PrismaService) {}

  async enrollSelf(userId: string, dto: EnrollCourseDto, userOrgId?: string | null) {
    const course = await this.prisma.course.findUnique({
      where: { id: dto.courseId },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    if (course.status !== 'PUBLISHED') {
      throw new BadRequestException('Cannot enroll in an unpublished course');
    }

    // Access check: if private, must belong to user's organization
    if (!course.isPublic && course.organizationId && course.organizationId !== userOrgId) {
      throw new ForbiddenException('This course is restricted to members of another organization');
    }

    // Check existing enrollment
    const existing = await this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: dto.courseId,
        },
      },
    });

    if (existing) {
      if (existing.status === 'ACTIVE') {
        throw new ConflictException('You are already actively enrolled in this course');
      }
      // Re-activate if previously dropped
      return this.prisma.enrollment.update({
        where: { id: existing.id },
        data: { status: 'ACTIVE', enrolledAt: new Date() },
      });
    }

    const enrollment = await this.prisma.enrollment.create({
      data: {
        userId,
        courseId: dto.courseId,
        organizationId: userOrgId || course.organizationId || null,
        status: EnrollmentStatus.ACTIVE,
      },
      include: { course: true },
    });

    // Increment enrolledLearners counter
    await this.prisma.course.update({
      where: { id: dto.courseId },
      data: { enrolledLearners: { increment: 1 } },
    });

    return enrollment;
  }

  async assignCourseToUsers(dto: AssignEnrollmentDto, callerOrgId?: string | null, isSuperAdmin = false) {
    const course = await this.prisma.course.findUnique({ where: { id: dto.courseId } });
    if (!course) throw new NotFoundException('Course not found');

    if (!isSuperAdmin && course.organizationId && course.organizationId !== callerOrgId) {
      throw new ForbiddenException('Cannot assign courses outside your organization');
    }

    const results = [];
    for (const userId of dto.userIds) {
      const enrollment = await this.prisma.enrollment.upsert({
        where: { userId_courseId: { userId, courseId: dto.courseId } },
        update: { status: EnrollmentStatus.ACTIVE },
        create: {
          userId,
          courseId: dto.courseId,
          organizationId: callerOrgId || course.organizationId || null,
          status: EnrollmentStatus.ACTIVE,
        },
      });
      results.push(enrollment);
    }

    return results;
  }

  async getMyEnrollments(userId: string, status?: EnrollmentStatus) {
    const where: any = { userId };
    if (status) {
      where.status = status;
    }

    return this.prisma.enrollment.findMany({
      where,
      orderBy: { lastAccessedAt: 'desc' },
      include: {
        course: {
          include: {
            category: true,
            instructor: {
              select: { id: true, fullName: true, avatarUrl: true },
            },
            _count: { select: { modules: true } },
          },
        },
        _count: {
          select: { lessonProgress: true },
        },
      },
    });
  }

  async getEnrollmentDetails(userId: string, courseId: string) {
    const enrollment = await this.prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      include: {
        course: {
          include: {
            modules: {
              orderBy: { moduleNumber: 'asc' },
              include: {
                lessons: {
                  orderBy: { position: 'asc' },
                  select: {
                    id: true,
                    title: true,
                    lessonNumber: true,
                    kind: true,
                    durationMinutes: true,
                    durationLabel: true,
                  },
                },
              },
            },
          },
        },
        lessonProgress: true,
        certificates: true,
      },
    });

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found for this course');
    }

    return enrollment;
  }

  async updateStatus(enrollmentId: string, dto: UpdateEnrollmentStatusDto, callerOrgId?: string | null, isSuperAdmin = false) {
    const enrollment = await this.prisma.enrollment.findUnique({ where: { id: enrollmentId } });
    if (!enrollment) throw new NotFoundException('Enrollment not found');

    if (!isSuperAdmin && enrollment.organizationId && enrollment.organizationId !== callerOrgId) {
      throw new ForbiddenException('Access denied');
    }

    return this.prisma.enrollment.update({
      where: { id: enrollmentId },
      data: { status: dto.status },
    });
  }
}
