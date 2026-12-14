import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ServiceKeyGuard } from '../../common/guards/service-key.guard';
import { WebBridgeController } from './web-bridge.controller';
import { WebBridgeService } from './web-bridge.service';

@Module({
  imports: [JwtModule.register({})],
  controllers: [WebBridgeController],
  providers: [WebBridgeService, ServiceKeyGuard],
})
export class WebBridgeModule {}
