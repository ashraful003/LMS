import { Module } from '@nestjs/common';
import { EnrollmentsModule } from '../enrollments/enrollments.module';
import { LearnerController } from './learner.controller';
import { LearnerDashboardService } from './learner-dashboard.service';

@Module({
  imports: [EnrollmentsModule],
  controllers: [LearnerController],
  providers: [LearnerDashboardService],
})
export class LearnerModule {}
