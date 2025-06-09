import React from "react";
import { StyleSheet, View, Text, Image, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import { Conversation } from "@/types";
import { formatRelativeTime } from "@/utils/date-utils";
import { mockUsers } from "@/mocks/users";
import { useAuthStore } from "@/store/auth-store";

type ConversationItemProps = {
  conversation: Conversation;
};

export default function ConversationItem({ conversation }: ConversationItemProps) {
  const router = useRouter();
  const { user } = useAuthStore();
  
  // Get the other participant
  const otherParticipantId = conversation.participants.find(id => id !== user?.id);
  const otherUser = mockUsers.find(u => u.id === otherParticipantId);
  
  if (!otherUser) return null;
  
  const handlePress = () => {
    router.push(`/messages/${conversation.id}`);
  };
  
  return (
    <Pressable style={styles.container} onPress={handlePress}>
      <Image source={{ uri: otherUser.avatar }} style={styles.avatar} />
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={typography.h4} numberOfLines={1}>
            {otherUser.name}
          </Text>
          <Text style={styles.time}>
            {formatRelativeTime(conversation.lastMessage.timestamp)}
          </Text>
        </View>
        <Text style={styles.message} numberOfLines={2}>
          {conversation.lastMessage.text}
        </Text>
      </View>
      {conversation.unreadCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{conversation.unreadCount}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  time: {
    ...typography.caption,
    color: colors.textLight,
  },
  message: {
    ...typography.body,
    color: colors.textLight,
  },
  badge: {
    backgroundColor: colors.primary,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  badgeText: {
    ...typography.caption,
    color: colors.background,
    fontWeight: "bold",
  },
});