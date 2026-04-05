import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { getSignedUrl } from '@aws-sdk/cloudfront-signer';
import { CustomLogger } from '../common/logger/logger.service';

export interface CreateSignedCloudfrontUrlInput {
  resource: string;
  expiresInSeconds?: number;
}

@Injectable()
export class SignedUrlService {
  private readonly logger = new CustomLogger(SignedUrlService.name);

  constructor(private readonly configService: ConfigService) {}

  private resolveResourceUrl(resource: string) {
    const trimmedResource = resource.trim();
    if (/^https?:\/\//i.test(trimmedResource)) {
      return new URL(trimmedResource).toString();
    }

    if (!trimmedResource.startsWith('/')) {
      throw new Error('Relative paths must start with "/".');
    }

    const baseUrl = this.configService.get<string>('cloudfront.baseUrl');
    return new URL(trimmedResource, baseUrl).toString();
  }

  createSignedCloudfrontUrl({
    resource,
    expiresInSeconds = this.configService.get<number>('cloudfront.expiresIn')!,
  }: CreateSignedCloudfrontUrlInput) {
    try {
      const resolvedUrl = this.resolveResourceUrl(resource);
      const expiresAt = new Date(Date.now() + (expiresInSeconds || 0) * 1000);

      const signedUrl = getSignedUrl({
        url: resolvedUrl,
        keyPairId: this.configService.get<string>('cloudfront.keyPairId')!,
        privateKey: this.configService.get<string>('cloudfront.privateKey')!,
        dateLessThan: expiresAt.toISOString(),
      });

      return {
        originalResource: resource,
        resolvedUrl,
        signedUrl,
        expiresAt: expiresAt.toISOString(),
      };
    } catch (error) {
      throw new InternalServerErrorException(
        error instanceof Error
          ? error.message
          : 'Failed to create CloudFront signed URL.',
      );
    }
  }
}
