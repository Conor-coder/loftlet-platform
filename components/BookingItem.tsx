import React from "react";
import { StyleSheet, View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { Calendar } from "lucide-react-native";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import { Booking } from "@/types";
import { formatDate } from "@/utils/date-utils";
import { useListingsStore } from "@/store/listings-store";

type BookingItemProps = {
  booking: Booking;
  isHost?: boolean;
};

export default function BookingItem({ booking, isHost = false }: BookingItemProps) {
  const router = useRouter();
  const { getListingById } = useListingsStore();
  
  const listing = getListingById(booking.listingId);
  
  if (!listing) return null;
  
  const handlePress = () => {
    router.push(`/bookings/${booking.id}`);
  };
  
  const getStatusColor = () => {
    switch (booking.status) {
      case "confirmed":
        return colors.success;
      case "pending":
        return colors.secondary;
      case "cancelled":
        return colors.error;
      default:
        return colors.textLight;
    }
  };
  
  return (
    <Pressable style={styles.container} onPress={handlePress}>
      <View style={styles.header}>
        <Text style={typography.h4} numberOfLines={1}>
          {listing.title}
        </Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + "20" }]}>
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </Text>
        </View>
      </View>
      
      <View style={styles.dateRow}>
        <Calendar size={16} color={colors.textLight} />
        <Text style={styles.dateText}>
          {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
        </Text>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.price}>
          Total: £{booking.totalPrice}
        </Text>
        <Text style={styles.role}>
          {isHost ? "You are hosting" : "You are renting"}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusText: {
    ...typography.caption,
    fontWeight: "600",
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  dateText: {
    ...typography.body,
    marginLeft: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    ...typography.body,
    fontWeight: "700",
    color: colors.primary,
  },
  role: {
    ...typography.bodySmall,
    color: colors.textLight,
  },
});