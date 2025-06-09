import React, { useEffect, useState } from "react";
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  Alert, 
  ActivityIndicator 
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Calendar, MapPin, Clock, CheckCircle, XCircle } from "lucide-react-native";
import { useBookingsStore } from "@/store/bookings-store";
import { useListingsStore } from "@/store/listings-store";
import { useAuthStore } from "@/store/auth-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import Button from "@/components/Button";
import { formatDate } from "@/utils/date-utils";
import { mockUsers } from "@/mocks/users";

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { bookings, updateBookingStatus, isLoading } = useBookingsStore();
  const { getListingById } = useListingsStore();
  const { user } = useAuthStore();
  
  const [booking, setBooking] = useState<any>(null);
  const [listing, setListing] = useState<any>(null);
  const [host, setHost] = useState<any>(null);
  const [renter, setRenter] = useState<any>(null);
  
  useEffect(() => {
    // Find booking
    const foundBooking = bookings.find(b => b.id === id);
    if (foundBooking) {
      setBooking(foundBooking);
      
      // Get listing
      const foundListing = getListingById(foundBooking.listingId);
      if (foundListing) {
        setListing(foundListing);
      }
      
      // Get host and renter
      const foundHost = mockUsers.find(u => u.id === foundBooking.hostId);
      const foundRenter = mockUsers.find(u => u.id === foundBooking.renterId);
      
      if (foundHost) setHost(foundHost);
      if (foundRenter) setRenter(foundRenter);
    }
  }, [id, bookings, getListingById]);
  
  const isHost = user?.id === booking?.hostId;
  
  const handleApprove = async () => {
    if (!booking) return;
    
    Alert.alert(
      "Confirm Booking",
      "Are you sure you want to approve this booking?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Approve",
          onPress: async () => {
            const success = await updateBookingStatus(booking.id, "confirmed");
            if (success) {
              Alert.alert("Success", "Booking has been approved!");
            }
          },
        },
      ]
    );
  };
  
  const handleCancel = async () => {
    if (!booking) return;
    
    Alert.alert(
      "Cancel Booking",
      "Are you sure you want to cancel this booking?",
      [
        {
          text: "No",
          style: "cancel",
        },
        {
          text: "Yes, Cancel",
          onPress: async () => {
            const success = await updateBookingStatus(booking.id, "cancelled");
            if (success) {
              Alert.alert("Success", "Booking has been cancelled!");
            }
          },
          style: "destructive",
        },
      ]
    );
  };
  
  const handleMessage = () => {
    if (!booking) return;
    
    // Navigate to messages with the other party
    const otherUserId = isHost ? booking.renterId : booking.hostId;
    
    router.push({
      pathname: "/messages",
      params: { 
        listingId: booking.listingId, 
        userId: otherUserId 
      }
    });
  };
  
  if (isLoading || !booking || !listing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={[
          styles.statusBadge, 
          { backgroundColor: getStatusColor(booking.status) + "20" }
        ]}>
          <Text style={[styles.statusText, { color: getStatusColor(booking.status) }]}>
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </Text>
        </View>
        <Text style={typography.h2}>{listing.title}</Text>
        <Text style={styles.bookingId}>Booking #{booking.id.substring(1)}</Text>
      </View>
      
      <View style={styles.section}>
        <View style={styles.infoRow}>
          <Calendar size={20} color={colors.textLight} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Booking Period</Text>
            <Text style={styles.infoValue}>
              {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
            </Text>
          </View>
        </View>
        
        <View style={styles.infoRow}>
          <MapPin size={20} color={colors.textLight} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Location</Text>
            <Text style={styles.infoValue}>{listing.location}</Text>
          </View>
        </View>
        
        <View style={styles.infoRow}>
          <Clock size={20} color={colors.textLight} />
          <View style={styles.infoContent}>
            <Text style={styles.infoLabel}>Booking Created</Text>
            <Text style={styles.infoValue}>{formatDate(booking.createdAt)}</Text>
          </View>
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={typography.h3}>Payment Details</Text>
        <View style={styles.paymentRow}>
          <Text style={styles.paymentLabel}>Price</Text>
          <Text style={styles.paymentValue}>
            £{listing.price}/{listing.priceUnit}
          </Text>
        </View>
        <View style={styles.paymentRow}>
          <Text style={styles.paymentLabel}>Total Amount</Text>
          <Text style={styles.paymentTotal}>£{booking.totalPrice}</Text>
        </View>
      </View>
      
      {isHost && booking.status === "pending" && (
        <View style={styles.actionSection}>
          <Button 
            title="Approve Booking" 
            onPress={handleApprove}
            icon={<CheckCircle size={18} color={colors.background} />}
            style={styles.approveButton}
          />
          <Button 
            title="Decline Booking" 
            variant="outline"
            onPress={handleCancel}
            icon={<XCircle size={18} color={colors.error} />}
            style={styles.declineButton}
            textStyle={{ color: colors.error }}
          />
        </View>
      )}
      
      {!isHost && booking.status === "pending" && (
        <View style={styles.actionSection}>
          <Button 
            title="Cancel Booking Request" 
            variant="outline"
            onPress={handleCancel}
            icon={<XCircle size={18} color={colors.error} />}
            style={styles.declineButton}
            textStyle={{ color: colors.error }}
          />
        </View>
      )}
      
      {(booking.status === "confirmed" || booking.status === "completed") && (
        <View style={styles.actionSection}>
          <Button 
            title={`Message ${isHost ? "Renter" : "Host"}`} 
            onPress={handleMessage}
            fullWidth
          />
        </View>
      )}
    </ScrollView>
  );
}

function getStatusColor(status: string): string {
  switch (status) {
    case "confirmed":
      return colors.success;
    case "pending":
      return colors.secondary;
    case "cancelled":
      return colors.error;
    default:
      return colors.textLight;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    alignSelf: "flex-start",
    marginBottom: 12,
  },
  statusText: {
    ...typography.bodySmall,
    fontWeight: "600",
  },
  bookingId: {
    ...typography.bodySmall,
    color: colors.textLight,
    marginTop: 8,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  infoContent: {
    marginLeft: 12,
    flex: 1,
  },
  infoLabel: {
    ...typography.bodySmall,
    color: colors.textLight,
    marginBottom: 4,
  },
  infoValue: {
    ...typography.body,
  },
  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  paymentLabel: {
    ...typography.body,
  },
  paymentValue: {
    ...typography.body,
  },
  paymentTotal: {
    ...typography.body,
    fontWeight: "700",
    color: colors.primary,
  },
  actionSection: {
    padding: 20,
  },
  approveButton: {
    marginBottom: 12,
  },
  declineButton: {
    borderColor: colors.error,
  },
});