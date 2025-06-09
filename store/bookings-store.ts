import { create } from "zustand";
import { Booking, BookingStatus } from "@/types";
import { mockBookings } from "@/mocks/bookings";
import { useAuthStore } from "./auth-store";

interface BookingsState {
  bookings: Booking[];
  isLoading: boolean;
  
  fetchBookings: () => Promise<void>;
  createBooking: (listingId: string, startDate: string, endDate: string) => Promise<boolean>;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => Promise<boolean>;
  getUserBookings: () => Booking[];
  getHostBookings: () => Booking[];
}

export const useBookingsStore = create<BookingsState>((set, get) => ({
  bookings: [],
  isLoading: false,
  
  fetchBookings: async () => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would be an API call
    set({ bookings: mockBookings, isLoading: false });
  },
  
  createBooking: async (listingId, startDate, endDate) => {
    set({ isLoading: true });
    
    const user = useAuthStore.getState().user;
    if (!user) {
      set({ isLoading: false });
      return false;
    }
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would be an API call to create a booking
    const newBooking: Booking = {
      id: `b${get().bookings.length + 1}`,
      listingId,
      hostId: "u2", // This would come from the listing in a real app
      renterId: user.id,
      startDate,
      endDate,
      totalPrice: 100, // This would be calculated based on listing price and duration
      status: "pending",
      createdAt: new Date().toISOString()
    };
    
    set({ 
      bookings: [...get().bookings, newBooking],
      isLoading: false 
    });
    
    return true;
  },
  
  updateBookingStatus: async (bookingId, status) => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would be an API call
    const updatedBookings = get().bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status } : booking
    );
    
    set({ bookings: updatedBookings, isLoading: false });
    return true;
  },
  
  getUserBookings: () => {
    const user = useAuthStore.getState().user;
    if (!user) return [];
    
    return get().bookings.filter(booking => booking.renterId === user.id);
  },
  
  getHostBookings: () => {
    const user = useAuthStore.getState().user;
    if (!user) return [];
    
    return get().bookings.filter(booking => booking.hostId === user.id);
  }
}));