export type Category = 'top' | 'bottom' | 'dress';
export type Season = 'summer' | 'winter';
export type Context = 'school' | 'party' | 'playground';

export interface ClothingItem {
  id: string;
  category: Category;
  season: Season;
  contexts: Context[];
  imageDataUrl: string;
}

export interface Outfit {
  top?: ClothingItem;
  bottom?: ClothingItem;
  dress?: ClothingItem;
  id: string;
}
