import React, { useEffect } from "react";
import { StyleSheet, View, Text, FlatList, Image, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { useListingsStore } from "@/store/listings-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import ListingCard from "@/components/ListingCard";
import Button from "@/components/Button";
import { StorageType } from "@/types";

export default function HomeScreen() {
  const router = useRouter();
  const { listings, fetchListings, isLoading } = useListingsStore();
  
  useEffect(() => {
    fetchListings();
  }, [fetchListings]);
  
  const featuredListings = listings.slice(0, 3);
  
  const storageTypes: StorageType[] = ["Loft", "Garage", "Shed", "Spare Room"];
  
  const handleStorageTypePress = (type: StorageType) => {
    router.push({
      pathname: "/search",
      params: { type },
    });
  };
  
  const renderStorageTypeItem = ({ item }: { item: StorageType }) => (
    <View style={styles.storageTypeItem}>
      <View style={styles.storageTypeImageContainer}>
        <Image 
          source={{ 
            uri: getStorageTypeImage(item) 
          }} 
          style={styles.storageTypeImage} 
        />
      </View>
      <Text style={styles.storageTypeText}>{item}</Text>
      <Button 
        title="Browse" 
        variant="outline" 
        onPress={() => handleStorageTypePress(item)}
        style={styles.browseButton}
        textStyle={styles.browseButtonText}
      />
    </View>
  );
  
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Text style={[typography.h1, styles.heroTitle]}>
          Find the perfect storage space
        </Text>
        <Text style={[typography.body, styles.heroSubtitle]}>
          Rent lofts, garages, sheds, and spare rooms from people in your area
        </Text>
        <Button 
          title="Start Searching" 
          onPress={() => router.push("/search")}
          fullWidth
          style={styles.heroButton}
        />
      </View>
      
      <Text style={[typography.h2, styles.sectionTitle]}>
        Browse by type
      </Text>
      <FlatList
        data={storageTypes}
        renderItem={renderStorageTypeItem}
        keyExtractor={(item) => item}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.storageTypesList}
      />
      
      <View style={styles.featuredSection}>
        <Text style={[typography.h2, styles.sectionTitle]}>
          Featured spaces
        </Text>
        {featuredListings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
        <Button 
          title="View All Listings" 
          variant="outline"
          onPress={() => router.push("/search")}
          fullWidth
          style={styles.viewAllButton}
        />
      </View>
      
      <View style={styles.hostSection}>
        <Text style={[typography.h2, styles.hostTitle]}>
          Have extra space?
        </Text>
        <Text style={[typography.body, styles.hostSubtitle]}>
          Earn money by renting out your unused storage space
        </Text>
        <Button 
          title="Become a Host" 
          variant="secondary"
          onPress={() => router.push("/create-listing")}
          fullWidth
          style={styles.hostButton}
        />
      </View>
    </ScrollView>
  );
}

function getStorageTypeImage(type: StorageType): string {
  switch (type) {
    case "Loft":
      return "https://images.unsplash.com/photo-1558882224-dda166733046?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80";
    case "Garage":
      return "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80";
    case "Shed":
      return "https://images.unsplash.com/photo-1501084291732-13b1ba8f0ebc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80";
    case "Spare Room":
      return "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80";
    default:
      return "https://images.unsplash.com/photo-1558882224-dda166733046?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80";
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    padding: 20,
    backgroundColor: colors.primary + "10", // 10% opacity
    borderRadius: 12,
    margin: 16,
    marginTop: 20,
  },
  heroTitle: {
    marginBottom: 8,
  },
  heroSubtitle: {
    marginBottom: 20,
    color: colors.textLight,
  },
  heroButton: {
    marginTop: 8,
  },
  sectionTitle: {
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 16,
  },
  storageTypesList: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  storageTypeItem: {
    width: 150,
    marginRight: 16,
    alignItems: "center",
  },
  storageTypeImageContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: "hidden",
    marginBottom: 8,
  },
  storageTypeImage: {
    width: "100%",
    height: "100%",
  },
  storageTypeText: {
    ...typography.body,
    fontWeight: "600",
    marginBottom: 8,
  },
  browseButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    minHeight: 36,
  },
  browseButtonText: {
    fontSize: 14,
  },
  featuredSection: {
    padding: 16,
  },
  viewAllButton: {
    marginTop: 8,
  },
  hostSection: {
    margin: 16,
    padding: 20,
    backgroundColor: colors.secondary + "20", // 20% opacity
    borderRadius: 12,
    marginBottom: 32,
  },
  hostTitle: {
    marginBottom: 8,
  },
  hostSubtitle: {
    marginBottom: 20,
    color: colors.textLight,
  },
  hostButton: {
    marginTop: 8,
  },
});