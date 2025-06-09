export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone?: string;
  joinedDate: string;
};

export type StorageType = "Loft" | "Garage" | "Shed" | "Spare Room";

export type Listing = {
  id: string;
  hostId: string;
  title: string;
  description: string;
  price: number;
  priceUnit: "week" | "month";
  size: {
    width: number;
    length: number;
    height: number;
    unit: "m" | "ft";
  };
  location: string;
  coordinates: string; // For Google Maps link
  type: StorageType;
  images: string[];
  features: string[];
  availability: boolean;
  createdAt: string;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  listingId: string;
  text: string;
  timestamp: string;
  read: boolean;
};

export type Conversation = {
  id: string;
  participants: string[];
  listingId: string;
  lastMessage: Message;
  unreadCount: number;
};

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export type Booking = {
  id: string;
  listingId: string;
  hostId: string;
  renterId: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
};