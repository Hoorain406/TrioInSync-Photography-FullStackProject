export type Photo = {
  id: string;
  slug?: string;
  title: string;
  category: string;
  location: string;
  year: string;
  description: string;
  image: string;
  featured?: boolean;
};

export const categories = ["All", "Portraits", "Weddings", "Fashion", "Travel", "Nature", "Events"] as const;
export type CategoryFilter = string;
