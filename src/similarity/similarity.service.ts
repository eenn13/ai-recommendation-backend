import { Injectable } from '@nestjs/common';

@Injectable()
export class SimilarityService {
  // Kosinüs benzerliği hesaplama
  calculateCosineSimilarity(vecA: number[], vecB: number[]): number {
    const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
    const magA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
    const magB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
    return magA && magB ? dotProduct / (magA * magB) : 0;
  }

  // Metni vektöre dönüştür (basit kelime sayısı yöntemi)
  textToVector(text: string, allWords: string[]): number[] {
    const words = text.toLowerCase().split(/\s+/);
    return allWords.map(word => words.filter(w => w === word).length);
  }

  // Tüm kelimeleri çıkar
  extractAllWords(texts: string[]): string[] {
    const allText = texts.join(' ').toLowerCase();
    const words = allText.split(/\s+/);
    return [...new Set(words)];
  }
}