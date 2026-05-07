import { Controller, Get, Query } from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';

@Controller('recommendations')
export class RecommendationsController {
  constructor(private readonly recommendationsService: RecommendationsService) {}

  @Get()
  async getRecommendations(@Query('q') query: string) {
    const recommendations = await this.recommendationsService.getRecommendations(query);
    return {
      query: query || '',
      count: recommendations.length,
      recommendations,
    };
  }
}