import { Booking } from "@/types";

export const mockBookings: Booking[] = [
  {
    id: "b1",
    listingId: "l1",
    hostId: "u2",
    renterId: "u1",
    startDate: "2025-07-01T00:00:00Z",
    endDate: "2025-09-30T00:00:00Z",
    totalPrice: 540, // 45 per week * 12 weeks
    status: "confirmed",
    createdAt: "2025-06-05T14:30:00Z"
  },
  {
    id: "b2",
    listingId: "l3",
    hostId: "u4",
    renterId: "u1",
    startDate: "2025-06-15T00:00:00Z",
    endDate: "2025-07-15T00:00:00Z",
    totalPrice: 100, // 25 per week * 4 weeks
    status: "pending",
    createdAt: "2025-06-10T09:45:00Z"
  },
  {
    id: "b3",
    listingId: "l5",
    hostId: "u2",
    renterId: "u3",
    startDate: "2025-08-01T00:00:00Z",
    endDate: "2025-10-31T00:00:00Z",
    totalPrice: 600, // 50 per week * 12 weeks
    status: "confirmed",
    createdAt: "2025-06-12T16:20:00Z"
  }
];