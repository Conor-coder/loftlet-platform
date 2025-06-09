import React, { useState } from "react";
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform,
  TouchableOpacity,
  Alert,
  Image
} from "react-native";
import { useRouter } from "expo-router";
import { useAuthStore } from "@/store/auth-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import Button from "@/components/Button";
import { StorageType } from "@/types";
import { Plus, X } from "lucide-react-native";

export default function CreateListingScreen() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<StorageType>("Loft");
  const [price, setPrice] = useState("");
  const [priceUnit, setPriceUnit] = useState<"week" | "month">("week");
  const [location, setLocation] = useState("");
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const [height, setHeight] = useState("");
  const [sizeUnit, setSizeUnit] = useState<"m" | "ft">("m");
  const [features, setFeatures] = useState<string[]>([]);
  const [newFeature, setNewFeature] = useState("");
  const [images, setImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1558882224-dda166733046?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
  ]);
  
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  if (!isAuthenticated) {
    router.replace("/auth/login");
    return null;
  }
  
  const storageTypes: StorageType[] = ["Loft", "Garage", "Shed", "Spare Room"];
  
  const validate = () => {
    const newErrors: {[key: string]: string} = {};
    
    if (!title) newErrors.title = "Title is required";
    if (!description) newErrors.description = "Description is required";
    if (!price) newErrors.price = "Price is required";
    else if (isNaN(Number(price))) newErrors.price = "Price must be a number";
    if (!location) newErrors.location = "Location is required";
    if (!width) newErrors.width = "Width is required";
    else if (isNaN(Number(width))) newErrors.width = "Width must be a number";
    if (!length) newErrors.length = "Length is required";
    else if (isNaN(Number(length))) newErrors.length = "Length must be a number";
    if (!height) newErrors.height = "Height is required";
    else if (isNaN(Number(height))) newErrors.height = "Height must be a number";
    if (images.length === 0) newErrors.images = "At least one image is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleAddFeature = () => {
    if (!newFeature.trim()) return;
    
    setFeatures([...features, newFeature.trim()]);
    setNewFeature("");
  };
  
  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };
  
  const handleAddImage = () => {
    // In a real app, this would open an image picker
    Alert.alert(
      "Add Image",
      "In a real app, this would open an image picker. For this demo, a placeholder image has been added.",
      [
        {
          text: "OK",
          onPress: () => {
            // Add a placeholder image
            setImages([
              ...images,
              "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1349&q=80"
            ]);
          },
        },
      ]
    );
  };
  
  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };
  
  const handleSubmit = () => {
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      
      Alert.alert(
        "Success",
        "Your listing has been created successfully!",
        [
          {
            text: "OK",
            onPress: () => router.replace("/profile"),
          },
        ]
      );
    }, 1500);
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
        <Text style={typography.h2}>Create a New Listing</Text>
        <Text style={styles.subtitle}>
          Fill in the details about your storage space
        </Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Information</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Title</Text>
            <TextInput
              style={[styles.input, errors.title && styles.inputError]}
              value={title}
              onChangeText={setTitle}
              placeholder="e.g., Spacious Loft Storage in City Centre"
              maxLength={50}
            />
            {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}
          </View>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.textArea, errors.description && styles.inputError]}
              value={description}
              onChangeText={setDescription}
              placeholder="Describe your storage space in detail..."
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
            {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
          </View>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Storage Type</Text>
            <View style={styles.typeContainer}>
              {storageTypes.map((storageType) => (
                <TouchableOpacity
                  key={storageType}
                  style={[
                    styles.typeButton,
                    type === storageType && styles.activeTypeButton
                  ]}
                  onPress={() => setType(storageType)}
                >
                  <Text 
                    style={[
                      styles.typeButtonText,
                      type === storageType && styles.activeTypeButtonText
                    ]}
                  >
                    {storageType}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Address</Text>
            <TextInput
              style={[styles.input, errors.location && styles.inputError]}
              value={location}
              onChangeText={setLocation}
              placeholder="e.g., Manchester, M14 5SZ"
            />
            {errors.location && <Text style={styles.errorText}>{errors.location}</Text>}
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Size & Pricing</Text>
          
          <View style={styles.row}>
            <View style={[styles.inputContainer, styles.halfInput]}>
              <Text style={styles.label}>Price</Text>
              <TextInput
                style={[styles.input, errors.price && styles.inputError]}
                value={price}
                onChangeText={setPrice}
                placeholder="e.g., 50"
                keyboardType="numeric"
              />
              {errors.price && <Text style={styles.errorText}>{errors.price}</Text>}
            </View>
            
            <View style={[styles.inputContainer, styles.halfInput]}>
              <Text style={styles.label}>Per</Text>
              <View style={styles.segmentedControl}>
                <TouchableOpacity
                  style={[
                    styles.segment,
                    priceUnit === "week" && styles.activeSegment
                  ]}
                  onPress={() => setPriceUnit("week")}
                >
                  <Text 
                    style={[
                      styles.segmentText,
                      priceUnit === "week" && styles.activeSegmentText
                    ]}
                  >
                    Week
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.segment,
                    priceUnit === "month" && styles.activeSegment
                  ]}
                  onPress={() => setPriceUnit("month")}
                >
                  <Text 
                    style={[
                      styles.segmentText,
                      priceUnit === "month" && styles.activeSegmentText
                    ]}
                  >
                    Month
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
          
          <Text style={[styles.label, styles.sizeLabel]}>Dimensions</Text>
          <View style={styles.row}>
            <View style={[styles.inputContainer, styles.thirdInput]}>
              <Text style={styles.smallLabel}>Width</Text>
              <TextInput
                style={[styles.input, errors.width && styles.inputError]}
                value={width}
                onChangeText={setWidth}
                placeholder="e.g., 3"
                keyboardType="numeric"
              />
              {errors.width && <Text style={styles.errorText}>{errors.width}</Text>}
            </View>
            
            <View style={[styles.inputContainer, styles.thirdInput]}>
              <Text style={styles.smallLabel}>Length</Text>
              <TextInput
                style={[styles.input, errors.length && styles.inputError]}
                value={length}
                onChangeText={setLength}
                placeholder="e.g., 4"
                keyboardType="numeric"
              />
              {errors.length && <Text style={styles.errorText}>{errors.length}</Text>}
            </View>
            
            <View style={[styles.inputContainer, styles.thirdInput]}>
              <Text style={styles.smallLabel}>Height</Text>
              <TextInput
                style={[styles.input, errors.height && styles.inputError]}
                value={height}
                onChangeText={setHeight}
                placeholder="e.g., 2"
                keyboardType="numeric"
              />
              {errors.height && <Text style={styles.errorText}>{errors.height}</Text>}
            </View>
          </View>
          
          <View style={styles.unitSelector}>
            <Text style={styles.unitLabel}>Unit:</Text>
            <TouchableOpacity
              style={[
                styles.unitButton,
                sizeUnit === "m" && styles.activeUnitButton
              ]}
              onPress={() => setSizeUnit("m")}
            >
              <Text 
                style={[
                  styles.unitButtonText,
                  sizeUnit === "m" && styles.activeUnitButtonText
                ]}
              >
                Meters
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.unitButton,
                sizeUnit === "ft" && styles.activeUnitButton
              ]}
              onPress={() => setSizeUnit("ft")}
            >
              <Text 
                style={[
                  styles.unitButtonText,
                  sizeUnit === "ft" && styles.activeUnitButtonText
                ]}
              >
                Feet
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Features</Text>
          <Text style={styles.featureHelp}>
            Add features like "24/7 Access", "Climate Controlled", etc.
          </Text>
          
          <View style={styles.featureInputContainer}>
            <TextInput
              style={styles.featureInput}
              value={newFeature}
              onChangeText={setNewFeature}
              placeholder="Add a feature..."
            />
            <TouchableOpacity 
              style={styles.addFeatureButton}
              onPress={handleAddFeature}
              disabled={!newFeature.trim()}
            >
              <Plus size={20} color={colors.background} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.featuresList}>
            {features.map((feature, index) => (
              <View key={index} style={styles.featureTag}>
                <Text style={styles.featureTagText}>{feature}</Text>
                <TouchableOpacity 
                  style={styles.removeFeatureButton}
                  onPress={() => handleRemoveFeature(index)}
                >
                  <X size={14} color={colors.textLight} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Images</Text>
          
          <View style={styles.imagesContainer}>
            {images.map((image, index) => (
              <View key={index} style={styles.imageContainer}>
                <Image source={{ uri: image }} style={styles.image} />
                <TouchableOpacity 
                  style={styles.removeImageButton}
                  onPress={() => handleRemoveImage(index)}
                >
                  <X size={16} color={colors.background} />
                </TouchableOpacity>
              </View>
            ))}
            
            <TouchableOpacity 
              style={styles.addImageButton}
              onPress={handleAddImage}
            >
              <Plus size={24} color={colors.primary} />
              <Text style={styles.addImageText}>Add Image</Text>
            </TouchableOpacity>
          </View>
          {errors.images && <Text style={styles.errorText}>{errors.images}</Text>}
        </View>
        
        <Button
          title="Create Listing"
          onPress={handleSubmit}
          loading={isSubmitting}
          disabled={isSubmitting}
          fullWidth
          style={styles.submitButton}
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
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    ...typography.bodySmall,
    fontWeight: "600",
    marginBottom: 8,
  },
  smallLabel: {
    ...typography.caption,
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
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    ...typography.caption,
    color: colors.error,
    marginTop: 4,
  },
  typeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  typeButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
    marginBottom: 8,
  },
  activeTypeButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  typeButtonText: {
    ...typography.bodySmall,
    color: colors.text,
  },
  activeTypeButtonText: {
    color: colors.background,
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  halfInput: {
    width: "48%",
  },
  thirdInput: {
    width: "31%",
  },
  segmentedControl: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    overflow: "hidden",
    height: 48,
  },
  segment: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  activeSegment: {
    backgroundColor: colors.primary,
  },
  segmentText: {
    ...typography.body,
    color: colors.text,
  },
  activeSegmentText: {
    color: colors.background,
    fontWeight: "600",
  },
  sizeLabel: {
    marginTop: 16,
  },
  unitSelector: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  unitLabel: {
    ...typography.bodySmall,
    marginRight: 8,
  },
  unitButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  activeUnitButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  unitButtonText: {
    ...typography.caption,
    color: colors.text,
  },
  activeUnitButtonText: {
    color: colors.background,
    fontWeight: "600",
  },
  featureHelp: {
    ...typography.bodySmall,
    color: colors.textLight,
    marginBottom: 16,
  },
  featureInputContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },
  featureInput: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    marginRight: 8,
  },
  addFeatureButton: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  featuresList: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  featureTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  featureTagText: {
    ...typography.bodySmall,
    marginRight: 4,
  },
  removeFeatureButton: {
    padding: 2,
  },
  imagesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  imageContainer: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  removeImageButton: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  addImageButton: {
    width: 100,
    height: 100,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  addImageText: {
    ...typography.caption,
    color: colors.primary,
    marginTop: 4,
  },
  submitButton: {
    marginTop: 16,
  },
});