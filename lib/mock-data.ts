export type VipTier = "FREE" | "VIP" | "VIP_PLUS" | "VIP_ELITE";

export interface Listing {
  id: string;
  slug: string;
  title: string;
  price: number;
  pricePerSqm?: number;
  currency: "USD" | "GEL" | "EUR";
  area?: number;
  rooms?: number;
  floor?: number;
  totalFloors?: number;
  district: string;
  city: string;
  image: string;
  imageCount: number;
  vipTier: VipTier;
  listingType: "SALE" | "RENT" | "DAILY";
  publishedAt: string;
  views: number;
  isNew?: boolean;
}

const img = (seed: string, w = 800, h = 600) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const ELITE_LISTINGS: Listing[] = [
  {
    id: "e1",
    slug: "penthouse-vake-vazha-pshavela",
    title: "ექსკლუზიური პენტჰაუსი ვაკეში, პანორამული ხედით",
    price: 850000,
    pricePerSqm: 4250,
    currency: "USD",
    area: 200,
    rooms: 5,
    floor: 18,
    totalFloors: 18,
    district: "ვაკე",
    city: "თბილისი",
    image: img("estate-penthouse", 1000, 700),
    imageCount: 24,
    vipTier: "VIP_ELITE",
    listingType: "SALE",
    publishedAt: "2026-06-18",
    views: 1240,
    isNew: true,
  },
  {
    id: "e2",
    slug: "villa-kobuleti-sea",
    title: "თანამედროვე ვილა ზღვის ხედით, კობულეთი",
    price: 1200000,
    pricePerSqm: 5000,
    currency: "USD",
    area: 240,
    rooms: 6,
    floor: 3,
    totalFloors: 3,
    district: "კობულეთი",
    city: "აჭარა",
    image: img("estate-villa", 1000, 700),
    imageCount: 31,
    vipTier: "VIP_ELITE",
    listingType: "SALE",
    publishedAt: "2026-06-17",
    views: 890,
    isNew: false,
  },
];

export const VIP_LISTINGS: Listing[] = [
  {
    id: "v1",
    slug: "apartment-saburtalo-3room",
    title: "იყიდება ახალაშენებული 3 ოთახიანი ბინა საბურთალოზე",
    price: 145000,
    pricePerSqm: 1850,
    currency: "USD",
    area: 78,
    rooms: 3,
    floor: 7,
    totalFloors: 14,
    district: "საბურთალო",
    city: "თბილისი",
    image: img("estate-1"),
    imageCount: 12,
    vipTier: "VIP_PLUS",
    listingType: "SALE",
    publishedAt: "2026-06-18",
    views: 432,
    isNew: true,
  },
  {
    id: "v2",
    slug: "rent-vake-2room",
    title: "ქირავდება 2 ოთახიანი ბინა ვაკეში, ევრორემონტით",
    price: 1200,
    pricePerSqm: 18,
    currency: "USD",
    area: 65,
    rooms: 2,
    floor: 4,
    totalFloors: 9,
    district: "ვაკე",
    city: "თბილისი",
    image: img("estate-2"),
    imageCount: 8,
    vipTier: "VIP",
    listingType: "RENT",
    publishedAt: "2026-06-18",
    views: 318,
  },
  {
    id: "v3",
    slug: "apartment-batumi-new",
    title: "იყიდება 1 ოთახიანი ბინა ბათუმში, ახალ ბულვართან",
    price: 62000,
    pricePerSqm: 1550,
    currency: "USD",
    area: 40,
    rooms: 1,
    floor: 11,
    totalFloors: 22,
    district: "ცენტრი",
    city: "ბათუმი",
    image: img("estate-3"),
    imageCount: 16,
    vipTier: "VIP",
    listingType: "SALE",
    publishedAt: "2026-06-17",
    views: 521,
  },
  {
    id: "v4",
    slug: "house-digomi",
    title: "იყიდება კერძო სახლი ეზოთი, დიღომში",
    price: 295000,
    pricePerSqm: 1180,
    currency: "USD",
    area: 250,
    rooms: 5,
    floor: 2,
    totalFloors: 2,
    district: "დიღომი",
    city: "თბილისი",
    image: img("estate-4"),
    imageCount: 20,
    vipTier: "VIP_PLUS",
    listingType: "SALE",
    publishedAt: "2026-06-17",
    views: 277,
    isNew: true,
  },
  {
    id: "v5",
    slug: "daily-gudauri",
    title: "ქირავდება დღიურად აპარტამენტი გუდაურში",
    price: 90,
    currency: "USD",
    area: 45,
    rooms: 2,
    floor: 3,
    totalFloors: 6,
    district: "გუდაური",
    city: "მცხეთა-მთიანეთი",
    image: img("estate-5"),
    imageCount: 10,
    vipTier: "VIP",
    listingType: "DAILY",
    publishedAt: "2026-06-16",
    views: 198,
  },
  {
    id: "v6",
    slug: "commercial-saburtalo",
    title: "ქირავდება კომერციული ფართი საბურთალოზე, ფასადზე",
    price: 2500,
    pricePerSqm: 25,
    currency: "USD",
    area: 100,
    rooms: 3,
    floor: 1,
    totalFloors: 12,
    district: "საბურთალო",
    city: "თბილისი",
    image: img("estate-6"),
    imageCount: 6,
    vipTier: "VIP",
    listingType: "RENT",
    publishedAt: "2026-06-16",
    views: 156,
  },
  {
    id: "v7",
    slug: "apartment-isani",
    title: "იყიდება 2 ოთახიანი ბინა ისანში, კარგი ლოკაცია",
    price: 78000,
    pricePerSqm: 1300,
    currency: "USD",
    area: 60,
    rooms: 2,
    floor: 6,
    totalFloors: 16,
    district: "ისანი",
    city: "თბილისი",
    image: img("estate-7"),
    imageCount: 14,
    vipTier: "VIP",
    listingType: "SALE",
    publishedAt: "2026-06-15",
    views: 389,
  },
  {
    id: "v8",
    slug: "house-tskneti",
    title: "იყიდება ლუქს კლასის სახლი წყნეთში",
    price: 420000,
    pricePerSqm: 1400,
    currency: "USD",
    area: 300,
    rooms: 6,
    floor: 3,
    totalFloors: 3,
    district: "წყნეთი",
    city: "თბილისი",
    image: img("estate-8"),
    imageCount: 28,
    vipTier: "VIP_PLUS",
    listingType: "SALE",
    publishedAt: "2026-06-15",
    views: 612,
    isNew: true,
  },
];

export interface Project {
  id: string;
  name: string;
  developer: string;
  status: "მშენებარე" | "დასრულებული";
  priceFrom: string;
  location: string;
  image: string;
}

export const NEW_PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Axis Towers Residence",
    developer: "Axis",
    status: "მშენებარე",
    priceFrom: "$1,440-დან",
    location: "საბურთალო, თბილისი",
    image: img("project-1", 800, 500),
  },
  {
    id: "p2",
    name: "Green City",
    developer: "Greenlife",
    status: "დასრულებული",
    priceFrom: "$3,850-დან",
    location: "დიდი დიღომი, თბილისი",
    image: img("project-2", 800, 500),
  },
  {
    id: "p3",
    name: "Black Sea Pearl",
    developer: "Block",
    status: "მშენებარე",
    priceFrom: "$3,186-დან",
    location: "ბათუმი, ცენტრი",
    image: img("project-3", 800, 500),
  },
];

export interface MarqueeTrack {
  icon: string;
  label: string;
  items: string[];
  color: string;
  bg: string;
}

export const MARQUEE_TRACKS: MarqueeTrack[] = [
  {
    icon: "🔥",
    label: "VIP განცხადებები",
    items: ["თბილისი - ვაკე", "ბათუმი - ცენტრი", "სტეფანწმინდა", "ბათუმი - ახალი ბულვარი", "თბილისი - საბურთალო"],
    color: "#16A34A",
    bg: "from-[#16A34A]/10 to-[#22C55E]/5",
  },
  {
    icon: "🏗",
    label: "ახალი პროექტები",
    items: ["Axis Towers", "Green City", "Black Sea Pearl", "Liberty Residence", "Orbi City"],
    color: "#2563EB",
    bg: "from-[#2563EB]/10 to-[#3B82F6]/5",
  },
  {
    icon: "💎",
    label: "VIP ELITE",
    items: ["პენტჰაუსი ვაკეში", "ვილა კობულეთი", "ოფისი საბურთალო", "Villa Marina", "Sky Tower"],
    color: "#F59E0B",
    bg: "from-[#F59E0B]/10 to-[#D97706]/5",
  },
  {
    icon: "📍",
    label: "პოპულარული ლოკაციები",
    items: ["ვაკე", "საბურთალო", "ისანი", "ნაძალადევი", "ბათუმი", "გუდაური", "ბახმარო"],
    color: "#7C3AED",
    bg: "from-[#7C3AED]/10 to-[#8B5CF6]/5",
  },
];
