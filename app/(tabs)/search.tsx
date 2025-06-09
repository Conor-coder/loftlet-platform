import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, FlatList, ActivityIndicator } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useListingsStore } from "@/store/listings-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import SearchBar from "@/components/SearchBar";
import FilterButton from "@/components/FilterButton";
import ListingCard from "@/components/ListingCard";
import { StorageType } from "@/types";

export default function SearchScreen() {
  const params = useLocalSearchParams<{ type?: StorageType }>();
  const { 
    listings, 
    filteredListings, 
    searchQuery, 
    activeFilters,
    setSearchQuery, 
    toggleFilter, 
    clearFilters,
    fetchListings, 
    isLoading 
  } = useListingsStore();
  
  useEffect(() => {
    fetchListings();
  }, [fetchListings]);
  
  useEffect(() => {
    if (params.type) {
      // If type is provided in URL params, set it as active filter
      if (!activeFilters.includes(params.type)) {
        toggleFilter(params.type);
      }
    }
  }, [params.type, activeFilters, toggleFilter]);
  
  const storageTypes: StorageType[] = ["Loft", "Garage", "Shed", "Spare Room"];
  
  const handleSearch = () => {
    // Search is already handled by the store when query changes
  };
  
  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmit={handleSearch}
          placeholder="Search by location or keyword..."
        />
      </View>
      
      <View style={styles.filtersContainer}>
        <FlatList
          data={storageTypes}
          renderItem={({ item }) => (
            <FilterButton
              type={item}
              active={activeFilters.includes(item)}
              onPress={() => toggleFilter(item)}
            />
          )}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>
      
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <>
          <View style={styles.resultsHeader}>
            <Text style={typography.body}>
              {filteredListings.length} {filteredListings.length === 1 ? "result" : "results"}
            </Text>
            {activeFilters.length > 0 && (
              <Text 
                style={styles.clearFilters}
                onPress={clearFilters}
              >
                Clear filters
              </Text>
            )}
          </View>
          
          <FlatList
            data={filteredListings}
            renderItem={({ item }) => <ListingCard listing={item} />}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listingsContainer}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={typography.h3}>No listings found</Text>
                <Text style={[typography.body, styles.emptyText]}>
                  Try adjusting your search or filters
                </Text>
              </View>
            }
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
    backgroundColor: colors.background,
  },
  filtersContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  clearFilters: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: "600",
  },
  listingsContainer: {
    padding: 16,
    paddingTop: 8,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  emptyText: {
    color: colors.textLight,
    textAlign: "center",
    marginTop: 8,
  },
});