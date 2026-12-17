import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ServiceKeyGuard } from '../../common/guards/service-key.guard';
import { WebBridgeController } from './web-bridge.controller';
import { WebBridgeService } from './web-bridge.service';
import { WebAccountsController } from './web-accounts.controller';
import { WebAccountsService } from './web-accounts.service';

@Module({
  imports: [JwtModule.register({})],
  controllers: [WebBridgeController, WebAccountsController],
  providers: [WebBridgeService, WebAccountsService, ServiceKeyGuard],
})
export class WebBridgeModule {}
