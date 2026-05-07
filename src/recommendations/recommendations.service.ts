import { Injectable } from '@nestjs/common';
import { SimilarityService } from '../similarity/similarity.service';

export interface Item {
  id: number;
  name: string;
  category: string;
  description: string;
}

@Injectable()
export class RecommendationsService {
  private items: Item[] = [
    {
      id: 1,
      name: 'Inception',
      category: 'movie',
      description: 'bilim kurgu rüya gerilim',
    },
    {
      id: 2,
      name: 'The Matrix',
      category: 'movie',
      description: 'siber uzay aksiyon felsefe',
    },
    {
      id: 3,
      name: 'Interstellar',
      category: 'movie',
      description: 'uzay bilim kurgu duygusal',
    },
    {
      id: 4,
      name: 'The Godfather',
      category: 'movie',
      description: 'mafya dram aile',
    },
    {
      id: 5,
      name: 'Pulp Fiction',
      category: 'movie',
      description: 'suç komedi dram',
    },
    {
      id: 6,
      name: 'The Dark Knight',
      category: 'movie',
      description: 'aksiyon suç dram süper kahraman',
    },
    {
      id: 7,
      name: 'Forrest Gump',
      category: 'movie',
      description: 'dram romantik tarih',
    },
    {
      id: 8,
      name: 'Gladiator',
      category: 'movie',
      description: 'aksiyon dram tarih',
    },
  ];

  constructor(private similarityService: SimilarityService) {}

  async getRecommendations(query: string): Promise<Item[]> {
    if (!query || query.trim() === '') {
      return [];
    }

    // Tüm açıklamalardan kelime havuzu oluştur
    const allDescriptions = this.items.map((item) => item.description);
    const allWords = this.similarityService.extractAllWords(allDescriptions);

    // Query vektörü
    const queryVector = this.similarityService.textToVector(query, allWords);

    // Her item için benzerlik skoru hesapla
    const scored = this.items.map((item) => {
      const itemVector = this.similarityService.textToVector(
        item.description,
        allWords,
      );
      const score = this.similarityService.calculateCosineSimilarity(
        queryVector,
        itemVector,
      );
      return { item, score };
    });

    // Skora göre sırala ve en iyi 5'i döndür
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map((s) => ({ ...s.item, score: s.score }));
  }
}
