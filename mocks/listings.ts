import { Listing } from "@/types";

export const mockListings: Listing[] = [
  {
    id: "l1",
    hostId: "u2",
    title: "Spacious Loft Storage in City Centre",
    description: "Clean, dry loft space perfect for storing seasonal items, luggage, or boxes. Easy access via pull-down ladder. Well-insulated and secure.",
    price: 45,
    priceUnit: "week",
    size: {
      width: 3,
      length: 4,
      height: 2,
      unit: "m",
    },
    location: "Manchester, M14 5SZ",
    coordinates: "53.4631,-2.2253",
    type: "Loft",
    images: [
      "https://images.unsplash.com/photo-1558882224-dda166733046?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1349&q=80"
    ],
    features: ["24/7 Access", "Climate Controlled", "Secure"],
    availability: true,
    createdAt: "2025-05-01T10:30:00Z"
  },
  {
    id: "l2",
    hostId: "u3",
    title: "Double Garage with Extra Space",
    description: "Large double garage with plenty of room for storage. Concrete floor, electricity, and alarm system. Perfect for furniture or larger items.",
    price: 80,
    priceUnit: "week",
    size: {
      width: 5,
      length: 6,
      height: 2.5,
      unit: "m",
    },
    location: "Liverpool, L3 9BD",
    coordinates: "53.4084,-2.9916",
    type: "Garage",
    images: [
      "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://images.unsplash.com/photo-1558981359-219d6364c9c8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    ],
    features: ["Drive-up Access", "Security Camera", "Electricity"],
    availability: true,
    createdAt: "2025-05-10T14:20:00Z"
  },
  {
    id: "l3",
    hostId: "u4",
    title: "Garden Shed for Small Storage",
    description: "Weatherproof garden shed ideal for garden equipment, bikes, or small furniture. Wooden construction with solid lock and concrete base.",
    price: 25,
    priceUnit: "week",
    size: {
      width: 2,
      length: 3,
      height: 2,
      unit: "m",
    },
    location: "Birmingham, B1 1HQ",
    coordinates: "52.4862,-1.8904",
    type: "Shed",
    images: [
      "https://images.unsplash.com/photo-1501084291732-13b1ba8f0ebc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://images.unsplash.com/photo-1560749003-f4b1e17e2dff?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    ],
    features: ["Weatherproof", "Padlock", "Weekend Access"],
    availability: true,
    createdAt: "2025-05-15T09:45:00Z"
  },
  {
    id: "l4",
    hostId: "u5",
    title: "Spare Room in Quiet House",
    description: "Clean, carpeted spare room available for storage. Ideal for boxes, furniture, or other household items. Second floor with good access.",
    price: 60,
    priceUnit: "week",
    size: {
      width: 3.5,
      length: 3,
      height: 2.4,
      unit: "m",
    },
    location: "Leeds, LS1 3AD",
    coordinates: "53.7997,-1.5492",
    type: "Spare Room",
    images: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    ],
    features: ["Indoor", "Heated", "Smoke Detectors"],
    availability: true,
    createdAt: "2025-05-20T16:15:00Z"
  },
  {
    id: "l5",
    hostId: "u2",
    title: "Attic Storage with Easy Access",
    description: "Large attic space with proper flooring and lighting. Accessible via fixed staircase. Great for long-term storage of seasonal items.",
    price: 50,
    priceUnit: "week",
    size: {
      width: 4,
      length: 5,
      height: 1.8,
      unit: "m",
    },
    location: "Bristol, BS1 5TY",
    coordinates: "51.4545,-2.5879",
    type: "Loft",
    images: [
      "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    ],
    features: ["Insulated", "Lighting", "Fixed Staircase"],
    availability: true,
    createdAt: "2025-05-25T11:30:00Z"
  },
  {
    id: "l6",
    hostId: "u3",
    title: "Secure Basement Storage",
    description: "Dry basement with dedicated storage area. Concrete floor and walls, dehumidifier installed. Perfect for long-term storage needs.",
    price: 70,
    priceUnit: "week",
    size: {
      width: 4,
      length: 4,
      height: 2.2,
      unit: "m",
    },
    location: "Glasgow, G1 1LH",
    coordinates: "55.8642,-4.2518",
    type: "Spare Room",
    images: [
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
    ],
    features: ["Dehumidifier", "Security Door", "Shelving Available"],
    availability: true,
    createdAt: "2025-06-01T13:45:00Z"
  }
];