import { Module } from '@nestjs/common';
import { PlaybackLock } from './playback-lock';
import { PlaybackController } from './playback.controller';
import { PlaybackService } from './playback.service';

@Module({
  controllers: [PlaybackController],
  providers: [PlaybackService, PlaybackLock],
})
export class PlaybackModule {}
