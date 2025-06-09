import React from "react";
import { StyleSheet, Text, Pressable } from "react-native";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import { StorageType } from "@/types";

type FilterButtonProps = {
  type: StorageType;
  active: boolean;
  onPress: () => void;
};

export default function FilterButton({ type, active, onPress }: FilterButtonProps) {
  return (
    <Pressable
      style={[styles.button, active && styles.activeButton]}
      onPress={onPress}
    >
      <Text style={[styles.text, active && styles.activeText]}>
        {type}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  activeButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  text: {
    ...typography.bodySmall,
    color: colors.text,
  },
  activeText: {
    color: colors.background,
    fontWeight: "600",
  },
});