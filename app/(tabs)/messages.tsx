import React, { useEffect } from "react";
import { StyleSheet, View, Text, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useMessagesStore } from "@/store/messages-store";
import { useAuthStore } from "@/store/auth-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import ConversationItem from "@/components/ConversationItem";
import Button from "@/components/Button";

export default function MessagesScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { conversations, fetchConversations, isLoading } = useMessagesStore();
  
  useEffect(() => {
    if (isAuthenticated) {
      fetchConversations();
    }
  }, [isAuthenticated, fetchConversations]);
  
  if (!isAuthenticated) {
    return (
      <View style={styles.authContainer}>
        <Text style={typography.h2}>Sign in to view messages</Text>
        <Text style={[typography.body, styles.authText]}>
          You need to be signed in to view and send messages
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
    <View style={styles.container}>
      <FlatList
        data={conversations}
        renderItem={({ item }) => <ConversationItem conversation={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={typography.h3}>No messages yet</Text>
            <Text style={[typography.body, styles.emptyText]}>
              When you contact hosts or receive messages, they will appear here
            </Text>
            <Button 
              title="Browse Listings" 
              onPress={() => router.push("/search")}
              style={styles.browseButton}
            />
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
  listContainer: {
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
  browseButton: {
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