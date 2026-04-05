import { Module } from '@nestjs/common';
import { SignedUrlService } from './signed-url.service';
import { SignedUrlController } from './signed-url.controller';

@Module({
  controllers: [SignedUrlController],
  providers: [SignedUrlService],
})
export class SignedUrlModule {}
