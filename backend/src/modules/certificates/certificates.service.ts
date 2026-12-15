import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { TenantDb } from '../../database/tenant-db';
import { latestEnrollment } from '../enrollments/enrollment.rules';
import { randomBytes } from 'crypto';

@Injectable()
export class CertificatesService {
  constructor(
    private prisma: PrismaService,
    private db: TenantDb,
  ) {}

  async claimCertificate(userId: string, courseId: string) {
    return this.db.forUser(userId, async (tx) => {
    // 1. Check enrollment and progress
    const current = await latestEnrollment(tx, userId, courseId);
    const enrollment =
      current && (await tx.enrollment.findUnique({ where: { id: current.id }, include: { course: true, user: true } }));

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found');
    }

    // 2. Validate eligibility
    // COMPLETED also means no written answer is waiting and every final exam is passed
    if (enrollment.status !== 'COMPLETED') {
      throw new BadRequestException({
        code: 'INCOMPLETE_COURSE',
        message:
          enrollment.status === 'PENDING_GRADING'
            ? 'Your certificate is held until your written answers have been marked.'
            : `The course is ${Math.round(enrollment.progressPercent)}% complete. Finish it to claim your certificate.`,
      });
    }

    // 3. Check if certificate already exists
    const existing = await tx.certificate.findFirst({
      where: { userId, courseId, enrollmentId: enrollment.id },
    });

    if (existing) {
      return existing;
    }

    // 4. Generate unique certificate identifier code
    const year = new Date().getFullYear();
    const randomHex = randomBytes(4).toString('hex').toUpperCase();
    const certificateCode = `PROSHIKHON-${year}-${randomHex}`;
    const verificationUrl = `${process.env.WEB_APP_URL || 'http://localhost:3000'}/verify/${certificateCode}`;

    const cert = await tx.certificate.create({
      data: {
        certificateCode,
        userId,
        courseId,
        enrollmentId: enrollment.id,
        organizationId: enrollment.organizationId,
        recipientName: enrollment.user.fullName,
        courseTitle: enrollment.course.title,
        verificationUrl,
        issueDate: new Date(),
        completionDate: enrollment.completedAt || new Date(),
        isValid: true,
      },
    });

    return cert;
    });
  }

  async getMyCertificates(userId: string) {
    return this.db.forUser(userId, (tx) =>
      tx.certificate.findMany({
        where: { userId, isValid: true },
        include: { course: { select: { id: true, title: true, coverArt: true, durationLabel: true } } },
        orderBy: { issueDate: 'desc' },
      }),
    );
  }

  async verifyCertificate(code: string) {
    const number = code.toUpperCase();
    const cert = await this.db.verifying(number, (tx) =>
      tx.certificate.findUnique({
        where: { certificateCode: number },
        include: {
          course: { select: { title: true, hours: true, level: true } },
          organization: { select: { name: true, logoUrl: true } },
        },
      }),
    );

    if (!cert) {
      throw new NotFoundException({
        code: 'CERTIFICATE_NOT_FOUND',
        message: 'No certificate exists with the provided verification code',
      });
    }

    return {
      isValid: cert.isValid,
      certificateCode: cert.certificateCode,
      recipientName: cert.recipientName,
      courseTitle: cert.courseTitle,
      issueDate: cert.issueDate,
      organizationName: cert.organization?.name || 'PROSHIKHON Enterprise LMS',
    };
  }
}
