import {
  Controller,
  Get,
  Post,
  Param,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CertificatesService } from './certificates.service';
import { Public } from '../../common/decorators/roles.decorator';
import { CurrentUser, AuthenticatedUser } from '../../common/decorators/current-user.decorator';

@ApiTags('Certificates')
@Controller('certificates')
export class CertificatesController {
  constructor(private readonly certificatesService: CertificatesService) {}

  @Post('courses/:courseId/claim')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Claim certificate after completing 100% of course' })
  async claim(
    @CurrentUser() user: AuthenticatedUser,
    @Param('courseId') courseId: string,
  ) {
    const cert = await this.certificatesService.claimCertificate(user.id, courseId);
    return { _message: 'Certificate issued successfully', ...cert };
  }

  @Get('my')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of earned certificates for current learner' })
  async getMyCertificates(@CurrentUser() user: AuthenticatedUser) {
    const certificates = await this.certificatesService.getMyCertificates(user.id);
    return { _message: 'Certificates retrieved', items: certificates };
  }

  @Public()
  @Get('verify/:code')
  @ApiOperation({ summary: 'Publicly verify authenticity of a certificate by code' })
  async verify(@Param('code') code: string) {
    const result = await this.certificatesService.verifyCertificate(code);
    return { _message: 'Certificate verified', ...result };
  }
}
