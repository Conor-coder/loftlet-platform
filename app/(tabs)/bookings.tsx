import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, FlatList, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useBookingsStore } from "@/store/bookings-store";
import { useAuthStore } from "@/store/auth-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import BookingItem from "@/components/BookingItem";
import Button from "@/components/Button";

export default function BookingsScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { fetchBookings, getUserBookings, getHostBookings, isLoading } = useBookingsStore();
  const [activeTab, setActiveTab] = useState<"renter" | "host">("renter");
  
  useEffect(() => {
    if (isAuthenticated) {
      fetchBookings();
    }
  }, [isAuthenticated, fetchBookings]);
  
  if (!isAuthenticated) {
    return (
      <View style={styles.authContainer}>
        <Text style={typography.h2}>Sign in to view bookings</Text>
        <Text style={[typography.body, styles.authText]}>
          You need to be signed in to view your bookings
        </Text>
        <Button 
          title="Log In" 
          onPress={() => router.push("/auth/login")}
          style={styles.authButton}
        />
        <Button 
          title="Sign Up" 
          variant="outline"
          onPress={() => router.push("/auth/signup")}
          style={styles.authButton}
        />
      </View>
    );
  }
  
  const userBookings = getUserBookings();
  const hostBookings = getHostBookings();
  
  const displayedBookings = activeTab === "renter" ? userBookings : hostBookings;
  
  return (
    <View style={styles.container}>
      <View style={styles.tabsContainer}>
        <Pressable
          style={[styles.tab, activeTab === "renter" && styles.activeTab]}
          onPress={() => setActiveTab("renter")}
        >
          <Text 
            style={[
              styles.tabText, 
              activeTab === "renter" && styles.activeTabText
            ]}
          >
            Your Bookings
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === "host" && styles.activeTab]}
          onPress={() => setActiveTab("host")}
        >
          <Text 
            style={[
              styles.tabText, 
              activeTab === "host" && styles.activeTabText
            ]}
          >
            Hosting
          </Text>
        </Pressable>
      </View>
      
      <FlatList
        data={displayedBookings}
        renderItem={({ item }) => (
          <BookingItem booking={item} isHost={activeTab === "host"} />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={typography.h3}>
              {activeTab === "renter" 
                ? "No bookings yet" 
                : "No hosting bookings yet"}
            </Text>
            <Text style={[typography.body, styles.emptyText]}>
              {activeTab === "renter"
                ? "When you book storage spaces, they will appear here"
                : "When people book your storage spaces, they will appear here"}
            </Text>
            {activeTab === "renter" ? (
              <Button 
                title="Find Storage Space" 
                onPress={() => router.push("/search")}
                style={styles.actionButton}
              />
            ) : (
              <Button 
                title="Create a Listing" 
                onPress={() => router.push("/create-listing")}
                style={styles.actionButton}
              />
            )}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  tabsContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary,
  },
  tabText: {
    ...typography.body,
    color: colors.textLight,
  },
  activeTabText: {
    color: colors.primary,
    fontWeight: "600",
  },
  listContainer: {
    padding: 16,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyText: {
    color: colors.textLight,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 24,
  },
  actionButton: {
    marginTop: 16,
  },
  authContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  authText: {
    color: colors.textLight,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 24,
  },
  authButton: {
    marginTop: 12,
    width: "100%",
  },
});