import { Controller, Get, HttpCode, Param, Post, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser, AuthenticatedUser } from '../../common/decorators/current-user.decorator';
import { tenantFor } from '../../common/tenant/tenant-of';
import { EnrollmentsService } from '../enrollments/enrollments.service';
import { LearnerDashboardService } from './learner-dashboard.service';

@ApiTags('Learner')
@ApiBearerAuth()
@Controller('learner')
export class LearnerController {
  constructor(
    private readonly dashboards: LearnerDashboardService,
    private readonly enrollments: EnrollmentsService,
  ) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Continue learning, role training, discovery and certificates' })
  dashboard(@CurrentUser() user: AuthenticatedUser) {
    return this.dashboards.dashboard(user.id, tenantFor(user));
  }

  @Get('catalog')
  @ApiOperation({ summary: 'Organization-wide courses outside the learner’s assigned training' })
  catalog(@CurrentUser() user: AuthenticatedUser, @Query('search') search?: string) {
    return this.dashboards.catalog(user.id, tenantFor(user), search);
  }

  @Get('certificates')
  certificates(@CurrentUser() user: AuthenticatedUser) {
    return this.dashboards.certificates(user.id, tenantFor(user));
  }

  @Post('courses/:courseId/enroll')
  @HttpCode(200)
  @ApiOperation({ summary: 'Self-enrol in an organization-wide course as an elective' })
  enroll(@CurrentUser() user: AuthenticatedUser, @Param('courseId') courseId: string) {
    return this.enrollments.enrollSelf(user.id, { courseId }, user.organizationId);
  }
}
