import { create } from "zustand";
import { Listing, StorageType } from "@/types";
import { mockListings } from "@/mocks/listings";

interface ListingsState {
  listings: Listing[];
  filteredListings: Listing[];
  searchQuery: string;
  activeFilters: StorageType[];
  isLoading: boolean;
  
  setSearchQuery: (query: string) => void;
  toggleFilter: (filter: StorageType) => void;
  clearFilters: () => void;
  fetchListings: () => Promise<void>;
  getListingById: (id: string) => Listing | undefined;
  getListingsByHostId: (hostId: string) => Listing[];
}

export const useListingsStore = create<ListingsState>((set, get) => ({
  listings: [],
  filteredListings: [],
  searchQuery: "",
  activeFilters: [],
  isLoading: false,
  
  setSearchQuery: (query) => {
    set({ searchQuery: query });
    const { listings, activeFilters } = get();
    
    // Apply search and filters
    const filtered = listings.filter(listing => {
      const matchesSearch = query === "" || 
        listing.title.toLowerCase().includes(query.toLowerCase()) ||
        listing.location.toLowerCase().includes(query.toLowerCase()) ||
        listing.description.toLowerCase().includes(query.toLowerCase());
      
      const matchesFilter = activeFilters.length === 0 || 
        activeFilters.includes(listing.type);
      
      return matchesSearch && matchesFilter;
    });
    
    set({ filteredListings: filtered });
  },
  
  toggleFilter: (filter) => {
    const { activeFilters } = get();
    let newFilters: StorageType[];
    
    if (activeFilters.includes(filter)) {
      newFilters = activeFilters.filter(f => f !== filter);
    } else {
      newFilters = [...activeFilters, filter];
    }
    
    set({ activeFilters: newFilters });
    
    // Re-apply search with new filters
    get().setSearchQuery(get().searchQuery);
  },
  
  clearFilters: () => {
    set({ activeFilters: [] });
    get().setSearchQuery(get().searchQuery);
  },
  
  fetchListings: async () => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // In a real app, this would be an API call
    set({ 
      listings: mockListings, 
      filteredListings: mockListings,
      isLoading: false 
    });
  },
  
  getListingById: (id) => {
    return get().listings.find(listing => listing.id === id);
  },
  
  getListingsByHostId: (hostId) => {
    return get().listings.filter(listing => listing.hostId === hostId);
  }
}));