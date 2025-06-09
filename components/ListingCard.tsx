import React from "react";
import { StyleSheet, View, Text, Pressable, Image } from "react-native";
import { useRouter } from "expo-router";
import { MapPin } from "lucide-react-native";
import { Listing } from "@/types";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";

type ListingCardProps = {
  listing: Listing;
  compact?: boolean;
};

export default function ListingCard({ listing, compact = false }: ListingCardProps) {
  const router = useRouter();
  
  const handlePress = () => {
    router.push(`/listing/${listing.id}`);
  };
  
  return (
    <Pressable 
      style={[styles.container, compact && styles.compactContainer]} 
      onPress={handlePress}
    >
      <Image 
        source={{ uri: listing.images[0] }} 
        style={[styles.image, compact && styles.compactImage]} 
        resizeMode="cover"
      />
      <View style={styles.content}>
        <View style={styles.typeContainer}>
          <Text style={styles.type}>{listing.type}</Text>
        </View>
        <Text 
          style={[typography.h4, compact && styles.compactTitle]} 
          numberOfLines={1}
        >
          {listing.title}
        </Text>
        <View style={styles.locationRow}>
          <MapPin size={16} color={colors.textLight} />
          <Text style={[typography.bodySmall, styles.location]} numberOfLines={1}>
            {listing.location}
          </Text>
        </View>
        <Text style={styles.price}>
          £{listing.price}/{listing.priceUnit}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  compactContainer: {
    flexDirection: "row",
    height: 100,
  },
  image: {
    height: 180,
    width: "100%",
  },
  compactImage: {
    height: "100%",
    width: 100,
  },
  content: {
    padding: 12,
    flex: 1,
  },
  typeContainer: {
    backgroundColor: colors.primary + "20", // 20% opacity
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: "flex-start",
    marginBottom: 8,
  },
  type: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: "600",
  },
  compactTitle: {
    fontSize: 16,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 8,
  },
  location: {
    marginLeft: 4,
    flex: 1,
  },
  price: {
    ...typography.body,
    fontWeight: "700",
    color: colors.primary,
  },
});