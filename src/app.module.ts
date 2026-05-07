import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RecommendationsModule } from './recommendations/recommendations.module';
import { SimilarityModule } from './similarity/similarity.module';

@Module({
  imports: [RecommendationsModule, SimilarityModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
