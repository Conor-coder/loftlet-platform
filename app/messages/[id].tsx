import React, { useEffect, useState, useRef } from "react";
import { 
  StyleSheet, 
  View, 
  Text, 
  FlatList, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform,
  TouchableOpacity,
  ActivityIndicator
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Send } from "lucide-react-native";
import { useMessagesStore } from "@/store/messages-store";
import { useAuthStore } from "@/store/auth-store";
import { colors } from "@/constants/colors";
import { typography } from "@/constants/typography";
import MessageItem from "@/components/MessageItem";
import { mockUsers } from "@/mocks/users";

export default function ConversationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuthStore();
  const { fetchMessages, sendMessage, markAsRead, isLoading } = useMessagesStore();
  
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [otherUser, setOtherUser] = useState<any>(null);
  const [listingId, setListingId] = useState<string>("");
  
  const flatListRef = useRef<FlatList>(null);
  
  useEffect(() => {
    const loadMessages = async () => {
      if (!id) return;
      
      const fetchedMessages = await fetchMessages(id);
      setMessages(fetchedMessages);
      
      // Mark unread messages as read
      fetchedMessages.forEach(msg => {
        if (msg.receiverId === user?.id && !msg.read) {
          markAsRead(msg.id);
        }
      });
      
      // Find the other user in the conversation
      if (fetchedMessages.length > 0 && user) {
        const msg = fetchedMessages[0];
        const otherId = msg.senderId === user.id ? msg.receiverId : msg.senderId;
        const foundUser = mockUsers.find(u => u.id === otherId);
        
        if (foundUser) {
          setOtherUser(foundUser);
        }
        
        setListingId(msg.listingId);
      }
    };
    
    loadMessages();
  }, [id, fetchMessages, markAsRead, user]);
  
  const handleSend = async () => {
    if (!newMessage.trim() || !user || !otherUser || !listingId) return;
    
    const success = await sendMessage(otherUser.id, listingId, newMessage.trim());
    
    if (success) {
      setNewMessage("");
      // Refresh messages
      const updatedMessages = await fetchMessages(id);
      setMessages(updatedMessages);
      
      // Scroll to bottom
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };
  
  if (!user) {
    router.replace("/auth/login");
    return null;
  }
  
  if (isLoading && messages.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }
  
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={({ item }) => (
          <MessageItem 
            message={item} 
            senderAvatar={
              item.senderId === user.id 
                ? user.avatar 
                : otherUser?.avatar || ""
            }
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesContainer}
        inverted={false}
        onContentSizeChange={() => 
          flatListRef.current?.scrollToEnd({ animated: false })
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={typography.body}>No messages yet</Text>
            <Text style={styles.emptyText}>
              Send a message to start the conversation
            </Text>
          </View>
        }
      />
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={newMessage}
          onChangeText={setNewMessage}
          placeholder="Type a message..."
          multiline
        />
        <TouchableOpacity 
          style={[
            styles.sendButton,
            (!newMessage.trim() || isLoading) && styles.disabledButton
          ]}
          onPress={handleSend}
          disabled={!newMessage.trim() || isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size="small" color={colors.background} />
          ) : (
            <Send size={20} color={colors.background} />
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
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
  messagesContainer: {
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
    ...typography.bodySmall,
    color: colors.textLight,
    textAlign: "center",
    marginTop: 8,
  },
  inputContainer: {
    flexDirection: "row",
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  input: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    maxHeight: 100,
    fontSize: 16,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  disabledButton: {
    backgroundColor: colors.textLight,
  },
});