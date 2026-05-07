import { Test, TestingModule } from '@nestjs/testing';
import { SimilarityService } from './similarity.service';

describe('SimilarityService', () => {
  let service: SimilarityService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SimilarityService],
    }).compile();

    service = module.get<SimilarityService>(SimilarityService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
