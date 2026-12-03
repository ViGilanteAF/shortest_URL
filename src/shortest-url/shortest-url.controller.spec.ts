import { Test, TestingModule } from '@nestjs/testing';
import { CreateShortestUrlUseCase } from './port/in/create-shortest-url.use-case';
import { GetOriginalUrlUseCase } from './port/in/get-original-url.use-case';
import { GetShortestUrlsUseCase } from './port/in/get-shortest-urls.use-case';
import { ShortestUrlController } from './shortest-url.controller';

describe('ShortestUrlController', () => {
  let controller: ShortestUrlController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ShortestUrlController],
      providers: [
        { provide: CreateShortestUrlUseCase, useValue: { execute: jest.fn() } },
        { provide: GetOriginalUrlUseCase, useValue: { execute: jest.fn() } },
        { provide: GetShortestUrlsUseCase, useValue: { execute: jest.fn() } },
      ],
    }).compile();

    controller = module.get<ShortestUrlController>(ShortestUrlController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
