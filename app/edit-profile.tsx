import React, { useState } from "react";
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform,
  Alert
} from "react-native";
import { useRouter } from "expo-router";
import { Camera, X } from "lucide-react-native";
import { useAuthStore } from "@/store/auth-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import Button from "@/components/Button";

export default function EditProfileScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  
  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [isLoading, setIsLoading] = useState(false);
  
  const handleChangePhoto = () => {
    Alert.alert(
      "Change Profile Photo",
      "This is a placeholder. In a real app, this would open the image picker.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "OK",
          onPress: () => {
            // Placeholder - would normally open image picker
            setAvatar("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80");
          },
        },
      ]
    );
  };
  
  const handleRemovePhoto = () => {
    Alert.alert(
      "Remove Profile Photo",
      "Are you sure you want to remove your profile photo?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Remove",
          onPress: () => {
            setAvatar("");
          },
          style: "destructive",
        },
      ]
    );
  };
  
  const handleSaveChanges = () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        "Success",
        "Profile updated successfully!",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ]
      );
    }, 1000);
  };
  
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={typography.h2}>Edit Profile</Text>
        <Text style={styles.subtitle}>
          Update your personal information
        </Text>
        
        <View style={styles.photoSection}>
          <View style={styles.avatarContainer}>
            {avatar ? (
              <>
                <Image source={{ uri: avatar }} style={styles.avatar} />
                <TouchableOpacity 
                  style={styles.removePhotoButton}
                  onPress={handleRemovePhoto}
                >
                  <X size={16} color={colors.background} />
                </TouchableOpacity>
              </>
            ) : (
              <View style={styles.placeholderAvatar}>
                <Text style={styles.placeholderText}>
                  {name.charAt(0).toUpperCase()}
                </Text>
              </View>
            )}
          </View>
          
          <Button
            title="Change Photo"
            variant="outline"
            onPress={handleChangePhoto}
            style={styles.changePhotoButton}
            icon={<Camera size={18} color={colors.primary} />}
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Display Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
          />
        </View>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Bio</Text>
          <TextInput
            style={styles.textArea}
            value={bio}
            onChangeText={setBio}
            placeholder="Tell others about yourself..."
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <Text style={styles.helperText}>
            This will be displayed on your public profile
          </Text>
        </View>
        
        <Button
          title="Save Changes"
          onPress={handleSaveChanges}
          loading={isLoading}
          disabled={isLoading || !name.trim()}
          fullWidth
          style={styles.saveButton}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  subtitle: {
    ...typography.body,
    color: colors.textLight,
    marginTop: 8,
    marginBottom: 24,
  },
  photoSection: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatarContainer: {
    position: "relative",
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  placeholderAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary + "30",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    ...typography.h1,
    color: colors.primary,
  },
  removePhotoButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: colors.error,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: colors.background,
  },
  changePhotoButton: {
    paddingHorizontal: 16,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    ...typography.bodySmall,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  textArea: {
    height: 120,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingTop: 12,
    fontSize: 16,
  },
  helperText: {
    ...typography.caption,
    color: colors.textLight,
    marginTop: 4,
  },
  saveButton: {
    marginTop: 16,
  },
});