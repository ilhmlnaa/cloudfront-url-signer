import * as dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config({ path: '../../.env' });

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().default(4000),
  CLIENT_ORIGIN: z.string().url().default('http://localhost:3000'),
  CLOUDFRONT_BASE_URL: z.string().url(),
  CLOUDFRONT_KEY_PAIR_ID: z.string().min(1),
  CLOUDFRONT_PRIVATE_KEY: z.string().min(1),
  SIGNED_URL_EXPIRES_IN_SECONDS: z.coerce.number().int().positive().default(60),
});

function normalizeCloudfrontPrivateKey(value: string) {
  const withNewLines = value.replace(/\\n/g, '\n').trim();

  if (
    withNewLines.includes('-----BEGIN PRIVATE KEY-----') &&
    withNewLines.includes('-----END PRIVATE KEY-----') &&
    withNewLines.includes('\n')
  ) {
    return withNewLines;
  }

  const withoutHeaders = withNewLines
    .replace(/-----BEGIN PRIVATE KEY-----/g, '')
    .replace(/-----END PRIVATE KEY-----/g, '')
    .replace(/\s+/g, '');

  if (!withoutHeaders) {
    return withNewLines;
  }

  const wrappedBody =
    withoutHeaders.match(/.{1,64}/g)?.join('\n') ?? withoutHeaders;

  return `-----BEGIN PRIVATE KEY-----\n${wrappedBody}\n-----END PRIVATE KEY-----`;
}

export const configuration = () => {
  const parsedEnv = envSchema.safeParse(process.env);

  if (!parsedEnv.success) {
    throw new Error(
      `Invalid environment configuration: ${parsedEnv.error.issues
        .map((issue) => issue.path.join('.'))
        .join(', ')}`,
    );
  }

  return {
    nodeEnv: parsedEnv.data.NODE_ENV,
    port: parsedEnv.data.PORT,
    clientOrigin: parsedEnv.data.CLIENT_ORIGIN,
    cloudfront: {
      baseUrl: parsedEnv.data.CLOUDFRONT_BASE_URL,
      keyPairId: parsedEnv.data.CLOUDFRONT_KEY_PAIR_ID,
      privateKey: normalizeCloudfrontPrivateKey(
        parsedEnv.data.CLOUDFRONT_PRIVATE_KEY,
      ),
      expiresIn: parsedEnv.data.SIGNED_URL_EXPIRES_IN_SECONDS,
    },
  };
};
