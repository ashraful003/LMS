import { Test, TestingModule } from '@nestjs/testing';
import { ProgressService } from './progress.service';
import { PrismaService } from '../../database/prisma.service';
import { NotFoundException } from '@nestjs/common';

describe('ProgressService (Unit Tests)', () => {
  let service: ProgressService;
  let prisma: any;

  beforeEach(async () => {
    prisma = {
      enrollment: {
        findUnique: jest.fn(),
        update: jest.fn(),
        findMany: jest.fn(),
      },
      lessonProgress: {
        upsert: jest.fn(),
        count: jest.fn(),
        findMany: jest.fn(),
      },
      lesson: {
        count: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProgressService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<ProgressService>(ProgressService);
  });

  describe('recordLessonProgress()', () => {
    it('should throw NotFoundException if user is not enrolled in the course', async () => {
      prisma.enrollment.findUnique.mockResolvedValue(null);

      await expect(
        service.recordLessonProgress('user-1', {
          courseId: 'c1',
          lessonId: 'l1',
          isCompleted: true,
          timeSpentSeconds: 300,
          lastPositionSec: 300,
        }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should compute server-side progress percentage correctly and update enrollment', async () => {
      prisma.enrollment.findUnique.mockResolvedValue({ id: 'enr-1', status: 'ACTIVE', progressPercent: 0 });
      prisma.lessonProgress.upsert.mockResolvedValue({ id: 'lp-1', isCompleted: true });

      // Total 4 lessons in course, 2 completed -> 50%
      prisma.lesson.count.mockResolvedValue(4);
      prisma.lessonProgress.count.mockResolvedValue(2);
      prisma.enrollment.update.mockResolvedValue({
        id: 'enr-1',
        progressPercent: 50,
        status: 'ACTIVE',
      });

      const result = await service.recordLessonProgress('user-1', {
        courseId: 'c1',
        lessonId: 'l1',
        isCompleted: true,
        timeSpentSeconds: 300,
        lastPositionSec: 300,
      });

      expect(result.courseProgress.totalLessons).toBe(4);
      expect(result.courseProgress.completedLessons).toBe(2);
      expect(result.courseProgress.progressPercent).toBe(50);
      expect(result.courseProgress.isCompleted).toBe(false);
      expect(prisma.enrollment.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ progressPercent: 50 }),
        }),
      );
    });

    it('should mark enrollment as COMPLETED when progress reaches 100%', async () => {
      prisma.enrollment.findUnique.mockResolvedValue({ id: 'enr-1', status: 'ACTIVE', progressPercent: 80 });
      prisma.lessonProgress.upsert.mockResolvedValue({ id: 'lp-5', isCompleted: true });

      // Total 5 lessons in course, all 5 completed -> 100%
      prisma.lesson.count.mockResolvedValue(5);
      prisma.lessonProgress.count.mockResolvedValue(5);
      prisma.enrollment.update.mockResolvedValue({
        id: 'enr-1',
        progressPercent: 100,
        status: 'COMPLETED',
      });

      const result = await service.recordLessonProgress('user-1', {
        courseId: 'c1',
        lessonId: 'l5',
        isCompleted: true,
        timeSpentSeconds: 600,
        lastPositionSec: 600,
      });

      expect(result.courseProgress.progressPercent).toBe(100);
      expect(result.courseProgress.isCompleted).toBe(true);
      expect(prisma.enrollment.update).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({
            progressPercent: 100,
            status: 'COMPLETED',
          }),
        }),
      );
    });
  });
});
