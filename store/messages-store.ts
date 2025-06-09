import { create } from "zustand";
import { Conversation, Message } from "@/types";
import { mockConversations, mockMessages } from "@/mocks/messages";
import { useAuthStore } from "./auth-store";

interface MessagesState {
  conversations: Conversation[];
  messages: Message[];
  isLoading: boolean;
  
  fetchConversations: () => Promise<void>;
  fetchMessages: (conversationId: string) => Promise<Message[]>;
  sendMessage: (receiverId: string, listingId: string, text: string) => Promise<boolean>;
  markAsRead: (messageId: string) => Promise<boolean>;
  getUnreadCount: () => number;
}

export const useMessagesStore = create<MessagesState>((set, get) => ({
  conversations: [],
  messages: [],
  isLoading: false,
  
  fetchConversations: async () => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const user = useAuthStore.getState().user;
    if (!user) {
      set({ isLoading: false });
      return;
    }
    
    // Filter conversations for current user
    const userConversations = mockConversations.filter(
      conv => conv.participants.includes(user.id)
    );
    
    set({ conversations: userConversations, isLoading: false });
  },
  
  fetchMessages: async (conversationId) => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Find conversation
    const conversation = get().conversations.find(c => c.id === conversationId);
    if (!conversation) {
      set({ isLoading: false });
      return [];
    }
    
    // Get messages for this conversation
    const conversationMessages = mockMessages.filter(
      msg => conversation.participants.includes(msg.senderId) && 
             conversation.participants.includes(msg.receiverId) &&
             msg.listingId === conversation.listingId
    );
    
    set({ messages: conversationMessages, isLoading: false });
    return conversationMessages;
  },
  
  sendMessage: async (receiverId, listingId, text) => {
    set({ isLoading: true });
    
    const user = useAuthStore.getState().user;
    if (!user) {
      set({ isLoading: false });
      return false;
    }
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Create new message
    const newMessage: Message = {
      id: `m${get().messages.length + 1}`,
      senderId: user.id,
      receiverId,
      listingId,
      text,
      timestamp: new Date().toISOString(),
      read: false
    };
    
    // Find or create conversation
    let conversation = get().conversations.find(
      c => c.participants.includes(user.id) && 
           c.participants.includes(receiverId) &&
           c.listingId === listingId
    );
    
    if (!conversation) {
      conversation = {
        id: `c${get().conversations.length + 1}`,
        participants: [user.id, receiverId],
        listingId,
        lastMessage: newMessage,
        unreadCount: 0
      };
      
      set({ 
        conversations: [...get().conversations, conversation],
        messages: [...get().messages, newMessage],
        isLoading: false
      });
    } else {
      // Update existing conversation
      const updatedConversations = get().conversations.map(c => 
        c.id === conversation!.id 
          ? { ...c, lastMessage: newMessage } 
          : c
      );
      
      set({ 
        conversations: updatedConversations,
        messages: [...get().messages, newMessage],
        isLoading: false
      });
    }
    
    return true;
  },
  
  markAsRead: async (messageId) => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update message
    const updatedMessages = get().messages.map(msg => 
      msg.id === messageId ? { ...msg, read: true } : msg
    );
    
    // Update unread count in conversation
    const message = get().messages.find(m => m.id === messageId);
    if (message) {
      const updatedConversations = get().conversations.map(conv => {
        if (conv.lastMessage.id === messageId) {
          return {
            ...conv,
            lastMessage: { ...conv.lastMessage, read: true },
            unreadCount: Math.max(0, conv.unreadCount - 1)
          };
        }
        return conv;
      });
      
      set({ 
        messages: updatedMessages,
        conversations: updatedConversations,
        isLoading: false
      });
    } else {
      set({ messages: updatedMessages, isLoading: false });
    }
    
    return true;
  },
  
  getUnreadCount: () => {
    const user = useAuthStore.getState().user;
    if (!user) return 0;
    
    return get().conversations.reduce((count, conv) => {
      // Only count messages where user is the receiver
      if (conv.lastMessage.receiverId === user.id && !conv.lastMessage.read) {
        return count + 1;
      }
      return count;
    }, 0);
  }
}));