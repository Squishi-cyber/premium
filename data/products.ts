export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  image: string;
  tag?: string;
  badge?: string;
  inStock: boolean;
  category?: string;
};

export const products: Product[] = [
  {
    id: "classic-donut",
    name: "Classic Donut",
    description: "Meki, glazirani donut sa vanilin prelivom.",
    longDescription:
      "Naš Classic Donut je mek, vazdušast i ručno pržen. Preliven je svilenkastom vanilin glazurom i savršen je uz kafu ili čaj.",
    price: 3.99,
    image: "/images/classic-donut.jpg",
    tag: "Best seller",
    badge: "New",
    inStock: true,
    category: "Klasik",
  },
  {
    id: "chocolate-donut",
    name: "Chocolate Donut",
    description: "Donut sa bogatim čokoladnim prelivom.",
    longDescription:
      "Chocolate Donut je obložen debelim slojem čokolade i posutim kakao mrvicama za maksimalan užitak.",
    price: 4.49,
    image: "/images/chocolate-donut.jpg",
    tag: "Popular",
    inStock: true,
    category: "Čokolada",
  },
  {
    id: "strawberry-donut",
    name: "Strawberry Donut",
    description: "Donut sa jagoda glazurom i šarenim mrvicama.",
    longDescription:
      "Voćni, osvježavajući i vizuelno neodoljiv. Naš Strawberry Donut je favorit ljubitelja jagode.",
    price: 4.29,
    image: "/images/strawberry-donut.jpg",
    inStock: false,
    category: "Voćni",
  },
];
