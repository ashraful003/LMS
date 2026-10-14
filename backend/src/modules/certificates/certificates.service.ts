import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { randomBytes } from 'crypto';

@Injectable()
export class CertificatesService {
  constructor(private prisma: PrismaService) {}

  async claimCertificate(userId: string, courseId: string) {
    // 1. Check enrollment and progress
    const enrollment = await this.prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      include: { course: true, user: true },
    });

    if (!enrollment) {
      throw new NotFoundException('Enrollment not found');
    }

    // 2. Validate eligibility
    if (enrollment.progressPercent < 100) {
      throw new BadRequestException({
        code: 'INCOMPLETE_COURSE',
        message: `Course progress is currently at ${enrollment.progressPercent}%. 100% completion is required to claim certificate.`,
      });
    }

    // 3. Check if certificate already exists
    const existing = await this.prisma.certificate.findFirst({
      where: { userId, courseId },
    });

    if (existing) {
      return existing;
    }

    // 4. Generate unique certificate identifier code
    const year = new Date().getFullYear();
    const randomHex = randomBytes(4).toString('hex').toUpperCase();
    const certificateCode = `PROSHIKHON-${year}-${randomHex}`;
    const verificationUrl = `${process.env.WEB_APP_URL || 'http://localhost:3000'}/verify/${certificateCode}`;

    const cert = await this.prisma.certificate.create({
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
  }

  async getMyCertificates(userId: string) {
    return this.prisma.certificate.findMany({
      where: { userId, isValid: true },
      include: {
        course: {
          select: { id: true, title: true, coverArt: true, durationLabel: true },
        },
      },
      orderBy: { issueDate: 'desc' },
    });
  }

  async verifyCertificate(code: string) {
    const cert = await this.prisma.certificate.findUnique({
      where: { certificateCode: code.toUpperCase() },
      include: {
        course: { select: { title: true, hours: true, level: true } },
        organization: { select: { name: true, logoUrl: true } },
      },
    });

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
