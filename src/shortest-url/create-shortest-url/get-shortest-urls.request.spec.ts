import { BadRequestException } from '@nestjs/common';
import { RequestValidationPipe } from '../../common/validation/request-validation';
import { GetShortestUrlsQuery } from './get-shortest-urls.request';

describe('GetShortestUrlsQuery', () => {
  const pipe = new RequestValidationPipe();
  const metadata = { type: 'query' as const, metatype: GetShortestUrlsQuery };

  it('transforms valid pagination parameters', async () => {
    const query = await pipe.transform(
      { pageNumber: '1', pageSize: '20' },
      metadata,
    );
    expect(query.pageNumber).toBe(1);
    expect(query.pageSize).toBe(20);
  });

  it.each([
    { pageNumber: '1', pageSize: '101' },
    { pageNumber: '1', pageSize: '1abc' },
    { pageNumber: '1000001', pageSize: '10' },
    { pageNumber: '0', pageSize: '10' },
  ])('rejects invalid or excessive pagination: %p', async (query) => {
    await expect(pipe.transform(query, metadata)).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });
});
