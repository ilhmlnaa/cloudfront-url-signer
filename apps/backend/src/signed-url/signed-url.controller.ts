import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { SignedUrlService } from './signed-url.service';
import { z } from 'zod';

const createSignedUrlSchema = z.object({
  resource: z.string().trim().min(1),
  expiresInSeconds: z.coerce.number().int().positive().max(604800).optional(),
});

@Controller('api/signed-url')
export class SignedUrlController {
  constructor(private readonly signedUrlService: SignedUrlService) {}

  @Post()
  create(@Body() body: any) {
    const parsed = createSignedUrlSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(
        'Request body must contain a valid resource and an expiry of at most 604800 seconds.',
      );
    }

    return this.signedUrlService.createSignedCloudfrontUrl({
      resource: parsed.data.resource,
      expiresInSeconds: parsed.data.expiresInSeconds,
    });
  }
}
