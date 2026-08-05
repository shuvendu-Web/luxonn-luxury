export interface Property {
  id: number;
  location: string;
  title: string;
  price: string;
  image: string;
  images: string[];
  beds: number;
  baths: number;
  sqft: string;
  rooms: number;
  balcony: boolean;
  pool: boolean;
  garage: number;
  garden: boolean;
  description: string;
}

export const properties: Property[] = [
  {
    id: 1,
    location: "Dubai, UAE",
    title: "Palm Jumeirah Villa",
    price: "$24,500,000",
    image: "/appart-1.jpg",
    images: ["/appart-1.jpg", "/appart-2.jpg", "/appart-3.jpg", "/appart-4.jpg"],
    beds: 6,
    baths: 8,
    sqft: "12,400",
    rooms: 14,
    balcony: true,
    pool: true,
    garage: 4,
    garden: true,
    description: "An architectural masterpiece situated on the exclusive fronds of Palm Jumeirah. This bespoke villa offers uninterrupted views of the Arabian Gulf and Dubai Marina skyline. Featuring imported Italian marble, custom-crafted joinery, and a spectacular infinity pool that seamlessly blends with the ocean.",
  },
  {
    id: 2,
    location: "New York, USA",
    title: "Central Park Penthouse",
    price: "$45,000,000",
    image: "/appart-2.jpg",
    images: ["/appart-2.jpg", "/appart-5.jpg", "/appart-6.jpg", "/appart-7.jpg"],
    beds: 5,
    baths: 6,
    sqft: "8,200",
    rooms: 12,
    balcony: true,
    pool: false,
    garage: 2,
    garden: false,
    description: "Hovering above the clouds, this ultra-luxury penthouse crowns one of Billionaire's Row's most prestigious addresses. Floor-to-ceiling windows wrap the entire residence, offering panoramic 360-degree views of Central Park, the Hudson River, and the iconic Manhattan skyline.",
  },
  {
    id: 3,
    location: "Miami, USA",
    title: "Biscayne Bay Estate",
    price: "$18,900,000",
    image: "/appart-3.jpg",
    images: ["/appart-3.jpg", "/appart-1.jpg", "/appart-4.jpg", "/appart-6.jpg"],
    beds: 7,
    baths: 9,
    sqft: "14,500",
    rooms: 18,
    balcony: true,
    pool: true,
    garage: 6,
    garden: true,
    description: "A tropical modern paradise nestled on a private peninsula in Biscayne Bay. This sprawling estate features a private deep-water dock, resort-style cascading pools, and a state-of-the-art wellness center surrounded by lush, manicured botanical gardens.",
  },
  {
    id: 4,
    location: "London, UK",
    title: "Mayfair Townhouse",
    price: "£15,000,000",
    image: "/appart-4.jpg",
    images: ["/appart-4.jpg", "/appart-2.jpg", "/appart-3.jpg", "/appart-5.jpg"],
    beds: 4,
    baths: 5,
    sqft: "6,800",
    rooms: 10,
    balcony: true,
    pool: true,
    garage: 1,
    garden: true,
    description: "A meticulously restored Grade II listed townhouse blending Georgian grandeur with cutting-edge contemporary design. It features a stunning subterranean leisure complex, complete with a spa, cinema room, and an indoor heated swimming pool.",
  },
  {
    id: 5,
    location: "Paris, France",
    title: "Eiffel View Apartment",
    price: "€12,500,000",
    image: "/appart-5.jpg",
    images: ["/appart-5.jpg", "/appart-1.jpg", "/appart-6.jpg", "/appart-7.jpg"],
    beds: 3,
    baths: 3,
    sqft: "4,200",
    rooms: 7,
    balcony: true,
    pool: false,
    garage: 1,
    garden: false,
    description: "Elegance redefined in the heart of the 7th arrondissement. This opulent Hausmannian apartment boasts soaring ceilings, original Versailles parquet flooring, intricate plasterwork, and a continuous wrought-iron balcony framing direct, majestic views of the Eiffel Tower.",
  },
  {
    id: 6,
    location: "Monaco",
    title: "Monte Carlo Penthouse",
    price: "€35,000,000",
    image: "/appart-6.jpg",
    images: ["/appart-6.jpg", "/appart-2.jpg", "/appart-4.jpg", "/appart-1.jpg"],
    beds: 4,
    baths: 5,
    sqft: "7,500",
    rooms: 9,
    balcony: true,
    pool: true,
    garage: 3,
    garden: false,
    description: "The epitome of Riviera glamour. This exceptional triplex penthouse overlooks the famous Port Hercule and features a magnificent rooftop terrace complete with a private pool, summer kitchen, and arguably the finest vantage point for the Monaco Grand Prix.",
  },
  {
    id: 7,
    location: "Beverly Hills, USA",
    title: "Trousdale Estate",
    price: "$28,500,000",
    image: "/appart-7.jpg",
    images: ["/appart-7.jpg", "/appart-3.jpg", "/appart-5.jpg", "/appart-2.jpg"],
    beds: 6,
    baths: 7,
    sqft: "10,500",
    rooms: 15,
    balcony: true,
    pool: true,
    garage: 5,
    garden: true,
    description: "A mid-century modern triumph situated in the prestigious Trousdale Estates. Featuring sweeping, unobstructed views from downtown Los Angeles to the Pacific Ocean, this architectural gem offers the ultimate indoor-outdoor Californian lifestyle with disappearing glass walls and a zero-edge pool.",
  },
];
