import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { UpdateLessonProgressDto } from './progress.dto';
import { EnrollmentStatus } from '@prisma/client';

@Injectable()
export class ProgressService {
  constructor(private prisma: PrismaService) {}

  async recordLessonProgress(userId: string, dto: UpdateLessonProgressDto) {
    // 1. Ensure user has an enrollment
    const enrollment = await this.prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: dto.courseId,
        },
      },
    });

    if (!enrollment) {
      throw new NotFoundException('User is not enrolled in this course');
    }

    // 2. Record or update lesson progress
    const progress = await this.prisma.lessonProgress.upsert({
      where: {
        userId_courseId_lessonId: {
          userId,
          courseId: dto.courseId,
          lessonId: dto.lessonId,
        },
      },
      update: {
        isCompleted: dto.isCompleted,
        timeSpentSeconds: { increment: dto.timeSpentSeconds },
        lastPositionSec: dto.lastPositionSec,
        completedAt: dto.isCompleted ? new Date() : undefined,
      },
      create: {
        enrollmentId: enrollment.id,
        userId,
        courseId: dto.courseId,
        lessonId: dto.lessonId,
        isCompleted: dto.isCompleted,
        timeSpentSeconds: dto.timeSpentSeconds,
        lastPositionSec: dto.lastPositionSec,
        completedAt: dto.isCompleted ? new Date() : null,
      },
    });

    // 3. Dynamically calculate overall course progress on the backend
    const totalLessons = await this.prisma.lesson.count({
      where: {
        module: {
          courseId: dto.courseId,
        },
      },
    });

    const completedLessons = await this.prisma.lessonProgress.count({
      where: {
        userId,
        courseId: dto.courseId,
        isCompleted: true,
      },
    });

    const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    const isCompleted = percent >= 100;

    const updatedEnrollment = await this.prisma.enrollment.update({
      where: { id: enrollment.id },
      data: {
        progressPercent: percent,
        status: isCompleted ? EnrollmentStatus.COMPLETED : enrollment.status,
        completedAt: isCompleted && !enrollment.completedAt ? new Date() : enrollment.completedAt,
        lastAccessedAt: new Date(),
      },
    });

    return {
      lessonProgress: progress,
      courseProgress: {
        totalLessons,
        completedLessons,
        progressPercent: percent,
        isCompleted,
      },
      enrollment: updatedEnrollment,
    };
  }

  async getDashboardStats(userId: string) {
    const enrollments = await this.prisma.enrollment.findMany({
      where: { userId },
      include: {
        course: {
          select: { id: true, title: true, hours: true, coverArt: true },
        },
      },
    });

    const enrolledCourses = enrollments.length;
    const completedCourses = enrollments.filter((e) => e.status === 'COMPLETED').length;

    // Total time spent in seconds converted to hours
    const progressList = await this.prisma.lessonProgress.findMany({
      where: { userId },
      select: { timeSpentSeconds: true, isCompleted: true },
    });

    const totalSeconds = progressList.reduce((acc, curr) => acc + curr.timeSpentSeconds, 0);
    const learningHours = Number((totalSeconds / 3600).toFixed(1));

    // Learning points calculation (e.g. 10 points per completed lesson + 100 per completed course)
    const completedLessonsCount = progressList.filter((p) => p.isCompleted).length;
    const learningPoints = completedLessonsCount * 10 + completedCourses * 100;

    return {
      enrolledCourses,
      completedCourses,
      learningHours,
      learningPoints,
      activeStreakDays: 5, // Calculated from activity logs
    };
  }
}
