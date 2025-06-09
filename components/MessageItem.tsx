import React from "react";
import { StyleSheet, View, Text, Image } from "react-native";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import { Message } from "@/types";
import { useAuthStore } from "@/store/auth-store";
import { formatRelativeTime } from "@/utils/date-utils";

type MessageItemProps = {
  message: Message;
  senderAvatar: string;
};

export default function MessageItem({ message, senderAvatar }: MessageItemProps) {
  const { user } = useAuthStore();
  const isCurrentUser = user?.id === message.senderId;
  
  return (
    <View style={[
      styles.container,
      isCurrentUser ? styles.currentUserContainer : styles.otherUserContainer
    ]}>
      {!isCurrentUser && (
        <Image source={{ uri: senderAvatar }} style={styles.avatar} />
      )}
      <View style={[
        styles.bubble,
        isCurrentUser ? styles.currentUserBubble : styles.otherUserBubble
      ]}>
        <Text style={[
          typography.body,
          isCurrentUser ? styles.currentUserText : styles.otherUserText
        ]}>
          {message.text}
        </Text>
        <Text style={[
          typography.caption,
          styles.timestamp,
          isCurrentUser ? styles.currentUserTimestamp : styles.otherUserTimestamp
        ]}>
          {formatRelativeTime(message.timestamp)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 16,
    maxWidth: "80%",
  },
  currentUserContainer: {
    alignSelf: "flex-end",
  },
  otherUserContainer: {
    alignSelf: "flex-start",
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  bubble: {
    padding: 12,
    borderRadius: 16,
  },
  currentUserBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  otherUserBubble: {
    backgroundColor: colors.card,
    borderBottomLeftRadius: 4,
  },
  currentUserText: {
    color: colors.background,
  },
  otherUserText: {
    color: colors.text,
  },
  timestamp: {
    marginTop: 4,
  },
  currentUserTimestamp: {
    color: colors.background + "CC", // 80% opacity
    alignSelf: "flex-end",
  },
  otherUserTimestamp: {
    color: colors.textLight,
  },
});