export interface Product {
  slug: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export const products: Product[] = [
  {
    slug: "tee-unreal",
    name: "Unreal Tee",
    price: 149000,
    description: "240gsm heavyweight cotton",
    image:
      "https://res.cloudinary.com/dvulyztag/image/upload/Catalog4_unreal_kp3ubr.png",
  },
  {
    slug: "tee-katakana-human-after",
    name: "Katakana Human After Tee",
    price: 149000,
    description: "240gsm heavyweight cotton",
    image:
      "https://res.cloudinary.com/dvulyztag/image/upload/Catalog2_Katakana_Human_After_ikqki8.png",
  },
  {
    slug: "tee-shco",
    name: "SHCO Black Tee",
    price: 149000,
    description: "240gsm heavyweight cotton",
    image:
      "https://res.cloudinary.com/dvulyztag/image/upload/Catalog1_SHCO_s707ds.png",
  },
  {
    slug: "tee-catalog-2",
    name: "SHCO White Tee",
    price: 149000,
    description: "240gsm heavyweight cotton",
    image:
      "https://res.cloudinary.com/dvulyztag/image/upload/Catalog_2_gtbuji.png",
  },
];
