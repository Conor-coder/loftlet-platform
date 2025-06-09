import React from "react";
import { StyleSheet, View, Text, Image, ScrollView, Pressable, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useAuthStore } from "@/store/auth-store";
import { useListingsStore } from "@/store/listings-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import Button from "@/components/Button";
import ListingCard from "@/components/ListingCard";
import { LogOut, Plus, Settings, MessageSquare, Calendar } from "lucide-react-native";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { getListingsByHostId } = useListingsStore();
  
  const userListings = user ? getListingsByHostId(user.id) : [];
  
  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Log Out",
          onPress: () => {
            logout();
            router.replace("/");
          },
          style: "destructive",
        },
      ]
    );
  };
  
  if (!isAuthenticated) {
    return (
      <View style={styles.authContainer}>
        <Text style={typography.h2}>Sign in to view your profile</Text>
        <Text style={[typography.body, styles.authText]}>
          Create an account to start renting or hosting storage spaces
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
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: user?.avatar }} 
          style={styles.avatar} 
        />
        <View style={styles.userInfo}>
          <Text style={typography.h2}>{user?.name}</Text>
          <Text style={styles.joinDate}>
            Member since {new Date(user?.joinedDate || "").toLocaleDateString("en-GB", {
              month: "long",
              year: "numeric",
            })}
          </Text>
        </View>
      </View>
      
      <View style={styles.actionsContainer}>
        <Pressable style={styles.actionButton} onPress={() => router.push("/messages")}>
          <MessageSquare size={24} color={colors.primary} />
          <Text style={styles.actionText}>Messages</Text>
        </Pressable>
        <Pressable style={styles.actionButton} onPress={() => router.push("/bookings")}>
          <Calendar size={24} color={colors.primary} />
          <Text style={styles.actionText}>Bookings</Text>
        </Pressable>
        <Pressable style={styles.actionButton} onPress={() => router.push("/settings")}>
          <Settings size={24} color={colors.primary} />
          <Text style={styles.actionText}>Settings</Text>
        </Pressable>
      </View>
      
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={typography.h3}>Your Listings</Text>
          <Button 
            title="Add New" 
            variant="outline"
            onPress={() => router.push("/create-listing")}
            style={styles.addButton}
            textStyle={styles.addButtonText}
            icon={<Plus size={16} color={colors.primary} />}
          />
        </View>
        
        {userListings.length > 0 ? (
          userListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} compact />
          ))
        ) : (
          <View style={styles.emptyListings}>
            <Text style={typography.body}>You don't have any listings yet</Text>
            <Button 
              title="Create Your First Listing" 
              onPress={() => router.push("/create-listing")}
              style={styles.createButton}
            />
          </View>
        )}
      </View>
      
      <Button 
        title="Log Out" 
        variant="outline"
        onPress={handleLogout}
        style={styles.logoutButton}
        icon={<LogOut size={18} color={colors.error} />}
        textStyle={{ color: colors.error }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  joinDate: {
    ...typography.bodySmall,
    color: colors.textLight,
    marginTop: 4,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  actionButton: {
    alignItems: "center",
  },
  actionText: {
    ...typography.bodySmall,
    marginTop: 8,
  },
  section: {
    padding: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  addButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    minHeight: 36,
    flexDirection: "row",
    alignItems: "center",
  },
  addButtonText: {
    fontSize: 14,
    marginLeft: 4,
  },
  emptyListings: {
    alignItems: "center",
    padding: 20,
    backgroundColor: colors.card,
    borderRadius: 8,
  },
  createButton: {
    marginTop: 16,
  },
  logoutButton: {
    margin: 20,
    marginTop: 0,
    borderColor: colors.error,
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