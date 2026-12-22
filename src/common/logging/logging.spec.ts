import { BadRequestException, ExecutionContext, Logger } from '@nestjs/common';
import { lastValueFrom, of, throwError } from 'rxjs';
import { LoggingInterceptor } from './logging';

describe('LoggingInterceptor', () => {
  const logger = { log: jest.fn(), warn: jest.fn(), error: jest.fn() };
  const request = {
    ip: '127.0.0.1',
    method: 'GET',
    path: '/shortest-urls',
    originalUrl: '/shortest-urls?token=private-value',
    get: jest.fn().mockReturnValue('test'),
  };
  const context = {
    switchToHttp: () => ({ getRequest: () => request }),
  } as unknown as ExecutionContext;
  let interceptor: LoggingInterceptor;

  beforeEach(() => {
    jest.clearAllMocks();
    interceptor = new LoggingInterceptor(logger as unknown as Logger);
  });

  it('does not include query parameters in the request log', async () => {
    await lastValueFrom(
      interceptor.intercept(context, { handle: () => of('ok') }),
    );
    expect(logger.log).toHaveBeenCalledWith(
      expect.stringContaining('/shortest-urls'),
    );
    expect(logger.log.mock.calls[0][0]).not.toContain('private-value');
  });

  it('preserves HTTP exceptions when logging them', async () => {
    const error = new BadRequestException('invalid');
    await expect(
      lastValueFrom(
        interceptor.intercept(context, {
          handle: () => throwError(() => error),
        }),
      ),
    ).rejects.toBe(error);
    expect(logger.warn).toHaveBeenCalled();
  });
});
