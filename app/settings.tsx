import React, { useState } from "react";
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  Switch, 
  TouchableOpacity, 
  Alert 
} from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight, User, Bell, Trash2 } from "lucide-react-native";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import Button from "@/components/Button";

export default function SettingsScreen() {
  const router = useRouter();
  
  // Notification preferences state
  const [notificationPreferences, setNotificationPreferences] = useState({
    messages: true,
    bookings: true,
    marketing: false,
  });
  
  const toggleSwitch = (key: keyof typeof notificationPreferences) => {
    setNotificationPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };
  
  const handleEditProfile = () => {
    router.push("/edit-profile");
  };
  
  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "This feature is currently disabled. In a real app, this would permanently delete your account.",
      [{ text: "OK" }]
    );
  };
  
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        
        <TouchableOpacity 
          style={styles.settingItem} 
          onPress={handleEditProfile}
        >
          <View style={styles.settingIconContainer}>
            <User size={20} color={colors.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Edit Profile</Text>
            <Text style={styles.settingDescription}>
              Update your personal information
            </Text>
          </View>
          <ChevronRight size={20} color={colors.textLight} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Bell size={20} color={colors.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Messages</Text>
            <Text style={styles.settingDescription}>
              Receive notifications for new messages
            </Text>
          </View>
          <Switch
            trackColor={{ false: colors.border, true: colors.primary + "80" }}
            thumbColor={notificationPreferences.messages ? colors.primary : colors.textLight}
            onValueChange={() => toggleSwitch("messages")}
            value={notificationPreferences.messages}
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Bell size={20} color={colors.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Bookings</Text>
            <Text style={styles.settingDescription}>
              Receive notifications for booking updates
            </Text>
          </View>
          <Switch
            trackColor={{ false: colors.border, true: colors.primary + "80" }}
            thumbColor={notificationPreferences.bookings ? colors.primary : colors.textLight}
            onValueChange={() => toggleSwitch("bookings")}
            value={notificationPreferences.bookings}
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingIconContainer}>
            <Bell size={20} color={colors.primary} />
          </View>
          <View style={styles.settingContent}>
            <Text style={styles.settingTitle}>Marketing</Text>
            <Text style={styles.settingDescription}>
              Receive promotional offers and updates
            </Text>
          </View>
          <Switch
            trackColor={{ false: colors.border, true: colors.primary + "80" }}
            thumbColor={notificationPreferences.marketing ? colors.primary : colors.textLight}
            onValueChange={() => toggleSwitch("marketing")}
            value={notificationPreferences.marketing}
          />
        </View>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Danger Zone</Text>
        
        <Button
          title="Delete My Account"
          variant="outline"
          onPress={handleDeleteAccount}
          disabled={true}
          style={styles.deleteButton}
          textStyle={{ color: colors.error }}
          icon={<Trash2 size={18} color={colors.error} />}
        />
        <Text style={styles.dangerText}>
          This action is currently disabled. Deleting your account will permanently remove all your data.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  section: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border + "50",
  },
  settingIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary + "10",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    ...typography.body,
    fontWeight: "600",
  },
  settingDescription: {
    ...typography.bodySmall,
    color: colors.textLight,
  },
  deleteButton: {
    borderColor: colors.error,
    marginBottom: 12,
  },
  dangerText: {
    ...typography.caption,
    color: colors.textLight,
    textAlign: "center",
  },
});