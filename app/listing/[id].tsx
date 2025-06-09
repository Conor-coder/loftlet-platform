import React from "react";
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  Image, 
  Pressable, 
  Linking, 
  Alert,
  useWindowDimensions,
  Platform
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { MapPin, Calendar, Ruler, ArrowRight } from "lucide-react-native";
import { useListingsStore } from "@/store/listings-store";
import { useAuthStore } from "@/store/auth-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import Button from "@/components/Button";

export default function ListingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { getListingById } = useListingsStore();
  const { isAuthenticated, user } = useAuthStore();
  
  const listing = getListingById(id);
  
  if (!listing) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={typography.h2}>Listing not found</Text>
        <Button 
          title="Go Back to Search" 
          onPress={() => router.push("/search")}
          style={styles.notFoundButton}
        />
      </View>
    );
  }
  
  const handleOpenMap = () => {
    const url = `https://www.google.com/maps?q=${listing.coordinates}`;
    Linking.canOpenURL(url).then(supported => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert("Error", "Cannot open Google Maps");
      }
    });
  };
  
  const handleContactHost = () => {
    if (!isAuthenticated) {
      Alert.alert(
        "Sign In Required",
        "You need to sign in to contact the host",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Sign In",
            onPress: () => router.push("/auth/login"),
          },
        ]
      );
      return;
    }
    
    if (user?.id === listing.hostId) {
      Alert.alert("Error", "You cannot book your own listing");
      return;
    }
    
    // Navigate to message screen or create a new conversation
    router.push({
      pathname: "/messages",
      params: { listingId: listing.id, hostId: listing.hostId }
    });
  };
  
  const handleBookNow = () => {
    if (!isAuthenticated) {
      Alert.alert(
        "Sign In Required",
        "You need to sign in to book this space",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Sign In",
            onPress: () => router.push("/auth/login"),
          },
        ]
      );
      return;
    }
    
    if (user?.id === listing.hostId) {
      Alert.alert("Error", "You cannot book your own listing");
      return;
    }
    
    Alert.alert(
      "Request to Book",
      "This will send a booking request to the host. Continue?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Continue",
          onPress: () => {
            // In a real app, this would navigate to a booking form
            Alert.alert("Success", "Booking request sent to host!");
          },
        },
      ]
    );
  };
  
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <ScrollView 
          horizontal 
          pagingEnabled 
          showsHorizontalScrollIndicator={false}
          style={styles.imageCarousel}
        >
          {listing.images.map((image, index) => (
            <Image 
              key={index} 
              source={{ uri: image }} 
              style={[styles.image, { width }]} 
              resizeMode="cover"
            />
          ))}
        </ScrollView>
        
        <View style={styles.content}>
          <View style={styles.typeContainer}>
            <Text style={styles.type}>{listing.type}</Text>
          </View>
          
          <Text style={typography.h1}>{listing.title}</Text>
          
          <Pressable style={styles.locationContainer} onPress={handleOpenMap}>
            <MapPin size={18} color={colors.primary} />
            <Text style={styles.location}>{listing.location}</Text>
            <ArrowRight size={16} color={colors.primary} />
          </Pressable>
          
          <View style={styles.priceContainer}>
            <Text style={styles.price}>
              £{listing.price}
              <Text style={styles.priceUnit}>/{listing.priceUnit}</Text>
            </Text>
          </View>
          
          <View style={styles.section}>
            <Text style={typography.h3}>Description</Text>
            <Text style={styles.description}>{listing.description}</Text>
          </View>
          
          <View style={styles.section}>
            <Text style={typography.h3}>Size</Text>
            <View style={styles.sizeContainer}>
              <Ruler size={20} color={colors.textLight} />
              <Text style={styles.sizeText}>
                {listing.size.width} × {listing.size.length} × {listing.size.height} {listing.size.unit}
              </Text>
            </View>
          </View>
          
          <View style={styles.section}>
            <Text style={typography.h3}>Features</Text>
            <View style={styles.featuresContainer}>
              {listing.features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>
          
          <View style={styles.section}>
            <Text style={typography.h3}>Location</Text>
            <Text style={styles.locationText}>{listing.location}</Text>
            <Button 
              title="View on Google Maps" 
              variant="outline"
              onPress={handleOpenMap}
              style={styles.mapButton}
              icon={<MapPin size={16} color={colors.primary} />}
            />
          </View>
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <Button 
          title="Contact Host" 
          variant="outline"
          onPress={handleContactHost}
          style={styles.contactButton}
        />
        <Button 
          title="Request to Book" 
          onPress={handleBookNow}
          style={styles.bookButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  imageCarousel: {
    height: 300,
  },
  image: {
    height: 300,
  },
  content: {
    padding: 20,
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
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    marginBottom: 16,
  },
  location: {
    ...typography.body,
    color: colors.primary,
    marginLeft: 4,
    marginRight: 4,
    flex: 1,
  },
  priceContainer: {
    marginBottom: 24,
  },
  price: {
    ...typography.h2,
    color: colors.primary,
  },
  priceUnit: {
    ...typography.body,
    color: colors.textLight,
  },
  section: {
    marginBottom: 24,
  },
  description: {
    ...typography.body,
    marginTop: 8,
    lineHeight: 22,
  },
  sizeContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  sizeText: {
    ...typography.body,
    marginLeft: 8,
  },
  featuresContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 8,
  },
  featureItem: {
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  featureText: {
    ...typography.bodySmall,
  },
  locationText: {
    ...typography.body,
    marginTop: 8,
    marginBottom: 12,
  },
  mapButton: {
    alignSelf: "flex-start",
  },
  footer: {
    flexDirection: "row",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
    ...Platform.select({
      ios: {
        paddingBottom: 24, // Add extra padding for iOS
      },
    }),
  },
  contactButton: {
    flex: 1,
    marginRight: 8,
  },
  bookButton: {
    flex: 1,
    marginLeft: 8,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  notFoundButton: {
    marginTop: 20,
  },
});