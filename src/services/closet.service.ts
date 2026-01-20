import { Injectable, signal } from '@angular/core';
import { ClothingItem, Outfit, Category, Context, Season } from '../models/clothing-item.model';

@Injectable({
  providedIn: 'root',
})
export class ClosetService {
  private readonly CLOSET_KEY = 'easy-style-closet';
  closet = signal<ClothingItem[]>(this.loadCloset());

  constructor() {
    if (this.closet().length === 0) {
      this.addSampleData();
    }
  }

  private loadCloset(): ClothingItem[] {
    const data = localStorage.getItem(this.CLOSET_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveCloset(): void {
    localStorage.setItem(this.CLOSET_KEY, JSON.stringify(this.closet()));
  }

  addItem(item: Omit<ClothingItem, 'id'>): void {
    const newItem: ClothingItem = { ...item, id: Date.now().toString() };
    this.closet.update(items => [...items, newItem]);
    this.saveCloset();
  }

  getItemsByCategory(category: Category): ClothingItem[] {
    return this.closet().filter(item => item.category === category);
  }

  generateOutfits(context: Context, season: Season, count: number = 3): Outfit[] {
    const allItems = this.closet();
    
    const appropriateTops = allItems.filter(item => item.category === 'top' && item.season === season && item.contexts.includes(context));
    const appropriateBottoms = allItems.filter(item => item.category === 'bottom' && item.season === season && item.contexts.includes(context));
    const appropriateDresses = allItems.filter(item => item.category === 'dress' && item.season === season && item.contexts.includes(context));

    const outfits: Outfit[] = [];

    // Add dresses as full outfits
    for (const dress of appropriateDresses) {
      outfits.push({ dress, id: dress.id });
    }

    // Combine tops and bottoms
    if (appropriateTops.length > 0 && appropriateBottoms.length > 0) {
        // Shuffle for variety
        const shuffledTops = [...appropriateTops].sort(() => 0.5 - Math.random());
        const shuffledBottoms = [...appropriateBottoms].sort(() => 0.5 - Math.random());
        
        const combinations = Math.min(shuffledTops.length, shuffledBottoms.length);
        for (let i = 0; i < combinations; i++) {
            outfits.push({
                top: shuffledTops[i],
                bottom: shuffledBottoms[i],
                id: `${shuffledTops[i].id}-${shuffledTops[i].id}`
            });
        }
    }

    // Shuffle all created outfits and return the requested count
    return outfits.sort(() => 0.5 - Math.random()).slice(0, count);
  }

  // Using embedded URL-encoded SVG icons to guarantee reliability and faster loading.
  private addSampleData(): void {
    const pinkTshirt = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M 10,25 L 25,10 L 40,25 L 40,15 L 60,15 L 60,25 L 75,10 L 90,25 L 90,85 L 10,85 Z" fill="%23f9a8d4" stroke="%23f472b6" stroke-width="3" /></svg>';
    const blueShorts = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M 15,10 L 85,10 L 85,60 L 60,60 L 60,90 L 55,90 L 55,65 L 45,65 L 45,90 L 40,90 L 40,60 L 15,60 Z" fill="%2393c5fd" stroke="%2360a5fa" stroke-width="3" /></svg>';
    const purpleSkirt = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M 15,10 L 85,10 L 95,90 L 5,90 Z" fill="%23c4b5fd" stroke="%23a78bfa" stroke-width="3" /></svg>';
    const orangeSweater = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M 10,25 L 25,10 L 40,25 L 40,15 L 60,15 L 60,25 L 75,10 L 90,25 L 95,85 L 5,85 Z" fill="%23fed7aa" stroke="%23fb923c" stroke-width="3" /></svg>';
    const darkJeans = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M 15,10 L 85,10 L 85,90 L 60,90 L 60,50 L 55,50 L 55,90 L 45,90 L 45,50 L 40,50 L 40,90 L 15,90 Z" fill="%2360a5fa" stroke="%233b82f6" stroke-width="3" /></svg>';
    const partyDress = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M 20,10 L 80,10 L 95,90 L 5,90 Z M 20,10 C 20,25 35,25 35,10 M 80,10 C 80,25 65,25 65,10" fill="%23fde047" stroke="%23facc15" stroke-width="3" /></svg>';
    const playDress = 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M 20,10 L 80,10 L 85,85 L 15,85 Z" fill="%2386efac" stroke="%234ade80" stroke-width="3" /></svg>';

    const sampleItems: Omit<ClothingItem, 'id'>[] = [
      // Tops
      { category: 'top', season: 'summer', contexts: ['school', 'playground'], imageDataUrl: pinkTshirt },
      { category: 'top', season: 'winter', contexts: ['school', 'party'], imageDataUrl: orangeSweater },
      // Bottoms
      { category: 'bottom', season: 'summer', contexts: ['playground'], imageDataUrl: blueShorts },
      { category: 'bottom', season: 'summer', contexts: ['school', 'party'], imageDataUrl: purpleSkirt },
      { category: 'bottom', season: 'winter', contexts: ['school', 'playground'], imageDataUrl: darkJeans },
      // Dresses
      { category: 'dress', season: 'summer', contexts: ['playground'], imageDataUrl: playDress },
      { category: 'dress', season: 'summer', contexts: ['party'], imageDataUrl: partyDress },
    ];
    sampleItems.forEach(item => this.addItem(item));
  }
}